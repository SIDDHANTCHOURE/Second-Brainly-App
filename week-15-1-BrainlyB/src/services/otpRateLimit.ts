import { createHash } from 'crypto';
import { OtpSendRateLimitModel } from '../models/OtpSendRateLimitModel';

const HOUR_MS = 60 * 60 * 1000;
const EMAIL_COOLDOWN_MS = 60 * 1000;

type RateLimitBucket = {
    key: string;
    limit: number;
    scope: 'email' | 'ip';
    cooldownMs?: number;
};

type RateLimitRecord = {
    requestTimestamps: Date[];
    lastRequestedAt: Date | null;
    lastAllowed: boolean;
};

export class OtpSendRateLimitError extends Error {
    constructor(
        message: string,
        public readonly retryAfterSeconds: number
    ) {
        super(message);
        this.name = 'OtpSendRateLimitError';
    }
}

function isDuplicateKeyError(error: unknown): boolean {
    return typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000;
}

function createBucketKey(scope: RateLimitBucket['scope'], value: string): string {
    const hash = createHash('sha256')
        .update(`${scope}:${value}`)
        .digest('hex');
    return `otp-send:${scope}:${hash}`;
}

async function ensureBucket(bucket: RateLimitBucket, now: Date): Promise<void> {
    try {
        await OtpSendRateLimitModel.updateOne(
            { _id: bucket.key },
            {
                $setOnInsert: {
                    requestTimestamps: [],
                    lastRequestedAt: null,
                    expiresAt: new Date(now.getTime() + HOUR_MS),
                    lastAllowed: false
                }
            },
            { upsert: true }
        );
    } catch (error) {
        if (!isDuplicateKeyError(error)) {
            throw error;
        }
    }
}

async function consumeBucket(
    bucket: RateLimitBucket,
    now: Date
): Promise<void> {
    const windowStart = new Date(now.getTime() - HOUR_MS);
    const recentRequests = {
        $filter: {
            input: { $ifNull: ['$requestTimestamps', []] },
            as: 'request',
            cond: { $gt: ['$$request', windowStart] }
        }
    };
    const canAcceptRequest = bucket.cooldownMs
        ? {
            $and: [
                { $lt: [{ $size: recentRequests }, bucket.limit] },
                {
                    $or: [
                        { $eq: [{ $ifNull: ['$lastRequestedAt', null] }, null] },
                        {
                            $lte: [
                                '$lastRequestedAt',
                                new Date(now.getTime() - bucket.cooldownMs)
                            ]
                        }
                    ]
                }
            ]
        }
        : { $lt: [{ $size: recentRequests }, bucket.limit] };

    const record = await OtpSendRateLimitModel.findOneAndUpdate(
        { _id: bucket.key },
        [{
            $set: {
                requestTimestamps: {
                    $cond: [
                        canAcceptRequest,
                        { $concatArrays: [recentRequests, [now]] },
                        recentRequests
                    ]
                },
                lastRequestedAt: {
                    $cond: [canAcceptRequest, now, '$lastRequestedAt']
                },
                expiresAt: {
                    $cond: [
                        canAcceptRequest,
                        new Date(now.getTime() + HOUR_MS),
                        '$expiresAt'
                    ]
                },
                lastAllowed: canAcceptRequest
            }
        }],
        { new: true }
    ).lean<RateLimitRecord>();

    if (!record) {
        throw new Error('Unable to update OTP request limit.');
    }

    if (!record.lastAllowed) {
        const oldestRequest = record.requestTimestamps[0]?.getTime() ?? now.getTime();
        const hourlyWait = record.requestTimestamps.length >= bucket.limit
            ? oldestRequest + HOUR_MS - now.getTime()
            : 0;
        const cooldownWait = bucket.cooldownMs && record.lastRequestedAt
            ? record.lastRequestedAt.getTime() + bucket.cooldownMs - now.getTime()
            : 0;
        const retryAfterSeconds = Math.max(
            1,
            Math.ceil(Math.max(hourlyWait, cooldownWait) / 1000)
        );
        const message = cooldownWait > hourlyWait
            ? 'Please wait before requesting another OTP.'
            : bucket.scope === 'email'
                ? 'OTP request limit reached for this email. Try again later.'
                : 'Too many OTP requests from this IP. Try again later.';

        throw new OtpSendRateLimitError(message, retryAfterSeconds);
    }
}

export async function enforceOtpSendRateLimit(
    email: string,
    ipAddress: string
): Promise<void> {
    const now = new Date();
    const ipBucket: RateLimitBucket = {
        key: createBucketKey('ip', ipAddress),
        limit: 10,
        scope: 'ip'
    };
    const emailBucket: RateLimitBucket = {
        key: createBucketKey('email', email.trim().toLowerCase()),
        limit: 5,
        scope: 'email',
        cooldownMs: EMAIL_COOLDOWN_MS
    };
    await ensureBucket(ipBucket, now);
    await consumeBucket(ipBucket, now);

    await ensureBucket(emailBucket, now);
    await consumeBucket(emailBucket, now);
}
