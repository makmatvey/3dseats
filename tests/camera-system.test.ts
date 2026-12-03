import { describe, expect, it } from "vitest";
import {
  CAMERA_FOV,
  clamp01,
  easeInOutCubic,
  flyDurationSeconds,
  lerp,
  orbitTune,
  smoothstep,
} from "@/lib/camera/easing";
import {
  OVERVIEW_CAMERA,
  resolvePoseFov,
  seatViewCamera,
} from "@/lib/camera/presets";
import { generatePlaceholderSeats } from "@/lib/seats/generatePlaceholderSeats";

describe("camera system helpers", () => {
  it("eases with known endpoints and midpoints", () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(1)).toBe(1);
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5, 5);
    expect(smoothstep(0.5)).toBeCloseTo(0.5, 5);
    expect(lerp(10, 20, 0.25)).toBe(12.5);
  });

  it("uses longer overview flights and distinct FOVs", () => {
    expect(flyDurationSeconds("overview")).toBeGreaterThan(
      flyDurationSeconds("seat"),
    );
    expect(CAMERA_FOV.seat).toBeGreaterThan(CAMERA_FOV.overview);
    expect(OVERVIEW_CAMERA.fov).toBe(CAMERA_FOV.overview);

    const seat = generatePlaceholderSeats().find(
      (item) => item.status === "available",
    )!;
    const pose = seatViewCamera(seat);
    expect(pose.fov).toBe(CAMERA_FOV.seat);
    expect(resolvePoseFov(pose, "seat")).toBe(CAMERA_FOV.seat);
    expect(resolvePoseFov({ position: [0, 1, 2], target: [0, 0, 0] }, "overview")).toBe(
      CAMERA_FOV.overview,
    );
  });

  it("tunes orbit for coarse/mobile pointers", () => {
    const mobile = orbitTune(true);
    const desktop = orbitTune(false);
    expect(mobile.rotateSpeed).toBeGreaterThan(desktop.rotateSpeed);
    expect(mobile.dampingFactor).toBeGreaterThan(desktop.dampingFactor);
    expect(mobile.zoomSpeed).toBeGreaterThan(desktop.zoomSpeed);
  });
});
