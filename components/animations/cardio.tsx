"use client";
import { motion } from "framer-motion";
import {
  FigureFrame,
  Shadow,
  Bone,
  Head,
  Hand,
  Leg,
  Joint,
  At,
  Rot,
  SIZE,
  loop,
} from "./_shared";

// =================== BURPEE ===================
// Side view, figure facing right. 4-phase cycle:
//   t=0     stand tall, arms at sides
//   t=0.25  deep squat, hands plant on floor between feet
//   t=0.5   plank, body horizontal, hands & feet on floor
//   t=0.75  airborne, jumping up with arms overhead
//   t=1     back to stand (loop)
//
// All keyframes go through "times: [0, 0.25, 0.5, 0.75, 1]" so framer's linear
// interpolation produces continuous flow between phases.
//
// Coordinate strategy: the PELVIS is the anchor that translates each phase.
// Inside the pelvis we have:
//   - the SPINE (a Joint rotated each phase), which carries torso, head, shoulders & arms
//   - the LEGS (Joints not rotated by spine), one near and one far
export function BurpeeAnim() {
  const DUR = 4;
  const TIMES = [0, 0.25, 0.5, 0.75, 1];

  // Pelvis world position at each phase.
  // y smaller = higher on screen.
  const PELVIS_X = [200, 200, 195, 200, 200];
  const PELVIS_Y = [148, 188, 175, 100, 148];

  // Spine local rotation (degrees, CW positive). 0 = torso bone points down.
  // 180 = torso points up (standing). 270 = horizontal-right (plank face right).
  // 250 = leaned forward & down (deep squat with chest near thighs).
  const SPINE = [180, 250, 270, 180, 180];

  // Arms (local to spine). Worked out so that hands end up where we want.
  //   Stand: world arm = 0 (hang down)  →  local = -180  (≡ 180)
  //   Squat: world arm ≈ 0 (planted)   →  local ≈ -250 (≡ 110)
  //   Plank: world arm = 0 (down)      →  local = -270 (≡ 90)
  //   Jump:  world arm = 180 (overhead) →  local = 0
  const ARM_UP = [180, 110, 90, 0, 180];
  const ARM_FORE = [0, 25, 0, 0, 0];

  // Legs (anchored at pelvis, NOT inside spine). World rotations.
  //   Stand: thigh 0, shin 0 (straight legs)
  //   Squat: thigh forward (down-right), shins back to floor (deep tuck)
  //   Plank: legs straight, angled down-and-back (down-left, since face right)
  //   Jump:  legs slightly tucked
  const THIGH_NEAR = [0, -65, 50, -5, 0];
  const SHIN_NEAR = [0, 110, 5, 15, 0];
  const THIGH_FAR = [0, -60, 52, 0, 0];
  const SHIN_FAR = [0, 105, 5, 10, 0];

  return (
    <FigureFrame>
      {/* Shadow: shrinks & fades when airborne, widens during plank */}
      <motion.g
        animate={{
          rx: [55, 60, 90, 28, 55],
          opacity: [0.18, 0.18, 0.15, 0.06, 0.18],
          cx: [200, 200, 175, 200, 200],
        }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        <Shadow cx={200} rx={55} />
      </motion.g>

      {/* Pelvis translates through phases */}
      <motion.g
        animate={{ x: PELVIS_X, y: PELVIS_Y }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        {/* ===== Upper body: spine rotates, carrying torso/head/arms ===== */}
        <Joint rotate={SPINE} duration={DUR} ease="easeInOut">
          {/* Torso bone extends from pelvis (origin) along local +y */}
          <Bone length={SIZE.torso} width={SIZE.torsoW} />

          {/* At the top of torso = neck/shoulder line */}
          <At x={0} y={SIZE.torso}>
            {/* Head, sits just past neck along local +y (so above neck in standing) */}
            <At x={0} y={SIZE.head + 2}>
              <Head />
            </At>

            {/* Near arm */}
            <Joint rotate={ARM_UP} duration={DUR} ease="easeInOut">
              <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
              <At x={0} y={SIZE.upperArm}>
                <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                  <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                  <At x={0} y={SIZE.forearm}>
                    <Hand />
                  </At>
                </Joint>
              </At>
            </Joint>

            {/* Far arm - same motion, dimmed */}
            <Joint rotate={ARM_UP} duration={DUR} ease="easeInOut">
              <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
              <At x={0} y={SIZE.upperArm}>
                <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                  <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                  <At x={0} y={SIZE.forearm}>
                    <Hand opacity={0.55} />
                  </At>
                </Joint>
              </At>
            </Joint>
          </At>
        </Joint>

        {/* ===== Legs: anchored at pelvis, independent of spine ===== */}
        <Leg thigh={THIGH_FAR} shin={SHIN_FAR} duration={DUR} side={0.55} />
        <Leg thigh={THIGH_NEAR} shin={SHIN_NEAR} duration={DUR} />
      </motion.g>
    </FigureFrame>
  );
}

// =================== MOUNTAIN CLIMBER ===================
// Side view, face right. Static plank torso + arms; legs alternate driving knees
// up to the chest. Tight rhythm (~1.2s). Body stays taut, no bouncing.
export function MountainClimberAnim() {
  const DUR = 1.2;
  const HIP_X = 130;
  const HIP_Y = 165;
  const SHOULDER_X = 260;

  // Each leg cycle: 0 = back-extended (planted), 0.5 = knee tucked forward to chest
  // Two legs are 180° out of phase (one drives forward while the other extends back).
  // Thigh: world rotation. +45 ≈ down-back (down-left in face-right frame). -75 ≈ knee up forward.
  // Shin (local): when thigh is back (+45), shin continues nearly straight (small local).
  //               when thigh is forward (-75), shin tucks down toward floor (local ~ +90).
  const NEAR_THIGH = [45, -10, -75, -10, 45];
  const NEAR_SHIN = [5, 60, 105, 60, 5];

  const FAR_THIGH = [-75, -10, 45, -10, -75];
  const FAR_SHIN = [105, 60, 5, 60, 105];

  return (
    <FigureFrame>
      {/* Shadow stretched along the body - slight breathe */}
      <motion.g
        animate={{ rx: [85, 80, 85, 80, 85] }}
        transition={loop(DUR)}
      >
        <Shadow cx={(HIP_X + SHOULDER_X) / 2 + 10} rx={85} opacity={0.14} />
      </motion.g>

      {/* Static plank body - torso extends right from hip */}
      <At x={HIP_X} y={HIP_Y}>
        <Rot deg={-90}>
          <Bone length={SHOULDER_X - HIP_X} width={SIZE.torsoW - 2} />
        </Rot>
        {/* Head past shoulder */}
        <At x={SHOULDER_X - HIP_X + 18} y={-2}>
          <Head r={14} />
        </At>

        {/* ===== Legs, anchored at pelvis ===== */}
        {/* Far leg first (drawn behind) */}
        <Leg thigh={FAR_THIGH} shin={FAR_SHIN} duration={DUR} side={0.55} />
        {/* Near leg */}
        <Leg thigh={NEAR_THIGH} shin={NEAR_SHIN} duration={DUR} />
      </At>

      {/* Arms - straight down from shoulder to floor (static, supports the plank) */}
      <At x={SHOULDER_X} y={HIP_Y}>
        {/* Near arm - vertical down */}
        <Rot deg={0}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
          <At x={0} y={SIZE.upperArm}>
            <Rot deg={0}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} />
              <At x={0} y={SIZE.forearm}>
                <Hand />
              </At>
            </Rot>
          </At>
        </Rot>
      </At>
      <At x={SHOULDER_X - 6} y={HIP_Y}>
        {/* Far arm - vertical down, dimmed */}
        <Rot deg={0}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
          <At x={0} y={SIZE.upperArm}>
            <Rot deg={0}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
            </Rot>
          </At>
        </Rot>
      </At>
    </FigureFrame>
  );
}

// =================== JUMP SQUAT ===================
// Side view, face right. 4-phase cycle:
//   t=0     compressed (deep squat, ready to launch)
//   t=0.4   launching (legs extending, arms swinging up)
//   t=0.65  airborne apex (body 25px above standing, legs straight, arms overhead)
//   t=1     back to compressed (loop)
//
// Arms swing back→forward→overhead, mirroring a real loaded jump.
export function JumpSquatAnim() {
  const DUR = 1.4;
  const TIMES = [0, 0.4, 0.65, 1];

  // Pelvis Y: 175 = deep squat. 143 = standing. 118 = airborne apex (25px above stand).
  const PELVIS_Y = [175, 145, 118, 175];

  // Spine: leans slightly forward in squat (185-200), straight up at apex (180), back to lean
  const SPINE = [200, 185, 175, 200];

  // Near leg thigh (world): -40 = down-and-forward (squat), -5 = nearly down (airborne)
  const THIGH_NEAR = [-40, -20, -5, -40];
  // Shin (local): compensates so foot ends near floor when grounded; relaxes when airborne
  const SHIN_NEAR = [85, 40, 15, 85];

  const THIGH_FAR = [-45, -22, -8, -45];
  const SHIN_FAR = [88, 42, 18, 88];

  // Arms: +45 = swung back-down (loaded). 0 = vertical down. -180 = overhead.
  // World values; legs/arms are children of spine so subtract spine rot for local.
  // But arms here are inside the spine group - keeping math simple, we choose local values
  // that give the desired world arc. With spine ~180-200, local = world - spine.
  //   compress:  world +45  - spine 200 = local -155  (= 205)
  //   launch:    world -45  - spine 185 = local -230 (= 130)
  //   airborne:  world -180 - spine 175 = local -355 (= 5)
  //   compress:  205
  const ARM_UP = [205, 130, 5, 205];
  // Slight elbow bend in compress, straight at apex
  const ARM_FORE = [-30, -10, 0, -30];

  return (
    <FigureFrame>
      {/* Shadow shrinks + fades when airborne */}
      <motion.g
        animate={{ rx: [60, 50, 28, 60], opacity: [0.18, 0.15, 0.06, 0.18] }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        <Shadow cx={200} rx={60} />
      </motion.g>

      {/* Whole body translates */}
      <motion.g
        animate={{ y: PELVIS_Y }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        <At x={200} y={0}>
          {/* Spine + upper body */}
          <Joint rotate={SPINE} duration={DUR} ease="easeInOut">
            <Bone length={SIZE.torso} width={SIZE.torsoW} />
            <At x={0} y={SIZE.torso}>
              <At x={0} y={SIZE.head + 2}>
                <Head />
              </At>
              {/* Near arm */}
              <Joint rotate={ARM_UP} duration={DUR} ease="easeInOut">
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand />
                    </At>
                  </Joint>
                </At>
              </Joint>
              {/* Far arm */}
              <Joint rotate={ARM_UP} duration={DUR} ease="easeInOut">
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand opacity={0.55} />
                    </At>
                  </Joint>
                </At>
              </Joint>
            </At>
          </Joint>

          {/* Legs - anchored at pelvis */}
          <Leg thigh={THIGH_FAR} shin={SHIN_FAR} duration={DUR} side={0.55} />
          <Leg thigh={THIGH_NEAR} shin={SHIN_NEAR} duration={DUR} />
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== HIGH KNEES ===================
// Side view, face right. Running in place. Knees alternate driving up to hip height.
// Arms pump in opposition (far arm forward when near knee is up).
// Tight cycle ~0.9s. Body bobs ~2-3px per step (2 steps per cycle).
export function HighKneesAnim() {
  const DUR = 0.9;
  const TIMES = [0, 0.25, 0.5, 0.75, 1];

  // Body bobs twice per cycle (each foot strike). Lower y = higher in air.
  const PELVIS_Y = [-3, 0, -3, 0, -3];

  // Near leg (right): up at t=0, down at t=0.5
  //   thigh world: -85 = horizontal forward (knee at hip). 0 = straight down (planted).
  //   shin local: when thigh up, shin dangles → local = 0 - thigh = +85.
  //               when thigh down, shin straight → local = 0.
  const THIGH_NEAR = [-85, -45, 0, -45, -85];
  const SHIN_NEAR = [85, 50, 5, 50, 85];

  // Far leg (left): 180° out of phase
  const THIGH_FAR = [0, -45, -85, -45, 0];
  const SHIN_FAR = [5, 50, 85, 50, 5];

  // Near arm (right side, same side as near leg). When near leg UP, near arm BACK.
  // Upper arm world: +30 = down-back (back-down-left). -30 = down-front (down-right).
  // Local (inside spine which is +180 in standing): world = local + 180, so local = world - 180.
  //   near leg up:    arm back, world +30  →  local +30 - 180 = -150 ≡ 210
  //   near leg down:  arm forward, world -30 → local -30 - 180 = -210 ≡ 150
  const NEAR_ARM_UP = [210, 180, 150, 180, 210];

  // Far arm (opposite phase): forward when near knee is up
  const FAR_ARM_UP = [150, 180, 210, 180, 150];

  // Forearms bent ~90° at elbow for running form (slightly relaxes during swing)
  const ARM_FORE = [-95, -85, -95, -85, -95];

  return (
    <FigureFrame>
      <motion.g
        animate={{ rx: [54, 50, 54, 50, 54] }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        <Shadow cx={200} rx={54} opacity={0.17} />
      </motion.g>

      {/* Body bobs */}
      <motion.g
        animate={{ y: PELVIS_Y }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: TIMES }}
      >
        <At x={200} y={143}>
          {/* Spine - standing tall, very slight forward lean */}
          <Rot deg={183}>
            <Bone length={SIZE.torso} width={SIZE.torsoW} />
            <At x={0} y={SIZE.torso}>
              <At x={0} y={SIZE.head + 2}>
                <Head />
              </At>
              {/* Near arm */}
              <Joint rotate={NEAR_ARM_UP} duration={DUR} ease="easeInOut">
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand />
                    </At>
                  </Joint>
                </At>
              </Joint>
              {/* Far arm */}
              <Joint rotate={FAR_ARM_UP} duration={DUR} ease="easeInOut">
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={ARM_FORE} duration={DUR} ease="easeInOut">
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand opacity={0.55} />
                    </At>
                  </Joint>
                </At>
              </Joint>
            </At>
          </Rot>

          {/* Legs anchored at pelvis */}
          <Leg thigh={THIGH_FAR} shin={SHIN_FAR} duration={DUR} side={0.55} />
          <Leg thigh={THIGH_NEAR} shin={SHIN_NEAR} duration={DUR} />
        </At>
      </motion.g>
    </FigureFrame>
  );
}
