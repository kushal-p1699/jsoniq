# JSONiq

A fast, minimal, browser-based JSON formatter, validator, and minifier.

All JSON processing runs locally in your browser using native JavaScript JSON APIs — your data is never uploaded, logged, or stored in cookies or `localStorage`.

## Features

- **Format / Beautify** JSON with 2 spaces, 4 spaces, or tabs
- **Validate** JSON with exact line and column error reporting, common-mistake hints, inline lint markers, and one-click jumping to errors
- **Minify** JSON to a single line
- **CodeMirror 6 editor** with syntax highlighting, line numbers, code folding, bracket matching, and find/replace (`Ctrl/Cmd + F`)
- **Responsive layout** optimized so the editor receives the majority of screen space on desktop, tablet, and mobile
- **Light, dark, and system themes** with soft neutral contrast and readable syntax palettes
- **Keyboard shortcuts** with platform-aware hints (`?` outside the editor to open the reference dialog)
- **SEO-ready** with semantic HTML, metadata, Open Graph image, `sitemap.xml`, `robots.txt`, and structured data (`WebApplication` + `FAQPage`)

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router) & TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (minimal subset: `button`, `dialog`, `dropdown-menu`, `select`, `tooltip`, `sonner`)
- [CodeMirror 6](https://codemirror.net/)
- `next-themes` & `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

```bash
npm test         # Run unit tests for the JSON engine
npm run lint     # Run ESLint
npm run build    # Build production bundle
npm start        # Serve production build
```

## Deployment (Vercel)

1. Import this repository into Vercel (zero extra configuration required).
2. Set the optional environment variable `NEXT_PUBLIC_SITE_URL` to your production domain (defaults to `https://jsoniq.vercel.app`) so canonical links, `sitemap.xml`, `robots.txt`, and Open Graph metadata point to the live domain.
3. Deploy.

## Privacy

JSONiq performs zero network requests with your JSON input and persists only your selected theme preference in `localStorage`.
