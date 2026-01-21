import { CheckCircle2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Module 02
        </p>
        <h1 className="text-4xl font-bold text-slate-900">
          UI Composition with shadcn/ui + lucide-react
        </h1>
        <p className="text-base text-slate-600">
          This module introduces reusable UI primitives. You can scale design
          consistency without repeating CSS in every component.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-slate-900" />
            <h2 className="text-lg font-semibold">Why component libraries?</h2>
          </div>
          <p className="mt-3 text-slate-600">
            UI primitives save time. You focus on product logic instead of
            rebuilding buttons, cards, and layout pieces from scratch.
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-semibold">Consistent interactions</h2>
          </div>
          <p className="mt-3 text-slate-600">
            You get predictable hover, focus, and disabled states built in.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button>Primary Action</Button>
            <Button variant="outline">Secondary</Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
