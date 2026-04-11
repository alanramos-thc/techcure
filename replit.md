# Workspace

## Overview

npm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: npm workspaces
- **Node.js version**: 24
- **Package manager**: npm (package-lock.json present)
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### TECH CURE – IT Solutions (`artifacts/tech-cure`)
- **Kind**: react-vite, served at `/`
- **Purpose**: Corporate landing page for TECH CURE IT Solutions
- **Stack**: React + Vite + Tailwind + framer-motion + shadcn/ui
- **Brand Colors**: Primary #1F3A5F (deep blue), Accent #00A8A8 (tech teal)
- **Sections**: Hero, Trust Highlights, Services (CCTV/Networks/Support/Sales), Portfolio, About, Contact, Footer
- **Features**: Sticky nav, hamburger mobile menu, scroll animations, floating WhatsApp button, toast contact form
- **Images**: `public/images/techcure-*.png` (AI-generated hero, CCTV, network, repair)

### Canvas / Mockup Sandbox (`artifacts/mockup-sandbox`)
- **Kind**: design (local prototyping only, not deployable)
- **Purpose**: UI prototyping sandbox for canvas iframe previews

### API Server (`artifacts/api-server`)
- **Kind**: api, served at `/api`
- **Purpose**: Shared Express 5 backend, currently minimal (health check only)

## Key Commands

- `npm run dev` — starts the TECH CURE website dev server
- `npm run dev -w @workspace/tech-cure` — same but explicit workspace filter
- `npm run build` — typecheck + build all packages
- `npm run typecheck` — full typecheck across all packages
- `npm install` — install dependencies and update package-lock.json
