import { Router } from "express";
import { summarizeMeeting } from "../controllers/meetingController.js";

const router = Router();

router.post("/summarize", summarizeMeeting);

export default router;
