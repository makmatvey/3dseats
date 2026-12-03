import { afterEach, describe, expect, it } from "vitest";
import {
  DemoTicketingError,
  getDemoFailMode,
  mockTicketproAdapter,
  parseDemoFailMode,
  resetMockTicketproCache,
} from "@/lib/ticketing";

const ENV_KEY = "NEXT_PUBLIC_TICKETING_DEMO_FAIL";

afterEach(() => {
  delete process.env[ENV_KEY];
  resetMockTicketproCache();
});

describe("DEMO ticketing failure injection", () => {
  it("parses fail modes and defaults to off", () => {
    expect(parseDemoFailMode(undefined)).toBe("off");
    expect(parseDemoFailMode("LIST")).toBe("list");
    expect(parseDemoFailMode("nope")).toBe("off");
    expect(getDemoFailMode()).toBe("off");
  });

  it("returns an empty DEMO list when fail mode is empty", async () => {
    process.env[ENV_KEY] = "empty";
    const matches = await mockTicketproAdapter.listMatches();
    expect(matches).toEqual([]);
  });

  it("fails listMatches honestly without inventing a purchase", async () => {
    process.env[ENV_KEY] = "list";
    await expect(mockTicketproAdapter.listMatches()).rejects.toBeInstanceOf(
      DemoTicketingError,
    );
    try {
      await mockTicketproAdapter.listMatches();
    } catch (error) {
      expect(error).toMatchObject({
        code: "demo_list_failed",
        isDemo: true,
      });
      expect(String(error)).toMatch(/DEMO/i);
    }
  });

  it("fails getSeatMap for seats mode", async () => {
    process.env[ENV_KEY] = "seats";
    await expect(
      mockTicketproAdapter.getSeatMap("mock-2026-12-10"),
    ).rejects.toMatchObject({ code: "demo_seats_failed", isDemo: true });
  });

  it("simulates network failure for list and seats", async () => {
    process.env[ENV_KEY] = "network";
    await expect(mockTicketproAdapter.listMatches()).rejects.toMatchObject({
      code: "demo_network",
    });
    await expect(
      mockTicketproAdapter.getSeatMap("mock-2026-12-10"),
    ).rejects.toMatchObject({ code: "demo_network" });
  });
});
