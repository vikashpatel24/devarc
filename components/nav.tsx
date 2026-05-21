import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-lg bg-foreground/10 blur-md group-hover:blur-lg transition-all" />
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
              <Dumbbell className="h-4 w-4" strokeWidth={2.5} />
            </div>
          </div>
          <span className="font-semibold tracking-tight">DevArc</span>
        </Link>
        <nav className="flex items-center gap-1">
          <Link href="/#plan">
            <Button variant="ghost" size="sm">
              The Plan
            </Button>
          </Link>
          <Link href="/#diet">
            <Button variant="ghost" size="sm">
              Diet
            </Button>
          </Link>
          <ThemeToggle />
          <Link href="/day/monday">
            <Button size="sm">Start today</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
