import { expect, test } from "@playwright/test";

/**
 * Chromium smoke: overview CTA → dedicated /seats →
 * match → section/row/seat → view from seat.
 * Asserts panel UI only (not WebGL pixels).
 */
test.describe("seat selection smoke", () => {
  test("overview → seats → seat → view from seat", async ({ page }) => {
    await page.goto("/en");

    await expect(page.getByTestId("start-seat-select")).toBeVisible({
      timeout: 30_000,
    });
    await page.getByTestId("start-seat-select").click();
    await expect(page.getByTestId("seat-selection-shell")).toBeVisible({
      timeout: 30_000,
    });
    await expect(page).toHaveURL(/\/en\/seats/);

    const matchSelect = page.getByTestId("match-select");
    await expect(matchSelect).toBeEnabled({ timeout: 30_000 });
    expect((await matchSelect.inputValue()).length).toBeGreaterThan(0);

    const options = matchSelect.locator("option");
    if ((await options.count()) > 1) {
      const second = await options.nth(1).getAttribute("value");
      if (second) {
        await matchSelect.selectOption(second);
      }
    }

    await expect(page.getByTestId("sector-map-2d")).toBeVisible();

    const section = page.getByTestId("seat-section");
    await expect(section).toBeEnabled({ timeout: 30_000 });

    const sectionValues = await section.locator("option").evaluateAll((nodes) =>
      nodes
        .map((node) => (node as HTMLOptionElement).value)
        .filter((value) => value.length > 0),
    );

    let picked = false;
    for (const sectionId of sectionValues) {
      const sectorButton = page.getByTestId(`sector-${sectionId}`);
      if ((await sectorButton.count()) > 0 && (await sectorButton.isEnabled())) {
        await sectorButton.click();
      } else {
        await section.selectOption(sectionId);
      }

      const row = page.getByTestId("seat-row");
      await expect(row).toBeEnabled();
      const rowValues = await row.locator("option").evaluateAll((nodes) =>
        nodes
          .map((node) => (node as HTMLOptionElement).value)
          .filter((value) => value.length > 0),
      );

      for (const rowId of rowValues) {
        await row.selectOption(rowId);

        const gridSeat = page
          .locator('[role="listbox"] button[role="option"]:not([disabled])')
          .first();
        if ((await gridSeat.count()) > 0) {
          await gridSeat.click();
          picked = true;
          break;
        }

        const seatNumber = page.getByTestId("seat-number");
        const seatValue = await seatNumber
          .locator("option:not([disabled])")
          .evaluateAll((nodes) =>
            nodes
              .map((node) => (node as HTMLOptionElement).value)
              .find((value) => value.length > 0),
          );
        if (seatValue) {
          await seatNumber.selectOption(seatValue);
          picked = true;
          break;
        }
      }
      if (picked) {
        break;
      }
    }

    expect(picked).toBe(true);
    await expect(page.getByTestId("seat-selected")).toBeVisible();
    await expect(page.getByTestId("seat-selected")).toContainText(/Selected:/i);

    const viewFromSeat = page.getByTestId("view-from-seat");
    await expect(viewFromSeat).toBeEnabled();
    await viewFromSeat.click();

    await expect(page.getByTestId("return-to-seat")).toBeEnabled({
      timeout: 20_000,
    });
    await expect(page.getByTestId("seat-selection-preview")).toBeVisible();
  });
});
