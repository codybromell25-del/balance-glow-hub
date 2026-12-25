import { describe, test, expect } from "bun:test";
import { isWinterSale, salePackPrice, salePackLink, winterPlanOffer, winterPacks, winterMemberships, withWinterSale } from "./winterSale";
import { reformerMembershipPlans, matMembershipPlans } from "./membershipPlans";

const during = new Date("2026-12-28T12:00:00Z");
const R = (n: number) => `https://momence.com/Balance/membership/${n}-Reformer-Classes/${{ 6: 573990, 10: 573992, 20: 573995 }[n]}`;

describe("Winter Sale window", () => {
  test("runs from 26 December to the end of 4 January", () => {
    expect(isWinterSale(new Date("2026-12-25T23:59:59Z"))).toBe(false);
    expect(isWinterSale(new Date("2026-12-26T00:00:00Z"))).toBe(true);
    expect(isWinterSale(new Date("2027-01-04T23:59:59Z"))).toBe(true);
    expect(isWinterSale(new Date("2027-01-05T00:00:00Z"))).toBe(false);
  });
});

describe("Winter Sale class packs", () => {
  test.each([[R(6), 130, 115], [R(10), 215, 190], [R(20), 400, 370], ["https://momence.com/m/771509", 42, 36], ["https://momence.com/m/771510", 84, 70]])(
    "%s drops from €%s to €%s", (link, usual, sale) => {
      expect(winterPacks[link].usual).toBe(usual);
      expect(salePackPrice(link, during)).toBe(sale);
      expect(salePackLink(link, during)).toBe(winterPacks[link].link!);
    });
  test("regular prices and links return outside the sale", () => {
    const after = new Date("2027-01-05T09:00:00Z");
    for (const link of Object.keys(winterPacks)) {
      expect(salePackPrice(link, after)).toBeUndefined();
      expect(salePackLink(link, after)).toBe(link);
    }
    const pack = { price: "€130", link: R(6) };
    expect(withWinterSale([pack])).toEqual([pack]);
  });
  test("single classes and 3 Reformer classes are not discounted", () => {
    expect(salePackPrice("https://momence.com/m/573998", during)).toBeUndefined();
    expect(salePackPrice("https://momence.com/Balance/membership/3-Reformer-Classes/573988", during)).toBeUndefined();
  });
});

describe("Winter Sale memberships", () => {
  test.each([[4, 42.5], [8, 77.5], [12, 105]])("Reformer %s classes: first month €%s, half the usual price", (classes, first) => {
    const plan = reformerMembershipPlans.find((p) => p.classes === classes)!;
    expect(winterMemberships[plan.link!].firstMonth).toBe(first);
    expect(first).toBe(plan.price / 2);
  });
  test.each([[4, 25], [8, 45]])("Mat, Barre & Yoga %s classes: first month €%s", (classes, first) => {
    const plan = matMembershipPlans.find((p) => p.classes === classes)!;
    expect(winterMemberships[plan.link!].firstMonth).toBe(first);
  });
  test("Unlimited is excluded", () => {
    const unlimited = reformerMembershipPlans.find((p) => p.classes === "Unlimited")!;
    expect(winterMemberships[unlimited.link!]).toBeUndefined();
    expect(winterPlanOffer(unlimited, during)).toBeUndefined();
  });
  test("uses the five supplied Winter Sale checkout links", () => {
    const expected: Record<string, string> = {
      "https://momence.com/m/971003": "https://momence.com/m/1017563",
      "https://momence.com/m/971006": "https://momence.com/m/1017564",
      "https://momence.com/m/971005": "https://momence.com/m/1018182",
      "https://momence.com/m/771514": "https://momence.com/m/1018183",
      "https://momence.com/m/971008": "https://momence.com/m/1018184",
    };
    for (const plan of [...reformerMembershipPlans, ...matMembershipPlans]) {
      if (plan.classes === "Unlimited") continue;
      expect(winterPlanOffer(plan, during)?.link).toBe(expected[plan.link!]);
    }
  });
  test("every discounted membership has its own sale checkout", () => {
    for (const plan of [...reformerMembershipPlans, ...matMembershipPlans]) {
      if (plan.classes === "Unlimited") continue;
      expect(winterMemberships[plan.link!]?.link).toBeTruthy();
      expect(winterPlanOffer(plan, during)).toBeDefined();
    }
  });
  test("nothing is offered outside the sale", () => {
    for (const plan of reformerMembershipPlans) expect(winterPlanOffer(plan, new Date("2026-12-22T12:00:00Z"))).toBeUndefined();
  });
});
