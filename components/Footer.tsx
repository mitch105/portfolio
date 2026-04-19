export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs font-mono text-white/20">
          mr<span className="text-brand-400">.</span>dev
        </span>
        <span className="text-xs text-white/20">
          &copy; {year} mitch ragbir — built with next.js &amp; tailwind
        </span>
      </div>
    </footer>
  )
}
