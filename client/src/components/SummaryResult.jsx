import React from "react";
import { CheckCircle2, Clipboard, Download, ListChecks, ShieldAlert, Target } from "lucide-react";

export default function SummaryResult({ result, onCopy, onDownload }) {
  if (!result) {
    return (
      <section className="panel empty-result">
        <Target size={34} />
        <h2>Your structured summary will appear here</h2>
        <p>MeetingMind AI will organize notes into a summary, action items, decisions, and risks.</p>
      </section>
    );
  }

  return (
    <section className="panel result-panel">
      <div className="result-header">
        <div>
          <h2>Summary</h2>
          <p>{result.summary}</p>
        </div>
        <div className="result-actions">
          <button className="icon-button" type="button" onClick={onCopy} aria-label="Copy summary">
            <Clipboard size={19} />
          </button>
          <button className="icon-button" type="button" onClick={onDownload} aria-label="Download summary">
            <Download size={19} />
          </button>
        </div>
      </div>

      <div className="result-grid">
        <ResultSection
          icon={<ListChecks size={20} />}
          title="Action Items"
          empty="No action items found."
          items={result.actionItems?.map((item) => `${item.owner}: ${item.task} (${item.dueDate})`)}
        />
        <ResultSection
          icon={<CheckCircle2 size={20} />}
          title="Key Decisions"
          empty="No decisions found."
          items={result.keyDecisions}
        />
        <ResultSection
          icon={<ShieldAlert size={20} />}
          title="Risks"
          empty="No risks found."
          items={result.risks}
        />
      </div>
    </section>
  );
}

function ResultSection({ icon, title, items = [], empty }) {
  return (
    <article className="result-section">
      <h3>
        {icon}
        {title}
      </h3>
      {items.length ? (
        <ul>
          {items.map((item, index) => (
            <li key={`${title}-${index}`}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{empty}</p>
      )}
    </article>
  );
}
