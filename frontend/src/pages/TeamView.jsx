import { useState } from "react";
import { apiFetch } from "../utils/api";
import {
  Avatar,
  EmptyState,
  ErrorNotice,
  Dialog,
} from "../components/ui/Design";

export default function TeamView({ activeWorkspace, setActiveWorkspace }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [remove, setRemove] = useState(null);
  if (!activeWorkspace)
    return (
      <div className="page">
        <EmptyState title="Select a workspace">
          Open the navigation to select or create a workspace.
        </EmptyState>
      </div>
    );
  const owner = activeWorkspace.ownerId === user.id;
  async function invite(e) {
    e.preventDefault();
    setBusy(true);
    setFeedback("");
    setError("");
    try {
      const r = await apiFetch(
        "/api/workspaces/" + activeWorkspace._id + "/invite",
        { method: "POST", body: JSON.stringify({ email }) },
      );
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Invitation failed.");
      const refreshed = await apiFetch("/api/workspaces");
      if (refreshed.ok) {
        const ws = (await refreshed.json()).find(
          (w) => w._id === activeWorkspace._id,
        );
        if (ws) setActiveWorkspace(ws);
      }
      setEmail("");
      setFeedback("Invitation sent.");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function removeMember() {
    if (!remove) return;
    setBusy(true);
    setError("");
    try {
      const r = await apiFetch(
        "/api/workspaces/" + activeWorkspace._id + "/members/" + remove._id,
        { method: "DELETE" },
      );
      if (!r.ok)
        throw new Error((await r.json()).error || "Could not remove member.");
      setActiveWorkspace((prev) => ({
        ...prev,
        members: prev.members.filter((m) => m._id !== remove._id),
      }));
      setFeedback("Member removed.");
      setRemove(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{activeWorkspace.name}</p>
          <h1>Team directory</h1>
          <p>Manage the people who can collaborate in this workspace.</p>
        </div>
      </div>
      {feedback && (
        <div className="success-notice" role="status">
          {feedback}
        </div>
      )}
      {error && <ErrorNotice>{error}</ErrorNotice>}
      <div className="page-grid">
        <section>
          <h2 className="section-title">
            Members · {activeWorkspace.members?.length || 0}
          </h2>
          <div className="thread-list">
            {activeWorkspace.members?.map((m) => (
              <div className="thread-row member-row" key={m._id}>
                <Avatar name={m.name || m.email} />
                <div>
                  <b>{m.name || m.email}</b>
                  <p>{m.email}</p>
                </div>
                <span className="member-role">
                  {m._id === activeWorkspace.ownerId ? "Owner" : "Member"}
                </span>
                {owner && m._id !== activeWorkspace.ownerId && (
                  <button
                    className="button secondary-button text-destructive"
                    onClick={() => setRemove(m)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <section className="section-block">
            <h2 className="section-title">Pending invitations</h2>
            {!activeWorkspace.pendingInvites?.length ? (
              <EmptyState title="No pending invitations">
                New invitations will appear here.
              </EmptyState>
            ) : (
              <div className="thread-list">
                {activeWorkspace.pendingInvites.map((m) => (
                  <div className="thread-row" key={m._id}>
                    <Avatar name={m.name || m.email} />
                    <div>
                      <b>{m.name || m.email}</b>
                      <p>{m.email}</p>
                    </div>
                    <span className="status">Pending</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </section>
        {owner && (
          <section className="panel">
            <h2>Invite a teammate</h2>
            <p className="section-copy mb-5">
              Send an invitation to a registered SyncLoop user.
            </p>
            <form className="form-stack" onSubmit={invite}>
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@example.com"
                />
              </label>
              <button className="button primary-button" disabled={busy}>
                {busy ? "Please wait…" : "Send invitation"}
              </button>
            </form>
          </section>
        )}
      </div>
      {remove && (
        <Dialog
          title="Remove member"
          busy={busy}
          onClose={() => setRemove(null)}
        >
          <h2 id="remove-title">Remove {remove.name || remove.email}?</h2>
          <p className="section-copy">
            They will lose access to this workspace and its discussions.
          </p>
          <div className="dialog-actions">
            <button
              autoFocus
              className="button secondary-button"
              disabled={busy}
              onClick={() => setRemove(null)}
            >
              Cancel
            </button>
            <button
              className="button danger-button"
              disabled={busy}
              onClick={removeMember}
            >
              Remove member
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
