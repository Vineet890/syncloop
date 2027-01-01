import { useState, useEffect, useCallback } from "react";
import { NavLink } from "react-router-dom";
import { apiFetch } from "../utils/api";
import { Brand, Avatar, ErrorNotice } from "./ui/Design";
import { SearchIcon, UsersIcon } from "./ui/Icons";

export default function Sidebar({
  activeWorkspace,
  setActiveWorkspace,
  onNavigate,
}) {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try {
      const r = await apiFetch("/api/workspaces");
      if (!r.ok) throw new Error("Unable to load workspaces.");
      const data = await r.json();
      setWorkspaces(data);
      setActiveWorkspace(
        (prev) => data.find((w) => w._id === prev?._id) || data[0] || null,
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [setActiveWorkspace]);
  useEffect(() => {
    const timer = setTimeout(load, 0);
    return () => clearTimeout(timer);
  }, [load]);
  async function create(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusy(true);
    setError("");
    try {
      const r = await apiFetch("/api/workspaces", {
        method: "POST",
        body: JSON.stringify({ name: newName.trim() }),
      });
      if (!r.ok)
        throw new Error(
          (await r.json()).error || "Could not create workspace.",
        );
      const workspace = await r.json();
      setNewName("");
      setCreating(false);
      setActiveWorkspace(workspace);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const items = [
    ["/", "Home", "⌂"],
    ["/dashboard", "Analytics & Search", <SearchIcon />],
    ["/team", "Team", <UsersIcon />],
    ["/settings", "Settings", "⚙"],
  ];
  return (
    <div className="side-inner">
      <div className="side-brand">
        <Brand />
      </div>
      <div className="side-context">
        <Avatar name={activeWorkspace?.name || "Workspace"} />
        <div>
          <b>{activeWorkspace?.name || "Workspace"}</b>
          <small>{loading ? "Loading…" : "Your workspace"}</small>
        </div>
      </div>
      <nav aria-label="Application navigation" className="side-nav">
        {items.map(([to, label, icon]) => (
          <NavLink
            end={to === "/"}
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) => (isActive ? "selected" : "")}
          >
            <span className="side-icon" aria-hidden="true">
              {icon}
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="side-section">
        <span>WORKSPACES</span>
        <button
          aria-label="Create workspace"
          className="icon-button"
          onClick={() => setCreating((v) => !v)}
        >
          +
        </button>
      </div>
      {creating && (
        <form onSubmit={create} className="form-stack side-create">
          <label>
            Workspace name
            <input
              autoFocus
              maxLength={50}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
          </label>
          <button className="button primary-button" disabled={busy}>
            Create
          </button>
        </form>
      )}
      {error && (
        <ErrorNotice>
          {error}
          <button
            onClick={() => {
              setLoading(true);
              setError("");
              load();
            }}
          >
            Retry
          </button>
        </ErrorNotice>
      )}
      <div className="workspace-list">
        {!loading && !workspaces.length && !error && (
          <p>Create your first workspace to begin.</p>
        )}
        {workspaces.map((w) => (
          <button
            key={w._id}
            className={activeWorkspace?._id === w._id ? "selected" : ""}
            onClick={() => {
              setActiveWorkspace(w);
              onNavigate?.();
            }}
          >
            <Avatar name={w.name} />
            <span>{w.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
