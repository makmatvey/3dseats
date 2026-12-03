import { describe, expect, it } from "vitest";
import { ARENA_MATERIAL } from "@/lib/graphics/materials";
import {
  PERFORMANCE_BUDGETS,
  qualitySettings,
  type QualityLevel,
} from "@/lib/graphics/quality";
import {
  ESTIMATE_BLOCKS_PER_STAND,
  ESTIMATE_TIER_COUNT,
} from "@/lib/arena/constants";
import {
  generatePlaceholderSeats,
  PLACEHOLDER_ROWS_PER_TIER,
  PLACEHOLDER_SEATS_PER_ROW,
} from "@/lib/seats/generatePlaceholderSeats";
import { SECTION_IDS } from "@/lib/seats/types";

describe("graphics quality budgets", () => {
  it("keeps placeholder seats under the instancing budget without dropping accuracy", () => {
    const seats = generatePlaceholderSeats();
    const expected =
      SECTION_IDS.length *
      ESTIMATE_BLOCKS_PER_STAND *
      ESTIMATE_TIER_COUNT *
      PLACEHOLDER_ROWS_PER_TIER *
      PLACEHOLDER_SEATS_PER_ROW;

    expect(seats).toHaveLength(expected);
    expect(seats.length).toBeLessThanOrEqual(
      PERFORMANCE_BUDGETS.maxSeatsInstanced,
    );
  });

  it("gates expensive passes by tier", () => {
    const low = qualitySettings("low");
    const medium = qualitySettings("medium");
    const high = qualitySettings("high");

    expect(low.shadows).toBe(false);
    expect(low.contactShadows).toBe(false);
    expect(low.environment).toBe(false);
    expect(low.hemisphereLight).toBe(false);
    expect(low.seatCastShadow).toBe(false);

    expect(medium.shadows).toBe(true);
    expect(medium.contactShadows).toBe(false);
    expect(medium.environment).toBe(false);
    expect(medium.seatCastShadow).toBe(false);
    expect(medium.shadowMapSize).toBeLessThanOrEqual(512);

    expect(high.contactShadows).toBe(true);
    expect(high.environment).toBe(true);
    expect(high.seatCastShadow).toBe(true);
    expect(high.dpr[1]).toBeLessThanOrEqual(PERFORMANCE_BUDGETS.maxDprHigh);
    expect(high.shadowMapSize).toBeLessThanOrEqual(
      PERFORMANCE_BUDGETS.maxShadowMapSize,
    );
    expect(high.playerCount).toBeLessThanOrEqual(
      PERFORMANCE_BUDGETS.maxPlayerStubsHigh,
    );
  });

  it("raises curve segments with quality without changing seat geometry helpers", () => {
    const levels: QualityLevel[] = ["low", "medium", "high"];
    const segments = levels.map((level) => qualitySettings(level).curveSegments);
    expect(segments[0]).toBeLessThan(segments[1]!);
    expect(segments[1]).toBeLessThan(segments[2]!);
    expect(PLACEHOLDER_SEATS_PER_ROW).toBeGreaterThan(0);
  });

  it("exposes shared arena material recipes used by the scene", () => {
    expect(ARENA_MATERIAL.ice.color).toBeTruthy();
    expect(ARENA_MATERIAL.board.color).toBeTruthy();
    expect(ARENA_MATERIAL.kickPlate.color).toBeTruthy();
    expect(ARENA_MATERIAL.jumbotronScreen.emissive).toBeTruthy();
    expect(ARENA_MATERIAL.skaterHome.color).toBeTruthy();
    expect(ARENA_MATERIAL.skaterHelmet.color).toBeTruthy();
  });
});

