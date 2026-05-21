# DevArc - The Home Workout for Devs

Your gym arc, run from your bedroom. A free 7-day bodyweight workout plan
designed for software engineers who sit too much. Animated SVG demos, form
notes, common-mistake callouts, and a clean dub.co-inspired UI with light + dark mode.

Built with Next.js 15, Tailwind, shadcn-style components, and Framer Motion.

---

## ✨ Features

- **7 days of structured workouts** - push, pull, legs, HIIT, mobility, rest
- **24+ exercises**, each with:
  - Animated SVG figure that demonstrates the movement
  - Plain-English description (what & why)
  - Numbered step-by-step instructions
  - "Form cues" (do this)
  - "Common mistakes" (don't do this)
  - Easier swap when applicable
- **Dub.co-inspired UI** - dark mode, grid background, gradient text, smooth interactions
- **Static site, instantly deployable** to Vercel
- **No equipment, no signup, no fluff**

---

## 🚀 Run it

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

That's it. No env vars, no DB, no auth.

---

## 📦 Deploy to Vercel

The fastest way:

```bash
# Install Vercel CLI (once)
npm i -g vercel

# From the project root:
vercel
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Next.js - zero config needed.

---

## 🗂️ Structure

```
devarc/
├── app/
│   ├── page.tsx              # Home / week overview
│   ├── day/[slug]/page.tsx   # Per-day workout
│   ├── exercise/[slug]/page.tsx  # Exercise detail
│   ├── layout.tsx            # Root layout (dark theme)
│   └── globals.css           # Tailwind + shadcn variables
├── components/
│   ├── ui/                   # Button, Card, Badge, Progress
│   ├── animations/           # SVG exercise animations
│   │   ├── _shared.tsx       # Figure helpers (Limb, Head, ground line)
│   │   ├── push.tsx          # Push-up, pike, diamond, plank, etc.
│   │   ├── pull.tsx          # Row, superman, snow angel, dead hang
│   │   ├── core.tsx          # Hollow hold, bicycle, leg raise
│   │   ├── legs.tsx          # Squat, lunge, bulgarian, bridge, etc.
│   │   ├── cardio.tsx        # Burpee, mountain climber, jump squat
│   │   └── mobility.tsx      # Stretch, walk, neck roll
│   ├── exercise-animation.tsx  # Dispatcher: picks animation by key
│   ├── day-card.tsx
│   ├── exercise-card.tsx
│   ├── nav.tsx
│   └── footer.tsx
├── lib/
│   ├── utils.ts              # cn() - tailwind class merger
│   └── workout-data.ts       # ALL the content (days, exercises, notes)
└── tailwind.config.ts
```

---

## ✏️ Customizing the workout

Everything you'd want to change lives in **one file**: `lib/workout-data.ts`.

### Add an exercise
1. Add a new entry to the `exercises` object with a unique key.
2. Pick an `animation` key from the existing `AnimationKey` union, or build a new one (see below).
3. Reference its key from a `Day`'s `blocks[i].exercises` array.

### Change a day
Edit the `days` array. Each day has blocks (warm-up, main, finisher). Each block has rounds, rest, and a list of exercise keys.

### Add a new animated figure
1. Create a new `*Anim` component in `components/animations/<category>.tsx`.
2. Use the helpers from `_shared.tsx`: `<FigureFrame>`, `<Limb>`, `<Head>`, `GROUND_Y`.
3. Register a new key in `AnimationKey` (workout-data.ts) and in the `MAP` (`exercise-animation.tsx`).

The animations use Framer Motion's `motion.line`, `motion.circle`, and `motion.g`. Each limb is just a stroked line with `strokeLinecap="round"`, and joints are circles. Keyframes drive the motion via `animate={{ y: [0, 38, 0] }}` style props.

---

## 🎨 Design notes

- **Dark / Light / System** theme toggle (powered by `next-themes`) in the nav
- **System font + Geist-style monospace** for stats/labels
- **dub.co-inspired** grid bg, radial fade, shimmering hero text, hover-lift cards, scroll-reveal sections
- All colors flow through CSS variables in `app/globals.css` - change `--foreground`, `--background`, etc. to re-theme.

---

## 🌐 Live

- **Production:** https://devarc-vs-ps-projects.vercel.app
- **Source:** https://github.com/vikashpatel24/devarc
- **Auto-deploys:** every push to `main` triggers a Vercel production build.

---

## 🤝 Credits

- UI patterns inspired by [dub.co](https://dub.co) and shadcn/ui
- Built as a personal training tool - feel free to fork and personalize

**Disclaimer:** Not medical advice. Consult a doctor before starting any new exercise program.

