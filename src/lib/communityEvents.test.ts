import { describe, expect, test } from "bun:test";
import { communityEvents, eventLocations, getPublishedEvents, isEventVisible } from "./communityEvents";

function event(name: string) {
  const match = communityEvents.find(item => item.name === name);
  if (!match) throw new Error(`Missing event: ${name}`);
  return match;
}

function visibleAt(name: string, date: string) {
  return isEventVisible(event(name), new Date(date));
}

describe("event release list", () => {
  test("visible events remain sorted by their class date", () => {
    expect(getPublishedEvents(new Date("2027-04-15T12:00:00+01:00")).map(item => item.name)).toEqual([
      "Strong & Social",
      "Pilates Day",
      "Father’s Day",
      "International Day of Friendship",
    ]);
  });

  test("Reformer X Barre disappears on 14 December 2026 at 9am Irish time", () => {
    expect(visibleAt("Reformer X Barre", "2026-12-14T08:59:59+00:00")).toBe(true);
    expect(visibleAt("Reformer X Barre", "2026-12-14T09:00:00+00:00")).toBe(false);
  });

  test("Sunday Reset runs from 29 December 2026 at 9am until 18 January 2027 at 9am", () => {
    expect(visibleAt("Sunday Reset", "2026-12-29T08:59:59+00:00")).toBe(false);
    expect(visibleAt("Sunday Reset", "2026-12-29T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Sunday Reset", "2027-01-18T08:59:59+00:00")).toBe(true);
    expect(visibleAt("Sunday Reset", "2027-01-18T09:00:00+00:00")).toBe(false);
  });

  test("Valentine’s Day goes live on 14 January 2027 at 9am and disappears on 15 February", () => {
    expect(visibleAt("Valentine’s Day", "2027-01-14T08:59:59+00:00")).toBe(false);
    expect(visibleAt("Valentine’s Day", "2027-01-14T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Valentine’s Day", "2027-02-14T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Valentine’s Day", "2027-02-15T00:00:00+00:00")).toBe(false);
  });

  test("Throwback Class goes live on 19 January 2027 at 9am and disappears on 20 February", () => {
    expect(visibleAt("Throwback Class", "2027-01-19T08:59:59+00:00")).toBe(false);
    expect(visibleAt("Throwback Class", "2027-01-19T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Throwback Class", "2027-02-19T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Throwback Class", "2027-02-20T00:00:00+00:00")).toBe(false);
  });

  test("Mother’s Day goes live on 7 February 2027 at 9am and disappears on 8 March", () => {
    expect(visibleAt("Mother’s Day", "2027-02-07T08:59:59+00:00")).toBe(false);
    expect(visibleAt("Mother’s Day", "2027-02-07T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Mother’s Day", "2027-03-07T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Mother’s Day", "2027-03-08T00:00:00+00:00")).toBe(false);
  });

  test("Strong & Social goes live on 23 March 2027 at 9am and disappears on 24 April", () => {
    expect(visibleAt("Strong & Social", "2027-03-23T08:59:59+00:00")).toBe(false);
    expect(visibleAt("Strong & Social", "2027-03-23T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Strong & Social", "2027-04-23T23:59:59+01:00")).toBe(true);
    expect(visibleAt("Strong & Social", "2027-04-24T00:00:00+01:00")).toBe(false);
  });

  test("Pilates Day goes live on 1 April 2027 at 9am and disappears on 2 May", () => {
    expect(visibleAt("Pilates Day", "2027-04-01T08:59:59+01:00")).toBe(false);
    expect(visibleAt("Pilates Day", "2027-04-01T09:00:00+01:00")).toBe(true);
    expect(visibleAt("Pilates Day", "2027-05-01T23:59:59+01:00")).toBe(true);
    expect(visibleAt("Pilates Day", "2027-05-02T00:00:00+01:00")).toBe(false);
  });

  test("Movember is taken down from the pop-ups page", () => {
    expect(visibleAt("Movember", "2026-11-15T12:00:00+00:00")).toBe(false);
    expect(event("Movember").released).toBe(false);
    expect(event("Movember").date).toBe("2026-11-15");
    expect(event("Movember").bookingLink).toBe("https://momence.com/l/2Bhk27Br");
  });

  test("the past Halloween event stays hidden", () => {
    const hidden = communityEvents.filter(item => !item.released);
    expect(hidden.map(item => item.name)).toEqual(["Boo at balance", "Movember"]);
    expect(event("Boo at balance").bookingLink).toBeUndefined();
  });

  test("Reformer X Barre keeps its confirmed date, studios, times and booking links", () => {
    const reformer = event("Reformer X Barre");
    expect(reformer.date).toBe("2026-12-13");
    expect(reformer.locations).toEqual(["Clane", "Kildare Town"]);
    expect(reformer.locationTimes).toEqual({ Clane: "2.30pm", "Kildare Town": "2pm" });
    expect(reformer.bookingLink).toBeUndefined();
    expect(reformer.locationLinks).toEqual({
      "Kildare Town": "https://momence.com/balance/Reformer-x-Barre/146377466",
      Clane: "https://momence.com/balance/Reformer-x-Barre-/146377455",
    });
  });

  test("Sunday Reset and Throwback Class run at every studio except Enfield", () => {
    for (const name of ["Sunday Reset", "Throwback Class"]) {
      expect(event(name).locations).toEqual(["Limerick", "Clane", "Kildare Town", "Blessington", "Bray"]);
      expect(event(name).locations).not.toContain("Enfield");
    }
  });

  test("event location labels name the right studios", () => {
    expect(eventLocations(event("Sunday Reset"))).toBe("All studios except Enfield");
    expect(eventLocations(event("Movember"))).toBe("All six studios");
    expect(eventLocations(event("Reformer X Barre"))).toBe("Clane · Kildare\u00A0Town");
  });
});
