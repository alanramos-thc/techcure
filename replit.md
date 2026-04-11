# TECH CURE – IT Solutions

## Project Structure

This is a standard Vite + React application. No workspace/monorepo — everything is at the root.

```
/
├── src/                  # React source code
│   ├── pages/Home.tsx    # Main landing page (all sections)
│   ├── components/ui/    # shadcn/ui components
│   ├── hooks/            # React hooks
│   ├── lib/utils.ts      # Utility functions
│   ├── App.tsx           # App shell with router
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles + Tailwind theme
├── public/
│   ├── images/           # AI-generated brand images (hero, CCTV, network, repair)
│   └── favicon.svg
├── index.html            # HTML entry point
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── components.json       # shadcn/ui config
└── package.json          # Dependencies and scripts
```

## Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4 + tw-animate-css
- **Components**: shadcn/ui (New York style)
- **Animations**: Framer Motion
- **Routing**: Wouter
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## Brand

- **Primary**: `#1F3A5F` (deep navy blue)
- **Accent**: `#00A8A8` (tech teal)
- **Background**: `#F4F6F8`
- **Text**: `#2B2B2B`

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build
```

## Sections

Hero → Trust Highlights → Services (CCTV / Networks / Support / Equipment) → Portfolio → About → Contact Form → Footer
