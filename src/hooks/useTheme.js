import { useState, useEffect, useDebugValue } from "react";

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (!storedTheme) return "light";

    if (storedTheme === "light" || storedTheme === "dark") return storedTheme;

    localStorage.setItem("theme", "light");
    return "light";
  });
  const toggleTheme = () => {
    console.log("toggleTheme", theme);
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useDebugValue(theme, (theme) => {
    return theme === "light" ? "☀️" : "🌙";
  });

  return { theme, toggleTheme };
};
