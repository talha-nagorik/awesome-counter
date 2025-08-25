import { useState, useEffect, useRef } from "react";

import { useThemeContext } from "./contexts/theme-provider";

function App() {
  const { theme, toggleTheme } = useThemeContext();
  console.log("themeContext", theme, toggleTheme);


  const hadValidStoredAtMountRef = useRef(false);
  const isFirstEffectRef = useRef(true);

  const [count, setCount] = useState(() => {
    console.log("count");
    try {
      const storedValue = sessionStorage.getItem("count");
      console.log("storedValue", storedValue);
      if (storedValue !== null) {
        const parsed = Number(storedValue);
        const isValid = Number.isFinite(parsed);
        hadValidStoredAtMountRef.current = isValid;
        return isValid ? parsed : 0;
      }
    } catch {
      // Ignore sessionStorage errors and fall back to 0
    }
    hadValidStoredAtMountRef.current = false;
    return 0;
  });
  console.log("count", count);

  useEffect(() => {
    // Skip writing on initial render if a valid stored value existed.
    if (isFirstEffectRef.current) {
      isFirstEffectRef.current = false;
      if (!hadValidStoredAtMountRef.current) {
        console.log("initializing count in sessionStorage", count);
        sessionStorage.setItem("count", String(count));
      }
      return;
    }

    console.log("setting count", count);
    sessionStorage.setItem("count", String(count));
  }, [count]);

  const handleIncrement = () => {
    setCount((previous) => previous + 1);
  };

  const handleDecrement = () => {
    setCount((previous) => previous - 1);
  };

  if (theme === "dark") {
    console.log("setting dark");
  } else {
    console.log("setting light");
  }

  return (
    <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Theme toggle button */}
      <div className="absolute top-6 right-6 z-20">
        <button
          aria-label="toggle theme"
          className="group relative w-14 h-14 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 active:scale-95 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 dark:from-orange-400 dark:to-yellow-300 dark:hover:from-orange-300 dark:hover:to-yellow-200"
          onClick={toggleTheme}
        >
          <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
            <span className="dark:hidden">🌙</span>
            <span className="hidden dark:inline">☀️</span>
          </span>
        </button>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 dark:bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-purple-300 dark:bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text mb-8 animate-pulse bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200">
          ✨ Awesome Counter ✨
        </h1>

        <div className="backdrop-blur-lg rounded-3xl p-8 md:p-12 transition-all duration-500 bg-white/80 border border-blue-200/60 shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl">
          {/* Counter display */}
          <div className="mb-8">
            <div className="text-8xl md:text-9xl font-black mb-4 drop-shadow-lg transition-colors duration-500 text-gray-900 dark:text-orange-100">
              {count}
            </div>
            <div className="text-xl font-medium tracking-wide transition-colors duration-500 text-blue-700 dark:text-yellow-300">
              Current Count
            </div>
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <button
              aria-label="decrement"
              onClick={handleDecrement}
              className="group relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-400 hover:to-pink-400 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 active:scale-95"
            >
              <span className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-200">
                −
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
            </button>

            <div className="w-px h-12 bg-gradient-to-b from-transparent to-transparent transition-colors duration-500 via-blue-400/60 dark:via-orange-400/60"></div>

            <button
              aria-label="increment"
              onClick={handleIncrement}
              className="group relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 active:scale-95"
            >
              <span className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-200">
                +
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
            </button>
          </div>

          {/* Status indicator */}
          <div className="text-sm font-medium tracking-wide transition-colors duration-500 text-blue-600 dark:text-orange-200">
            🚀 Built with{" "}
            <span className="text-indigo-700 dark:text-yellow-300">
              Vite + React
            </span>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 dark:bg-orange-400 rounded-full animate-ping"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-indigo-500 dark:bg-yellow-400 rounded-full animate-ping animation-delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-500 dark:bg-red-400 rounded-full animate-ping animation-delay-2000"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
