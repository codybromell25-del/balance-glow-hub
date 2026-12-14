import { describe, expect, test } from "bun:test";
import { isChristmasBrand } from "./seasonalBrand";
describe("Christmas branding", () => {
  test("uses Christmas branding throughout New Year's Day", () => {
    expect(isChristmasBrand(new Date("2027-01-01T23:59:59Z"))).toBe(true);
  });
  test("restores regular branding on 2 January Irish time", () => {
    expect(isChristmasBrand(new Date("2027-01-02T00:00:00Z"))).toBe(false);
  });
});
