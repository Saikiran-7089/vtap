import { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

export const API_URL = "http://localhost:8000/api";

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("vtop_companion_token"));
  const [username, setUsername] = useState<string | null>(localStorage.getItem("vtop_companion_username"));
  const [theme, setTheme] = useState<string>(localStorage.getItem("vtop_companion_theme") || "dark");

  useEffect(() => {
    // Sync dark mode class
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("vtop_companion_theme", theme);
  }, [theme]);

  const handleLoginSuccess = (newToken: string, user: string) => {
    localStorage.setItem("vtop_companion_token", newToken);
    localStorage.setItem("vtop_companion_username", user);
    setToken(newToken);
    setUsername(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("vtop_companion_token");
    localStorage.removeItem("vtop_companion_username");
    setToken(null);
    setUsername(null);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-slate-55 bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar / Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-200/50 dark:border-slate-800/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-vtop flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            V
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              VTOP Companion
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-widest uppercase">
              VIT-AP Student Portal
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-200 text-slate-600 dark:text-slate-350"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Logout Button */}
          {token && (
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-semibold border border-red-500/20 dark:border-red-500/10 transition-all duration-200"
            >
              <span>Logout</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:px-6 md:py-12">
        {token ? (
          <Dashboard token={token} username={username || ""} onLogout={handleLogout} toggleTheme={toggleTheme} theme={theme} />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
      </main>
    </div>
  );
}

export default App;
