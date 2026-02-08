"use client";

import { useState } from "react";

export default function ChatInput() {
  const [text, setText] = useState("");
  return (
    <div className="max-w-4xl mx-auto w-full pb-10 px-8">
      <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-xl shadow-slate-200/20 dark:shadow-none">
        <textarea
          className="w-full bg-transparent border-none focus:ring-0 resize-none text-slate-900 dark:text-white placeholder-slate-400 py-2 px-4 h-20"
          placeholder="Ask me anything..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center justify-between mt-2 pt-4 border-t border-slate-50 dark:border-slate-800/50">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 transition-colors">
              Select Source
              <span className="material-symbols-outlined text-sm">
                keyboard_arrow_down
              </span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent transition-colors">
              <span className="material-symbols-outlined">link</span>
              Attach
            </button>
            <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent transition-colors">
              <span className="material-symbols-outlined">mic</span>
              Voice
            </button>
            <button className="bg-primary text-white flex items-center gap-2 px-6 py-2 rounded-full hover:opacity-90 transition-opacity">
              <span className="text-sm font-semibold">Send</span>
              <span className="material-symbols-outlined text-sm">north</span>
            </button>
          </div>
        </div>
      </div>
      <p className="text-[11px] text-center text-slate-400 mt-6">
        Centra may display inaccurate info, so please double check the response.{" "}
        <a
          className="underline hover:text-slate-600 dark:hover:text-slate-300"
          href="#"
        >
          Your Privacy & Orbita GPT
        </a>
      </p>
    </div>
  );
}
