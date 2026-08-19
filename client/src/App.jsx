import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import History from "./components/History.jsx";
import MeetingInput from "./components/MeetingInput.jsx";
import SummaryResult from "./components/SummaryResult.jsx";
import { summarizeNotes } from "./services/api.js";

const HISTORY_KEY = "meetingmind-history";

export default function App() {
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [isDark, setIsDark] = useState(() => localStorage.getItem("meetingmind-theme") !== "light");

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("meetingmind-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    setHistory(saved);
  }, []);

  const formattedSummary = useMemo(() => formatSummary(result), [result]);

  async function handleSubmit() {
    if (!notes.trim()) {
      setError("Please enter meeting notes.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await summarizeNotes(notes.trim());
      setResult(data);
      saveToHistory(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function saveToHistory(data) {
    const newItem = {
      id: crypto.randomUUID(),
      title: data.summary?.slice(0, 72) || "Meeting summary",
      createdAt: new Date().toLocaleString(),
      result: data,
    };
    const updated = [newItem, ...history].slice(0, 5);
    setHistory(updated);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(formattedSummary);
    showToast("Summary copied");
  }

  function handleDownload() {
    const blob = new Blob([formattedSummary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "meeting-summary.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <div className="app-shell">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />

      <main className="layout">
        <div className="workspace">
          <MeetingInput notes={notes} onChange={setNotes} onSubmit={handleSubmit} loading={loading} />
          {error && <div className="error-banner">{error}</div>}
          <SummaryResult result={result} onCopy={handleCopy} onDownload={handleDownload} />
        </div>

        <History items={history} onSelect={(item) => setResult(item.result)} />
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function formatSummary(result) {
  if (!result) return "";

  const actionItems = result.actionItems?.map((item) => `- ${item.owner}: ${item.task} (${item.dueDate})`) || [];
  const decisions = result.keyDecisions?.map((item) => `- ${item}`) || [];
  const risks = result.risks?.map((item) => `- ${item}`) || [];

  return [
    "Meeting Summary",
    result.summary,
    "",
    "Action Items",
    ...actionItems,
    "",
    "Key Decisions",
    ...decisions,
    "",
    "Risks",
    ...risks,
  ].join("\n");
}
