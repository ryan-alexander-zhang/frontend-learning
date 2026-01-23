# Module 03 - Production-Ready Patterns

## What You Will Learn

- How to organize data in `lib/` for server components.
- How to structure reusable layout pieces (e.g., `SectionHeader`).
- How to create a simple API route for monitoring.

## How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and visit `http://localhost:3000/api/health`.

## Key Files

- `app/page.tsx`: dashboard-style layout using reusable components.
- `components/section-header.tsx`: shared header UI pattern.
- `lib/data.ts`: mock data layer (replace with real API/database).
- `app/api/health/route.ts`: simple API route for health checks.

## Knowledge Points + Official References

- **Next.js Route Handlers**: https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- **Next.js Data Fetching**: https://nextjs.org/docs/app/building-your-application/data-fetching
- **Next.js App Router**: https://nextjs.org/docs/app
- **shadcn/ui**: https://ui.shadcn.com/docs
- **lucide-react**: https://lucide.dev/guide/packages/lucide-react

## Homework (Transferable Skills)

- Replace `lib/data.ts` with data from a real API.
- Add another API route (e.g., `/api/releases`).
- Implement client-side interactivity in a new component.
