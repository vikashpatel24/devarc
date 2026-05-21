import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="absolute inset-x-0 -top-40 h-[500px] bg-gradient-to-b from-foreground/[0.04] via-foreground/[0.02] to-transparent pointer-events-none" />

      <div className="container relative py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-secondary/40 backdrop-blur text-xs font-medium text-muted-foreground mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Free, equipment-free home workout for devs</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
            <span className="text-shimmer">Build a body</span>
            <br />
            <span className="text-foreground">that doesn&apos;t hate sitting.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            A no-bullshit 7-day plan for software engineers. No gym, no equipment,
            no excuses. Animated demos, form notes, and{" "}
            <span className="text-foreground font-medium">30 minutes a day</span>.
          </p>

          <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
            <Link href="/day/monday">
              <Button size="lg" className="group">
                Start Monday
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#plan">
              <Button size="lg" variant="outline">
                See the full plan
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-xs text-muted-foreground">
            {["No gym", "No equipment", "No app", "Always free"].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
