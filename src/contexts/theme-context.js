import { createContext } from "react";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {
    console.log("I was supposed to toggle the theme");
  },
});
