import mongoose from "mongoose";
import { setTimeout as wait } from "node:timers/promises";

const connectDB = async () => {
  // Mongoose handles reconnects only after the initial connection succeeds.
  let retryMs = 5000;
  for (;;) {
    try {
      await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
      console.log("MongoDB connected");
      return;
    } catch (error) {
      const firstServer = error.reason?.servers?.values?.().next().value;
      const code = error.code || firstServer?.error?.cause?.code || "check database access";
      console.error("MongoDB connection failed:", error.name, code, "retrying in", retryMs / 1000, "seconds");
      await wait(retryMs);
      retryMs = Math.min(retryMs * 2, 30000);
    }
  }
};

export default connectDB;
