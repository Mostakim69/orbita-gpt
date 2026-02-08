export default function WelcomeSection() {
  return (
    <section className="flex-1 px-8 py-12 flex flex-col items-center bg-white dark:bg-slate-950 overflow-auto">
      <div className="max-w-4xl w-full text-center mb-12">
        <div className="w-16 h-16 mx-auto mb-6 relative">
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-20"></div>
          <div className="relative w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center shadow-inner">
            <span className="material-symbols-outlined text-white text-3xl">
              face
            </span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
          Hi, there <span>👋</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Tell us what you need, and we'll handle the rest.
        </p>
      </div>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-primary text-white p-6 rounded-2xl flex flex-col justify-between group cursor-pointer hover:scale-[1.02] transition-transform">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-700">
                  <img alt="Avatar" src="/profile.jpg" />
                </div>
                <span className="text-xs font-medium text-slate-300">
                  Sam Lee
                </span>
              </div>
              <span className="bg-accent/20 text-accent text-[10px] px-2 py-1 rounded font-bold">
                Data Assistant
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Designed to help manage sales processes and maximize customer
              engagement.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl cursor-pointer hover:border-accent/50 transition-colors">
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-sm">
                description
              </span>
              Answer RFP documentation
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-sm">
                analytics
              </span>
              Conduct a competitor analysis
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-sm">
                feedback
              </span>
              Provide feedback on communication
            </li>
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wide">
            <span>Tasks</span>
            <span className="text-accent hover:underline">View All</span>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl relative cursor-pointer group">
          <button className="absolute top-4 right-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed pr-6 mb-8">
            "What are the key benefits of Product 1 that I should highlight to
            potential clients?"
          </p>
          <span className="text-xs text-slate-400 italic">
            Suggested prompt
          </span>
        </div>
      </div>

      <div className="max-w-4xl w-full flex flex-wrap justify-center gap-3 mb-12">
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-accent hover:text-accent transition-all">
          <span className="material-symbols-outlined text-lg text-rose-400">
            calendar_today
          </span>
          Connect Calendar
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-accent hover:text-accent transition-all">
          <span className="material-symbols-outlined text-lg text-blue-400">
            check_circle
          </span>
          Demo Task
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-accent hover:text-accent transition-all">
          <span className="material-symbols-outlined text-lg text-orange-400">
            extension
          </span>
          Browse Integrations
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-accent hover:text-accent transition-all">
          <span className="material-symbols-outlined text-lg text-teal-400">
            sticky_note_2
          </span>
          Shared in Notes
        </button>
      </div>

      <div className="max-w-4xl mx-auto w-full pb-10 px-8">
        <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-xl shadow-slate-200/20 dark:shadow-none">
          <textarea
            className="w-full bg-transparent border-none focus:ring-0 resize-none text-slate-900 dark:text-white placeholder-slate-400 py-2 px-4 h-20"
            placeholder="Ask me anything..."
          ></textarea>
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
          Centra may display inaccurate info, so please double check the
          response.{" "}
          <a
            className="underline hover:text-slate-600 dark:hover:text-slate-300"
            href="#"
          >
            Your Privacy & Orbita GPT
          </a>
        </p>
      </div>
    </section>
  );
}
