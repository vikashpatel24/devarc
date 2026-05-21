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
  Leg,
  Joint,
  At,
  Rot,
  SIZE,
  GROUND_Y,
  loop,
} from "./_shared";

// =================== BODYWEIGHT SQUAT ===================
// Side view facing right. Hip drops, knees bend forward, heels planted.
// Torso leans slightly forward at the bottom. Arms extend forward for balance.
export function SquatAnim() {
  const DUR = 2.6;
  // Anchor at the hip pivot. When standing tall the hip sits at HIP_Y_TOP.
  // At the bottom of the squat the hip drops to HIP_Y_BOTTOM.
  const HIP_X = 200;
  const HIP_Y_TOP = 142;
  const DROP = 28; // how much the hip drops at the bottom

  // Joint angles. 0 = bone points down. The figure faces right.
  // Visually: negative rotation tilts a bone toward the right (forward).
  // For the squat the knee tracks forward over the toes, so the thigh tilts forward
  // (negative). The shin counter-rotates (positive relative to the thigh) by a larger
  // amount so the shin returns close to vertical and the foot stays roughly planted.
  // Knee flexion (sum of shin rel) ≈ 95° at the bottom - a realistic deep squat.
  const thighA = [0, -50, 0];
  const shinA = [0, 95, 0];

  // Torso: vertical at the top, slight forward lean (~ -15 deg) at the bottom.
  const torsoA = [0, -15, 0];

  return (
    <FigureFrame>
      <Shadow cx={HIP_X} rx={48} opacity={0.18} />

      {/* The whole upper-body group translates down with the hip drop */}
      <motion.g
        animate={{ y: [0, DROP, 0] }}
        transition={loop(DUR)}
      >
        <At x={HIP_X} y={HIP_Y_TOP}>
          {/* Spine grows up from the hip; rotate around hip so torso tilts forward at depth */}
          <Joint rotate={torsoA} duration={DUR}>
            {/* Bone extends downward from origin, so we draw spine going UP by flipping 180 */}
            <Rot deg={180}>
              <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
            </Rot>
            {/* Head sits above the neck (which is torso-length up from the hip) */}
            <At x={0} y={-SIZE.torso - SIZE.head - 2}>
              <Head r={SIZE.head} />
            </At>
            {/* Shoulders are near the top of the torso */}
            <At x={0} y={-SIZE.torso + 4}>
              {/* Near arm - hangs down at the top, swings forward for balance at the bottom */}
              <Arm
                upper={[5, -75, 5]}
                fore={[-5, -10, -5]}
                duration={DUR}
              />
              {/* Far arm (slightly transparent) */}
              <Arm
                upper={[5, -75, 5]}
                fore={[-5, -10, -5]}
                duration={DUR}
                side={0.55}
              />
            </At>
          </Joint>
        </At>
      </motion.g>

      {/* Legs are anchored at the hip pivot, which moves down with the body */}
      <motion.g
        animate={{ y: [0, DROP, 0] }}
        transition={loop(DUR)}
      >
        <At x={HIP_X} y={HIP_Y_TOP}>
          {/* Far leg (slight transparency) */}
          <At x={-4} y={0}>
            <Leg thigh={thighA} shin={shinA} duration={DUR} side={0.55} />
          </At>
          {/* Near leg */}
          <At x={4} y={0}>
            <Leg thigh={thighA} shin={shinA} duration={DUR} />
          </At>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== REVERSE LUNGE ===================
// Side view. Standing tall, then step one foot back into a long stride.
// Back knee dips close to floor; front shin stays roughly vertical.
// Alternates sides - each side gets half the cycle.
export function LungeAnim() {
  const DUR = 4.4;
  const HIP_X = 200;
  const HIP_Y = 142;
  // Hip drops modestly while the rear knee descends; full leg length is ~84 px
  // and the floor is ~88 px below the hip, so DROP needs to stay small or the
  // front foot would dig through the ground.
  const DROP = 14;

  // Five-keyframe timeline for both sides:
  // 0    : standing tall
  // 0.25 : right leg stepped back, deep lunge
  // 0.5  : back to standing
  // 0.75 : left leg stepped back, deep lunge
  // 1    : standing
  const times = [0, 0.25, 0.5, 0.75, 1];

  // Hip vertical motion: drops on each lunge
  const hipY = [0, DROP, 0, DROP, 0];

  // Each leg alternates between the BACK pose (thigh +50, shin -60 - heel raised,
  // toe just off the floor) and the FRONT pose (thigh -45, shin +59 - knee over toe,
  // foot planted). At the standing frames both legs are vertical (0/0).
  const rightThigh = [0, 50, 0, -45, 0];
  const rightShin = [0, -60, 0, 59, 0];
  const leftThigh = [0, -45, 0, 50, 0];
  const leftShin = [0, 59, 0, -60, 0];

  // Torso stays mostly upright; a hint of forward lean at the bottom
  const torsoTilt = [0, -10, 0, -10, 0];

  return (
    <FigureFrame>
      <Shadow cx={HIP_X} rx={56} opacity={0.16} />

      <motion.g
        animate={{ y: hipY }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
      >
        <At x={HIP_X} y={HIP_Y}>
          <motion.g
            animate={{ rotate: torsoTilt }}
            transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
          >
            <Rot deg={180}>
              <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
            </Rot>
            <At x={0} y={-SIZE.torso - SIZE.head - 2}>
              <Head r={SIZE.head} />
            </At>
            {/* Shoulders */}
            <At x={0} y={-SIZE.torso + 4}>
              {/* Near arm - gentle forward swing during the lunge dip */}
              <motion.g
                animate={{ rotate: [10, -35, 10, -35, 10] }}
                transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
              >
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                <At x={0} y={SIZE.upperArm}>
                  <motion.g
                    animate={{ rotate: [0, -20, 0, -20, 0] }}
                    transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
                  >
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand />
                    </At>
                  </motion.g>
                </At>
              </motion.g>
              {/* Far arm - faded */}
              <motion.g
                animate={{ rotate: [-10, 30, -10, 30, -10] }}
                transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
              >
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                <At x={0} y={SIZE.upperArm}>
                  <motion.g
                    animate={{ rotate: [0, 15, 0, 15, 0] }}
                    transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
                  >
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                  </motion.g>
                </At>
              </motion.g>
            </At>
          </motion.g>
        </At>
      </motion.g>

      {/* Legs - hip translates with body */}
      <motion.g
        animate={{ y: hipY }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
      >
        <At x={HIP_X} y={HIP_Y}>
          {/* Far leg = left (slight transparency) */}
          <At x={-4} y={0}>
            <motion.g
              animate={{ rotate: leftThigh }}
              transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
            >
              <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
              <At x={0} y={SIZE.thigh}>
                <motion.g
                  animate={{ rotate: leftShin }}
                  transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
                >
                  <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                  <At x={0} y={SIZE.shin}>
                    <Foot opacity={0.55} />
                  </At>
                </motion.g>
              </At>
            </motion.g>
          </At>
          {/* Near leg = right */}
          <At x={4} y={0}>
            <motion.g
              animate={{ rotate: rightThigh }}
              transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
            >
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                <motion.g
                  animate={{ rotate: rightShin }}
                  transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
                >
                  <Bone length={SIZE.shin} width={SIZE.shinW} />
                  <At x={0} y={SIZE.shin}>
                    <Foot />
                  </At>
                </motion.g>
              </At>
            </motion.g>
          </At>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== BULGARIAN SPLIT SQUAT ===================
// Side view facing right. Back foot rests on a bench (faint horizontal line).
// Front leg flexes deeply; back leg follows along.
export function BulgarianSplitAnim() {
  const DUR = 2.8;
  // Front foot is planted in front; bench sits behind the figure.
  // We anchor at the hip and let everything compose downward from there.
  const HIP_X = 230;
  const HIP_Y_TOP = 142;
  const DROP = 28;

  // Bench geometry - drawn as a faint line at y ~ 200. The back foot rests on the
  // bench top - we size and position it so the foot endpoint lands between X1 and X2.
  const BENCH_Y = 200;
  const BENCH_X1 = 90;
  const BENCH_X2 = 180;

  // Front leg: at the top the leg is nearly straight; at the bottom it flexes deep
  // (knee over forward toe). Same convention as the squat.
  const frontThigh = [-8, -50, -8];
  const frontShin = [10, 95, 10];

  // Back leg: extended behind the hip, foot resting on the bench.
  // Positive rotation tilts the bone toward the left (back of the figure).
  // Geometry tuned so the back ankle stays at y ~ 197 (foot sits on bench at y=200).
  const backThigh = [50, 60, 50];
  // Shin rel: at the top the shin is nearly aligned with the thigh; at the bottom it
  // flexes more (knee bends) to keep the ankle anchored on the bench.
  const backShin = [-5, 23, -5];

  return (
    <FigureFrame>
      <Shadow cx={HIP_X + 10} rx={42} opacity={0.16} />

      {/* Faint bench */}
      <line
        x1={BENCH_X1}
        y1={BENCH_Y}
        x2={BENCH_X2}
        y2={BENCH_Y}
        stroke="currentColor"
        strokeOpacity={0.22}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line
        x1={BENCH_X1 + 4}
        y1={BENCH_Y + 4}
        x2={BENCH_X2 - 4}
        y2={BENCH_Y + 4}
        stroke="currentColor"
        strokeOpacity={0.08}
        strokeWidth={1.5}
      />
      {/* Bench legs */}
      <line
        x1={BENCH_X1 + 6}
        y1={BENCH_Y}
        x2={BENCH_X1 + 6}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.14}
        strokeWidth={1.5}
      />
      <line
        x1={BENCH_X2 - 6}
        y1={BENCH_Y}
        x2={BENCH_X2 - 6}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.14}
        strokeWidth={1.5}
      />

      {/* Upper body translates down with the hip */}
      <motion.g
        animate={{ y: [0, DROP, 0] }}
        transition={loop(DUR)}
      >
        <At x={HIP_X} y={HIP_Y_TOP}>
          {/* Torso - slight forward lean at the bottom */}
          <Joint rotate={[-5, -18, -5]} duration={DUR}>
            <Rot deg={180}>
              <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
            </Rot>
            <At x={0} y={-SIZE.torso - SIZE.head - 2}>
              <Head r={SIZE.head} />
            </At>
            {/* Shoulders */}
            <At x={0} y={-SIZE.torso + 4}>
              {/* Near arm - relaxed at the side, hands clasped in front */}
              <Joint rotate={[18, 8, 18]} duration={DUR}>
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={[-30, -50, -30]} duration={DUR}>
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand />
                    </At>
                  </Joint>
                </At>
              </Joint>
              {/* Far arm - faded */}
              <Joint rotate={[18, 8, 18]} duration={DUR}>
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={[-30, -50, -30]} duration={DUR}>
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                  </Joint>
                </At>
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>

      {/* Legs - hip translates with body */}
      <motion.g
        animate={{ y: [0, DROP, 0] }}
        transition={loop(DUR)}
      >
        <At x={HIP_X} y={HIP_Y_TOP}>
          {/* Back leg - faded since it's the far/anatomically supporting leg */}
          <At x={-4} y={0}>
            <Joint rotate={backThigh} duration={DUR}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
              <At x={0} y={SIZE.thigh}>
                <Joint rotate={backShin} duration={DUR}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                  <At x={0} y={SIZE.shin}>
                    <Foot opacity={0.55} flip />
                  </At>
                </Joint>
              </At>
            </Joint>
          </At>
          {/* Front leg */}
          <At x={4} y={0}>
            <Joint rotate={frontThigh} duration={DUR}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                <Joint rotate={frontShin} duration={DUR}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} />
                  <At x={0} y={SIZE.shin}>
                    <Foot />
                  </At>
                </Joint>
              </At>
            </Joint>
          </At>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== GLUTE BRIDGE ===================
// Supine view, head to the right. Shoulders/upper back stay on the floor,
// hips lift to form a straight line from shoulders to knees. Brief squeeze at the top.
export function GluteBridgeAnim() {
  const DUR = 3.0;
  // Pause at the top for the glute squeeze
  const times = [0, 0.35, 0.55, 1];

  // Coordinates in the static (non-rotating) scene.
  // Body lies along the ground, head to the right.
  const SHOULDER_X = 290;
  const SHOULDER_Y = GROUND_Y - 8;
  const KNEE_X = 150;
  const FOOT_X = 120;
  // The HIP point lifts vertically: rest -> peak -> rest
  const hipY = [GROUND_Y - 8, GROUND_Y - 8, GROUND_Y - 48, GROUND_Y - 48];
  // For the bridge, we animate the torso as a line from shoulder to hip,
  // and a thigh from hip to knee, both as motion lines.

  return (
    <FigureFrame>
      {/* Soft floor shadow that gets a touch bigger as the figure lifts */}
      <motion.g
        animate={{ opacity: [0.18, 0.18, 0.12, 0.18], scaleX: [1, 1, 1.15, 1] }}
        style={{ transformOrigin: "200px 232px" }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
      >
        <Shadow cx={200} rx={80} />
      </motion.g>

      {/* Head - rests on the floor */}
      <At x={SHOULDER_X + SIZE.head + 6} y={SHOULDER_Y - SIZE.head + 4}>
        <Head r={SIZE.head} />
      </At>

      {/* Static shoulder/upper-back anchor: a short capsule under the shoulders */}
      <g transform={`translate(${SHOULDER_X - 12} ${SHOULDER_Y})`}>
        <Rot deg={90}>
          <Bone length={28} width={SIZE.torsoW - 4} opacity={0.92} />
        </Rot>
      </g>

      {/* Torso bone: shoulder (right) to hip (left). We draw it as a line so we can
          animate both endpoints - the hip endpoint lifts. */}
      <motion.line
        x1={SHOULDER_X - 16}
        y1={SHOULDER_Y}
        x2={210}
        animate={{ y2: hipY }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
        stroke="currentColor"
        strokeWidth={SIZE.torsoW - 2}
        strokeLinecap="round"
      />

      {/* Thigh: hip to knee. Knee stays at (KNEE_X, GROUND_Y - 48ish) but actually
          the knee is roughly above the foot when hips are up. We hold knee X fixed
          and let the y move with the hip - knee follows the same vertical motion
          since hip-knee-foot forms a triangle and the foot is planted. */}
      <motion.line
        x1={210}
        x2={KNEE_X}
        animate={{
          y1: hipY,
          y2: [GROUND_Y - 8, GROUND_Y - 8, GROUND_Y - 52, GROUND_Y - 52],
        }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
        stroke="currentColor"
        strokeWidth={SIZE.thighW}
        strokeLinecap="round"
      />

      {/* Shin: knee to foot. Foot stays planted; knee lifts. */}
      <motion.line
        x1={KNEE_X}
        x2={FOOT_X}
        y2={GROUND_Y - 2}
        animate={{ y1: [GROUND_Y - 8, GROUND_Y - 8, GROUND_Y - 52, GROUND_Y - 52] }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times }}
        stroke="currentColor"
        strokeWidth={SIZE.shinW}
        strokeLinecap="round"
      />

      {/* Foot - flat on the ground */}
      <g transform={`translate(${FOOT_X - 4} ${GROUND_Y - 3})`}>
        <Foot flip />
      </g>

      {/* Arms resting at the sides - two short capsules along the floor */}
      <g transform={`translate(${SHOULDER_X - 30} ${SHOULDER_Y + 6})`}>
        <Rot deg={-90}>
          <Bone length={SIZE.upperArm + SIZE.forearm - 8} width={SIZE.upperArmW - 2} opacity={0.55} />
        </Rot>
      </g>
      <g transform={`translate(${SHOULDER_X - 30} ${SHOULDER_Y + 14})`}>
        <Rot deg={-90}>
          <Bone length={SIZE.upperArm + SIZE.forearm - 8} width={SIZE.upperArmW - 2} />
        </Rot>
      </g>
    </FigureFrame>
  );
}

// =================== WALL SIT ===================
// Back flat against a vertical dashed wall on the left. Thighs parallel to floor,
// knees at 90 degrees. Static hold with subtle fatigue shake.
export function WallSitAnim() {
  const DUR = 3.0;

  // Wall is the vertical dashed line at x = WALL_X
  const WALL_X = 110;

  // Hip is against the wall, thighs run horizontally to the right.
  const HIP_X = WALL_X + (SIZE.torsoW - 2) / 2 + 2; // torso flush to wall
  const HIP_Y = 170;
  // Knees: thigh = SIZE.thigh horizontal -> KNEE_X
  const KNEE_X = HIP_X + SIZE.thigh;
  const KNEE_Y = HIP_Y;
  // Shins drop straight down - foot at KNEE_X, GROUND_Y
  const FOOT_X = KNEE_X;

  return (
    <FigureFrame>
      {/* Dashed wall on the left */}
      <line
        x1={WALL_X}
        y1={30}
        x2={WALL_X}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.32}
        strokeWidth={2}
        strokeDasharray="6 6"
      />
      <line
        x1={WALL_X - 4}
        y1={30}
        x2={WALL_X - 4}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.08}
        strokeWidth={1}
      />

      <Shadow cx={FOOT_X} rx={18} opacity={0.12} />

      {/* Fatigue shake: tiny 1-2px jitter on the whole figure */}
      <motion.g
        animate={{ x: [0, 1, -1, 0.5, 0], y: [0, -0.5, 0.5, -0.3, 0] }}
        transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Torso runs vertically upward from the hip, flush to the wall */}
        <At x={HIP_X} y={HIP_Y}>
          {/* Slight tilt back as if pressing into the wall */}
          <Rot deg={177}>
            <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
          </Rot>
          {/* Head sits above the top of the torso */}
          <At x={-2} y={-SIZE.torso - SIZE.head - 1}>
            <Head r={SIZE.head} />
          </At>

          {/* Shoulders near the top of the torso */}
          <At x={0} y={-SIZE.torso + 6}>
            {/* Near arm rests on top of the thigh - upper arm points down-forward,
                forearm bends back along the thigh. */}
            <Rot deg={-30}>
              <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
              <At x={0} y={SIZE.upperArm}>
                <Rot deg={-60}>
                  <Bone length={SIZE.forearm - 6} width={SIZE.forearmW} />
                  <At x={0} y={SIZE.forearm - 6}>
                    <Hand />
                  </At>
                </Rot>
              </At>
            </Rot>
            {/* Far arm - same pose, faded */}
            <Rot deg={-30}>
              <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
              <At x={0} y={SIZE.upperArm}>
                <Rot deg={-60}>
                  <Bone length={SIZE.forearm - 6} width={SIZE.forearmW} opacity={0.55} />
                </Rot>
              </At>
            </Rot>
          </At>

          {/* THIGHS - horizontal forward (rotate 90 deg so bone points right) */}
          {/* Far thigh */}
          <Rot deg={-92}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
          </Rot>
          {/* Near thigh */}
          <Rot deg={-90}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} />
          </Rot>
        </At>

        {/* SHINS - straight down from the knee to the foot */}
        <At x={KNEE_X - 1} y={KNEE_Y + 3}>
          <Bone length={GROUND_Y - KNEE_Y - 10} width={SIZE.shinW} opacity={0.55} />
        </At>
        <At x={KNEE_X + 1} y={KNEE_Y - 3}>
          <Bone length={GROUND_Y - KNEE_Y - 4} width={SIZE.shinW} />
        </At>

        {/* Feet */}
        <At x={FOOT_X - 4} y={GROUND_Y - 3}>
          <Foot />
        </At>
        <At x={FOOT_X - 6} y={GROUND_Y - 3}>
          <Foot opacity={0.55} />
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== CALF RAISE ===================
// Standing roughly front-ish view. Whole figure translates up ~14px as heels lift.
// Feet rotate so toes stay grounded and heels rise.
export function CalfRaiseAnim() {
  const DUR = 1.6;
  const LIFT = 14;

  // Anchor: hip pivot
  const HIP_X = 200;
  const HIP_Y = 142;

  // Stance - feet just outside the hips
  const NEAR_X = HIP_X + 10;
  const FAR_X = HIP_X - 10;

  // The whole standing figure (head/torso/arms/thighs/shins) translates up
  // as the heels rise. The toes stay anchored on the ground, so the foot rotates
  // (pivot at the toe) - we model that by rotating the foot graphic around its
  // toe end.
  return (
    <FigureFrame>
      {/* Shadow shrinks a bit when the figure rises (smaller contact area) */}
      <motion.g
        animate={{ opacity: [0.18, 0.12, 0.18], scaleX: [1, 0.85, 1] }}
        style={{ transformOrigin: "200px 232px" }}
        transition={loop(DUR)}
      >
        <Shadow cx={HIP_X} rx={42} />
      </motion.g>

      {/* Whole body lifts together */}
      <motion.g
        animate={{ y: [0, -LIFT, 0] }}
        transition={loop(DUR)}
      >
        {/* Head + torso */}
        <At x={HIP_X} y={HIP_Y}>
          <Rot deg={180}>
            <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
          </Rot>
          <At x={0} y={-SIZE.torso - SIZE.head - 2}>
            <Head r={SIZE.head} />
          </At>

          {/* Shoulders */}
          <At x={0} y={-SIZE.torso + 4}>
            {/* Near arm - slight outward extension as the body rises */}
            <Rot deg={-12}>
              <Joint rotate={[0, 6, 0]} duration={DUR}>
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={[-2, 4, -2]} duration={DUR}>
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand />
                    </At>
                  </Joint>
                </At>
              </Joint>
            </Rot>
            {/* Far arm - mirrored, faded */}
            <Rot deg={12}>
              <Joint rotate={[0, -6, 0]} duration={DUR}>
                <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                <At x={0} y={SIZE.upperArm}>
                  <Joint rotate={[2, -4, 2]} duration={DUR}>
                    <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                    <At x={0} y={SIZE.forearm}>
                      <Hand opacity={0.55} />
                    </At>
                  </Joint>
                </At>
              </Joint>
            </Rot>
          </At>

          {/* THIGHS + SHINS - near vertical, slight outward splay. Feet draw flat
              on the ground when standing; they tilt onto the toes at the top of the
              raise so the heel appears to lift. */}
          <At x={10} y={0}>
            <Rot deg={-3}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={3}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} />
                  <At x={0} y={SIZE.shin}>
                    {/* Foot pivot: a positive rotation pulls the heel (negative-x end)
                        upward while the toe (positive-x end) sinks toward the floor -
                        which combined with the body's lift looks like a heel-raise. */}
                    <Joint rotate={[0, 38, 0]} duration={DUR}>
                      <Foot />
                    </Joint>
                  </At>
                </Rot>
              </At>
            </Rot>
          </At>
          <At x={-10} y={0}>
            <Rot deg={3}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={-3}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                  <At x={0} y={SIZE.shin}>
                    <Joint rotate={[0, 38, 0]} duration={DUR}>
                      <Foot opacity={0.55} />
                    </Joint>
                  </At>
                </Rot>
              </At>
            </Rot>
          </At>
        </At>
      </motion.g>
    </FigureFrame>
  );
}
