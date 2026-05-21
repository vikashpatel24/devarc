"use client";
import { motion } from "framer-motion";
import {
  FigureFrame,
  Shadow,
  Bone,
  Head,
  Foot,
  Hand,
  Arm,
  Joint,
  At,
  Rot,
  Torso,
  SIZE,
  GROUND_Y,
  loop,
} from "./_shared";

// =================== FULL-BODY STRETCH (forward fold) ===================
// Side view, facing right. Figure stands, then hinges forward at the hip,
// reaching hands toward the floor near the feet, then returns. Knees stay
// nearly straight with a tiny soft bend at full fold.
export function StretchAnim() {
  const DUR = 4;
  // Geometry — feet planted on the ground.
  const HIP_X = 200;
  const ANKLE_Y = GROUND_Y;
  const HIP_Y = ANKLE_Y - SIZE.shin - SIZE.thigh; // 146

  // Hip-hinge fold: 0 (standing) -> ~95° forward bend -> back to 0.
  // In our rotation convention, 0 points down. Positive = CCW. The figure
  // faces right, so a forward fold rotates the torso clockwise = negative.

  // Torso angle: 0 = upright, increasing = folding forward.
  // 120° brings the spine past horizontal so the head reaches down toward
  // the floor (a true forward fold).
  const fold = [0, 120, 120, 0];
  // Slight knee softening at the bottom of the fold.
  const kneeFlex = [0, 10, 10, 0];
  // Arms hang under gravity. In the body-local frame the shoulder must
  // rotate by +fold so the arm stays world-vertical (compensates for the
  // body's forward rotation of -fold). A tiny lead/lag gives life.
  const shoulder = fold.map((v) => v + 5);
  const elbow = [0, 12, 12, 0]; // tiny natural elbow softness
  // Head/neck: when folded, head hangs heavy below the spine end.
  // In body frame this is a small forward nod beyond the spine direction.
  const neck = [0, 18, 18, 0];

  return (
    <FigureFrame>
      <Shadow cx={HIP_X} rx={55} opacity={0.16} />

      {/* Feet planted on the ground. Default Foot extends in +x. */}
      <At x={HIP_X - 6} y={ANKLE_Y}>
        <Foot opacity={0.55} />
      </At>
      <At x={HIP_X - 6} y={ANKLE_Y}>
        <Foot />
      </At>

      {/* Legs — anchored at hip. Slight bend at fold; otherwise straight.
          We don't translate the hip, so the leg root stays still and
          the shins continue to land at the ground (with a tiny knee push
          forward only at full fold which is biomechanically accurate). */}
      <At x={HIP_X} y={HIP_Y}>
        {/* Far leg first */}
        <Joint
          rotate={kneeFlex.map((v) => -(v + 2))}
          duration={DUR}
          ease="easeInOut"
        >
          <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
          <At x={0} y={SIZE.thigh}>
            <Joint
              rotate={kneeFlex.map((v) => v + 2)}
              duration={DUR}
              ease="easeInOut"
            >
              <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
            </Joint>
          </At>
        </Joint>
        {/* Near leg */}
        <Joint rotate={kneeFlex.map((v) => -v)} duration={DUR} ease="easeInOut">
          <Bone length={SIZE.thigh} width={SIZE.thighW} />
          <At x={0} y={SIZE.thigh}>
            <Joint rotate={kneeFlex} duration={DUR} ease="easeInOut">
              <Bone length={SIZE.shin} width={SIZE.shinW} />
            </Joint>
          </At>
        </Joint>
      </At>

      {/* Upper body: pivots at the hip. We orient so 0 = spine points UP.
          Increasing fold rotates the figure forward (clockwise in screen
          space, which is negative in our CCW-positive convention). */}
      <g>
        <At x={HIP_X} y={HIP_Y}>
          {/* Negate fold so figure folds forward (to the right) */}
          <Joint
            rotate={fold.map((v) => -v)}
            duration={DUR}
            ease="easeInOut"
          >
            {/* Inside this joint, +y still means "outward from hip". We want
                "up" along the spine, so flip with a static 180° Rot. */}
            <Rot deg={180}>
              {/* Spine extends up from hip. */}
              <Bone length={SIZE.torso} width={SIZE.torsoW} />

              {/* Neck + head at the top of the spine */}
              <At x={0} y={SIZE.torso + SIZE.neck}>
                <Joint rotate={neck.map((v) => -v)} duration={DUR} ease="easeInOut">
                  {/* In flipped frame, head sits "above" the neck, i.e. +y */}
                  <At x={0} y={SIZE.head}>
                    <Head />
                  </At>
                </Joint>
              </At>

              {/* Shoulders sit just below the top of the spine (in the
                  flipped frame, "below the top" means slightly less y).
                  Arms hang opposite of the spine direction — i.e. "down"
                  in world frame. In the flipped frame, that's a 180°
                  rotation so arms extend +y again? No: spine extends +y
                  (which is world-up). Arms hang world-down = flipped-(-y).
                  Easiest: don't flip arms with the spine; instead place
                  them via a Rot 180 so they extend along world-down within
                  this flipped frame. */}
              <At x={0} y={SIZE.torso - 4}>
                <Rot deg={180}>
                  {/* Near arm */}
                  <Joint rotate={shoulder} duration={DUR} ease="easeInOut">
                    <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                    <At x={0} y={SIZE.upperArm}>
                      <Joint rotate={elbow} duration={DUR} ease="easeInOut">
                        <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                        <At x={0} y={SIZE.forearm}>
                          <Hand />
                        </At>
                      </Joint>
                    </At>
                  </Joint>
                  {/* Far arm */}
                  <Joint
                    rotate={shoulder.map((v) => v - 2)}
                    duration={DUR}
                    ease="easeInOut"
                  >
                    <Bone
                      length={SIZE.upperArm}
                      width={SIZE.upperArmW}
                      opacity={0.55}
                    />
                    <At x={0} y={SIZE.upperArm}>
                      <Joint
                        rotate={elbow.map((v) => v + 2)}
                        duration={DUR}
                        ease="easeInOut"
                      >
                        <Bone
                          length={SIZE.forearm}
                          width={SIZE.forearmW}
                          opacity={0.55}
                        />
                        <At x={0} y={SIZE.forearm}>
                          <Hand opacity={0.55} />
                        </At>
                      </Joint>
                    </At>
                  </Joint>
                </Rot>
              </At>
            </Rot>
          </Joint>
        </At>
      </g>
    </FigureFrame>
  );
}

// =================== WALK ===================
// Side view, figure facing right. Arms swing in opposition to legs.
// Body bobs ~3px (lowest at mid-stance, highest at mid-swing).
export function WalkAnim() {
  const DUR = 1.4;

  // Geometry — average standing pose. Feet on the ground at GROUND_Y.
  const CENTER_X = 200;
  const HIP_Y = GROUND_Y - SIZE.shin - SIZE.thigh; // 146
  const NECK_TOP_Y = HIP_Y - SIZE.torso;            // 90

  // Body bob: two dips per cycle (lowest at each foot-strike).
  const bob = [0, -3, 0, -3, 0];
  const bobTimes = [0, 0.25, 0.5, 0.75, 1];

  // Walking cycle keyframes (one full stride = one cycle).
  // Times across the cycle: heel-strike → mid-stance → toe-off → mid-swing → heel-strike

  // NEAR leg: starts at heel-strike forward, sweeps back, lifts and swings.
  //   - 0.00: leg forward (heel-strike), thigh +22, knee almost straight.
  //   - 0.25: mid-stance, thigh ~0, knee slightly bent (weight-accept).
  //   - 0.50: toe-off, thigh -18, knee bending up (~40°).
  //   - 0.75: mid-swing, thigh +12, knee deeply flexed (~65°).
  //   - 1.00: heel-strike again, thigh +22, knee straight.
  // Shin rotation is always >= 0 (knee can only flex, not hyperextend).
  const nearThigh = [22, 0, -18, 12, 22];
  const nearShin = [5, 12, 40, 65, 5];

  // FAR leg: half-cycle phase shift — exactly opposite gait phase.
  const farThigh = [-18, 12, 22, 0, -18];
  const farShin = [40, 65, 5, 12, 40];

  // Arms — swing in opposition to ipsilateral leg. The NEAR arm swings
  // opposite to the NEAR leg => phase-shifted by half a cycle.
  // 0 = hangs straight down. Positive = forward (CCW since figure faces right).
  const nearShoulder = [-25, 0, 25, 0, -25]; // back at heel-strike, forward at toe-off
  const nearElbow = [10, 25, 15, 25, 10];    // natural elbow flex throughout swing

  const farShoulder = [25, 0, -25, 0, 25];
  const farElbow = [15, 25, 10, 25, 15];

  // Foot rotation — heel-toe transitions in world frame. The total world
  // rotation of the foot = thigh + shin + foot. To get the foot looking
  // approximately horizontal during ground contact (with subtle heel/toe
  // pitch) we counter most of the shin rotation.
  //   - Heel-strike: heel down, toes up in world (~+10°)
  //   - Mid-stance:  flat
  //   - Toe-off:     toes down, heel up (~-15°)
  //   - Mid-swing:   roughly horizontal for clearance
  //   - Heel-strike: ~+10
  // Computed from desired-world-rot minus (thigh + shin) at each phase.
  const nearFoot = [-17, -12, -37, -77, -17];
  const farFoot = [-37, -77, -17, -12, -37];

  return (
    <FigureFrame>
      <motion.g
        animate={{ rx: [50, 56, 50, 56, 50], opacity: [0.18, 0.14, 0.18, 0.14, 0.18] }}
        transition={loop(DUR)}
      >
        <Shadow cx={CENTER_X} rx={52} />
      </motion.g>

      {/* Everything that bobs together: head, torso, hips, arms, legs */}
      <motion.g
        animate={{ y: bob }}
        transition={{
          duration: DUR,
          repeat: Infinity,
          ease: "easeInOut",
          times: bobTimes,
        }}
      >
        {/* Torso + head — anchored at neck top, spine extends down */}
        <At x={CENTER_X} y={NECK_TOP_Y}>
          {/* Slight torso lean forward — walkers lean ~3° */}
          <Rot deg={-3}>
            <Torso />
            <At x={0} y={-SIZE.neck - SIZE.head + 2}>
              <Head />
            </At>
          </Rot>
        </At>

        {/* Arms anchored just below neck top (shoulders) */}
        <At x={CENTER_X} y={NECK_TOP_Y + 4}>
          {/* Far arm (drawn first so near arm overlaps it) */}
          <Arm
            upper={farShoulder}
            fore={farElbow}
            duration={DUR}
            side={0.55}
          />
          {/* Near arm */}
          <Arm
            upper={nearShoulder}
            fore={nearElbow}
            duration={DUR}
          />
        </At>

        {/* Legs anchored at hip */}
        <At x={CENTER_X} y={HIP_Y}>
          {/* Far leg first (back layer) */}
          <Joint rotate={farThigh} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
            <At x={0} y={SIZE.thigh}>
              <Joint rotate={farShin} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                <At x={0} y={SIZE.shin}>
                  <Joint rotate={farFoot} duration={DUR}>
                    <Foot opacity={0.55} />
                  </Joint>
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Near leg */}
          <Joint rotate={nearThigh} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} />
            <At x={0} y={SIZE.thigh}>
              <Joint rotate={nearShin} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} />
                <At x={0} y={SIZE.shin}>
                  <Joint rotate={nearFoot} duration={DUR}>
                    <Foot />
                  </Joint>
                </At>
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== NECK ROLL / WARMUP ===================
// Figure stands facing the viewer. Head traces a slow circle around the
// neck base. Body is otherwise still. We achieve the circular head path
// by parenting the head inside a group whose rotation is animated linearly
// 0 -> 360, with the head offset along +y from the pivot.
export function NeckRollAnim() {
  // Geometry — facing the viewer, symmetric pose. Sized so feet land
  // exactly on GROUND_Y.
  const CENTER_X = 200;
  const ANKLE_Y = GROUND_Y;                          // 230
  const HIP_Y = ANKLE_Y - SIZE.shin - SIZE.thigh;    // 146
  const NECK_TOP_Y = HIP_Y - SIZE.torso;             // 90

  // Head offset radius from the pivot — equal to the neck length plus the
  // head radius so the bottom of the head sits just above the neck base.
  const HEAD_OFFSET = SIZE.neck + SIZE.head;

  // Very subtle chest sway from breathing — keeps it from feeling frozen.
  const breath = [0, -1, 0];

  return (
    <FigureFrame>
      <Shadow cx={CENTER_X} rx={58} opacity={0.16} />

      {/* Feet planted — front-facing, toes point outward slightly */}
      <At x={CENTER_X - 10} y={ANKLE_Y}>
        <Rot deg={170}>
          <Foot />
        </Rot>
      </At>
      <At x={CENTER_X + 10} y={ANKLE_Y}>
        <Rot deg={10}>
          <Foot opacity={0.85} />
        </Rot>
      </At>

      {/* Whole body breathes gently */}
      <motion.g animate={{ y: breath }} transition={loop(3.6)}>
        {/* Legs — anchored at hips, slight stance width */}
        <At x={CENTER_X - 7} y={HIP_Y}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} />
          <At x={0} y={SIZE.thigh}>
            <Bone length={SIZE.shin} width={SIZE.shinW} />
          </At>
        </At>
        <At x={CENTER_X + 7} y={HIP_Y}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.92} />
          <At x={0} y={SIZE.thigh}>
            <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.92} />
          </At>
        </At>

        {/* Torso — neck top down to hips */}
        <At x={CENTER_X} y={NECK_TOP_Y}>
          <Torso />
        </At>

        {/* Arms hanging naturally at sides — slightly out at the shoulder */}
        <At x={CENTER_X - 11} y={NECK_TOP_Y + 6}>
          <Rot deg={10}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              <Rot deg={-6}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Rot>
            </At>
          </Rot>
        </At>
        <At x={CENTER_X + 11} y={NECK_TOP_Y + 6}>
          <Rot deg={-10}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.92} />
            <At x={0} y={SIZE.upperArm}>
              <Rot deg={6}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.92} />
                <At x={0} y={SIZE.forearm}>
                  <Hand opacity={0.92} />
                </At>
              </Rot>
            </At>
          </Rot>
        </At>

        {/* Head — orbits around the neck base. A parent group rotates 0->360
            linearly; the head sits offset along +y so it traces a circle.
            We also counter-rotate the head itself so it stays upright. */}
        <At x={CENTER_X} y={NECK_TOP_Y}>
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          >
            {/* Head offset upward from the pivot — in our convention, "up" is
                negative y. The Rot 180 below flips +y into -y, so a +y offset
                means "above" the pivot. */}
            <g transform={`translate(0 ${-HEAD_OFFSET})`}>
              {/* Counter-rotate so the head doesn't tumble — but we want a
                  subtle "follow" tilt so it feels like a real neck roll, not
                  a planet orbit. We achieve this by leaving a small ~0 tilt:
                  since Head is a circle this is purely cosmetic — but the
                  visible roll comes from the orbiting offset itself. */}
              <Head />
            </g>
          </motion.g>
        </At>
      </motion.g>
    </FigureFrame>
  );
}
