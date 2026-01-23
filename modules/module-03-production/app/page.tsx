import { Activity, ArrowUpRight, Server } from "lucide-react";

import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { kpis, releaseNotes } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Module 03
        </p>
        <h1 className="text-4xl font-bold text-foreground">
          Production-Ready Next.js Patterns
        </h1>
        <p className="text-base text-muted-foreground">
          A practical dashboard-style layout that demonstrates component reuse,
          API routes, and maintainable data organization.
        </p>
      </header>

      <section className="space-y-4">
        <SectionHeader
          title="Service Overview"
          subtitle="Key performance indicators generated on the server."
          action={
            <Button variant="outline">
              View Details
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {kpis.map((item) => (
            <Card key={item.label} className="space-y-2">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="text-3xl font-semibold text-foreground">{item.value}</p>
              <p className="text-sm text-emerald-600">{item.change}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="space-y-4">
          <SectionHeader
            title="Release Notes"
            subtitle="Keep stakeholders aligned with recent improvements."
          />
          <ul className="space-y-4">
            {releaseNotes.map((note) => (
              <li key={note.title} className="space-y-1">
                <p className="font-medium text-foreground">{note.title}</p>
                <p className="text-sm text-muted-foreground">{note.description}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="Operational Checklist"
            subtitle="What to verify before shipping."
          />
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <span>Performance monitoring is enabled.</span>
            </div>
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-primary" />
              <span>Health check endpoint is live.</span>
            </div>
          </div>
          <Button>Publish Release</Button>
        </Card>
      </section>
    </main>
  );
}
