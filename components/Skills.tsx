const skillGroups = [
  {
    label: 'Languages',
    skills: ['C#', 'TypeScript', 'JavaScript', 'Python', 'T-SQL'],
  },
  {
    label: 'Frameworks & Runtimes',
    skills: ['ASP.NET MVC', 'ASP.NET Core', 'Next.js', 'React', 'Node.js', 'OWIN / Topshelf'],
  },
  {
    label: 'Data & Infrastructure',
    skills: ['SQL Server', 'SSMS', 'IIS', 'Windows Services', 'REST APIs', 'SignalR'],
  },
  {
    label: 'Tooling',
    skills: ['Visual Studio 2022', 'VS Code', 'Git', 'GitHub', 'Postman', 'SSDT'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">skills</p>
          <h2 className="text-3xl font-semibold text-gradient">What I work with</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div key={group.label} className="p-5 rounded-xl border border-white/5 bg-white/[0.02]">
              <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1.5 rounded-lg bg-white/5 text-white/60 border border-white/5 hover:border-brand-400/30 hover:text-white transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
