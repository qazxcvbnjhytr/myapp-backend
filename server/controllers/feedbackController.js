import FeedbackMessage from "../models/FeedbackMessage.js";
import { sendFeedbackEmail } from "../utils/mailer.js";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());

export const createFeedback = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    // ✅ валідація
    if (!message || String(message).trim().length < 3) {
      return res.status(400).json({ ok: false, error: "message is required" });
    }
    if (email && !isEmail(email)) {
      return res.status(400).json({ ok: false, error: "invalid email" });
    }

    // ✅ запис у MongoDB
    const doc = await FeedbackMessage.create({
      name: String(name || "").trim(),
      email: String(email || "").trim(),
      subject: String(subject || "").trim(),
      message: String(message || "").trim(),
    });

    // ✅ email (не ламаємо запит, якщо пошта впала)
    let mailSent = false;
    try {
      await sendFeedbackEmail({
        name: doc.name,
        email: doc.email,
        subject: doc.subject,
        message: doc.message,
        createdAt: doc.createdAt,
      });
      mailSent = true;
    } catch (err) {
      console.error("Email send failed:", err?.message || err);
    }

    return res.status(201).json({ ok: true, id: doc._id, mailSent });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "server error" });
  }
};

export const getFeedback = async (_req, res) => {
  try {
    const items = await FeedbackMessage.find().sort({ createdAt: -1 }).limit(100);
    return res.json({ ok: true, items });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "server error" });
  }
};
