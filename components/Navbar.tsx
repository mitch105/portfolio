'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-sm font-mono text-white/60 hover:text-white transition-colors">
          mr<span className="text-brand-400">.</span>dev
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['projects', 'skills', 'about', 'contact'].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className="text-sm text-white/50 hover:text-white transition-colors"
            >
              {section}
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm px-4 py-1.5 rounded-md border border-white/10 text-white/70 hover:border-brand-400/50 hover:text-white transition-all"
        >
          resume
        </a>
      </div>
    </nav>
  )
}
