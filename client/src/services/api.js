import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  timeout: 30000,
});

export async function summarizeNotes(notes) {
  const response = await api.post("/api/summarize", { notes });
  return response.data;
}
