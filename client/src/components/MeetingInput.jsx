import React from "react";
import { Sparkles } from "lucide-react";

const sampleNotes = `Sprint Planning Meeting - Project Phoenix

Attendees:
Sarah (Engineering Manager)
Rahul (Backend Engineer)
Kevin (Frontend Engineer)
Emily (QA Engineer)
David (Product Manager)

David: Our objective for Sprint 18 is to complete the customer dashboard. The features include login analytics, profile management, and notification settings.

Rahul: The backend APIs for login analytics are around 70% complete. I expect another three days to finish authentication and reporting endpoints.

Kevin: The dashboard UI is complete. Once Rahul's APIs are ready, I'll start the integration. I also noticed the design team updated the notification screens yesterday.

Emily: QA cannot begin until both frontend integration and backend APIs are complete. I'll prepare automation scripts in the meantime.

Sarah: Are there any blockers?

Rahul: The authentication service owned by the Platform team is unstable after yesterday's deployment.

Kevin: We also need the latest Figma assets for mobile responsiveness.

David: I'll coordinate with the Design and Platform teams today.

Sarah: Timeline is:
- Feature development completed by Thursday.
- QA starts Friday.
- Production deployment scheduled for next Tuesday.

Meeting concluded at 11:45 AM.`;

export default function MeetingInput({ notes, onChange, onSubmit, loading }) {
  const count = notes.length;

  return (
    <section className="panel input-panel">
      <div className="panel-title">
        <div>
          <h2>Meeting Notes</h2>
          <p>Paste raw notes from a call, standup, or planning meeting.</p>
        </div>
        <span>{count} / 10000</span>
      </div>

      <textarea
        value={notes}
        maxLength={10000}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste meeting notes here..."
      />

      <div className="input-actions">
        <button className="secondary-button" type="button" onClick={() => onChange(sampleNotes)}>
          Use sample
        </button>
        <button className="primary-button" type="button" onClick={onSubmit} disabled={loading}>
          <Sparkles size={18} />
          {loading ? "Analyzing..." : "Generate Summary"}
        </button>
      </div>
    </section>
  );
}
