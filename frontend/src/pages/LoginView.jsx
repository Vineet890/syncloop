import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiFetch } from "../utils/api";
import {
  Brand,
  ThemeButton,
  ErrorNotice,
  Avatar,
} from "../components/ui/Design";

export default function LoginView({ isDarkMode, toggleDarkMode }) {
  const [params, setParams] = useSearchParams();
  const isLogin = params.get("mode") !== "register";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [visible, setVisible] = useState(false);
  const change = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await apiFetch(
        isLogin ? "/api/auth/login" : "/api/auth/register",
        {
          method: "POST",
          body: JSON.stringify(
            isLogin
              ? { email: formData.email, password: formData.password }
              : formData,
          ),
        },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error || "Unable to continue. Please check your details.",
        );
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/";
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Could not connect. Please try again."
          : err.message,
      );
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="auth-layout">
      <aside className="auth-story">
        <Brand />
        <div className="auth-story-content">
          <p className="eyebrow">YOUR TEAM, IN SYNC</p>
          <h1>
            Make room for
            <br />
            focused work.
          </h1>
          <p>
            Share the context. Keep conversations moving. Give everyone time to
            do their best work.
          </p>
          <div className="auth-example">
            <div className="demo-kicker">ILLUSTRATIVE UPDATE</div>
            <div className="preview-person">
              <Avatar name="Maya" />
              <div>
                <b>Maya Chen</b>
                <small>Shared a video update</small>
              </div>
            </div>
            <div className="auth-wave">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="demo-divider" />
            <b>AI summary</b>
            <p>
              API client changes are ready for review. The team agreed to
              centralize error handling.
            </p>
          </div>
        </div>
        <small>Built by Vineet Kumar · SyncLoop</small>
      </aside>
      <main className="auth-main">
        <header>
          <Brand />
          <ThemeButton
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        </header>
        <div className="auth-form-wrap">
          <Link to="/" className="back-link">
            ← Back to SyncLoop
          </Link>
          <h2>{isLogin ? "Welcome back." : "Create your account."}</h2>
          <p>
            {isLogin
              ? "Sign in to continue to your workspace."
              : "Start collaborating at your own pace."}
          </p>
          {error && <ErrorNotice>{error}</ErrorNotice>}
          <form className="form-stack" onSubmit={handleSubmit}>
            {!isLogin && (
              <label>
                Full name
                <input
                  name="name"
                  maxLength={50}
                  autoComplete="name"
                  value={formData.name}
                  onChange={change}
                  required
                />
              </label>
            )}
            <label>
              Email address
              <input
                name="email"
                maxLength={100}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={change}
                required
              />
            </label>
            <label>
              Password
              <span className="password-field">
                <input
                  name="password"
                  type={visible ? "text" : "password"}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  value={formData.password}
                  onChange={change}
                  required
                />
                <button
                  type="button"
                  onClick={() => setVisible(!visible)}
                  aria-label={visible ? "Hide password" : "Show password"}
                >
                  {visible ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            <button className="button primary-button" disabled={submitting}>
              {submitting
                ? "Please wait…"
                : isLogin
                  ? "Sign in"
                  : "Create account"}{" "}
              <span>→</span>
            </button>
          </form>
          <p className="auth-switch">
            {isLogin ? "New to SyncLoop?" : "Already have an account?"}{" "}
            <button
              onClick={() => {
                setError("");
                setParams(isLogin ? { mode: "register" } : {});
              }}
            >
              {isLogin ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
