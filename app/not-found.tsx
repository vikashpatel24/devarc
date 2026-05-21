import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container py-32 text-center">
      <div className="text-6xl mb-4">🏋️</div>
      <h1 className="text-3xl font-semibold tracking-tight mb-3">Page not found</h1>
      <p className="text-muted-foreground mb-6">
        Looks like that exercise doesn't exist yet. Get back to the plan.
      </p>
      <Link href="/">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
