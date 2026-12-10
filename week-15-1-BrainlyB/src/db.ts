// import mongoose, { model, Schema } from 'mongoose';
// import { MONGO_URL } from "./config";

// mongoose.connect(MONGO_URL);

// const UserSchema = new Schema({
//     email: {
//         type: String,
//         unique: true,
//         required: true,
//         lowercase: true,
//         trim: true,
//     },
//     password: { type: String, required: true }
// })

// const ContentSchema = new Schema({
//     title: { type: String, required: true },
//     link: { type: String, required: true },
//     reason: { type: String, trim: true, maxlength: 500 },
//     type: { type: String, enum: ['twitter', 'youtube', 'document', 'link'], required: true },
//     tags: [{ type: String }],
//     userId: { type: mongoose.Types.ObjectId, ref: 'users', required: true },
//     isBookmarked: { type: Boolean, default: false }
// }, { timestamps: true })

// const LinkSchema = new Schema ({
//     hash: { type: String, required: true, unique: true},
//     userId: { type: mongoose.Types.ObjectId, ref: 'users', required: true, unique: true }
// })


// export const UserModel = model('users', UserSchema)
// export const ContentModel = model('content', ContentSchema)
// export const LinkModel = model('links', LinkSchema)

import mongoose, { model, Schema } from 'mongoose';
import { MONGO_URL } from "./config";

mongoose.connect(MONGO_URL)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    });

const UserSchema = new Schema({
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true,
    },
    password: { type: String, required: true }
});

const ContentSchema = new Schema({
    title: { type: String, required: true },
    link: { type: String, required: true },
    reason: { type: String, trim: true, maxlength: 500, default: ""},
    type: { type: String, enum: ['twitter', 'youtube', 'document', 'link'], required: true },
    tags: [{ type: String }],
    userId: { type: mongoose.Types.ObjectId, ref: 'users', required: true },
    isBookmarked: { type: Boolean, default: false },
    extractedText: { type: String },
    embedding: { type: [Number], select: false }
}, { timestamps: true });

const LinkSchema = new Schema({
    hash: { type: String, required: true, unique: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'users', required: true, unique: true }
});

export const UserModel = model('users', UserSchema);
export const ContentModel = model('content', ContentSchema);
export const LinkModel = model('links', LinkSchema);