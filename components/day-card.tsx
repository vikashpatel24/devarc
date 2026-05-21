import Link from "next/link";
import { ArrowUpRight, Clock, Flame } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Day } from "@/lib/workout-data";
import { cn } from "@/lib/utils";

const intensityVariant = {
  Light: "info",
  Moderate: "warning",
  Hard: "danger",
  Rest: "muted",
} as const;

export function DayCard({ day, index }: { day: Day; index: number }) {
  return (
    <Link href={`/day/${day.slug}`} className="group block">
      <Card
        className={cn(
          "relative overflow-hidden h-full",
          "hover:border-foreground/30 hover:-translate-y-1 hover:shadow-xl",
          "transition-all duration-300",
          // gradient sheen sweep on hover
          "before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl",
          "before:bg-[linear-gradient(115deg,transparent_30%,hsl(var(--foreground)/0.06)_50%,transparent_70%)]",
          "before:bg-[length:200%_100%] before:bg-[position:200%_0]",
          "before:opacity-0 before:transition-[opacity,background-position] before:duration-700 before:ease-out",
          "group-hover:before:opacity-100 group-hover:before:bg-[position:-50%_0]",
          // top edge highlight on hover
          "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px",
          "after:bg-gradient-to-r after:from-transparent after:via-foreground/40 after:to-transparent",
          "after:opacity-0 after:transition-opacity after:duration-300",
          "group-hover:after:opacity-100"
        )}
      >
        <div className="relative p-6 flex flex-col h-full gap-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Day {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="font-semibold text-lg tracking-tight">
                {day.name}
              </h3>
            </div>
            <div className="text-3xl leading-none transition-transform group-hover:scale-110">
              {day.emoji}
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
            {day.focus}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-border/60">
            <div className="flex items-center gap-2">
              <Badge variant={intensityVariant[day.intensity]} className="gap-1">
                <Flame className="h-3 w-3" />
                {day.intensity}
              </Badge>
              {day.estMinutes > 0 && (
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {day.estMinutes}m
                </span>
              )}
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:rotate-12 transition-all" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
