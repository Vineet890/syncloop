import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiFetch } from "../../utils/api";
import { Status, ErrorNotice, EmptyState } from "../ui/Design";

export function ThreadList({ meetings, emptyTitle = "No threads yet" }) {
  if (!meetings.length)
    return (
      <EmptyState title={emptyTitle}>
        Discussions will appear here when they are created.
      </EmptyState>
    );
  return (
    <div className="thread-list">
      {meetings.map((m) => (
        <Link className="thread-row" key={m._id} to={"/meetings/" + m._id}>
          <span className="row-icon" aria-hidden="true">
            ▤
          </span>
          <div>
            <b>{m.title}</b>
            <p>{m.agenda}</p>
          </div>
          <Status status={m.status} />
          {m.createdAt && (
            <small>{new Date(m.createdAt).toLocaleDateString()}</small>
          )}
          <span aria-hidden="true">›</span>
        </Link>
      ))}
    </div>
  );
}
export function ThreadComposer({ workspace }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [agenda, setAgenda] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (!title.trim() || !agenda.trim()) return;
    setError("");
    setBusy(true);
    try {
      const res = await apiFetch("/api/meetings", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          agenda: agenda.trim(),
          workspaceId: workspace._id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not create thread.");
      navigate("/meetings/" + data._id);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="panel" id="new-thread">
      <h2>New thread</h2>
      <p className="section-copy mb-5">Set the context for your next update.</p>
      {error && <ErrorNotice>{error}</ErrorNotice>}
      <form onSubmit={submit} className="form-stack">
        <label>
          Thread title
          <input
            autoComplete="off"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
            required
            placeholder="e.g. API integration review"
          />
        </label>
        <label>
          Agenda
          <textarea
            value={agenda}
            onChange={(e) => setAgenda(e.target.value)}
            maxLength={2000}
            required
            placeholder="What should the team discuss?"
          />
          <small className="text-muted-foreground text-right">
            {agenda.length}/2000
          </small>
        </label>
        <button
          className="button primary-button"
          disabled={busy || !title.trim() || !agenda.trim()}
        >
          {busy ? "Creating…" : "Create thread"} <span>→</span>
        </button>
      </form>
    </section>
  );
}
