# Module 02 - UI Composition with shadcn/ui + lucide-react

## What You Will Learn

- How to build reusable UI primitives (Button, Card).
- How to use `class-variance-authority` for component variants.
- How to integrate icons with `lucide-react`.

## How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Key Files

- `components/ui/button.tsx`: reusable Button component.
- `components/ui/card.tsx`: simple Card container.
- `lib/utils.ts`: `cn()` helper for class merging.
- `app/page.tsx`: example usage of shadcn/ui components.

## Knowledge Points + Official References

- **shadcn/ui**: https://ui.shadcn.com/docs
- **lucide-react**: https://lucide.dev/guide/packages/lucide-react
- **class-variance-authority**: https://cva.style/docs
- **Tailwind Merge**: https://github.com/dcastil/tailwind-merge
- **Next.js App Router**: https://nextjs.org/docs/app

## Homework (Transferable Skills)

- Add a new variant to the Button (e.g., `destructive`).
- Create a `Badge` component with `class-variance-authority`.
- Replace icon colors using Tailwind utilities.
