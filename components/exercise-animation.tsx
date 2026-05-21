"use client";
import type { ReactElement } from "react";
import { type AnimationKey } from "@/lib/workout-data";
import {
  PushUpAnim,
  PikePushUpAnim,
  DiamondPushUpAnim,
  PlankAnim,
  ShoulderTapAnim,
  HandstandAnim,
} from "./animations/push";
import {
  RowAnim,
  SupermanAnim,
  SnowAngelAnim,
  DeadHangAnim,
} from "./animations/pull";
import {
  HollowHoldAnim,
  BicycleCrunchAnim,
  LegRaiseAnim,
} from "./animations/core";
import {
  SquatAnim,
  LungeAnim,
  BulgarianSplitAnim,
  GluteBridgeAnim,
  WallSitAnim,
  CalfRaiseAnim,
} from "./animations/legs";
import {
  BurpeeAnim,
  MountainClimberAnim,
  JumpSquatAnim,
  HighKneesAnim,
} from "./animations/cardio";
import { StretchAnim, WalkAnim, NeckRollAnim } from "./animations/mobility";
import { cn } from "@/lib/utils";

const MAP: Record<AnimationKey, () => ReactElement> = {
  pushup: PushUpAnim,
  pikePushup: PikePushUpAnim,
  diamondPushup: DiamondPushUpAnim,
  plank: PlankAnim,
  shoulderTap: ShoulderTapAnim,
  handstand: HandstandAnim,
  row: RowAnim,
  superman: SupermanAnim,
  snowAngel: SnowAngelAnim,
  hollowHold: HollowHoldAnim,
  bicycleCrunch: BicycleCrunchAnim,
  legRaise: LegRaiseAnim,
  deadHang: DeadHangAnim,
  squat: SquatAnim,
  lunge: LungeAnim,
  bulgarianSplit: BulgarianSplitAnim,
  gluteBridge: GluteBridgeAnim,
  wallSit: WallSitAnim,
  calfRaise: CalfRaiseAnim,
  burpee: BurpeeAnim,
  mountainClimber: MountainClimberAnim,
  jumpSquat: JumpSquatAnim,
  highKnees: HighKneesAnim,
  stretch: StretchAnim,
  walk: WalkAnim,
  neckRoll: NeckRollAnim,
};

export function ExerciseAnimation({
  animation,
  className,
}: {
  animation: AnimationKey;
  className?: string;
}) {
  const Component = MAP[animation];
  if (!Component) return null;
  return (
    <div
      className={cn(
        "relative w-full aspect-[5/3] overflow-hidden rounded-xl",
        "bg-gradient-to-br from-secondary/40 to-secondary/10",
        "border border-border/60",
        className
      )}
    >
      {/* subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="relative h-full p-2">
        <Component />
      </div>
    </div>
  );
}
