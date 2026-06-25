export function buildMeetingPrompt(notes) {
  return `
You are an experienced project manager.
Analyze the meeting notes and return ONLY valid JSON.
Do not include markdown, code fences, commentary, or extra text.

JSON format:
{
  "summary": "A concise 2-4 sentence meeting summary.",
  "actionItems": [
    {
      "owner": "Person or team responsible. Use 'Unassigned' if unknown.",
      "task": "Clear action item.",
      "dueDate": "Due date or 'Not specified'."
    }
  ],
  "keyDecisions": ["Important decisions made in the meeting."],
  "risks": ["Risks, blockers, or dependencies mentioned."]
}

Rules:
- Keep the language professional and easy to scan.
- If a section has no information, return an empty array.
- Infer owners only when the notes clearly imply responsibility.

Meeting notes:
${notes}
`.trim();
}
