import React from "react";
import { Brain, Moon, Sun } from "lucide-react";

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-icon">
          <Brain size={24} />
        </span>
        <div>
          <h1>MeetingMind AI</h1>
          <p>AI Powered Meeting Notes Summarizer</p>
        </div>
      </div>

      <button className="icon-button" type="button" onClick={onToggleTheme} aria-label="Toggle dark mode">
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}
