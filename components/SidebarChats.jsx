"use client";

export default function SidebarChats() {
  return (
    <aside className="w-72 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Chat</h2>
          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="material-symbols-outlined text-xl">search</span>
          </button>
        </div>
        <button className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-xl font-medium hover:opacity-90 transition-opacity mb-8">
          <span className="material-symbols-outlined text-lg">add</span>
          <span>New Chat</span>
        </button>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              <span>Saved</span>
              <button className="material-symbols-outlined text-sm">
                more_horiz
              </button>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 cursor-pointer group transition-colors">
                <div className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined text-sm">
                    cycle
                  </span>
                </div>
                <span className="text-sm font-medium">ChatAI</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 cursor-pointer group transition-colors">
                <div className="w-6 h-6 rounded bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600">
                  <span className="material-symbols-outlined text-sm">
                    image
                  </span>
                </div>
                <span className="text-sm font-medium">Image of sun</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 cursor-pointer group transition-colors">
                <div className="w-6 h-6 rounded bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                  <span className="material-symbols-outlined text-sm">
                    monitoring
                  </span>
                </div>
                <span className="text-sm font-medium">Data Analyst</span>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Today
            </div>
            <ul className="space-y-1">
              <li className="p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                How can I improve my time managemen...
              </li>
              <li className="p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                What's the best way to learn a new skill...
              </li>
              <li className="p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                How do I start investing in stocks...
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-auto p-4">
        <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl">
          <button className="w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white py-2 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </aside>
  );
}
