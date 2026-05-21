export function Footer() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Built for devs who sit too much. Free forever.
        </p>
        <p className="text-xs text-muted-foreground">
          Disclaimer: Not medical advice. Consult a doctor before starting any fitness program.
        </p>
      </div>
    </footer>
  );
}
