import { generateMeetingSummary } from "../services/geminiService.js";

const MAX_NOTES_LENGTH = 10000;

export async function summarizeMeeting(req, res, next) {
  try {
    const notes = typeof req.body?.notes === "string" ? req.body.notes.trim() : "";

    if (!notes) {
      return res.status(400).json({ message: "Please enter meeting notes." });
    }

    if (notes.length > MAX_NOTES_LENGTH) {
      return res.status(400).json({
        message: `Meeting notes must be under ${MAX_NOTES_LENGTH} characters.`,
      });
    }

    const result = await generateMeetingSummary(notes);
    return res.json(result);
  } catch (error) {
    return next(error);
  }
}
