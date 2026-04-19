# mitch ragbir — developer portfolio

Personal portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Hosting**: Vercel
- **Fonts**: Geist Sans / Geist Mono

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx        # Home page (composes all sections)
│   └── globals.css     # Global styles, Tailwind directives
├── components/
│   ├── Navbar.tsx      # Fixed nav with scroll detection
│   ├── Hero.tsx        # Landing section
│   ├── Projects.tsx    # Project cards
│   ├── Skills.tsx      # Skills grid
│   ├── About.tsx       # About + quick facts
│   ├── Contact.tsx     # Contact links
│   └── Footer.tsx      # Footer
└── public/
    └── resume.pdf      # (add your resume here)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Deployment

Deployed automatically via Vercel on push to `main`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Customization

- Update project data in `components/Projects.tsx`
- Update skills in `components/Skills.tsx`
- Update personal info in `components/About.tsx` and `components/Contact.tsx`
- Add your resume PDF to `public/resume.pdf`
- Update email/LinkedIn/GitHub links throughout components
