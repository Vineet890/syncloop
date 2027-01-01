import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../utils/api";
import { EmptyState, ErrorNotice } from "../components/ui/Design";
import {
  ThreadList,
  ThreadComposer,
} from "../components/meeting/ThreadOverview";

export default function HomeView({ activeWorkspace }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [data, setData] = useState({ meetings: [], loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);
  const workspaceId = activeWorkspace?._id;
  useEffect(() => {
    if (!workspaceId) return;
    let alive = true;
    apiFetch("/api/meetings?workspaceId=" + workspaceId)
      .then(async (r) => {
        if (!r.ok) throw new Error("Could not load discussions.");
        return r.json();
      })
      .then((meetings) => {
        if (alive)
          setData({ workspaceId, meetings, loading: false, error: "" });
      })
      .catch((e) => {
        if (alive)
          setData({
            workspaceId,
            meetings: [],
            loading: false,
            error: e.message,
          });
      });
    return () => {
      alive = false;
    };
  }, [workspaceId, attempt]);
  const loading = data.workspaceId !== workspaceId || data.loading;
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE HOME</p>
          <h1>Welcome, {user.name?.split(" ")[0] || "there"}.</h1>
          <p>
            {activeWorkspace?.name ||
              "Select a workspace to see your team discussions."}
          </p>
        </div>
        {activeWorkspace?.ownerId === user.id && (
          <a
            className="button primary-button"
            href="#new-thread"
            onClick={() => document.querySelector("#new-thread input")?.focus()}
          >
            + New thread
          </a>
        )}
      </div>
      {!activeWorkspace ? (
        <EmptyState title="Set up your workspace">
          Create or select a workspace in the navigation to start sharing
          updates.
        </EmptyState>
      ) : (
        <>
          <div className="page-grid">
            <section>
              <h2 className="section-title">Recent discussions</h2>
              {loading ? (
                <div className="busy-state" role="status">
                  Loading discussions…
                </div>
              ) : data.error ? (
                <ErrorNotice retry={() => setAttempt((a) => a + 1)}>
                  {data.error}
                </ErrorNotice>
              ) : (
                <ThreadList meetings={data.meetings.slice(0, 4)} />
              )}
              <div className="mt-4">
                <Link className="button secondary-button" to="/dashboard">
                  View all discussions →
                </Link>
              </div>
            </section>
            {activeWorkspace.ownerId === user.id ? (
              <ThreadComposer key={workspaceId} workspace={activeWorkspace} />
            ) : (
              <section className="panel">
                <h2>Workspace access</h2>
                <p className="section-copy">
                  Join your team's existing discussions. Workspace owners can
                  start new threads.
                </p>
              </section>
            )}
          </div>
          <section className="section-block workspace-tools">
            <h2 className="section-title">Workspace tools</h2>
            <div className="page-grid">
              <Link className="panel" to="/team">
                <h2>Team directory →</h2>
                <p className="section-copy">
                  Manage members and invitations.
                  {!!activeWorkspace.pendingInvites?.length &&
                    " " +
                      activeWorkspace.pendingInvites.length +
                      " pending invitation(s)."}
                </p>
              </Link>
              <Link className="panel" to="/dashboard">
                <h2>Analytics &amp; search →</h2>
                <p className="section-copy">
                  Find previous discussions and review workspace activity.
                </p>
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
