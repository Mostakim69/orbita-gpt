"use client";

export default function SidebarIcons() {
  return (
    <aside className="w-16 flex flex-col items-center py-6 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
      <div className="mb-8">
        <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="material-symbols-outlined text-white">bolt</span>
        </div>
      </div>

      <nav className="flex flex-col gap-6 items-center">
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">chat_bubble</span>
        </button>
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">headphones</span>
        </button>
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">folder</span>
        </button>
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">grid_view</span>
        </button>
        <button className="p-2 text-slate-400 hover:text-accent transition-colors relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">group</span>
        </button>
      </nav>

      <div className="mt-auto flex flex-col gap-6 items-center">
        <button className="p-2 text-slate-400 hover:text-accent transition-colors">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
          <img alt="User" src="/profile.jpg" />
        </div>
      </div>
    </aside>
  );
}
