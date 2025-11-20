# Trainer Orientation Deck

An interactive, presentation-style web experience built with Next.js and Tailwind CSS for onboarding new trainers. The deck highlights program pillars, success metrics, timelines, and action items in a format that can be projected or shared remotely.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to browse the deck and advance slides with arrow keys or spacebar.

## Scripts

- `npm run dev` – start the development server
- `npm run build` – create the production build
- `npm run start` – launch the production server
- `npm run lint` – lint source files

## Tech Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS for layout and theming
- Framer Motion for slide transitions
- Headless UI & Heroicons for interactive controls

## Deployment

Deploys seamlessly to Vercel. After building locally, run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0ebe6b06
```
