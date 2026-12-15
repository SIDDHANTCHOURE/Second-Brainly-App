
import { createHash } from "crypto";
import { OtpSendRateLimitModel } from "../models/OtpSendRateLimitModel";

// Time limits in milliseconds
const HOUR_MS = 60 * 60 * 1000;
const EMAIL_COOLDOWN_MS = 60 * 1000;

// Rate limit configuration
type RateLimitBucket = {
  key: string;
  limit: number;
  scope: "email" | "ip";
  cooldownMs?: number;
};

// Rate limit database record
type RateLimitRecord = {
  requestTimestamps: Date[];
  lastRequestedAt: Date | null;
  lastAllowed: boolean;
};

// Custom error for rate limiting
export class OtpSendRateLimitError extends Error {

  retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds: number) {
    super(message);

    this.name = "OtpSendRateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

// ==========================================
// STEP 1: CREATE A HASHED KEY
// ==========================================

function createBucketKey(
  scope: "email" | "ip",
  value: string
): string {

  const hash = createHash("sha256")
    .update(`${scope}:${value}`)
    .digest("hex");

  return `otp-send:${scope}:${hash}`;
}

// ==========================================
// STEP 2: CREATE RATE LIMIT RECORD
// ==========================================

async function ensureBucket(
  bucket: RateLimitBucket,
  now: Date
): Promise<void> {

  try {

    await OtpSendRateLimitModel.updateOne(
      { _id: bucket.key },
      {
        $setOnInsert: {
          requestTimestamps: [],
          lastRequestedAt: null,
          lastAllowed: false,
          expiresAt: new Date(now.getTime() + HOUR_MS),
        },
      },
      { upsert: true }
    );

  } catch (error) {

    // Ignore duplicate key errors caused by
    // simultaneous record creation
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return;
    }

    throw error;
  }
}

// ==========================================
// STEP 3: CHECK AND UPDATE REQUEST LIMIT
// ==========================================

async function consumeBucket(
  bucket: RateLimitBucket,
  now: Date
): Promise<void> {

  const currentTime = now.getTime();

  const windowStart = new Date(currentTime - HOUR_MS);

  // Keep only requests from the last hour
  const recentRequests = {
    $filter: {
      input: {
        $ifNull: ["$requestTimestamps", []],
      },
      as: "request",
      cond: {
        $gt: ["$$request", windowStart],
      },
    },
  };

  // Check hourly request limit
  const withinHourlyLimit = {
    $lt: [
      { $size: recentRequests },
      bucket.limit,
    ],
  };

  // Check email cooldown
  const cooldownCompleted = {
    $or: [
      {
        $eq: [
          { $ifNull: ["$lastRequestedAt", null] },
          null,
        ],
      },
      {
        $lte: [
          "$lastRequestedAt",
          new Date(currentTime - (bucket.cooldownMs || 0)),
        ],
      },
    ],
  };

  // Decide whether to allow the request
  const canAcceptRequest = bucket.cooldownMs
    ? {
        $and: [
          withinHourlyLimit,
          cooldownCompleted,
        ],
      }
    : withinHourlyLimit;

  // Check and update in one atomic operation
  const record = await OtpSendRateLimitModel.findOneAndUpdate(
    { _id: bucket.key },
    [
      {
        $set: {

          requestTimestamps: {
            $cond: [
              canAcceptRequest,
              { $concatArrays: [recentRequests, [now]] },
              recentRequests,
            ],
          },

          lastRequestedAt: {
            $cond: [
              canAcceptRequest,
              now,
              "$lastRequestedAt",
            ],
          },

          expiresAt: {
            $cond: [
              canAcceptRequest,
              new Date(currentTime + HOUR_MS),
              "$expiresAt",
            ],
          },

          lastAllowed: canAcceptRequest,
        },
      },
    ],
    { new: true }
  ).lean<RateLimitRecord>();

  if (!record) {
    throw new Error("Unable to update OTP request limit.");
  }

  // Request is allowed
  if (record.lastAllowed) {
    return;
  }

  // ==========================================
  // STEP 4: CALCULATE WAITING TIME
  // ==========================================

  let hourlyWait = 0;
  let cooldownWait = 0;

  // Calculate hourly waiting time
  if (record.requestTimestamps.length >= bucket.limit) {

    const oldestRequest =
      record.requestTimestamps[0]?.getTime() ?? currentTime;

    hourlyWait = oldestRequest + HOUR_MS - currentTime;
  }

  // Calculate email cooldown waiting time
  if (bucket.cooldownMs && record.lastRequestedAt) {

    cooldownWait =
      record.lastRequestedAt.getTime() +
      bucket.cooldownMs -
      currentTime;
  }

  // Use the longest waiting time
  const waitingTime = Math.max(hourlyWait, cooldownWait);

  const retryAfterSeconds = Math.max(
    1,
    Math.ceil(waitingTime / 1000)
  );

  // Select the appropriate error message
  let message = "";

  if (cooldownWait > hourlyWait) {

    message = "Please wait before requesting another OTP.";

  } else if (bucket.scope === "email") {

    message = "OTP request limit reached for this email. Try again later.";

  } else {

    message = "Too many OTP requests from this IP. Try again later.";
  }

  throw new OtpSendRateLimitError(
    message,
    retryAfterSeconds
  );
}

// ==========================================
// STEP 5: ENFORCE OTP RATE LIMIT
// ==========================================

export async function enforceOtpSendRateLimit(
  email: string,
  ipAddress: string
): Promise<void> {

  const now = new Date();

  const normalizedEmail = email.trim().toLowerCase();

  // Maximum 10 requests per IP per hour
  const ipBucket: RateLimitBucket = {
    key: createBucketKey("ip", ipAddress),
    limit: 10,
    scope: "ip",
  };

  // Maximum 5 requests per email per hour
  const emailBucket: RateLimitBucket = {
    key: createBucketKey("email", normalizedEmail),
    limit: 5,
    scope: "email",
    cooldownMs: EMAIL_COOLDOWN_MS,
  };

  // Check IP limit
  await ensureBucket(ipBucket, now);
  await consumeBucket(ipBucket, now);

  // Check email limit
  await ensureBucket(emailBucket, now);
  await consumeBucket(emailBucket, now);
}
