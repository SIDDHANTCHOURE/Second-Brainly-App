
import { RateLimitModel } from "../models/RateLimitModel";

export class ApiUsageLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiUsageLimitError";
  }
}

// Global daily API request limits
const API_LIMITS = {
  groq: 50,
  voyage: 100,
  brevo: 20,
};

// Supported API services
type ApiService = "groq" | "voyage" | "brevo";

// Check global API usage
export async function checkApiUsageLimit(
  service: ApiService
): Promise<void> {

  // Step 1: Get today's date in UTC
  const now = new Date();

  const today = now.toISOString().slice(0, 10);

  // Step 2: Create a unique daily key
  const key = `global-api:${service}:${today}`;

  // Step 3: Set expiration to tomorrow
  const expiresAt = new Date(now);

  expiresAt.setUTCHours(24, 0, 0, 0);

  // Step 4: Get the service's daily limit
  const limit = API_LIMITS[service];

  // Step 5: Atomically increase the request count
  const record = await RateLimitModel.findOneAndUpdate(
    { key },
    {
      $inc: {
        count: 1,
      },
      $setOnInsert: {
        expiresAt,
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: false,
    }
  );

  // Step 6: Check database response
  if (!record) {
    throw new Error("Unable to check API usage");
  }

  // Step 7: Block requests exceeding the limit
  if (record.count > limit) {
    throw new ApiUsageLimitError(
      `Daily ${service} API limit reached. Please try again tomorrow.`
    );
  }
}
