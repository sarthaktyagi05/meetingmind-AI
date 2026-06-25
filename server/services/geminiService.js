import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildMeetingPrompt } from "./prompts.js";

const fallbackSummary = {
  summary:
    "The team discussed payment integration, API updates, testing ownership, and the deployment timeline. The main next steps are to complete the API update, begin testing, and prepare for deployment next Monday.",
  actionItems: [
    { owner: "John", task: "Update the payment API", dueDate: "Not specified" },
    { owner: "Rahul", task: "Perform testing after the API update", dueDate: "Friday" },
    { owner: "Team", task: "Prepare deployment", dueDate: "Next Monday" },
  ],
  keyDecisions: [
    "Payment integration work will move forward.",
    "Testing will start after the API update is complete.",
  ],
  risks: ["Any delay in the API update may affect the deployment schedule."],
};

export async function generateMeetingSummary(notes) {
  if (!process.env.GEMINI_API_KEY) {
    return {
      ...fallbackSummary,
      summary: `${fallbackSummary.summary} This is a mock response because GEMINI_API_KEY is not configured.`,
    };
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.2,
    },
  });

  //const response = await model.generateContent(buildMeetingPrompt(notes));
  //const text = response.response.text();
  try {
    const response = await model.generateContent(buildMeetingPrompt(notes));
    const text = response.response.text();
    return normalizeSummary(parseJson(text));
  } catch (error) {
    console.error("========== GEMINI ERROR ==========");
    console.error(error);
    console.error(error.message);
    console.error(error.stack);
    throw error;
  }

  //return normalizeSummary(parseJson(text));
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) {
      const error = new Error("AI response was not valid JSON. Please try again.");
      error.statusCode = 502;
      throw error;
    }
    return JSON.parse(match[0]);
  }
}

function normalizeSummary(data) {
  return {
    summary: typeof data.summary === "string" ? data.summary : "",
    actionItems: Array.isArray(data.actionItems)
      ? data.actionItems.map((item) => ({
        owner: item?.owner || "Unassigned",
        task: item?.task || "Review meeting follow-up",
        dueDate: item?.dueDate || "Not specified",
      }))
      : [],
    keyDecisions: Array.isArray(data.keyDecisions) ? data.keyDecisions : [],
    risks: Array.isArray(data.risks) ? data.risks : [],
  };
}
