import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import feedbackRoutes from "./routes/feedbackRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "*",
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"]
}));

app.get("/health", (_req, res) => res.status(200).json({ ok: true }));

app.use("/api/feedback", feedbackRoutes);

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("Missing MONGO_URI in .env");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");

  app.listen(PORT, () => console.log("API running on port " + PORT));
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
