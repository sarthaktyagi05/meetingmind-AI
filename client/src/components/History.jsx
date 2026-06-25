import React from "react";
import { Clock3 } from "lucide-react";

export default function History({ items, onSelect }) {
  return (
    <aside className="panel history-panel">
      <div className="history-title">
        <Clock3 size={19} />
        <h2>Recent Summaries</h2>
      </div>

      {items.length === 0 ? (
        <p className="muted">Generated summaries are saved locally in this browser.</p>
      ) : (
        <div className="history-list">
          {items.map((item) => (
            <button key={item.id} type="button" onClick={() => onSelect(item)}>
              <span>{item.title}</span>
              <small>{item.createdAt}</small>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
