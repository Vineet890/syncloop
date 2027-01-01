import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Brand, ThemeButton, Avatar } from "../ui/Design";
import NotificationBell from "../ui/NotificationBell";

export default function GlobalHeader({
  isDarkMode,
  toggleDarkMode,
  isOnline,
  toggleSidebar,
  isSidebarOpen,
  leftSlot,
  activeWorkspace,
}) {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "{}"),
  );
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "pointerdown" && !menu.current?.contains(e.target))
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
  useEffect(() => {
    const refreshUser = () =>
      setUser(JSON.parse(localStorage.getItem("user") || "{}"));
    window.addEventListener("syncloop:profile", refreshUser);
    return () => window.removeEventListener("syncloop:profile", refreshUser);
  }, []);
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };
  return (
    <header className="app-header">
      <div className="header-left">
        {toggleSidebar && (
          <button
            className="icon-button"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            aria-expanded={isSidebarOpen}
          >
            ☰
          </button>
        )}
        {leftSlot}
        {!toggleSidebar && !leftSlot && <Brand />}
        {activeWorkspace && (
          <span className="header-workspace">{activeWorkspace.name}</span>
        )}
      </div>
      <div className="header-actions">
        {isOnline === false && <span className="offline-label">● Offline</span>}
        <NotificationBell />
        <ThemeButton isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        <div className="relative" ref={menu}>
          <button
            className="profile-trigger"
            aria-label={`${(user.name || "User").charAt(0).toUpperCase()} ${user.name?.split(" ")[0] || "Account"} account menu`}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Avatar name={user.name} />{" "}
            <span>{user.name?.split(" ")[0] || "Account"}</span>
            <svg
              aria-hidden="true"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="m3 4.5 3 3 3-3" />
            </svg>
          </button>
          {open && (
            <div className="profile-menu">
              <b>{user.name}</b>
              <small>{user.email}</small>
              <hr />
              <Link to="/settings" onClick={() => setOpen(false)}>
                Account settings
              </Link>
              <button onClick={logout}>Log out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
