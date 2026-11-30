import { describe, test as it, expect } from "bun:test";
import { blackFridayLink, blackFridayPrice, isBlackFriday, withBlackFriday } from "./blackFriday";

describe("retired Black Friday sale", () => {
  it("stays off after removal, even with a clock set inside the former sale", () => {
    expect(isBlackFriday(new Date("2026-11-28T12:00:00Z"))).toBe(false);
    expect(isBlackFriday(new Date("2026-11-30T09:07:00Z"))).toBe(false);
  });

  const regularPacks = [
    { classes: 6, price: "€130", link: "https://momence.com/Balance/membership/6-Reformer-Classes/573990" },
    { classes: 10, price: "€215", link: "https://momence.com/Balance/membership/10-Reformer-Classes/573992" },
    { classes: 20, price: "€400", link: "https://momence.com/Balance/membership/20-Reformer-Classes/573995" },
    { classes: 3, price: "€42", link: "https://momence.com/m/771509" },
    { classes: 6, price: "€84", link: "https://momence.com/m/771510" },
  ];

  for (const pack of regularPacks) {
    it(`restores the regular ${pack.price} pack link and price`, () => {
      expect(blackFridayLink(pack.link)).toBe(pack.link);
      expect(blackFridayPrice(pack.link)).toBeUndefined();
      expect(withBlackFriday([pack])).toEqual([pack]);
    });
  }

  it("cannot be re-enabled by editor preview or bf=preview", () => {
    const original = Object.getOwnPropertyDescriptor(globalThis, "window");
    try {
      Object.defineProperty(globalThis, "window", {
        configurable: true,
        value: { location: { hostname: "id-preview--example.lovable.app", search: "?bf=preview" } },
      });
      expect(isBlackFriday()).toBe(false);
      expect(blackFridayLink("https://momence.com/m/771509")).toBe("https://momence.com/m/771509");
    } finally {
      if (original) Object.defineProperty(globalThis, "window", original);
      else Reflect.deleteProperty(globalThis, "window");
    }
  });
});
