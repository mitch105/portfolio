export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-grid overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-32">
        <div className="fade-up delay-1 inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-white/50">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          open to connect — new york
        </div>

        <h1 className="fade-up delay-2 text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-6">
          <span className="text-gradient">Software engineer</span>
          <br />
          <span className="text-white/20">who ships</span>{' '}
          <span className="text-gradient-brand">real things.</span>
        </h1>

        <p className="fade-up delay-3 text-lg text-white/40 max-w-xl leading-relaxed mb-10">
          Full-stack .NET developer with experience building production manufacturing systems,
          real-time APIs, and data-driven apps. I care about code that actually works.
        </p>

        <div className="fade-up delay-4 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition-colors"
          >
            view projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-white/10 hover:border-white/20 text-white/70 hover:text-white text-sm font-medium transition-all"
          >
            get in touch
          </a>
        </div>

        <div className="fade-up delay-5 mt-20 flex flex-wrap gap-x-8 gap-y-3">
          {[
            { label: 'years experience', value: '5+' },
            { label: 'production systems', value: '3' },
            { label: 'projects shipped', value: '10+' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-semibold text-white">{stat.value}</div>
              <div className="text-xs text-white/30 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
