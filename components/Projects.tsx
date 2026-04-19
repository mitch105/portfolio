const projects = [
  {
    title: 'Fantasy Basketball Optimizer',
    description:
      'Data-driven Yahoo Fantasy points league tool. Pulls live player stats, analyzes weekly schedules, and surfaces optimal lineup decisions based on custom scoring logic.',
    tags: ['Python', 'Yahoo API', 'Data Analysis', 'Statistics'],
    status: 'live',
    accent: '#818cf8',
    accentBg: 'rgba(129,140,248,0.08)',
    github: 'https://github.com/mitch105',
    demo: null,
    icon: '◈',
  },
  {
    title: 'ScheduleManager',
    description:
      'Multi-user family appointment and medication management app. Features role-based access, pharmacy tracking, audit logging, and a clean calendar-style interface.',
    tags: ['ASP.NET Core 9', 'C#', 'SQL Server', 'MVC', 'IIS'],
    status: 'live',
    accent: '#34d399',
    accentBg: 'rgba(52,211,153,0.08)',
    github: 'https://github.com/mitch105',
    demo: null,
    icon: '◉',
  },
  {
    title: 'Label Printing API Service',
    description:
      'Windows service exposing a REST API for ZPL thermal label generation. Includes real-time printer health monitoring over SignalR, OWIN/Topshelf self-hosting, and a barcode UDI parser.',
    tags: ['C#', 'REST API', 'SignalR', 'OWIN', 'Topshelf', 'ZPL'],
    status: 'in progress',
    accent: '#fb923c',
    accentBg: 'rgba(251,146,60,0.08)',
    github: 'https://github.com/mitch105',
    demo: null,
    icon: '◎',
  },
]

function StatusBadge({ status }: { status: string }) {
  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <span className="w-1 h-1 rounded-full bg-emerald-400" />
        live
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
      <span className="w-1 h-1 rounded-full bg-amber-400" />
      {status}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">projects</p>
          <h2 className="text-3xl font-semibold text-gradient">Things I&apos;ve built</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-hover group flex flex-col p-6 rounded-xl border border-white/5 bg-white/[0.02]"
              style={{ '--accent': project.accent } as React.CSSProperties}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-2xl w-10 h-10 flex items-center justify-center rounded-lg"
                  style={{ color: project.accent, background: project.accentBg }}
                >
                  {project.icon}
                </span>
                <StatusBadge status={project.status} />
              </div>

              <h3 className="text-base font-medium text-white mb-2">{project.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-5 flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/40 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/40 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                  </svg>
                  github
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/40 hover:text-white transition-colors flex items-center gap-1"
                  >
                    live demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
