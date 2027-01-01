import { useState, useEffect, lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useParams,
} from "react-router-dom";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const MeetingView = lazy(() => import("./pages/MeetingView"));
import LoginView from "./pages/LoginView";
import TeamView from "./pages/TeamView";
import SettingsView from "./pages/SettingsView";
import LandingView from "./pages/LandingView";
import HomeView from "./pages/HomeView";
import ProtectedLayout from "./components/layout/ProtectedLayout";
import "./index.css";

function CurrentMeeting() {
  const { id } = useParams();
  return <MeetingView key={id} />;
}

function App() {
  const isAuthenticated = !!localStorage.getItem("token");
  const [activeWorkspace, setActiveWorkspace] = useState(null);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    if (stored !== null) return stored === "true";
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    localStorage.setItem("darkMode", String(!isDarkMode));
    setIsDarkMode(!isDarkMode);
  };

  return (
    <Router>
      <Suspense
        fallback={
          <div className="page">
            <div role="status" className="busy-state">
              Loading…
            </div>
          </div>
        }
      >
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" />
              ) : (
                <LoginView
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                />
              )
            }
          />

          <Route
            path="/"
            element={
              isAuthenticated ? (
                <ProtectedLayout
                  activeWorkspace={activeWorkspace}
                  setActiveWorkspace={setActiveWorkspace}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <HomeView
                    activeWorkspace={activeWorkspace}
                    setActiveWorkspace={setActiveWorkspace}
                  />
                </ProtectedLayout>
              ) : (
                <LandingView
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <ProtectedLayout
                  activeWorkspace={activeWorkspace}
                  setActiveWorkspace={setActiveWorkspace}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <Dashboard
                    activeWorkspace={activeWorkspace}
                    setActiveWorkspace={setActiveWorkspace}
                  />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/team"
            element={
              isAuthenticated ? (
                <ProtectedLayout
                  activeWorkspace={activeWorkspace}
                  setActiveWorkspace={setActiveWorkspace}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <TeamView
                    activeWorkspace={activeWorkspace}
                    setActiveWorkspace={setActiveWorkspace}
                  />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/settings"
            element={
              isAuthenticated ? (
                <ProtectedLayout
                  activeWorkspace={activeWorkspace}
                  setActiveWorkspace={setActiveWorkspace}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <SettingsView
                    isDarkMode={isDarkMode}
                    toggleDarkMode={toggleDarkMode}
                  />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/meetings/:id"
            element={
              isAuthenticated ? (
                <ProtectedLayout
                  activeWorkspace={activeWorkspace}
                  setActiveWorkspace={setActiveWorkspace}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <CurrentMeeting />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
