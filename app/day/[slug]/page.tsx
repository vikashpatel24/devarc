import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Clock, Flame, Repeat, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExerciseCard } from "@/components/exercise-card";
import { days, exercises, getDayBySlug } from "@/lib/workout-data";

export async function generateStaticParams() {
  return days.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const day = getDayBySlug(slug);
  if (!day) return {};
  const title = `${day.name} - ${day.focus}`;
  const description = day.blurb;
  return {
    title,
    description,
    alternates: { canonical: `/day/${day.slug}` },
    openGraph: {
      title: `${title} · DevArc`,
      description,
      url: `/day/${day.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · DevArc`,
      description,
    },
  };
}

const intensityVariant = {
  Light: "info",
  Moderate: "warning",
  Hard: "danger",
  Rest: "muted",
} as const;

export default async function DayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const day = getDayBySlug(slug);
  if (!day) notFound();

  const index = days.findIndex((d) => d.slug === day.slug);
  const prev = days[(index - 1 + days.length) % days.length];
  const next = days[(index + 1) % days.length];

  return (
    <>
      {/* HEADER */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
        <div className="container relative pt-10 pb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to week
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-5xl leading-none">{day.emoji}</span>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Day {String(index + 1).padStart(2, "0")} · {day.name}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                    {day.focus}
                  </h1>
                </div>
              </div>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{day.blurb}</p>
            </div>

            <div className="flex gap-2 shrink-0">
              <Badge variant={intensityVariant[day.intensity]} className="gap-1">
                <Flame className="h-3 w-3" />
                {day.intensity}
              </Badge>
              {day.estMinutes > 0 && (
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-3 w-3" />
                  ~{day.estMinutes} min
                </Badge>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BLOCKS */}
      <section className="container py-12 space-y-12">
        {day.blocks.map((block, bi) => (
          <div key={bi}>
            <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-8 w-8 rounded-md bg-foreground text-background font-mono text-sm font-semibold">
                  {bi + 1}
                </div>
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
                  {block.title}
                </h2>
                <BlockProgress current={bi + 1} total={day.blocks.length} />
              </div>
              <div className="flex gap-2 text-xs">
                {block.rounds && (
                  <Badge variant="outline" className="gap-1">
                    <Repeat className="h-3 w-3" />
                    {block.rounds} rounds
                  </Badge>
                )}
                {block.rest && (
                  <Badge variant="outline" className="gap-1">
                    <Timer className="h-3 w-3" />
                    {block.rest}
                  </Badge>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {block.exercises.map((key) => {
                const ex = exercises[key];
                if (!ex) return null;
                return <ExerciseCard key={key} exercise={ex} />;
              })}
            </div>
          </div>
        ))}
      </section>

      {/* NAV */}
      <section className="container pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href={`/day/${prev.slug}`} className="group">
            <Card className="p-5 hover:border-foreground/30 hover:-translate-y-0.5 transition-all h-full">
              <div className="text-xs font-mono text-muted-foreground mb-1 inline-flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" />
                Previous
              </div>
              <div className="font-semibold tracking-tight">
                {prev.emoji} {prev.name} · {prev.focus}
              </div>
            </Card>
          </Link>
          <Link href={`/day/${next.slug}`} className="group">
            <Card className="p-5 hover:border-foreground/30 hover:-translate-y-0.5 transition-all h-full text-right">
              <div className="text-xs font-mono text-muted-foreground mb-1 inline-flex items-center gap-1 justify-end w-full">
                Next
                <ArrowRight className="h-3 w-3" />
              </div>
              <div className="font-semibold tracking-tight">
                {next.focus} · {next.name} {next.emoji}
              </div>
            </Card>
          </Link>
        </div>
      </section>
    </>
  );
}

function BlockProgress({ current, total }: { current: number; total: number }) {
  return (
    <div
      className="hidden sm:inline-flex items-center gap-1.5 pl-1"
      aria-label={`Block ${current} of ${total}`}
    >
      <div className="flex items-center gap-1">
        {Array.from({ length: total }).map((_, i) => {
          const active = i < current;
          return (
            <span
              key={i}
              className={
                "h-1.5 rounded-full transition-colors " +
                (active
                  ? "w-4 bg-foreground"
                  : "w-1.5 bg-foreground/15")
              }
            />
          );
        })}
      </div>
      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
        {current}/{total}
      </span>
    </div>
  );
}
