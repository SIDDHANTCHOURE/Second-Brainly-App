import rateLimit from "express-rate-limit";

export const otpRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    message: {
        message: "Too many OTP requests. Please try again after 15 minutes."
    },

    standardHeaders: "draft-8",
    legacyHeaders: false,
});