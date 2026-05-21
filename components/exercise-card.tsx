import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExerciseAnimation } from "@/components/exercise-animation";
import { type Exercise } from "@/lib/workout-data";

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <Link href={`/exercise/${exercise.slug}`} className="group block h-full">
      <Card className="overflow-hidden hover:border-foreground/30 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <ExerciseAnimation animation={exercise.animation} className="rounded-none border-0 border-b border-border/60" />
        <div className="p-5 flex flex-col gap-3 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold tracking-tight leading-tight">
              {exercise.name}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:rotate-12 transition-all shrink-0 mt-1" />
          </div>
          <div className="text-xs font-mono text-muted-foreground">{exercise.prescription}</div>
          <div className="flex flex-wrap gap-1.5 mt-auto">
            <Badge variant="muted" className="capitalize">{exercise.category}</Badge>
            {exercise.targetMuscles.slice(0, 2).map((m) => (
              <Badge key={m} variant="outline">{m}</Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}
