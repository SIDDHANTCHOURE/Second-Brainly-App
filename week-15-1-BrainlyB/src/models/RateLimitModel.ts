import mongoose from "mongoose";

const rateLimitSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
  },

  count: {
    type: Number,
    default: 0,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});

// Automatically delete expired records
rateLimitSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export const RateLimitModel = mongoose.model(
  "RateLimit",
  rateLimitSchema
);