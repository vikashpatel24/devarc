export type AnimationKey =
  | "pushup"
  | "pikePushup"
  | "diamondPushup"
  | "plank"
  | "shoulderTap"
  | "handstand"
  | "row"
  | "superman"
  | "snowAngel"
  | "hollowHold"
  | "bicycleCrunch"
  | "legRaise"
  | "deadHang"
  | "squat"
  | "lunge"
  | "bulgarianSplit"
  | "gluteBridge"
  | "wallSit"
  | "calfRaise"
  | "burpee"
  | "mountainClimber"
  | "jumpSquat"
  | "highKnees"
  | "stretch"
  | "walk"
  | "neckRoll";

export type Category =
  | "push"
  | "pull"
  | "legs"
  | "core"
  | "cardio"
  | "mobility"
  | "warmup";

export interface Exercise {
  slug: string;
  name: string;
  category: Category;
  animation: AnimationKey;
  prescription: string; // e.g. "3 × 12 reps"
  targetMuscles: string[];
  difficulty: 1 | 2 | 3;
  description: string;
  howTo: string[];
  notes: string[];
  mistakes: string[];
  swap?: string; // easier substitute
}

export interface DayBlock {
  title: string;
  rounds?: number;
  rest?: string;
  exercises: string[]; // slugs
}

export interface Day {
  slug: string;
  name: string; // "Monday"
  focus: string; // "Push - Chest, Shoulders, Triceps"
  emoji: string;
  intensity: "Light" | "Moderate" | "Hard" | "Rest";
  estMinutes: number;
  blurb: string;
  blocks: DayBlock[];
}

export const exercises: Record<string, Exercise> = {
  // ============ PUSH ============
  pushup: {
    slug: "pushup",
    name: "Push-Up",
    category: "push",
    animation: "pushup",
    prescription: "3 × 10–15 reps",
    targetMuscles: ["Chest", "Shoulders", "Triceps", "Core"],
    difficulty: 2,
    description:
      "The king of upper-body bodyweight moves. Works your chest, shoulders, triceps, and core all at once. If you can only ever do one push exercise, this is it.",
    howTo: [
      "Place hands shoulder-width apart, fingers spread, directly under your shoulders.",
      "Brace your core like someone's about to punch you in the stomach. Squeeze glutes.",
      "Lower your chest until it's a fist-height from the floor - controlled, ~2 seconds.",
      "Push through your palms, fully extending arms at the top without locking out.",
    ],
    notes: [
      "Keep your body in one straight line - no sagging hips, no piked butt.",
      "Elbows should track at ~45° to your torso, not flared at 90°.",
      "Breathe in on the way down, out as you push up.",
    ],
    mistakes: [
      "Hips sagging → core not engaged. Squeeze glutes harder.",
      "Half reps → lower until chest nearly touches floor or you're cheating yourself.",
      "Head poking forward → look at the floor 30cm ahead, not at the wall.",
    ],
    swap: "Knee push-ups, or incline push-ups with hands on a sturdy table.",
  },
  pikePushup: {
    slug: "pike-pushup",
    name: "Pike Push-Up",
    category: "push",
    animation: "pikePushup",
    prescription: "3 × 8–10 reps",
    targetMuscles: ["Shoulders", "Upper chest", "Triceps"],
    difficulty: 3,
    description:
      "A vertical-pressing variation that targets your delts. Bridge between regular push-ups and a full handstand push-up. Your shoulder caps will thank you.",
    howTo: [
      "Start in a downward-dog position: hips high, hands and feet on the floor, body in an inverted V.",
      "Walk your feet closer until your torso is nearly vertical.",
      "Bend at the elbows and lower the crown of your head toward the floor between your hands.",
      "Push back up to the start, fully extending your arms.",
    ],
    notes: [
      "Keep your hips stacked over your shoulders - the more vertical, the harder.",
      "Elevate your feet on a couch/bed for extra difficulty.",
      "Look at your feet, not at the floor - protects your neck.",
    ],
    mistakes: [
      "Letting hips drop into a plank → this turns it into a regular push-up.",
      "Bouncing off the floor with your head → control the negative.",
    ],
    swap: "Regular push-ups with feet elevated on a low step.",
  },
  diamondPushup: {
    slug: "diamond-pushup",
    name: "Diamond Push-Up",
    category: "push",
    animation: "diamondPushup",
    prescription: "3 × 8 reps",
    targetMuscles: ["Triceps", "Inner chest", "Shoulders"],
    difficulty: 3,
    description:
      "Place your hands close together to form a diamond - this hammers your triceps. Excellent for arm definition and pressing strength.",
    howTo: [
      "Get into a push-up position. Place hands directly under your chest with thumbs and index fingers touching, forming a diamond.",
      "Keep elbows tucked close to your ribs as you lower.",
      "Lower your chest to touch your hands.",
      "Press explosively back to start.",
    ],
    notes: [
      "Elbows stay close - they should brush your sides, not flare out.",
      "If wrists hurt, do these on push-up handles or on your fists.",
    ],
    mistakes: [
      "Flaring elbows → wastes the tricep emphasis and stresses shoulders.",
      "Going on knees with poor form → either do clean knee diamonds or regress to close-grip incline push-ups.",
    ],
    swap: "Close-grip push-ups (hands shoulder-width but elbows tucked) on knees.",
  },
  plank: {
    slug: "plank",
    name: "Plank",
    category: "core",
    animation: "plank",
    prescription: "1 min hold (work up to 2 min)",
    targetMuscles: ["Core", "Shoulders", "Glutes"],
    difficulty: 1,
    description:
      "An isometric core hold that teaches your body to brace - exactly what you need for every other exercise and for surviving long coding sessions.",
    howTo: [
      "Lie face down. Place forearms on the floor, elbows under shoulders.",
      "Push up onto toes so your body forms a straight line from head to heels.",
      "Squeeze glutes, brace abs, pull belly button toward spine.",
      "Hold. Breathe normally. Stare at a spot just past your hands.",
    ],
    notes: [
      "If form breaks before time is up, that's where your real plank ends. Note the time and beat it next session.",
      "Quality over quantity - 45 sec of perfect plank beats 2 min of sagging.",
    ],
    mistakes: [
      "Butt in the air → drop hips until straight.",
      "Hips sagging → core not braced. Cue: squeeze glutes harder.",
      "Holding breath → breathe shallow but steady.",
    ],
  },
  shoulderTap: {
    slug: "plank-shoulder-taps",
    name: "Plank Shoulder Taps",
    category: "core",
    animation: "shoulderTap",
    prescription: "3 × 20 taps total",
    targetMuscles: ["Core", "Shoulders", "Anti-rotation"],
    difficulty: 2,
    description:
      "A plank that fights rotation. Each tap forces your core to resist twisting - exactly the stability your spine needs after 8 hours in a chair.",
    howTo: [
      "Start in a high plank position (arms straight, hands under shoulders).",
      "Widen your feet slightly to create a stable base.",
      "Slowly lift one hand and tap the opposite shoulder.",
      "Return, then tap with the other hand. Keep hips perfectly still.",
    ],
    notes: [
      "Imagine balancing a glass of water on your lower back - don't spill it.",
      "Slow taps > fast taps. The harder you fight rotation, the more your core works.",
    ],
    mistakes: [
      "Hips rocking side to side → widen feet, slow down.",
      "Going too fast → defeats the anti-rotation purpose.",
    ],
  },
  handstand: {
    slug: "wall-handstand-hold",
    name: "Wall Handstand Hold",
    category: "push",
    animation: "handstand",
    prescription: "20–30 sec × 3",
    targetMuscles: ["Shoulders", "Core", "Wrists"],
    difficulty: 3,
    description:
      "Inverting your body builds insane shoulder stability and core control. It's also great for circulation after a long day staring at screens.",
    howTo: [
      "Face away from a sturdy wall. Place hands on the floor about 30cm from the wall.",
      "Walk your feet up the wall while walking your hands closer.",
      "Stop when your body is roughly vertical, belly facing the wall.",
      "Hold. Squeeze glutes, point toes, push the floor away.",
    ],
    notes: [
      "Start with short holds (10 sec) and add 5 sec each session.",
      "Press the ground hard - active shoulders, not collapsed.",
      "Come down controlled - walk feet down the wall, don't fall.",
    ],
    mistakes: [
      "Banana back (arched lower back) → squeeze glutes and ribs down.",
      "Sagging shoulders → push the floor away like you're trying to lift it.",
    ],
    swap: "Pike push-up hold, or a downward dog hold.",
  },

  // ============ PULL ============
  row: {
    slug: "doorway-row",
    name: "Doorway Row",
    category: "pull",
    animation: "row",
    prescription: "3 × 12 reps",
    targetMuscles: ["Back", "Biceps", "Rear delts"],
    difficulty: 2,
    description:
      "Without a pull-up bar, this is the best free way to train your back. Pulling balances all the pushing you do and undoes hunched-over coding posture.",
    howTo: [
      "Stand facing a sturdy open door. Loop a towel around both handles, grip one end in each hand.",
      "Walk feet close to the base of the door, lean back with arms extended.",
      "Keeping body straight, pull your chest toward the door, squeezing shoulder blades together.",
      "Lower under control to full extension.",
    ],
    notes: [
      "The more you walk feet under the door, the harder. Adjust to suit you.",
      "Drive elbows back, not up. Think 'pull elbows behind ribs.'",
      "Make sure the door is on stable hinges before loading it.",
    ],
    mistakes: [
      "Shrugging shoulders up to ears → pull blades down and back instead.",
      "Using arms only → initiate the pull from your back.",
    ],
    swap: "Lie under a sturdy table and pull yourself up to it (inverted row).",
  },
  superman: {
    slug: "superman-hold",
    name: "Superman Hold",
    category: "pull",
    animation: "superman",
    prescription: "4 × 15 sec",
    targetMuscles: ["Lower back", "Glutes", "Rear delts"],
    difficulty: 1,
    description:
      "Strengthens the entire posterior chain - exactly the muscles that weaken from sitting. A non-negotiable for anyone with desk-induced lower back tightness.",
    howTo: [
      "Lie face down on the floor, arms extended overhead, legs straight.",
      "Lift arms, chest, and legs off the floor simultaneously.",
      "Hold at the top, squeezing glutes and lower back.",
      "Lower under control.",
    ],
    notes: [
      "Look at the floor, not forward - keeps your neck neutral.",
      "Add a small flutter kick or arm swim to increase difficulty.",
    ],
    mistakes: [
      "Cranking the neck up → strains cervical spine. Keep gaze down.",
      "Jerky lifts → smooth and controlled.",
    ],
  },
  snowAngel: {
    slug: "reverse-snow-angel",
    name: "Reverse Snow Angel",
    category: "pull",
    animation: "snowAngel",
    prescription: "3 × 15 reps",
    targetMuscles: ["Rear delts", "Upper back", "Rotator cuff"],
    difficulty: 1,
    description:
      "Antidote to rounded shoulders. Strengthens the small muscles between your shoulder blades that get murdered by hours of hunching over a laptop.",
    howTo: [
      "Lie face down, arms at your sides, palms down.",
      "Lift arms slightly off the floor.",
      "Slowly sweep arms overhead in an arc, like making a snow angel.",
      "Return slowly. Arms stay off the floor the entire rep.",
    ],
    notes: [
      "Quality > speed. 15 slow reps annihilate 30 fast ones.",
      "Thumbs pointing up the whole time - opens the chest.",
    ],
    mistakes: [
      "Letting arms touch the floor → loses tension.",
      "Shrugging shoulders to ears → keep blades down.",
    ],
  },
  hollowHold: {
    slug: "hollow-body-hold",
    name: "Hollow Body Hold",
    category: "core",
    animation: "hollowHold",
    prescription: "4 × 20 sec",
    targetMuscles: ["Lower abs", "Hip flexors", "Core"],
    difficulty: 2,
    description:
      "The gymnastics-derived core hold that teaches total-body tension. Once you own this, every other core exercise gets easier.",
    howTo: [
      "Lie on your back. Arms extended overhead, legs straight.",
      "Press lower back firmly into the floor.",
      "Lift shoulders and legs off the floor, forming a shallow banana shape.",
      "Hold. Don't let your lower back arch off the floor.",
    ],
    notes: [
      "If lower back lifts off floor, the hold is too hard. Bend knees or tuck arms.",
      "Breathe - short shallow breaths through the brace.",
    ],
    mistakes: [
      "Lower back arching → tuck pelvis under, knees up if needed.",
      "Chin to chest → look at your toes, neck long.",
    ],
    swap: "Tuck hold - same position but knees pulled to chest.",
  },
  bicycleCrunch: {
    slug: "bicycle-crunch",
    name: "Bicycle Crunch",
    category: "core",
    animation: "bicycleCrunch",
    prescription: "3 × 30 reps total",
    targetMuscles: ["Obliques", "Upper abs", "Hip flexors"],
    difficulty: 2,
    description:
      "Adds rotation to your core work, which is essential - your abs aren't just for crunching, they twist and resist twisting. Hits the obliques hard.",
    howTo: [
      "Lie on your back, hands lightly behind head (don't pull on neck).",
      "Lift shoulders off the floor and bring knees to a tabletop position.",
      "Rotate to bring opposite elbow toward opposite knee while extending the other leg.",
      "Alternate slowly and with control.",
    ],
    notes: [
      "Twist from your ribs, not your elbows. The elbow follows; the spine does the work.",
      "Pause at the contracted position for an extra burn.",
    ],
    mistakes: [
      "Pulling on the neck → fingers light on head, no force.",
      "Going too fast → makes it momentum-driven, not abs-driven.",
    ],
  },
  legRaise: {
    slug: "leg-raise",
    name: "Lying Leg Raise",
    category: "core",
    animation: "legRaise",
    prescription: "3 × 12 reps",
    targetMuscles: ["Lower abs", "Hip flexors"],
    difficulty: 2,
    description:
      "Hits the lower abs that crunches miss. Critical for anyone with the classic 'desk worker pooch.'",
    howTo: [
      "Lie on your back, legs straight, hands under your glutes for support.",
      "Press lower back into the floor.",
      "Slowly lift legs to 90° (or as high as you can without lower back lifting).",
      "Lower legs to just above the floor - don't rest. Repeat.",
    ],
    notes: [
      "Keep lower back glued to the floor - that's the whole point.",
      "Tucking knees slightly is fine if straight legs are too hard.",
    ],
    mistakes: [
      "Lower back arches off floor → use bent-knee version.",
      "Letting feet drop quickly → control the descent, that's where the gains are.",
    ],
    swap: "Bent-knee tuck-ups.",
  },
  deadHang: {
    slug: "dead-hang",
    name: "Dead Hang",
    category: "pull",
    animation: "deadHang",
    prescription: "2 × 20–30 sec",
    targetMuscles: ["Grip", "Lats", "Shoulders", "Spine decompression"],
    difficulty: 1,
    description:
      "Just hang. Decompresses your spine after sitting all day and builds grip + shoulder health. Find any sturdy doorframe or pull-up bar.",
    howTo: [
      "Grab a sturdy bar or doorframe with both hands, palms facing away.",
      "Step or jump off the ground so you're hanging fully.",
      "Relax shoulders down (don't shrug). Let spine decompress.",
      "Hold as long as form is solid.",
    ],
    notes: [
      "If no pull-up bar, skip - or use a thick, well-anchored doorframe and TEST it with weight first.",
      "Add a scapular pull (shoulders pulled down, slight pull up) for more activation.",
    ],
    mistakes: [
      "Shoulders shrugged to ears → relax them down and back.",
      "Bouncing or jerking → smooth hang, smooth dismount.",
    ],
    swap: "Skip if no bar available - do a wall slide instead.",
  },

  // ============ LEGS ============
  squat: {
    slug: "bodyweight-squat",
    name: "Bodyweight Squat",
    category: "legs",
    animation: "squat",
    prescription: "3 × 20 reps",
    targetMuscles: ["Quads", "Glutes", "Hamstrings", "Core"],
    difficulty: 1,
    description:
      "The most fundamental human movement. Counteracts the damage of sitting - opens hips, strengthens glutes, restores ankle and knee mobility.",
    howTo: [
      "Stand with feet shoulder-width apart, toes slightly turned out.",
      "Initiate by pushing hips back like sitting in a chair.",
      "Bend knees and lower until thighs are parallel to the floor (or deeper).",
      "Drive through mid-foot, squeeze glutes, stand tall.",
    ],
    notes: [
      "Knees track in line with toes - they can pass the toes, that's fine, but shouldn't cave inward.",
      "Keep chest up, weight on mid-foot to heels.",
      "Aim for 'ass-to-grass' depth if mobility allows. Deeper = more glute.",
    ],
    mistakes: [
      "Knees caving in → cue 'spread the floor with your feet.'",
      "Heels lifting → ankle mobility issue, place a small book/plate under heels temporarily.",
      "Rounded lower back at bottom → don't squat below your mobility allows.",
    ],
  },
  lunge: {
    slug: "reverse-lunge",
    name: "Reverse Lunge",
    category: "legs",
    animation: "lunge",
    prescription: "3 × 10 per leg",
    targetMuscles: ["Quads", "Glutes", "Hamstrings", "Balance"],
    difficulty: 2,
    description:
      "Unilateral training is a game changer - it fixes left/right imbalances you don't even know you have. Reverse direction is easier on the knees than forward lunges.",
    howTo: [
      "Stand tall, feet hip-width apart, hands on hips or in front of you.",
      "Step one foot backward into a long stride.",
      "Lower until back knee nearly touches the floor and front thigh is parallel.",
      "Push off the front heel to return to standing. Switch legs.",
    ],
    notes: [
      "Front knee stacks over front ankle - don't let it cave or jut way past the toes.",
      "Torso stays upright, not folded forward.",
      "Step long enough that the front shin is roughly vertical at the bottom.",
    ],
    mistakes: [
      "Short stride → loads the knee instead of the glute.",
      "Falling forward → engage core and stay tall.",
    ],
  },
  bulgarianSplit: {
    slug: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    category: "legs",
    animation: "bulgarianSplit",
    prescription: "3 × 10 per leg",
    targetMuscles: ["Quads", "Glutes", "Hamstrings", "Stabilizers"],
    difficulty: 3,
    description:
      "The single most effective bodyweight leg builder. Brutal but builds serious size and strength in your glutes and quads while exposing imbalances.",
    howTo: [
      "Place top of one foot on a couch, bed, or chair behind you.",
      "Hop forward so front foot is about a stride length out.",
      "Lower until front thigh is parallel to floor, back knee hovers just above ground.",
      "Drive through front heel back to standing.",
    ],
    notes: [
      "If you wobble, you're either too close to the bench or weak in the stabilizers - both improve with practice.",
      "Lean torso slightly forward to emphasize glutes; stay more upright for quads.",
    ],
    mistakes: [
      "Stance too short → front knee dive-bombs forward.",
      "Resting back leg's full weight on the chair → engage the back glute too.",
    ],
    swap: "Static lunge (no elevation) if balance is a struggle.",
  },
  gluteBridge: {
    slug: "glute-bridge",
    name: "Glute Bridge",
    category: "legs",
    animation: "gluteBridge",
    prescription: "3 × 20 reps",
    targetMuscles: ["Glutes", "Hamstrings", "Lower back"],
    difficulty: 1,
    description:
      "Wakes up the glutes that go dormant from sitting. Strong glutes are the #1 fix for lower back pain in desk workers.",
    howTo: [
      "Lie on your back, knees bent, feet flat on the floor close to your butt.",
      "Drive heels into the floor, lift hips toward the ceiling.",
      "Squeeze glutes HARD at the top - this is the whole point.",
      "Lower under control without letting hips touch.",
    ],
    notes: [
      "Squeeze like you're crushing a coin between your cheeks. 2-sec pause at the top.",
      "Try single-leg version once you can do 30 clean reps.",
    ],
    mistakes: [
      "Pushing through toes → drive through heels.",
      "Overarching lower back → ribs down, hips up via glute squeeze, not lumbar extension.",
    ],
  },
  wallSit: {
    slug: "wall-sit",
    name: "Wall Sit",
    category: "legs",
    animation: "wallSit",
    prescription: "45 sec hold (work up to 90 sec)",
    targetMuscles: ["Quads", "Glutes", "Core"],
    difficulty: 2,
    description:
      "Isometric quad torture. Builds endurance and tendon strength. The burn at 30 seconds is real.",
    howTo: [
      "Stand with back against a wall, feet about 2 ft from the wall.",
      "Slide down until thighs are parallel to the floor - like sitting in an invisible chair.",
      "Knees at 90°, back flat against wall.",
      "Hold. Breathe. Resist the urge to die.",
    ],
    notes: [
      "Knees over ankles, not jutting forward past toes.",
      "Hands can be at your sides or extended in front for balance.",
    ],
    mistakes: [
      "Thighs above parallel → cheating yourself, lower further.",
      "Lower back peeling off wall → tuck pelvis.",
    ],
  },
  calfRaise: {
    slug: "calf-raise",
    name: "Calf Raise",
    category: "legs",
    animation: "calfRaise",
    prescription: "3 × 25 reps",
    targetMuscles: ["Calves"],
    difficulty: 1,
    description:
      "Calves get ignored, but they matter - they pump blood back up from your feet (literally a 'second heart'). Especially important if you sit a lot.",
    howTo: [
      "Stand tall, feet hip-width apart. Optional: hold a wall for balance.",
      "Slowly rise onto the balls of your feet.",
      "Pause at the top, squeeze calves hard.",
      "Lower slowly until heels nearly touch the floor.",
    ],
    notes: [
      "Pause for 1-2 seconds at the top - full contraction.",
      "Do these off a step for greater range of motion.",
      "Single-leg version doubles the difficulty.",
    ],
    mistakes: [
      "Bouncing up and down → robs the muscle of tension.",
      "Half range → use full motion top and bottom.",
    ],
  },

  // ============ CARDIO / HIIT ============
  burpee: {
    slug: "burpee",
    name: "Burpee",
    category: "cardio",
    animation: "burpee",
    prescription: "40 sec on / 20 sec off",
    targetMuscles: ["Full body", "Cardio", "Conditioning"],
    difficulty: 3,
    description:
      "Hate them, love them - burpees are unmatched for full-body conditioning. They wreck you in 40 seconds and leave nothing untrained.",
    howTo: [
      "Stand tall. Drop hands to the floor.",
      "Kick or step feet back into a plank.",
      "Do a push-up (optional but recommended).",
      "Jump feet forward to hands, then explode up into a jump with arms overhead.",
    ],
    notes: [
      "Pace yourself - if you blow up in round 1, you lose. Steady rhythm.",
      "Land softly from the jump; absorb through bent knees.",
    ],
    mistakes: [
      "Skipping the push-up → fine for conditioning, but include it for full benefit.",
      "Sloppy plank in the middle → maintain a tight body.",
    ],
    swap: "Step-back burpees (no jump, no push-up).",
  },
  mountainClimber: {
    slug: "mountain-climber",
    name: "Mountain Climber",
    category: "cardio",
    animation: "mountainClimber",
    prescription: "40 sec on / 20 sec off",
    targetMuscles: ["Core", "Hip flexors", "Cardio"],
    difficulty: 2,
    description:
      "A plank that moves. Brutal on the core and lungs simultaneously. Great for finishing off any HIIT session.",
    howTo: [
      "Start in a high plank position.",
      "Drive one knee toward your chest.",
      "Switch legs in a quick, running motion.",
      "Keep hips level - don't pike up.",
    ],
    notes: [
      "Speed is good, but never at the cost of plank form.",
      "Stay light on hands - don't sink into your shoulders.",
    ],
    mistakes: [
      "Butt rising up → maintain a flat plank line.",
      "Feet barely moving → drive knees fully forward.",
    ],
  },
  jumpSquat: {
    slug: "jump-squat",
    name: "Jump Squat",
    category: "cardio",
    animation: "jumpSquat",
    prescription: "40 sec on / 20 sec off",
    targetMuscles: ["Quads", "Glutes", "Calves", "Power"],
    difficulty: 2,
    description:
      "Explosive lower-body power. Builds the fast-twitch fibers that bodyweight squats won't touch alone.",
    howTo: [
      "Start in a quarter-squat position.",
      "Explode upward, jumping off the ground.",
      "Land softly, absorbing through bent knees.",
      "Immediately descend back into the squat for the next rep.",
    ],
    notes: [
      "Soft landing is mandatory - knees absorb, not slam.",
      "Arms swing for momentum: down on squat, up on jump.",
    ],
    mistakes: [
      "Stiff-leg landing → wrecks knees over time.",
      "Half-depth squat → less power, less benefit.",
    ],
    swap: "Bodyweight squats with a fast standup (no jump) if joints are tender.",
  },
  highKnees: {
    slug: "high-knees",
    name: "High Knees",
    category: "cardio",
    animation: "highKnees",
    prescription: "40 sec on / 20 sec off",
    targetMuscles: ["Hip flexors", "Calves", "Cardio"],
    difficulty: 2,
    description:
      "Running in place but with deliberate knee drive - gets your heart rate sky-high in seconds.",
    howTo: [
      "Stand tall, feet hip-width apart.",
      "Drive one knee up to hip height, then the other in a fast alternating motion.",
      "Pump arms like you're sprinting.",
      "Stay on the balls of your feet.",
    ],
    notes: [
      "Knees should hit hip height - if not, you're just jogging.",
      "Stay tall - don't fold forward at the waist.",
    ],
    mistakes: [
      "Low knees → defeats the whole exercise.",
      "Flat-footed landing → stay light, on the balls of feet.",
    ],
  },

  // ============ MOBILITY / WARMUP ============
  stretch: {
    slug: "full-body-stretch",
    name: "Full-Body Stretch",
    category: "mobility",
    animation: "stretch",
    prescription: "15 min routine",
    targetMuscles: ["Hips", "Hamstrings", "Chest", "Spine"],
    difficulty: 1,
    description:
      "The single most important thing a desk worker can do. Fixes tight hips, opens the chest from hunched posture, and decompresses the spine.",
    howTo: [
      "Hip flexor stretch (lunge with back knee on ground): 1 min per side.",
      "Pigeon pose: 1 min per side.",
      "Standing hamstring stretch: 1 min per side.",
      "Doorway chest stretch: 1 min.",
      "Child's pose: 2 min.",
      "Supine spinal twist: 1 min per side.",
    ],
    notes: [
      "Breathe deep through every hold. Stretching without breath is just stress.",
      "Mild discomfort is OK; sharp pain is not - back off.",
      "Don't bounce - hold each stretch still.",
    ],
    mistakes: [
      "Rushing through stretches → defeats the purpose.",
      "Skipping the breath → the parasympathetic activation is half the benefit.",
    ],
  },
  walk: {
    slug: "walk",
    name: "Brisk Walk / Jog",
    category: "cardio",
    animation: "walk",
    prescription: "25–30 min",
    targetMuscles: ["Cardio", "Legs", "Mental health"],
    difficulty: 1,
    description:
      "Don't underestimate this. A brisk walk daily lowers blood pressure, improves mood, and burns fat without taxing recovery.",
    howTo: [
      "Walk briskly - fast enough that you could talk but couldn't sing.",
      "Maintain upright posture, arms swinging naturally.",
      "Keep gaze 10 ft ahead, not at your feet.",
    ],
    notes: [
      "In Greater Noida summers - go before 7 AM or after 7 PM. Carry water.",
      "Try varied terrain (park, slight inclines) for more benefit.",
      "Use the time for podcasts, music, or just thinking - no phone scrolling.",
    ],
    mistakes: [
      "Strolling at a chill pace → not enough to count.",
      "Walking with headphones blasting in traffic → unsafe, stay aware.",
    ],
  },
  neckRoll: {
    slug: "warmup-routine",
    name: "Daily Warm-Up",
    category: "warmup",
    animation: "neckRoll",
    prescription: "5 min, every session",
    targetMuscles: ["Joints", "Activation", "Mobility"],
    difficulty: 1,
    description:
      "Non-negotiable before any workout. Five minutes prevents weeks of injury. Get blood flowing, joints lubricated, nervous system primed.",
    howTo: [
      "Neck rolls - 30 sec each direction.",
      "Shoulder rolls - 30 sec each direction.",
      "Arm circles - 30 sec each direction.",
      "Hip circles - 30 sec.",
      "Cat-cow stretch - 1 min.",
      "Jumping jacks - 1 min.",
      "Slow bodyweight squats - 20 reps.",
    ],
    notes: [
      "This is mobility + activation, not a stretching session. Move continuously.",
      "By the end, you should be slightly warm and breathing harder - that's the signal you're ready.",
    ],
    mistakes: [
      "Skipping it because you're 'pressed for time' → wrecks recovery and risks injury.",
      "Static stretching cold muscles → save deep stretches for after the workout.",
    ],
  },
};

export const days: Day[] = [
  {
    slug: "monday",
    name: "Monday",
    focus: "Push - Chest, Shoulders, Triceps",
    emoji: "💪",
    intensity: "Hard",
    estMinutes: 35,
    blurb: "Open the week with everything that presses. Your chest, shoulders, and triceps run the show.",
    blocks: [
      { title: "Warm-up", exercises: ["neckRoll"] },
      {
        title: "Main work",
        rounds: 3,
        rest: "60 sec between rounds",
        exercises: ["pushup", "pikePushup", "diamondPushup", "shoulderTap", "handstand"],
      },
      { title: "Finisher", exercises: ["plank"] },
    ],
  },
  {
    slug: "tuesday",
    name: "Tuesday",
    focus: "Pull + Core - Back, Biceps, Abs",
    emoji: "🪢",
    intensity: "Moderate",
    estMinutes: 35,
    blurb: "Undo yesterday's pushing with a heavy dose of pulling. Then carve out a core that survives long flights.",
    blocks: [
      { title: "Warm-up", exercises: ["neckRoll"] },
      {
        title: "Main work",
        rounds: 3,
        exercises: ["row", "superman", "snowAngel", "hollowHold", "bicycleCrunch", "legRaise"],
      },
      { title: "Finisher", exercises: ["deadHang"] },
    ],
  },
  {
    slug: "wednesday",
    name: "Wednesday",
    focus: "Legs - Glutes, Quads, Hamstrings",
    emoji: "🦵",
    intensity: "Hard",
    estMinutes: 40,
    blurb:
      "The most important day for desk workers. Strong legs and glutes = no more lower back pain. Don't skip leg day.",
    blocks: [
      { title: "Warm-up", exercises: ["neckRoll"] },
      {
        title: "Main work",
        rounds: 3,
        exercises: ["squat", "lunge", "gluteBridge", "bulgarianSplit", "wallSit", "calfRaise"],
      },
      { title: "Finisher", exercises: ["wallSit"] },
    ],
  },
  {
    slug: "thursday",
    name: "Thursday",
    focus: "Mobility + Cardio - Active Recovery",
    emoji: "🧘",
    intensity: "Light",
    estMinutes: 40,
    blurb: "Active recovery. Walk, stretch, breathe. Your muscles rebuild here - don't sleep on this day.",
    blocks: [
      { title: "Cardio", exercises: ["walk"] },
      { title: "Full-body stretch", exercises: ["stretch"] },
    ],
  },
  {
    slug: "friday",
    name: "Friday",
    focus: "Full-Body HIIT - 20 min Finisher",
    emoji: "🔥",
    intensity: "Hard",
    estMinutes: 25,
    blurb: "Short. Brutal. End the work-week by burning everything off. 4 rounds, 40 sec on / 20 sec off.",
    blocks: [
      { title: "Warm-up", exercises: ["neckRoll"] },
      {
        title: "HIIT circuit",
        rounds: 4,
        rest: "20 sec between exercises, 1 min between rounds",
        exercises: ["burpee", "mountainClimber", "jumpSquat", "pushup", "highKnees"],
      },
    ],
  },
  {
    slug: "saturday",
    name: "Saturday",
    focus: "Active Rest - Long Walk",
    emoji: "🚶",
    intensity: "Light",
    estMinutes: 45,
    blurb: "Get outside. Walk for 45 minutes. No structured workout - just movement and sunlight.",
    blocks: [{ title: "Movement", exercises: ["walk", "stretch"] }],
  },
  {
    slug: "sunday",
    name: "Sunday",
    focus: "Rest - Full Recovery",
    emoji: "😴",
    intensity: "Rest",
    estMinutes: 0,
    blurb: "Full rest day. Sleep in. Eat well. Plan the week. Your body needs this as much as it needs the workouts.",
    blocks: [{ title: "Optional light walk", exercises: ["walk"] }],
  },
];

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return Object.values(exercises).find((e) => e.slug === slug);
}

export function getDayBySlug(slug: string): Day | undefined {
  return days.find((d) => d.slug === slug);
}

export function getExerciseByKey(key: string): Exercise | undefined {
  return exercises[key];
}
