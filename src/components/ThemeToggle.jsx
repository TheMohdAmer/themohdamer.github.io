import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="
        focus-ring w-11 h-6
        flex items-center
        bg-slate-200 dark:bg-zinc-700
        rounded-full p-1
        cursor-pointer
        transition-all duration-300
        active:scale-95
      "
    >
      <div
        className={`
          w-4 h-4
          flex items-center justify-center
          bg-white dark:bg-black
          rounded-full shadow-md
          transform transition-all duration-300 ease-in-out
          ${dark ? "translate-x-5" : "translate-x-0"}
        `}
      >
        <span aria-hidden="true" className={dark ? "text-sky-300" : "text-amber-500"}>
          {dark ? <FiMoon size={11} /> : <FiSun size={12} />}
        </span>
      </div>
    </button>
  );
}
