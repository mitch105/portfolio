export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-xl">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">contact</p>
          <h2 className="text-3xl font-semibold text-gradient mb-4">Let&apos;s connect</h2>
          <p className="text-white/40 leading-relaxed mb-10">
            Whether it&apos;s a job opportunity, a project, or just to say hey — my inbox is open.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:mitch@email.com"
              className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-brand-400/30 hover:bg-white/[0.04] transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-500/10 border border-brand-400/20 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brand-400">
                  <path d="M2 4l6 4.5L14 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-white/60 group-hover:text-white transition-colors">email</p>
                <p className="text-xs text-white/30">mitch@email.com</p>
              </div>
              <span className="ml-auto text-white/20 group-hover:text-brand-400 transition-colors text-sm">↗</span>
            </a>

            <a
              href="https://github.com/mitch105"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-brand-400/30 hover:bg-white/[0.04] transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-white/50">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-white/60 group-hover:text-white transition-colors">github</p>
                <p className="text-xs text-white/30">github.com/mitch105</p>
              </div>
              <span className="ml-auto text-white/20 group-hover:text-brand-400 transition-colors text-sm">↗</span>
            </a>

            <a
              href="https://linkedin.com/in/mitchragbir"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-brand-400/30 hover:bg-white/[0.04] transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-blue-400">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-white/60 group-hover:text-white transition-colors">linkedin</p>
                <p className="text-xs text-white/30">linkedin.com/in/mitchragbir</p>
              </div>
              <span className="ml-auto text-white/20 group-hover:text-brand-400 transition-colors text-sm">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
