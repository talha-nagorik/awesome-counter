import { Link, useLocation } from "react-router";

import { useThemeContext } from "../contexts/theme-provider";

export default function Navigation() {
  const { toggleTheme } = useThemeContext();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-blue-200/60 dark:border-orange-400/30">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200 hover:scale-105 transition-transform duration-200"
          >
            ✨ Awesome App
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive("/")
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-orange-300 hover:bg-blue-50 dark:hover:bg-gray-800"
              }`}
            >
              🏠 Home
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive("/about")
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-orange-300 hover:bg-blue-50 dark:hover:bg-gray-800"
              }`}
            >
              ℹ️ About
            </Link>
          </div>

          {/* Theme Toggle */}
          <button
            aria-label="toggle theme"
            className="group relative w-12 h-12 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 active:scale-95 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 dark:from-orange-400 dark:to-yellow-300 dark:hover:from-orange-300 dark:hover:to-yellow-200"
            onClick={toggleTheme}
          >
            <span className="text-xl group-hover:scale-110 transition-transform duration-200">
              <span className="dark:hidden">🌙</span>
              <span className="hidden dark:inline">☀️</span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
