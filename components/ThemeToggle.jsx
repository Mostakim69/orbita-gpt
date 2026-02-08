"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (dark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [dark]);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-lg z-50 hover:scale-110 transition-transform"
      aria-label="Toggle theme"
    >
      <span className="material-symbols-outlined text-slate-700 dark:text-slate-200">
        {dark ? "light_mode" : "dark_mode"}
      </span>
    </button>
  );
}
