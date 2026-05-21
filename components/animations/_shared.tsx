"use client";
import * as React from "react";
import { motion, type Transition, type Easing } from "framer-motion";

/**
 * Articulated figure system.
 *
 * Body parts are CAPSULE bones (rounded rects) drawn from origin extending in +y.
 * Joints rotate their children around (0,0). Compose via nested SVG transforms:
 *
 *   <g transform="translate(hipX, hipY)">          // joint position
 *     <Joint rotate={[a1, a2, a1]} duration={2}>   // animates rotation
 *       <Bone length={42} />                       // thigh extends down
 *       <g transform="translate(0, 42)">           // child joint
 *         <Joint rotate={[b1, b2, b1]} duration={2}>
 *           <Bone length={40} />                   // shin extends down
 *         </Joint>
 *       </g>
 *     </Joint>
 *   </g>
 *
 * Rotation: 0 = points down. Positive = counter-clockwise (right side leans right).
 */

export const VIEWBOX = "0 0 400 260";
export const GROUND_Y = 230;
export const FILL = "currentColor";

export const SIZE = {
  head: 15,
  neck: 6,
  torso: 56,
  torsoW: 26,
  upperArm: 32,
  upperArmW: 12,
  forearm: 30,
  forearmW: 11,
  hand: 6,
  thigh: 44,
  thighW: 15,
  shin: 40,
  shinW: 13,
  foot: 14,
  footH: 7,
};

type EaseArg = Easing | Easing[];

export const loop = (
  duration: number,
  ease: EaseArg = "easeInOut",
  delay = 0
): Transition => ({
  duration,
  repeat: Infinity,
  ease,
  delay,
  repeatType: "loop",
});

// =========================================================================
// Background / Frame
// =========================================================================

export function Ground({ y = GROUND_Y }: { y?: number }) {
  return (
    <g>
      <line
        x1={20}
        y1={y}
        x2={380}
        y2={y}
        stroke={FILL}
        strokeOpacity={0.22}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <line
        x1={20}
        y1={y + 4}
        x2={380}
        y2={y + 4}
        stroke={FILL}
        strokeOpacity={0.07}
        strokeWidth={1}
        strokeLinecap="round"
      />
    </g>
  );
}

export function Shadow({
  cx,
  cy = GROUND_Y + 1,
  rx = 50,
  ry = 4,
  opacity = 0.18,
}: {
  cx: number;
  cy?: number;
  rx?: number;
  ry?: number;
  opacity?: number;
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={FILL} opacity={opacity} />;
}

export function FigureFrame({
  children,
  viewBox = VIEWBOX,
}: {
  children: React.ReactNode;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className="w-full h-full text-foreground"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="fig-bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={FILL} stopOpacity="0.05" />
          <stop offset="100%" stopColor={FILL} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#fig-bg)" />
      <Ground />
      {children}
    </svg>
  );
}

// =========================================================================
// Body Parts (all draw from origin (0,0) extending down)
// =========================================================================

export function Bone({
  length,
  width = SIZE.upperArmW,
  opacity = 1,
  fill = FILL,
}: {
  length: number;
  width?: number;
  opacity?: number;
  fill?: string;
}) {
  // Capsule: rect with rounded corners that extends a half-width above and below
  return (
    <rect
      x={-width / 2}
      y={-width / 2}
      width={width}
      height={length + width}
      rx={width / 2}
      ry={width / 2}
      fill={fill}
      opacity={opacity}
    />
  );
}

export function Head({
  r = SIZE.head,
  opacity = 1,
  fill = FILL,
}: {
  r?: number;
  opacity?: number;
  fill?: string;
}) {
  return <circle cx={0} cy={0} r={r} fill={fill} opacity={opacity} />;
}

export function Foot({
  length = SIZE.foot,
  height = SIZE.footH,
  opacity = 1,
  flip = false,
}: {
  length?: number;
  height?: number;
  opacity?: number;
  flip?: boolean;
}) {
  return (
    <rect
      x={flip ? -length + 2 : -2}
      y={-height / 2}
      width={length}
      height={height}
      rx={height / 2}
      ry={height / 2}
      fill={FILL}
      opacity={opacity}
    />
  );
}

export function Hand({ r = SIZE.hand, opacity = 1 }: { r?: number; opacity?: number }) {
  return <circle cx={0} cy={0} r={r} fill={FILL} opacity={opacity} />;
}

// =========================================================================
// Joint - rotates children around local (0,0)
// =========================================================================

export function Joint({
  rotate,
  duration,
  delay = 0,
  ease,
  children,
}: {
  rotate: number | number[];
  duration: number;
  delay?: number;
  ease?: EaseArg;
  children: React.ReactNode;
}) {
  return (
    <motion.g
      animate={{ rotate }}
      transition={{
        duration,
        repeat: Infinity,
        ease: ease ?? "easeInOut",
        delay,
        repeatType: "loop",
      }}
    >
      {children}
    </motion.g>
  );
}

// Translate helper for cleaner JSX
export function At({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
}) {
  return <g transform={`translate(${x} ${y})`}>{children}</g>;
}

// Rotate helper for static rotation
export function Rot({ deg, children }: { deg: number; children: React.ReactNode }) {
  return <g transform={`rotate(${deg})`}>{children}</g>;
}

// =========================================================================
// Composite: leg, arm - reusable chains
// =========================================================================

export function Leg({
  thigh = [0, 0, 0],
  shin = [0, 0, 0],
  duration = 2,
  delay = 0,
  side = 1, // 1 = near, 0.55 = far (slight transparency)
}: {
  thigh?: number[];
  shin?: number[];
  duration?: number;
  delay?: number;
  side?: number;
}) {
  return (
    <Joint rotate={thigh} duration={duration} delay={delay}>
      <Bone length={SIZE.thigh} width={SIZE.thighW} opacity={side} />
      <At x={0} y={SIZE.thigh}>
        <Joint rotate={shin} duration={duration} delay={delay}>
          <Bone length={SIZE.shin} width={SIZE.shinW} opacity={side} />
          <At x={0} y={SIZE.shin}>
            <Foot opacity={side} />
          </At>
        </Joint>
      </At>
    </Joint>
  );
}

export function Arm({
  upper = [0, 0, 0],
  fore = [0, 0, 0],
  duration = 2,
  delay = 0,
  side = 1,
}: {
  upper?: number[];
  fore?: number[];
  duration?: number;
  delay?: number;
  side?: number;
}) {
  return (
    <Joint rotate={upper} duration={duration} delay={delay}>
      <Bone length={SIZE.upperArm} width={SIZE.upperArmW} opacity={side} />
      <At x={0} y={SIZE.upperArm}>
        <Joint rotate={fore} duration={duration} delay={delay}>
          <Bone length={SIZE.forearm} width={SIZE.forearmW} opacity={side} />
          <At x={0} y={SIZE.forearm}>
            <Hand opacity={side} />
          </At>
        </Joint>
      </At>
    </Joint>
  );
}

// Torso draws from neck point (top) extending down to pelvis
export function Torso({
  length = SIZE.torso,
  width = SIZE.torsoW,
  opacity = 1,
}: {
  length?: number;
  width?: number;
  opacity?: number;
}) {
  return <Bone length={length} width={width} opacity={opacity} />;
}

// Standard standing figure: head at top, arms hanging, legs straight.
// Use as a base before customizing.
// Anchor point = neck/top-of-spine.
export function StandingBase({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <At x={0} y={-SIZE.head - 2}>
        <Head />
      </At>
      <Torso />
      {children}
    </>
  );
}
