import FeedbackMessage from "../models/FeedbackMessage.js";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());

export const createFeedback = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (!message || String(message).trim().length < 3) {
      return res.status(400).json({ ok: false, error: "message is required" });
    }
    if (email && !isEmail(email)) {
      return res.status(400).json({ ok: false, error: "invalid email" });
    }

    const doc = await FeedbackMessage.create({
      name,
      email,
      subject,
      message,
    });

    return res.status(201).json({ ok: true, id: doc._id });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "server error" });
  }
};

export const getFeedback = async (_req, res) => {
  try {
    const list = await FeedbackMessage.find().sort({ createdAt: -1 }).limit(100);
    return res.json({ ok: true, items: list });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "server error" });
  }
};
