import dotenv from "dotenv";
import { resolve } from "node:path";

dotenv.config({ path: resolve(__dirname, "../.env") });

export const JWT_PASSWORD = process.env.JWT_PASSWORD!;
export const MONGO_URL = process.env.MONGO_URL! || "mongodb://localhost:27017/second-brainly";