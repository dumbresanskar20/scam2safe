import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js";

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "https://scam2safe-sd.vercel.app"],
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRouter);


export default app;
