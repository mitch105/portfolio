export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">about</p>
          <h2 className="text-3xl font-semibold text-gradient">A bit about me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-white/50 text-base leading-relaxed">
            <p>
              I&apos;m a software engineer based in New York with a focus on full-stack .NET development.
              I&apos;ve spent the last several years building internal production systems — the kind of
              software that factory floors and operations teams depend on every day.
            </p>
            <p>
              Outside of work I enjoy building things for fun — from fantasy basketball data tools
              to family apps that actually get used. I like problems where the solution has to be
              reliable, not just clever.
            </p>
            <p>
              I&apos;m currently looking for my next role as a software engineer where I can contribute
              to a solid engineering team and keep growing.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { label: 'based in', value: 'New York, NY' },
              { label: 'focus', value: 'Full-stack .NET / Web' },
              { label: 'experience', value: '5+ years' },
              { label: 'education', value: 'Computer Science' },
              { label: 'availability', value: 'Open to opportunities' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-center py-3 border-b border-white/5"
              >
                <span className="text-sm text-white/30">{item.label}</span>
                <span className="text-sm text-white/70">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
