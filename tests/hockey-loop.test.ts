import { describe, expect, it } from "vitest";
import {
  buildSkaterSpecs,
  goaliePose,
  icePlayBounds,
  puckPose,
  skaterPose,
} from "@/lib/arena/hockeyLoop";
import { ICE_LENGTH_M, ICE_WIDTH_M } from "@/lib/arena/constants";
import { PERFORMANCE_BUDGETS, qualitySettings } from "@/lib/graphics/quality";

describe("estimate hockey loop helpers", () => {
  it("keeps skaters and puck inside the 60×26 playable ice", () => {
    const { halfL, halfW } = icePlayBounds();
    expect(ICE_LENGTH_M).toBe(60);
    expect(ICE_WIDTH_M).toBe(26);

    const skaters = buildSkaterSpecs(qualitySettings("high").playerCount);
    expect(skaters.length).toBeLessThanOrEqual(
      PERFORMANCE_BUDGETS.maxPlayerStubsHigh,
    );

    for (let t = 0; t < 20; t += 0.37) {
      for (const skater of skaters) {
        const { position } = skaterPose(t, skater);
        expect(Math.abs(position[0])).toBeLessThanOrEqual(halfL + 0.05);
        expect(Math.abs(position[2])).toBeLessThanOrEqual(halfW + 0.05);
      }
      const puck = puckPose(t);
      expect(Math.abs(puck[0])).toBeLessThanOrEqual(halfL + 0.05);
      expect(Math.abs(puck[2])).toBeLessThanOrEqual(halfW + 0.05);
    }
  });

  it("loops goalie slides on both creases facing center", () => {
    const a = goaliePose(1.2, 1);
    const b = goaliePose(1.2, -1);
    expect(a.position[0]).toBeGreaterThan(0);
    expect(b.position[0]).toBeLessThan(0);
    expect(a.yaw).not.toBe(b.yaw);

    const period = (Math.PI * 2) / 1.35;
    const again = goaliePose(1.2 + period, 1);
    expect(again.position[2]).toBeCloseTo(a.position[2], 5);
  });

  it("scales skater cast with quality playerCount", () => {
    const low = buildSkaterSpecs(qualitySettings("low").playerCount);
    const high = buildSkaterSpecs(qualitySettings("high").playerCount);
    expect(low.length).toBeLessThan(high.length);
    expect(low.length).toBeGreaterThanOrEqual(2);
  });
});
