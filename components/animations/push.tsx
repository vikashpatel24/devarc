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
  Torso,
  SIZE,
  GROUND_Y,
  loop,
} from "./_shared";

// =================== PUSH-UP ===================
// Side view, head facing right. Body is rigid horizontal plank, translates up/down.
// Arms remain anchored at floor (hands fixed), so as shoulders descend the elbow flares.
export function PushUpAnim() {
  const DUR = 2.4;
  const HIP_X = 130;
  const SHOULDER_X = 250;
  const BODY_TOP_Y = 158; // top of pushup (arms extended)
  const DROP = 28;

  return (
    <FigureFrame>
      <motion.g
        animate={{ rx: [60, 80, 60], opacity: [0.18, 0.1, 0.18] }}
        transition={loop(DUR)}
      >
        <Shadow cx={200} rx={70} />
      </motion.g>

      {/* Whole rigid body moves up & down */}
      <motion.g animate={{ y: [0, DROP, 0] }} transition={loop(DUR)}>
        {/* Hip pivot — torso extends to the right (horizontal) */}
        <At x={HIP_X} y={BODY_TOP_Y}>
          {/* Spine: rotate so bone extends to the right (head-ward) */}
          <Rot deg={-90}>
            <Bone length={SHOULDER_X - HIP_X} width={SIZE.torsoW - 2} />
          </Rot>
          {/* Head past the shoulder */}
          <At x={SHOULDER_X - HIP_X + 18} y={-2}>
            <Head r={14} />
          </At>
          {/* Far leg (slightly transparent) */}
          <Rot deg={250}>
            <Leg thigh={[0]} shin={[10]} side={0.55} duration={DUR} />
          </Rot>
          {/* Near leg */}
          <Rot deg={245}>
            <Leg thigh={[0]} shin={[8]} duration={DUR} />
          </Rot>
        </At>
      </motion.g>

      {/* Arms — shoulder follows body translate, but elbow + forearm bend to keep hand on floor */}
      <motion.g animate={{ y: [0, DROP, 0] }} transition={loop(DUR)}>
        <At x={SHOULDER_X} y={BODY_TOP_Y}>
          {/* Near arm */}
          <Joint rotate={[-95, -55, -95]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-65, -130, -65]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Joint>
            </At>
          </Joint>
          {/* Far arm */}
          <Joint rotate={[-95, -55, -95]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={0.5} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-65, -130, -65]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={0.5} />
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== PIKE PUSH-UP ===================
// Inverted-V body. Feet & hands fixed; head drops between hands then returns.
export function PikePushUpAnim() {
  const DUR = 2.6;
  const HIP_X = 220;
  const HIP_Y = 80;
  const FEET_X = 140;
  const HAND_X = 290;
  return (
    <FigureFrame>
      <Shadow cx={(FEET_X + HAND_X) / 2} rx={90} opacity={0.12} />
      {/* Legs from hip down/left to feet */}
      <At x={HIP_X} y={HIP_Y}>
        <Rot deg={200}>
          <Bone length={140} width={SIZE.thighW} />
        </Rot>
        <Rot deg={205}>
          <Bone length={140} width={SIZE.thighW} opacity={0.6} />
        </Rot>
        {/* Spine — animated descend */}
        <motion.g
          animate={{ rotate: [40, 65, 40] }}
          transition={loop(DUR)}
        >
          <Bone length={70} width={SIZE.torsoW - 2} />
          <At x={0} y={70}>
            <Head r={14} />
          </At>
          {/* Arms from shoulders to hands */}
          <At x={0} y={64}>
            <motion.g animate={{ rotate: [-30, -60, -30] }} transition={loop(DUR)}>
              <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
              <At x={0} y={SIZE.upperArm}>
                <motion.g animate={{ rotate: [-10, 30, -10] }} transition={loop(DUR)}>
                  <Bone length={SIZE.forearm} width={SIZE.forearmW} />
                  <At x={0} y={SIZE.forearm}>
                    <Hand />
                  </At>
                </motion.g>
              </At>
            </motion.g>
          </At>
        </motion.g>
      </At>
    </FigureFrame>
  );
}

// =================== DIAMOND PUSH-UP ===================
// Side view like pushup but hands close together; elbows track tight to ribs.
export function DiamondPushUpAnim() {
  const DUR = 2.4;
  const HIP_X = 130;
  const SHOULDER_X = 240;
  const BODY_TOP_Y = 158;
  const DROP = 24;

  return (
    <FigureFrame>
      <Shadow cx={195} rx={65} opacity={0.14} />

      <motion.g animate={{ y: [0, DROP, 0] }} transition={loop(DUR)}>
        <At x={HIP_X} y={BODY_TOP_Y}>
          <Rot deg={-90}>
            <Bone length={SHOULDER_X - HIP_X} width={SIZE.torsoW - 4} />
          </Rot>
          <At x={SHOULDER_X - HIP_X + 18} y={-2}>
            <Head r={14} />
          </At>
          <Rot deg={248}>
            <Leg thigh={[0]} shin={[6]} side={0.55} duration={DUR} />
          </Rot>
          <Rot deg={245}>
            <Leg thigh={[0]} shin={[8]} duration={DUR} />
          </Rot>
        </At>
      </motion.g>

      {/* Arms close together — both nearly vertical, elbows tucked */}
      <motion.g animate={{ y: [0, DROP, 0] }} transition={loop(DUR)}>
        <At x={SHOULDER_X - 6} y={BODY_TOP_Y}>
          <Joint rotate={[-100, -90, -100]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW - 1} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-75, -90, -75]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW - 1} />
                <At x={0} y={SIZE.forearm}>
                  <Hand />
                </At>
              </Joint>
            </At>
          </Joint>
        </At>
        <At x={SHOULDER_X + 6} y={BODY_TOP_Y}>
          <Joint rotate={[-100, -90, -100]} duration={DUR}>
            <Bone length={SIZE.upperArm} width={SIZE.upperArmW - 1} opacity={0.55} />
            <At x={0} y={SIZE.upperArm}>
              <Joint rotate={[-75, -90, -75]} duration={DUR}>
                <Bone length={SIZE.forearm} width={SIZE.forearmW - 1} opacity={0.55} />
              </Joint>
            </At>
          </Joint>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== PLANK ===================
// Static forearm plank with subtle breathing
export function PlankAnim() {
  return (
    <FigureFrame>
      <Shadow cx={200} rx={75} opacity={0.15} />
      <motion.g
        animate={{ y: [0, 1.5, 0] }}
        transition={loop(3.2)}
      >
        {/* Hip at left, spine extending right toward head */}
        <At x={110} y={170}>
          <Rot deg={-90}>
            <Bone length={150} width={SIZE.torsoW - 2} />
          </Rot>
          <At x={168} y={-2}>
            <Head r={14} />
          </At>
          {/* Back legs */}
          <Rot deg={250}>
            <Bone length={SIZE.thigh + 18} width={SIZE.thighW} opacity={0.55} />
          </Rot>
          <Rot deg={248}>
            <Bone length={SIZE.thigh + 22} width={SIZE.thighW} />
          </Rot>
        </At>
        {/* Forearms on floor */}
        <At x={258} y={170}>
          {/* near upper arm — down */}
          <Rot deg={0}>
            <Bone length={SIZE.upperArm + 4} width={SIZE.upperArmW} />
          </Rot>
          {/* forearm flat on ground */}
          <At x={0} y={SIZE.upperArm + 4}>
            <Rot deg={-85}>
              <Bone length={SIZE.forearm} width={SIZE.forearmW} />
            </Rot>
          </At>
        </At>
        <At x={258} y={168}>
          <Rot deg={2}>
            <Bone length={SIZE.upperArm + 6} width={SIZE.upperArmW} opacity={0.55} />
          </Rot>
        </At>
      </motion.g>
    </FigureFrame>
  );
}

// =================== PLANK SHOULDER TAP ===================
export function ShoulderTapAnim() {
  const DUR = 2.6;
  return (
    <FigureFrame>
      <Shadow cx={200} rx={75} opacity={0.13} />
      {/* Body */}
      <At x={110} y={160}>
        <Rot deg={-90}>
          <Bone length={150} width={SIZE.torsoW - 2} />
        </Rot>
        <At x={168} y={-2}>
          <Head r={14} />
        </At>
        <Rot deg={250}>
          <Bone length={SIZE.thigh + 22} width={SIZE.thighW} opacity={0.55} />
        </Rot>
        <Rot deg={248}>
          <Bone length={SIZE.thigh + 26} width={SIZE.thighW} />
        </Rot>
      </At>
      {/* Static support arm (far) */}
      <At x={245} y={160}>
        <Rot deg={5}>
          <Bone length={SIZE.upperArm + SIZE.forearm - 6} width={SIZE.upperArmW - 1} opacity={0.55} />
        </Rot>
      </At>
      {/* Tapping arm (near) — alternates: down/support → up tap */}
      <At x={258} y={160}>
        <motion.g
          animate={{ rotate: [0, 0, 100, 0, 0] }}
          transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: [0, 0.35, 0.5, 0.65, 1] }}
        >
          <Bone length={SIZE.upperArm} width={SIZE.upperArmW} />
          <At x={0} y={SIZE.upperArm}>
            <motion.g
              animate={{ rotate: [0, 0, -100, 0, 0] }}
              transition={{ duration: DUR, repeat: Infinity, ease: "easeInOut", times: [0, 0.35, 0.5, 0.65, 1] }}
            >
              <Bone length={SIZE.forearm} width={SIZE.forearmW} />
              <At x={0} y={SIZE.forearm}>
                <Hand />
              </At>
            </motion.g>
          </At>
        </motion.g>
      </At>
    </FigureFrame>
  );
}

// =================== WALL HANDSTAND ===================
export function HandstandAnim() {
  return (
    <FigureFrame>
      {/* Wall */}
      <line
        x1={310}
        y1={30}
        x2={310}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.2}
        strokeWidth={1.5}
      />
      <line
        x1={314}
        y1={30}
        x2={314}
        y2={GROUND_Y}
        stroke="currentColor"
        strokeOpacity={0.07}
        strokeWidth={1}
      />
      <Shadow cx={245} rx={50} opacity={0.13} />
      <motion.g
        animate={{ rotate: [-1.5, 1.2, -1.5] }}
        style={{ transformOrigin: "245px 230px" }}
        transition={loop(4)}
      >
        {/* Hands on ground at (245, 228) — inverted body */}
        <At x={245} y={228}>
          {/* Up the arms */}
          <Rot deg={180}>
            <Bone length={SIZE.upperArm + SIZE.forearm} width={SIZE.upperArmW} />
            <At x={-6} y={SIZE.upperArm + SIZE.forearm}>
              {/* Head */}
              <Head r={14} />
            </At>
          </Rot>
          {/* Inverted torso */}
          <At x={0} y={-(SIZE.upperArm + SIZE.forearm + 6)}>
            <Rot deg={180}>
              <Bone length={SIZE.torso} width={SIZE.torsoW - 2} />
            </Rot>
          </At>
          {/* Inverted legs going up to wall — tilt slightly */}
          <At x={0} y={-(SIZE.upperArm + SIZE.forearm + 6 + SIZE.torso)}>
            <Rot deg={195}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={5}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} />
                </Rot>
              </At>
            </Rot>
            <Rot deg={200}>
              <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={0.55} />
              <At x={0} y={SIZE.thigh}>
                <Rot deg={5}>
                  <Bone length={SIZE.shin} width={SIZE.shinW} opacity={0.55} />
                </Rot>
              </At>
            </Rot>
          </At>
        </At>
      </motion.g>
    </FigureFrame>
  );
}
