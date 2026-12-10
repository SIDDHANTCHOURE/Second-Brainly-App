import { model, Schema } from 'mongoose';

const OtpSendRateLimitSchema = new Schema({
    _id: {
        type: String,
        required: true
    },
    requestTimestamps: {
        type: [Date],
        default: []
    },
    lastRequestedAt: {
        type: Date,
        default: null
    },
    expiresAt: {
        type: Date,
        required: true
    },
    lastAllowed: {
        type: Boolean,
        default: false
    }
}, { versionKey: false });

OtpSendRateLimitSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

export const OtpSendRateLimitModel = model(
    'otp_send_rate_limits',
    OtpSendRateLimitSchema,
    'otp_send_rate_limits'
);
