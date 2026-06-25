# MeetingMind AI

MeetingMind AI is an AI-powered meeting notes summarizer. Paste rough notes from a standup, planning call, or client discussion and the app returns a structured summary with action items, key decisions, and risks.

## Features

- Generate concise meeting summaries from plain text notes
- Extract action items with owner, task, and due date fields
- Identify key decisions and project risks
- Copy and download generated summaries
- Save recent summaries in browser local storage
- Responsive React UI with dark mode
- Express API with input validation, structured prompt engineering, and Gemini integration
- Mock fallback when `GEMINI_API_KEY` is not configured, useful for local UI testing

## Tech Stack

- Frontend: React, Vite, Axios, CSS
- Backend: Node.js, Express, Google Gemini API
- Deployment: Vercel for frontend, Render for backend

## Project Structure

```text
meetingmind-ai/
  client/
    src/
      components/
      services/
      App.jsx
      main.jsx
  server/
    controllers/
    routes/
    services/
    app.js
    server.js
```

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure backend environment

Create `server/.env` from the sample file:

```bash
cp server/.env.example server/.env
```

Add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-1.5-flash
CLIENT_ORIGIN=http://localhost:5173
PORT=5000
```

The app still runs without an API key and returns a realistic mock response.

### 3. Run backend

```bash
npm run dev:server
```

### 4. Run frontend

Open a second terminal:

```bash
npm run dev:client
```

Frontend runs at `http://localhost:5173`. Backend runs at `http://localhost:5000`.

## API

### `POST /api/summarize`

Request:

```json
{
  "notes": "Today we discussed payment integration. John will update the API."
}
```

Response:

```json
{
  "summary": "The team discussed payment integration and next steps.",
  "actionItems": [
    {
      "owner": "John",
      "task": "Update the payment API",
      "dueDate": "Not specified"
    }
  ],
  "keyDecisions": ["Payment integration work will continue"],
  "risks": ["Timeline may slip if API updates are delayed"]
}
```

## Deployment Notes

### Backend on Render

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `GEMINI_API_KEY`, `GEMINI_MODEL`, `CLIENT_ORIGIN`

### Frontend on Vercel

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_BASE_URL=https://your-render-api.onrender.com`

## Resume Bullet

Developed an AI-powered meeting notes summarization application using React, Node.js, Express, and Google Gemini API, with structured prompt engineering to extract summaries, action items, key decisions, and project risks in JSON format.
