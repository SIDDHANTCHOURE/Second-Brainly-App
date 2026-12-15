import { RequestHandler } from "express";
import { RateLimitModel } from "../models/RateLimitModel";

export function rateLimiter(
  name: string,
  maxRequests: number,
  windowMs: number,
  scope: "user" | "ip" | "global" = "user"
): RequestHandler {

  return async (req, res, next) => {

    try {
      const identifier =
        scope === "global"
          ? "all"
          : scope === "user"
            ? req.userId
            : req.ip;

      if (!identifier) {
        res.status(403).json({
          message: "Unable to identify request",
        });
        return;
      }

      const now = Date.now();

      // Identify the current time window
      const windowStart =
        Math.floor(now / windowMs) * windowMs;

      const expiresAt = new Date(
        windowStart + windowMs
      );

      const key =
        `${name}:${identifier}:${windowStart}`;

      // Atomically increase request count
      const record = await RateLimitModel.findOneAndUpdate(
        { key },
        {
          $inc: { count: 1 },
          $setOnInsert: { expiresAt },
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: false,
        }
      );

      if (!record) {
        throw new Error("Rate limit record unavailable");
      }

      if (record.count > maxRequests) {

        const retryAfter = Math.ceil(
          (expiresAt.getTime() - now) / 1000
        );

        res.set("Retry-After", String(retryAfter));

        res.status(429).json({
          message: "Too many requests. Please try again later.",
        });

        return;
      }

      next();

    } catch (error) {
      console.error("Rate limiter failed");

      res.status(503).json({
        message: "Service temporarily unavailable",
      });
    }
  };
}