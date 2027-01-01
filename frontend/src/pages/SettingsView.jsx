import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../utils/api";
import { Avatar, ErrorNotice, Dialog } from "../components/ui/Design";

export default function SettingsView({ isDarkMode, toggleDarkMode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "{}"),
  );
  const [name, setName] = useState(user.name || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [confirm, setConfirm] = useState(false);
  async function update(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      const r = await apiFetch("/api/user/rename", {
        method: "PUT",
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Could not update profile.");
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      window.dispatchEvent(new Event("syncloop:profile"));
      setFeedback("Profile updated.");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    setBusy(true);
    setError("");
    try {
      const r = await apiFetch("/api/user/delete", { method: "DELETE" });
      if (!r.ok)
        throw new Error((await r.json()).error || "Could not delete account.");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      window.location.href = "/login";
    } catch (e) {
      setError(e.message);
      setConfirm(false);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="page settings-page">
      <div className="page-heading">
        <div>
          <h1>Account settings</h1>
          <p>Manage your profile and appearance preferences.</p>
        </div>
      </div>
      {error && <ErrorNotice>{error}</ErrorNotice>}
      {feedback && (
        <div className="success-notice" role="status">
          {feedback}
        </div>
      )}
      <section className="panel">
        <h2>Profile</h2>
        <div className="preview-person mb-5">
          <Avatar name={user.name} />
          <div>
            <b>{user.name}</b>
            <small>{user.email}</small>
          </div>
        </div>
        <form className="form-stack" onSubmit={update}>
          <label>
            Full name
            <input
              value={name}
              maxLength={50}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Email address
            <input type="email" value={user.email || ""} readOnly />
          </label>
          <div>
            <button
              className="button primary-button"
              disabled={busy || name.trim() === user.name || !name.trim()}
            >
              Save changes
            </button>
          </div>
        </form>
      </section>
      <section className="panel section-block">
        <h2>Appearance</h2>
        <p className="section-copy mb-4">Choose your preferred theme.</p>
        <div className="theme-choice">
          <button
            className={!isDarkMode ? "active" : ""}
            aria-pressed={!isDarkMode}
            onClick={() => isDarkMode && toggleDarkMode()}
          >
            <span className="light-theme-swatch" />
            Light
          </button>
          <button
            className={isDarkMode ? "active" : ""}
            aria-pressed={isDarkMode}
            onClick={() => !isDarkMode && toggleDarkMode()}
          >
            <span className="dark-theme-swatch" />
            Dark
          </button>
        </div>
      </section>
      <section className="panel section-block danger-panel">
        <h2>Delete account</h2>
        <p className="section-copy mb-4">
          Permanently remove your account and its workspaces and data.
        </p>
        <button
          className="button danger-button"
          onClick={() => setConfirm(true)}
        >
          Delete account
        </button>
      </section>
      {confirm && (
        <Dialog
          title="Delete account"
          busy={busy}
          onClose={() => setConfirm(false)}
        >
          <h2 id="delete-title">Permanently delete your account?</h2>
          <p className="section-copy">
            This action cannot be undone. Your account and its workspaces will
            be removed.
          </p>
          <div className="dialog-actions">
            <button
              className="button secondary-button"
              autoFocus
              disabled={busy}
              onClick={() => setConfirm(false)}
            >
              Cancel
            </button>
            <button
              className="button danger-button"
              disabled={busy}
              onClick={remove}
            >
              Delete account
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
