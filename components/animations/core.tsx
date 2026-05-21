"use client";
import { motion } from "framer-motion";
import {
  FigureFrame,
  Shadow,
  Bone,
  Head,
  Foot,
  Hand,
  Joint,
  At,
  Rot,
  SIZE,
  GROUND_Y,
  loop,
} from "./_shared";

// =================== HOLLOW BODY HOLD ===================
// Supine. Lower back pressed into the floor. Shoulders and feet lifted, forming
// a shallow inverted-banana / dished position. Arms extended overhead.
// Static hold with a small breath sway (subtle whole-body translation).
export function HollowHoldAnim() {
  const DUR = 3.2;

  // The pelvis sits low (near the floor). Torso ramps up to a lifted shoulder.
  // Arms reach further up past the head. Legs lift to ~30° above horizontal.
  const PELVIS_X = 180;
  const PELVIS_Y = GROUND_Y - 14; // slightly off floor — lumbar pressed down
  const SHOULDER_X = 240;
  const SHOULDER_Y = GROUND_Y - 32; // shoulders lifted off floor

  return (
    <FigureFrame>
      <Shadow cx={205} rx={92} ry={4.5} opacity={0.14} />

      {/* Tiny breath sway — whole body translates a couple of pixels vertically */}
      <motion.g
        animate={{ y: [0, -1.5, 0] }}
        transition={loop(DUR)}
      >
        {/* Torso — pelvis to shoulder. Drawn explicitly so we can control the tilt. */}
        {/* Vector from pelvis to shoulder: dx=60, dy=-18.  length ≈ 62.6, angle from
            "down" (0deg): tilted up-and-right. */}
        <At x={PELVIS_X} y={PELVIS_Y}>
          {/* Approximate angle that puts the bone tip at the shoulder.
              Use Rot deg=-107 (between -90 right and -180 up). */}
          <Rot deg={-107}>
            <Bone length={Math.hypot(SHOULDER_X - PELVIS_X, SHOULDER_Y - PELVIS_Y)} width={SIZE.torsoW - 2} />
          </Rot>
        </At>

        {/* Head — past the shoulder, lifted (chin tucked slightly toward chest) */}
        <At x={SHOULDER_X + 16} y={SHOULDER_Y - 4}>
          <Head r={13} />
        </At>

        {/* ARMS — extend past the head, reaching overhead (to the right).
            Anchor at the shoulder. Use upper-arm rotation near -100° (mostly horizontal
            right) with a slight upward tilt; forearm continues straight. */}
        <At x={SHOULDER_X} y={SHOULDER_Y}>
          {/* Near arm */}
          <Joint rotate={[-104, -100, -104]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-3, 0, -3]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Far arm */}
          <Joint rotate={[-106, -102, -106]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-2, 1, -2]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                <At x={0} y={SIZE.forearm}>
                  <Hand opacity={0.55} />
                </At>
              </Joint>
            </At>
          </Joint>
        </At>

        {/* LEGS — extend back from pelvis (to the LEFT in our view since head is right),
            lifted ~30° above horizontal. Knees stay straight, feet pointed.
            "Back/left" from pelvis with slight upward tilt: Rot near 260° (close to
            pure-right which is 270, with a small upward bias toward 180=up).
            Using PushUp leg convention (245-250 = back-left from hip in a face-down
            figure), but here we want them angled up, so closer to 230°. */}
        <At x={PELVIS_X} y={PELVIS_Y}>
          {/* Near leg */}
          <Joint rotate={[238, 234, 238]} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} />
            <At x={0} y={SIZE.thigh}>
              <Joint rotate={[-2, 0, -2]} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} />
                <At x={0} y={SIZE.shin}>
                  <Rot deg={-90}>
                    <Foot />
                  </Rot>
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Far leg */}
          <Joint rotate={[240, 236, 240]} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
            <At x={0} y={SIZE.thigh}>
              <Joint rotate={[-1, 1, -1]} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                <At x={0} y={SIZE.shin}>
                  <Rot deg={-90}>
                    <Foot opacity={0.55} />
                  </Rot>
                </At>
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== BICYCLE CRUNCH ===================
// Supine view from the side. Shoulders lifted, hands light at head. Alternating
// rotation: left elbow toward right knee while opposite leg extends straight.
// Then mirror. 2.0s full cycle.
export function BicycleCrunchAnim() {
  const DUR = 2.0;

  const PELVIS_X = 195;
  const PELVIS_Y = GROUND_Y - 16;
  const SHOULDER_X = 250;
  const SHOULDER_Y = GROUND_Y - 30; // shoulders lifted

  return (
    <FigureFrame>
      <Shadow cx={205} rx={88} ry={4.5} opacity={0.14} />

      {/* Torso — pelvis to shoulder, tilted up toward shoulder.
          Subtle rotation animation to suggest the spinal twist. */}
      <motion.g
        animate={{ rotate: [-2, 2, -2] }}
        style={{ transformOrigin: `${PELVIS_X}px ${PELVIS_Y}px` }}
        transition={loop(DUR)}
      >
        <At x={PELVIS_X} y={PELVIS_Y}>
          <Rot deg={-104}>
            <Bone length={Math.hypot(SHOULDER_X - PELVIS_X, SHOULDER_Y - PELVIS_Y)} width={SIZE.torsoW - 2} />
          </Rot>
        </At>
        {/* Head */}
        <At x={SHOULDER_X + 16} y={SHOULDER_Y - 4}>
          <Head r={13} />
        </At>
      </motion.g>

      {/* ARMS — hands light behind head. Side view, so both arms originate from the
          shoulder and curl back to the head. We show the near arm bent with hand
          at the head, and animate the elbow driving forward across the body. */}
      <At x={SHOULDER_X} y={SHOULDER_Y}>
        {/* Near arm — bent, hand at temple. Elbow swings: away from camera at start,
            crossing forward at peak.
            Upper arm rotation: -130 (back, behind head) → -90 (forward, toward knee).
            Forearm relative: -60 (folded back to head) → -110 (more folded, elbow toward knee). */}
        <Joint rotate={[-130, -90, -130]} duration={DUR}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
          <At x={0} y={SIZE.upperArm}>
            <Joint rotate={[-60, -110, -60]} duration={DUR}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} />
              <At x={0} y={SIZE.forearm}>
                <Hand />
              </At>
            </Joint>
          </At>
        </Joint>
        {/* Far arm — opposite phase: comes forward when near arm is back */}
        <Joint rotate={[-90, -130, -90]} duration={DUR}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
          <At x={0} y={SIZE.upperArm}>
            <Joint rotate={[-110, -60, -110]} duration={DUR}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
              <At x={0} y={SIZE.forearm}>
                <Hand opacity={0.55} />
              </At>
            </Joint>
          </At>
        </Joint>
      </At>

      {/* LEGS — alternating bicycle: one knee in (hip flexed, knee bent), other extended.
          Near leg cycles: in at phase 0, out at phase 0.5.
          Far leg cycles: out at phase 0, in at phase 0.5. */}
      <At x={PELVIS_X} y={PELVIS_Y}>
        {/* NEAR LEG — at frame 0: extended (out, low). At frame 0.5: tucked (knee to chest).
            Thigh rotation: 250° (out toward feet, slightly down) → 200° (knee up, hip flexed).
            Shin rotation (relative): small flex when extended → ~110° (heel toward butt). */}
        <Joint rotate={[260, 200, 260]} duration={DUR}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} />
          <At x={0} y={SIZE.thigh}>
            <Joint rotate={[5, 110, 5]} duration={DUR}>
              <Bone length={SIZE.shin} width={SIZE.shinW} />
              <At x={0} y={SIZE.shin}>
                <Rot deg={-90}>
                  <Foot />
                </Rot>
              </At>
            </Joint>
          </At>
        </Joint>
        {/* FAR LEG — opposite phase */}
        <Joint rotate={[200, 260, 200]} duration={DUR}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
          <At x={0} y={SIZE.thigh}>
            <Joint rotate={[110, 5, 110]} duration={DUR}>
              <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
              <At x={0} y={SIZE.shin}>
                <Rot deg={-90}>
                  <Foot opacity={0.55} />
                </Rot>
              </At>
            </Joint>
          </At>
        </Joint>
      </At>
    </FigureFrame>
  );
}

// =================== LYING LEG RAISE ===================
// Supine. Arms by sides flat on floor. Legs straight; raise from floor to
// vertical (90°), then lower. 3s cycle. Lower back stays pressed down (torso
// stays flat).
export function LegRaiseAnim() {
  const DUR = 3.0;

  const PELVIS_X = 190;
  const PELVIS_Y = GROUND_Y - 12; // lying flat
  const SHOULDER_X = 260;
  const SHOULDER_Y = GROUND_Y - 12;

  return (
    <FigureFrame>
      <Shadow cx={210} rx={94} ry={4.5} opacity={0.15} />

      {/* Torso — flat, horizontal. Subtle press-down */}
      <motion.g
        animate={{ y: [0, 0.5, 0] }}
        transition={loop(DUR)}
      >
        <At x={PELVIS_X} y={PELVIS_Y}>
          <Rot deg={-90}>
            <Bone length={SHOULDER_X - PELVIS_X} width={SIZE.torsoW - 2} />
          </Rot>
        </At>

        {/* Head — past shoulder */}
        <At x={SHOULDER_X + 16} y={SHOULDER_Y - 2}>
          <Head r={13} />
        </At>

        {/* ARMS — by sides, palms flat. Upper arm flat on floor pointing toward feet
            (left), forearm continues straight. */}
        <At x={SHOULDER_X - 4} y={SHOULDER_Y + 2}>
          {/* Near arm */}
          <Rot deg={92}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              <Rot deg={-2}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Rot>
            </At>
          </Rot>
        </At>
        <At x={SHOULDER_X - 4} y={SHOULDER_Y - 2}>
          {/* Far arm */}
          <Rot deg={94}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
            <At x={0} y={SIZE.upperArm}>
              <Rot deg={-2}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                <At x={0} y={SIZE.forearm}>
                  <Hand opacity={0.55} />
                </At>
              </Rot>
            </At>
          </Rot>
        </At>
      </motion.g>

      {/* LEGS — pivot at hip from 0° (legs flat, pointing back/left along floor) to
          -90° (vertical, pointing UP) and back. Knees straight throughout.

          In our hip convention with the figure on the floor:
            Flat (legs along floor toward left): Rot ≈ 252 (matches PushUp legs).
            Vertical (legs UP, perpendicular to torso): Rot = 180 (up).
          Animate 252 → 180 → 252. */}
      <At x={PELVIS_X} y={PELVIS_Y}>
        {/* Near leg */}
        <Joint rotate={[252, 180, 252]} duration={DUR}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} />
          <At x={0} y={SIZE.thigh}>
            {/* Knee — stays straight (slight static bias for natural look) */}
            <Joint rotate={[2, 0, 2]} duration={DUR}>
              <Bone length={SIZE.shin} width={SIZE.shinW} />
              <At x={0} y={SIZE.shin}>
                <Rot deg={-90}>
                  <Foot />
                </Rot>
              </At>
            </Joint>
          </At>
        </Joint>
        {/* Far leg */}
        <Joint rotate={[254, 182, 254]} duration={DUR}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
          <At x={0} y={SIZE.thigh}>
            <Joint rotate={[3, 1, 3]} duration={DUR}>
              <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
              <At x={0} y={SIZE.shin}>
                <Rot deg={-90}>
                  <Foot opacity={0.55} />
                </Rot>
              </At>
            </Joint>
          </At>
        </Joint>
      </At>
    </FigureFrame>
  );
}
