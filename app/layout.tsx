import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "DevArc — The Home Workout for Devs",
  description:
    "Your gym arc, run from your bedroom. A free 7-day bodyweight plan built for software engineers who sit too much. Animated demos, form notes, no equipment.",
  metadataBase: new URL("https://devarc.vercel.app"),
  openGraph: {
    title: "DevArc — The Home Workout for Devs",
    description: "Your gym arc, run from your bedroom. Free 7-day bodyweight plan with animated exercise demos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Nav />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
