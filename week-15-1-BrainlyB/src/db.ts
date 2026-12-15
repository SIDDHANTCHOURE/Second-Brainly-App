
import mongoose, { model, Schema } from 'mongoose';
import { MONGO_URL } from "./config";

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URL, {
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 5000,
      })
      .then((connection) => {
        console.log("MongoDB connected successfully");
        return connection;
      });
  }

  try {
    await connectionPromise;
  } catch (error) {
    connectionPromise = null;
    throw error;
  }
}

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
