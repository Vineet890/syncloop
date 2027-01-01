import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../utils/api";
import { ErrorNotice } from "./Design";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const ref = useRef(null);
  const navigate = useNavigate();
  const load = useCallback(async () => {
    try {
      const r = await apiFetch("/api/notifications");
      if (!r.ok) throw new Error("Unable to load notifications.");
      setNotifications(await r.json());
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    const timer = setTimeout(load, 0);
    const interval = setInterval(load, 60000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [load]);
  useEffect(() => {
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "pointerdown" && !ref.current?.contains(e.target))
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  async function read(id) {
    try {
      const r = await apiFetch(
        id
          ? "/api/notifications/" + id + "/read"
          : "/api/notifications/read-all",
        { method: "PUT" },
      );
      if (!r.ok) throw new Error("Could not update notification.");
      setNotifications((prev) =>
        prev.map((n) => (!id || n._id === id ? { ...n, isRead: true } : n)),
      );
    } catch (e) {
      setError(e.message);
    }
  }
  async function invite(n, action) {
    try {
      const r = await apiFetch(
        "/api/workspaces/" + n.linkId + "/" + action + "-invite",
        { method: "POST" },
      );
      if (!r.ok)
        throw new Error(
          (await r.json()).error || "Unable to update invitation.",
        );
      await read(n._id);
      if (action === "accept") window.location.reload();
    } catch (e) {
      setError(e.message);
    }
  }
  const unread = notifications.filter((n) => !n.isRead).length;
  return (
    <div className="relative" ref={ref}>
      <button
        className="icon-button relative"
        onClick={() => setOpen(!open)}
        aria-label={
          unread ? "Notifications, " + unread + " unread" : "Notifications"
        }
        aria-expanded={open}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10 21a2 2 0 0 0 4 0" />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 rounded-full bg-destructive text-destructive-foreground text-[10px] px-1">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      {open && (
        <section className="notification-popover absolute right-0 mt-2 z-50 border rounded-lg shadow-lg bg-card">
          <div className="flex items-center justify-between gap-3 p-3 border-b">
            <h3 className="font-semibold">Notifications</h3>
            {unread > 0 && (
              <button className="text-xs text-primary" onClick={() => read()}>
                Mark all read
              </button>
            )}
          </div>
          {error && <ErrorNotice retry={load}>{error}</ErrorNotice>}
          <div className="max-h-[360px] overflow-auto">
            {loading ? (
              <div className="p-4 text-muted-foreground" role="status">
                Loading…
              </div>
            ) : !notifications.length ? (
              <div className="p-6 text-muted-foreground text-center">
                You're all caught up.
              </div>
            ) : (
              notifications.map((n) => (
                <article
                  key={n._id}
                  className={"p-3 border-b " + (!n.isRead ? "bg-accent" : "")}
                >
                  <button
                    className="text-left w-full"
                    onClick={() => {
                      if (!n.isRead) read(n._id);
                      if (
                        n.type === "meeting_invite" ||
                        n.type === "new_reply"
                      ) {
                        navigate("/meetings/" + n.linkId);
                        setOpen(false);
                      }
                    }}
                  >
                    <b className="text-sm">{n.title}</b>
                    <p className="text-xs text-muted-foreground mt-1">
                      {n.message}
                    </p>
                    <time className="text-xs text-muted-foreground">
                      {new Date(n.createdAt).toLocaleString()}
                    </time>
                  </button>
                  {n.type === "workspace_invite" && !n.isRead && (
                    <div className="flex gap-2 mt-3">
                      <button
                        className="button primary-button"
                        onClick={() => invite(n, "accept")}
                      >
                        Accept
                      </button>
                      <button
                        className="button secondary-button"
                        onClick={() => invite(n, "decline")}
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
}
