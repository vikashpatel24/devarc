import Link from "next/link";
import { ArrowRight, Check, Sparkles, Calendar, Droplets, Moon, Apple, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DayCard } from "@/components/day-card";
import { AnimatedNumber } from "@/components/animated-number";
import { Reveal } from "@/components/reveal";
import { days } from "@/lib/workout-data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
        <div className="container relative pt-20 pb-28 md:pt-32 md:pb-36">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 gap-1.5 px-3 py-1 text-xs">
              <Sparkles className="h-3 w-3" />
              Free forever · No equipment · 30 min/day
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[1.05] mb-6">
              Start your
              <br />
              <span className="text-shimmer">dev arc.</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              A 7-day bodyweight plan that fits between standups - engineered to undo 8 hours in a
              chair. Animated demos, form notes, no equipment. Free forever.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link href="/day/monday">
                <Button size="lg" className="gap-2">
                  Start Monday
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#plan">
                <Button size="lg" variant="outline">
                  See the plan
                </Button>
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl mx-auto">
              <Stat label="Days/week" value={5} sub="2 rest" />
              <Stat label="Minutes/session" value={30} sub="warm-up incl." />
              <Stat label="Equipment" value={0} prefix="₹" sub="bodyweight only" />
            </div>
          </div>
        </div>
      </section>

      {/* PLAN */}
      <section id="plan" className="container py-16 md:py-24 scroll-mt-20">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="muted" className="mb-3">
                <Calendar className="h-3 w-3 mr-1" />
                The Weekly Split
              </Badge>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Seven days, one plan.
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                Push, pull, legs, conditioning, recovery. Designed so no muscle group runs you into the
                ground.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {days.map((d, i) => (
            <Reveal key={d.slug} delay={Math.min(i * 0.05, 0.3)} y={14}>
              <DayCard day={d} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* GROUND RULES */}
      <Reveal as="section" className="container py-16 md:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <div>
            <Badge variant="muted" className="mb-3">Ground Rules</Badge>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              Five rules. Follow them.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Workouts don't build muscle. Recovery does. The plan only works if you take care of
              the fundamentals around it.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Rule icon={<Sparkles />} title="5-min warm-up, every time">
              Non-negotiable. Cold lifts = injuries. Five minutes prevents weeks off.
            </Rule>
            <Rule icon={<Droplets />} title="3L water daily">
              Greater Noida heat + AC = constant dehydration. Carry a bottle, refill 4×/day.
            </Rule>
            <Rule icon={<Moon />} title="7+ hours of sleep">
              Muscle is built during sleep, not in workouts. Less than 7 = wasted effort.
            </Rule>
            <Rule icon={<Calendar />} title="Progress weekly">
              +2 reps, or +5 sec hold, every week. Track in a notebook. What gets measured improves.
            </Rule>
            <Rule icon={<ArrowRight />} title="Rest days = walk 30 min" className="sm:col-span-2">
              Don't rot on the sofa on rest days. Active recovery accelerates everything.
            </Rule>
          </div>
        </div>
      </Reveal>

      {/* DIET */}
      <section id="diet" className="container py-16 md:py-24 scroll-mt-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="muted" className="mb-3">
            <Apple className="h-3 w-3 mr-1" />
            Diet Hacks
          </Badge>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Desi, cheap, effective.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            No chicken-breast-and-broccoli nonsense. Ghar ka khana, tuned for muscle.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { time: "Breakfast", emoji: "☀️", items: ["3 eggs + 2 rotis", "1 banana", "Or: poha with peanuts"] },
            { time: "Lunch", emoji: "🍛", items: ["Dal + rice + sabzi", "Curd + salad", "+1 katori extra dal for protein"] },
            { time: "Snack", emoji: "🥜", items: ["Roasted chana 50g", "Black coffee", "Or: fruit + nuts"] },
            { time: "Dinner", emoji: "🌙", items: ["2 rotis + paneer/chicken", "Sabzi", "Done by 9 PM"] },
          ].map((m, i) => (
            <Reveal key={m.time} delay={Math.min(i * 0.06, 0.24)} y={14}>
              <Meal time={m.time} emoji={m.emoji} items={m.items} />
            </Reveal>
          ))}
        </div>

        <Card className="mt-6 p-6 bg-secondary/40 border-border/40">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-rose-500/10 text-rose-400 p-2 shrink-0">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Avoid these like the plague</h3>
              <p className="text-sm text-muted-foreground">
                Maggi at 11 PM. Cold drinks daily. Zomato 4× a week. White sugar in chai every hour.
                Skipping meals to "save time." All of these undo your workouts faster than you build them.
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* DESK SURVIVAL */}
      <Reveal as="section" className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="muted" className="mb-3">Desk-Job Survival</Badge>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              Do this every hour at work.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The workout doesn't fix the 8 hours of sitting. These do.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Stand up and move every 45 minutes (set a timer)",
              "10 squats + 5 neck rolls + 5 shoulder rolls",
              "20-20-20 rule: every 20 min, look 20 ft away for 20 sec",
              "Set screen at eye level - prevents tech neck",
            ].map((t) => (
              <Card key={t} className="p-4 flex items-start gap-3 bg-card/50">
                <div className="rounded-full bg-emerald-500/10 text-emerald-400 p-1 mt-0.5">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </div>
                <p className="text-sm leading-relaxed">{t}</p>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal as="section" className="container py-16 md:py-24">
        <Card className="relative overflow-hidden p-10 md:p-16 text-center bg-gradient-to-br from-secondary/60 to-background border-border/40">
          <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
          <div
            aria-hidden
            className="cta-aura pointer-events-none absolute inset-0 opacity-60 mix-blend-screen"
          />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4 leading-[1.05]">
              Your first session is 30 minutes away.
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              Open the Monday plan. Do the warm-up. The hardest rep is the one you talk yourself out of.
            </p>
            <Link href="/day/monday">
              <Button size="lg" className="gap-2 group">
                Start Monday
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
          </div>
        </Card>
      </Reveal>
    </>
  );
}

function Stat({
  label,
  value,
  sub,
  prefix,
}: {
  label: string;
  value: number;
  sub: string;
  prefix?: string;
}) {
  return (
    <div className="text-left border-l border-border pl-4">
      <div className="text-2xl md:text-3xl font-semibold tracking-tight tabular-nums">
        <AnimatedNumber value={value} prefix={prefix} />
      </div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider font-mono mt-1">{label}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
    </div>
  );
}

function Rule({
  icon,
  title,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`p-5 bg-card/60 hover:bg-card transition-colors ${className}`}>
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-foreground/5 p-2 text-foreground shrink-0 [&>svg]:h-4 [&>svg]:w-4">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold mb-1 leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
        </div>
      </div>
    </Card>
  );
}

function Meal({ time, emoji, items }: { time: string; emoji: string; items: string[] }) {
  return (
    <Card className="p-5 hover:border-foreground/30 transition-colors">
      <div className="text-3xl mb-3">{emoji}</div>
      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">{time}</div>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i} className="text-sm leading-relaxed flex items-start gap-2">
            <span className="text-muted-foreground mt-1">·</span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
