export default function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-slate-100 dark:border-slate-800/50 bg-white dark:bg-slate-950">
      <div className="flex items-center gap-2">
        <h1 className="font-semibold text-slate-900 dark:text-white">
          Orbita GPT
        </h1>
        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 rounded">
          PLUS
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
          <span className="material-symbols-outlined text-lg">settings</span>
          Configuration
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
          <span className="material-symbols-outlined text-lg">ios_share</span>
          Share
        </button>
        <button className="flex items-center gap-2 px-4 py-1.5 bg-primary text-white text-sm font-medium rounded-full hover:opacity-90 transition-opacity">
          New Chat
          <span className="material-symbols-outlined text-sm">
            auto_awesome
          </span>
        </button>
      </div>
    </header>
  );
}
