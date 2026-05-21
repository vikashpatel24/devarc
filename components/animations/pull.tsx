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

// =================== DOORWAY ROW ===================
// Side view, figure facing right toward a vertical doorframe. Heels planted at
// the base of the door, body leans back ~30° from vertical at the start of the
// rep (arms extended, hanging back from the towel). On the pull, torso comes
// upright while elbows drive back behind the ribs (~70° elbow flex).
export function RowAnim() {
  const DUR = 2.4;

  // Door & anchor
  const DOOR_X = 322;
  const ANCHOR_Y = 116;
  // Heel position — under the doorframe
  const HEEL_X = 298;
  const HEEL_Y = GROUND_Y - 4;

  return (
    <FigureFrame>
      {/* Doorframe — two faint vertical strokes */}
      <line
        x1={DOOR_X}
        y1={28}
        x2={DOOR_X}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.25}
        strokeWidth={2}
      />
      <line
        x1={DOOR_X + 5}
        y1={28}
        x2={DOOR_X + 5}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.08}
        strokeWidth={1.5}
      />
      {/* Anchor where the towel loops through the door */}
      <circle cx={DOOR_X} cy={ANCHOR_Y} r={4} fill="currentColor" opacity={0.55} />
      <circle
        cx={DOOR_X}
        cy={ANCHOR_Y}
        r={8}
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.28}
        strokeWidth={1.2}
      />

      <Shadow cx={HEEL_X - 6} rx={28} opacity={0.16} />

      {/* Feet — toes pointing right toward the door */}
      <At x={HEEL_X} y={HEEL_Y}>
        <Rot deg={-90}>
          <Foot length={16} />
        </Rot>
      </At>

      {/* Body chain — from heel UP through leg, torso, head.
          The whole-figure lean animates by the Joint at the ankle.
          At rest: lean back ~30° (body line tilts away from door).
          At peak pull: ~22° (body more upright). */}
      <At x={HEEL_X} y={HEEL_Y}>
        {/* Ankle joint — body line from heel.
            Body points up-and-away-from-door. In our convention 0=down, ±180=up.
            We tilt slightly toward "up but leaning left (away from door)".
            Negative side of 180 lean LEFT: e.g. 210 = tilted further from upright. */}
        <Joint rotate={[210, 202, 210]} duration={DUR}>
          {/* Shin: heel → knee */}
          <Bone length={SIZE.shin} width={SIZE.shinW} />
          <At x={0} y={SIZE.shin}>
            {/* Knee joint — straight leg with very subtle flex */}
            <Joint rotate={[0, 3, 0]} duration={DUR}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                {/* Hip — torso continues. Slight hip hinge correction. */}
                <Joint rotate={[-2, 3, -2]} duration={DUR}>
                  <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
                  <At x={0} y={SIZE.torso}>
                    {/* Neck + head */}
                    <At x={0} y={SIZE.neck + 6}>
                      <Head r={13} />
                    </At>

                    {/* ARMS — anchored at the shoulder area (top of torso).
                        At rest: arms extended toward the door (down-and-right from shoulder
                        because the body is leaned). At peak pull: elbows back behind ribs.
                        Mirror push.tsx PushUp arm angle pattern (-95..-55 range) but with
                        the dominant motion in the FOREARM (elbow flexion).
                        Note: parent frame is rotated ~30° at base. */}
                    <At x={0} y={SIZE.neck}>
                      {/* Near arm */}
                      <Joint rotate={[-80, -70, -80]} duration={DUR}>
                        <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
                        <At x={0} y={SIZE.upperArm}>
                          {/* Forearm: extended (almost straight, -10°) → flexed (-80°) */}
                          <Joint rotate={[-10, -80, -10]} duration={DUR}>
                            <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                            <At x={0} y={SIZE.forearm}>
                              <Hand />
                            </At>
                          </Joint>
                        </At>
                      </Joint>
                      {/* Far arm (transparent) */}
                      <Joint rotate={[-82, -72, -82]} duration={DUR}>
                        <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
                        <At x={0} y={SIZE.upperArm}>
                          <Joint rotate={[-12, -82, -12]} duration={DUR}>
                            <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                            <At x={0} y={SIZE.forearm}>
                              <Hand opacity={0.55} />
                            </At>
                          </Joint>
                        </At>
                      </Joint>
                    </At>
                  </At>
                </Joint>
              </At>
            </Joint>
          </At>
        </Joint>
      </At>

      {/* Towel rope — dashed line from anchor toward the hand region.
          We approximate the hand path with a simple two-keyframe animation. */}
      <motion.line
        stroke="currentColor"
        strokeWidth={1.5}
        strokeOpacity={0.5}
        strokeDasharray="3 3"
        strokeLinecap="round"
        animate={{
          x1: [DOOR_X, DOOR_X, DOOR_X],
          y1: [ANCHOR_Y, ANCHOR_Y, ANCHOR_Y],
          x2: [240, 210, 240],
          y2: [126, 132, 126],
        }}
        transition={loop(DUR)}
      />
    </FigureFrame>
  );
}

// =================== SUPERMAN HOLD ===================
// Face down, head facing right. Arms extended overhead (to the right past head),
// legs extended back (to the left). Whole body lifts off the floor on each rep.
export function SupermanAnim() {
  const DUR = 2.6;

  const BODY_Y = GROUND_Y - 8;
  const HIP_X = 175;
  const SHOULDER_X = 235;

  return (
    <FigureFrame>
      {/* Shadow fades and shrinks as the body lifts off the floor */}
      <motion.g
        animate={{ opacity: [0.2, 0.09, 0.2], scale: [1, 0.82, 1] }}
        style={{ transformOrigin: `205px ${GROUND_Y}px` }}
        transition={loop(DUR)}
      >
        <Shadow cx={205} rx={92} ry={5} />
      </motion.g>

      {/* Whole body translates up on the lift */}
      <motion.g animate={{ y: [0, -10, 0] }} transition={loop(DUR)}>
        {/* Spine — horizontal, head right */}
        <At x={HIP_X} y={BODY_Y}>
          <Rot deg={-90}>
            <Bone length={SHOULDER_X - HIP_X} width={SIZE.torsoW - 2} />
          </Rot>

          {/* LEGS — extend back (left) from hip. Mirror push.tsx PushUp pattern
              (legs angled ~245-250°) but animate the lift: at rest legs droop
              slightly below horizontal; on lift, toes rise above horizontal. */}
          <Joint rotate={[252, 240, 252]} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} />
            <At x={0} y={SIZE.thigh}>
              {/* Knee — small bend for naturalness */}
              <Joint rotate={[2, -4, 2]} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} />
                <At x={0} y={SIZE.shin}>
                  <Rot deg={-95}>
                    <Foot />
                  </Rot>
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Far leg (transparent) */}
          <Joint rotate={[254, 242, 254]} duration={DUR}>
            <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
            <At x={0} y={SIZE.thigh}>
              <Joint rotate={[3, -3, 3]} duration={DUR}>
                <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                <At x={0} y={SIZE.shin}>
                  <Rot deg={-95}>
                    <Foot opacity={0.55} />
                  </Rot>
                </At>
              </Joint>
            </At>
          </Joint>
        </At>

        {/* Shoulder zone */}
        <At x={SHOULDER_X} y={BODY_Y}>
          {/* Head */}
          <At x={16} y={-4}>
            <Head r={13} />
          </At>

          {/* ARMS — extend right (overhead). At rest droop slightly below horizontal;
              on lift rise above. Use range similar to PushUp arm upper (-85..-100). */}
          <Joint rotate={[-85, -98, -85]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[5, -4, 5]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Far arm (transparent) */}
          <Joint rotate={[-87, -100, -87]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[3, -5, 3]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
                <At x={0} y={SIZE.forearm}>
                  <Hand opacity={0.55} />
                </At>
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== REVERSE SNOW ANGEL ===================
// Face down, head right. Static torso + legs. Arms sweep in a wide arc from
// down-by-hips to overhead.
export function SnowAngelAnim() {
  const DUR = 3.4;

  const BODY_Y = GROUND_Y - 8;
  const HIP_X = 175;
  const SHOULDER_X = 235;

  return (
    <FigureFrame>
      <Shadow cx={205} rx={96} ry={5} opacity={0.16} />

      {/* Static spine */}
      <At x={HIP_X} y={BODY_Y}>
        <Rot deg={-90}>
          <Bone length={SHOULDER_X - HIP_X} width={SIZE.torsoW - 2} />
        </Rot>
        {/* Legs straight back */}
        <Rot deg={250}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} />
          <At x={0} y={SIZE.thigh}>
            <Bone length={SIZE.shin} width={SIZE.shinW} />
            <At x={0} y={SIZE.shin}>
              <Rot deg={-95}>
                <Foot />
              </Rot>
            </At>
          </At>
        </Rot>
        <Rot deg={253}>
          <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
          <At x={0} y={SIZE.thigh}>
            <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
            <At x={0} y={SIZE.shin}>
              <Rot deg={-95}>
                <Foot opacity={0.55} />
              </Rot>
            </At>
          </At>
        </Rot>
      </At>

      <At x={SHOULDER_X} y={BODY_Y}>
        {/* Head */}
        <At x={16} y={-4}>
          <Head r={13} />
        </At>

        {/* ARMS sweep from down-by-hips (along back, pointing toward feet) up to
            overhead (toward where head points = right side).
            "By hips" = arms along the body, pointing toward feet (left/back side).
            Using push.tsx convention, "down toward feet" in our face-down figure
            is upper-arm rotation around 70-90° (similar to a leg's rotation but
            from a shoulder origin further right).
            "Overhead" = same direction as the spine extends past head ≈ -90 to -100°.
            We animate the full sweep. */}
        {/* Near arm */}
        <Joint rotate={[80, -95, 80]} duration={DUR}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
          <At x={0} y={SIZE.upperArm}>
            {/* Subtle elbow stays mostly straight (thumbs-up arc) */}
            <Joint rotate={[6, -3, 6]} duration={DUR}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} />
              <At x={0} y={SIZE.forearm}>
                <Hand />
              </At>
            </Joint>
          </At>
        </Joint>
        {/* Far arm */}
        <Joint rotate={[82, -93, 82]} duration={DUR}>
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
          <At x={0} y={SIZE.upperArm}>
            <Joint rotate={[8, -2, 8]} duration={DUR}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
              <At x={0} y={SIZE.forearm}>
                <Hand opacity={0.55} />
              </At>
            </Joint>
          </At>
        </Joint>
      </At>
    </FigureFrame>
  );
}

// =================== DEAD HANG ===================
// Hanging from an overhead bar. Body extends straight down with shoulders
// engaged (not shrugged). Slight pendulum sway around the bar.
export function DeadHangAnim() {
  const BAR_Y = 42;
  const BAR_X1 = 110;
  const BAR_X2 = 290;
  const GRIP_X = 200;
  const GRIP_Y = BAR_Y + 4;

  return (
    <FigureFrame>
      {/* Bar — thick line + faint upper rim */}
      <line
        x1={BAR_X1 - 10}
        y1={BAR_Y - 4}
        x2={BAR_X2 + 10}
        y2={BAR_Y - 4}
        stroke="currentColor"
        strokeOpacity={0.18}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <line
        x1={BAR_X1}
        y1={BAR_Y}
        x2={BAR_X2}
        y2={BAR_Y}
        stroke="currentColor"
        strokeOpacity={0.55}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* End supports */}
      <line
        x1={BAR_X1}
        y1={BAR_Y - 8}
        x2={BAR_X1}
        y2={BAR_Y + 8}
        stroke="currentColor"
        strokeOpacity={0.4}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line
        x1={BAR_X2}
        y1={BAR_Y - 8}
        x2={BAR_X2}
        y2={BAR_Y + 8}
        stroke="currentColor"
        strokeOpacity={0.4}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Whole body sways gently about the bar grip point */}
      <motion.g
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        style={{ transformOrigin: `${GRIP_X}px ${GRIP_Y}px` }}
        transition={loop(4.5)}
      >
        {/* Near arm — hand at the bar, arm straight down to shoulder. Build
            from the grip down. */}
        <At x={GRIP_X - 11} y={GRIP_Y}>
          <Hand r={6} />
          <Bone length={SIZE.forearm} width={SIZE.forearmW} />
          <At x={0} y={SIZE.forearm}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              {/* Shoulder marker */}
              <circle cx={0} cy={0} r={4.5} fill="currentColor" opacity={0.85} />
            </At>
          </At>
        </At>
        {/* Far arm */}
        <At x={GRIP_X + 11} y={GRIP_Y}>
          <Hand r={6} opacity={0.55} />
          <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.55} />
          <At x={0} y={SIZE.forearm}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.55} />
            <At x={0} y={SIZE.upperArm}>
              <circle cx={0} cy={0} r={4} fill="currentColor" opacity={0.5} />
            </At>
          </At>
        </At>

        {/* Head — between shoulders, just below shoulder line */}
        <At x={GRIP_X} y={GRIP_Y + SIZE.forearm + SIZE.upperArm + 10}>
          <Head r={13} />
        </At>

        {/* Torso — extends down from the neck */}
        <At x={GRIP_X} y={GRIP_Y + SIZE.forearm + SIZE.upperArm + 24}>
          <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />

          {/* Hips at the bottom of the torso */}
          <At x={0} y={SIZE.torso}>
            {/* Near leg */}
            <Rot deg={-2}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={1}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} />
                  <At x={0} y={SIZE.shin}>
                    <Rot deg={-90}>
                      <Foot />
                    </Rot>
                  </At>
                </Rot>
              </At>
            </Rot>
            {/* Far leg */}
            <Rot deg={2}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={-1}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                  <At x={0} y={SIZE.shin}>
                    <Rot deg={-90}>
                      <Foot opacity={0.55} />
                    </Rot>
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
