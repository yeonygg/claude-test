# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server (Turbopack) at localhost:3000
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 full-stack app using the App Router with TypeScript, Tailwind CSS 4, and React 19.

- `src/app/` - App Router pages and layouts. Each `page.tsx` is a route, `layout.tsx` wraps child routes.
- `public/` - Static assets served at root path
- Path alias: `@/*` maps to `src/*`
- Styling: Tailwind CSS via PostCSS (configured in `postcss.config.mjs`)
- Fonts: Uses `next/font` with Geist font family

## Design System

Design tokens are defined as CSS variables in `src/app/globals.css` and exposed to Tailwind via `@theme inline`.

### Colors (Tailwind class usage)
- `primary` / `primary-hover` - Green accent `#30C59B` for buttons, active tabs, links, FABs
- `primary-foreground` - White text on primary backgrounds
- `foreground` - Main text color (dark charcoal)
- `muted` / `muted-foreground` - Secondary/label text (gray)
- `border` / `input` - Light gray for borders and input backgrounds
- `destructive` / `destructive-light` - Red for negative trends, remove actions
- `success` / `success-light` - Green for positive trends
- `chart-blue`, `chart-red`, `chart-green` - Data visualization series colors
- `sidebar-bg`, `sidebar-border`, `card-bg`, `card-border` - Layout surface colors

### UI Patterns
- Buttons: Filled green (primary actions), outline (secondary like "Deck"), pill-shaped
- Tabs: Outline style with green text/border for active state
- Inputs: Light gray background, rounded, with optional search icon
- Chips/tags: Rounded with close (x) button, can include trend indicators
- Sidebar: Collapsible, white background, list items with subtle hover
- Cards: White background, light border, subtle rounding
- FAB: Green circle with icon, bottom-right positioned
