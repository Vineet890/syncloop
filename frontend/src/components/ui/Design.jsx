import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SunIcon, MoonIcon } from "./Icons";

export function Brand({ to = "/" }) {
  return (
    <Link className="brand" to={to}>
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M16 16c-3.5-4.5-5.8-6.5-9-6.5a6.5 6.5 0 1 0 0 13c3.2 0 5.5-2 9-6.5Zm0 0c3.5 4.5 5.8 6.5 9 6.5a6.5 6.5 0 1 0 0-13c-3.2 0-5.5 2-9 6.5Z"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>SyncLoop</span>
    </Link>
  );
}

export function ThemeButton({ isDarkMode, toggleDarkMode }) {
  const label = isDarkMode ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={toggleDarkMode}
    >
      {isDarkMode ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="empty-state">
      <span className="empty-symbol" aria-hidden="true">
        ◎
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  );
}

export function Status({ status }) {
  return (
    <span className={"status " + (status === "Open" ? "status-open" : "")}>
      <i />
      {status}
    </span>
  );
}

export function Avatar({ name = "User" }) {
  return (
    <span className="avatar" aria-hidden="true">
      {(name || "User").trim().charAt(0).toUpperCase() || "U"}
    </span>
  );
}

export function ErrorNotice({ children, retry }) {
  return (
    <div role="alert" className="error-notice">
      {children}
      {retry && (
        <button className="button secondary-button" onClick={retry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function Dialog({ children, title, onClose, busy = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previouslyFocused = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      previouslyFocused?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="panel dialog-panel native-dialog"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
