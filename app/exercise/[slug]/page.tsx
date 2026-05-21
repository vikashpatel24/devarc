import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, AlertTriangle, CheckCircle2, Flame, Lightbulb, RefreshCw, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExerciseAnimation } from "@/components/exercise-animation";
import { ExerciseCard } from "@/components/exercise-card";
import { ExerciseFloatingNav } from "@/components/exercise-floating-nav";
import { exercises, getExerciseBySlug } from "@/lib/workout-data";

export async function generateStaticParams() {
  return Object.values(exercises).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) return {};
  const title = `${exercise.name} — How to do it`;
  // first ~155 chars of description for SEO snippet sweet spot
  const description = exercise.description.length > 158
    ? exercise.description.slice(0, 155).trimEnd() + "…"
    : exercise.description;
  return {
    title,
    description,
    keywords: [
      exercise.name.toLowerCase(),
      ...exercise.targetMuscles.map((m) => m.toLowerCase()),
      `${exercise.category} workout`,
      "bodyweight exercise",
      "home workout",
      "form guide",
      "how to do " + exercise.name.toLowerCase(),
    ],
    alternates: { canonical: `/exercise/${exercise.slug}` },
    openGraph: {
      title: `${exercise.name} · DevArc`,
      description,
      url: `/exercise/${exercise.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${exercise.name} · DevArc`,
      description,
    },
  };
}

const difficultyLabel = { 1: "Beginner", 2: "Intermediate", 3: "Advanced" } as const;
const difficultyVariant = { 1: "info", 2: "warning", 3: "danger" } as const;

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) notFound();

  // Related: same category, exclude self
  const related = Object.values(exercises)
    .filter((e) => e.category === exercise.category && e.slug !== exercise.slug)
    .slice(0, 3);

  // Prev / next across the full exercise list (wraps).
  const allExercises = Object.values(exercises);
  const exIndex = allExercises.findIndex((e) => e.slug === exercise.slug);
  const prevEx = allExercises[(exIndex - 1 + allExercises.length) % allExercises.length];
  const nextEx = allExercises[(exIndex + 1) % allExercises.length];

  return (
    <>
      {/* HEADER */}
      <section className="container pt-10 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </Link>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
          {/* ANIMATION */}
          <div>
            <ExerciseAnimation
              animation={exercise.animation}
              className="aspect-[4/3] md:aspect-[5/3] shadow-2xl"
            />
          </div>

          {/* INFO */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="muted" className="capitalize">{exercise.category}</Badge>
              <Badge variant={difficultyVariant[exercise.difficulty]} className="gap-1">
                <Flame className="h-3 w-3" />
                {difficultyLabel[exercise.difficulty]}
              </Badge>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-3">
                {exercise.name}
              </h1>
              <div className="text-xl font-mono text-muted-foreground">
                {exercise.prescription}
              </div>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              {exercise.description}
            </p>

            <Card className="p-4 bg-card/60">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 inline-flex items-center gap-1.5">
                <Target className="h-3 w-3" />
                Target muscles
              </div>
              <div className="flex flex-wrap gap-1.5">
                {exercise.targetMuscles.map((m) => (
                  <Badge key={m} variant="outline">
                    {m}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* HOW TO */}
      <section className="container py-12">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            How to do it
          </h2>
          <ol className="space-y-4">
            {exercise.howTo.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background font-mono text-sm font-semibold shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-base leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TWO COLUMN: NOTES + MISTAKES */}
      <section className="container py-12 grid md:grid-cols-2 gap-6">
        <Card className="p-6 border-emerald-500/20 bg-emerald-500/[0.02]">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-emerald-500/10 text-emerald-400 p-2">
              <Lightbulb className="h-4 w-4" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">Form cues</h3>
          </div>
          <ul className="space-y-3">
            {exercise.notes.map((n, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="text-emerald-400 mt-1">✓</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 border-rose-500/20 bg-rose-500/[0.02]">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-lg bg-rose-500/10 text-rose-400 p-2">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">Common mistakes</h3>
          </div>
          <ul className="space-y-3">
            {exercise.mistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="text-rose-400 mt-1">✕</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* EASIER VERSION */}
      {exercise.swap && (
        <section className="container pb-12">
          <Card className="p-6 bg-secondary/30 flex items-start gap-4">
            <div className="rounded-lg bg-sky-500/10 text-sky-400 p-2 shrink-0">
              <RefreshCw className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Too hard? Try this instead</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{exercise.swap}</p>
            </div>
          </Card>
        </section>
      )}

      {/* RELATED */}
      {related.length > 0 && (
        <section className="container py-12">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">More {exercise.category} work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((e) => (
              <ExerciseCard key={e.slug} exercise={e} />
            ))}
          </div>
        </section>
      )}

      <ExerciseFloatingNav
        prev={{ slug: prevEx.slug, name: prevEx.name }}
        next={{ slug: nextEx.slug, name: nextEx.name }}
      />
    </>
  );
}
