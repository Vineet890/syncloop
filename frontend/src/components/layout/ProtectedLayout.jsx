import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import GlobalHeader from "./GlobalHeader";

export default function ProtectedLayout({
  children,
  activeWorkspace,
  setActiveWorkspace,
  isDarkMode,
  toggleDarkMode,
}) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 800px)").matches,
  );
  const location = useLocation();
  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 800px)");
    const update = () => {
      setIsMobile(query.matches);
      if (!query.matches) setMobileOpen(false);
    };
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const toggle = () =>
    isMobile ? setMobileOpen((v) => !v) : setDesktopOpen((v) => !v);
  return (
    <div className={"app-shell " + (desktopOpen ? "" : "sidebar-collapsed")}>
      <aside
        className={"app-sidebar " + (mobileOpen ? "drawer-open" : "")}
        inert={isMobile ? !mobileOpen : !desktopOpen}
      >
        <Sidebar
          activeWorkspace={activeWorkspace}
          setActiveWorkspace={setActiveWorkspace}
          onNavigate={() => setMobileOpen(false)}
        />
      </aside>
      {mobileOpen && (
        <button
          className="drawer-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="app-content">
        <GlobalHeader
          activeWorkspace={activeWorkspace}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          isOnline={isOnline}
          toggleSidebar={toggle}
          isSidebarOpen={isMobile ? mobileOpen : desktopOpen}
        />
        <main key={location.pathname} className="app-main">
          {children}
        </main>
      </div>
    </div>
  );
}
