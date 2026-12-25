import { describe, expect, test } from "bun:test";
import { communityEvents, eventLocations, getPublishedEvents, isEventBookingOpen, isEventMemberBookingOpen, isEventVisible, nextEventBoundary } from "./communityEvents";

function event(name: string) {
  const match = communityEvents.find(item => item.name === name);
  if (!match) throw new Error(`Missing event: ${name}`);
  return match;
}

function visibleAt(name: string, date: string) {
  return isEventVisible(event(name), new Date(date));
}

function bookingOpenAt(name: string, date: string) {
  return isEventBookingOpen(event(name), new Date(date));
}

function memberBookingOpenAt(name: string, date: string) {
  return isEventMemberBookingOpen(event(name), new Date(date));
}

describe("event release list", () => {
  test("upcoming events are displayed before booking opens and remain sorted by class date", () => {
    expect(getPublishedEvents(new Date("2026-12-11T21:12:00+00:00")).map(item => item.name)).toEqual([
      "Reformer X Barre",
      "Sunday Reset",
      "Valentine’s Day",
      "Throwback Class",
      "Mother’s Day",
      "Strong & Social",
      "Pilates Day",
      "Father’s Day",
      "International Day of Friendship",
    ]);
    expect(bookingOpenAt("Sunday Reset", "2026-12-11T21:12:00+00:00")).toBe(false);
  });

  test("Reformer X Barre remains bookable until 14 December 2026 at 9am Irish time", () => {
    expect(visibleAt("Reformer X Barre", "2026-12-14T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Reformer X Barre", "2026-12-14T08:59:59+00:00")).toBe(true);
    expect(visibleAt("Reformer X Barre", "2026-12-14T09:00:00+00:00")).toBe(false);
    expect(bookingOpenAt("Reformer X Barre", "2026-12-14T09:00:00+00:00")).toBe(false);
  });

  test("Sunday Reset opens to members on 27 December, everyone on 29 December, and disappears on 18 January at 9am", () => {
    expect(visibleAt("Sunday Reset", "2026-12-27T08:59:59+00:00")).toBe(true);
    expect(memberBookingOpenAt("Sunday Reset", "2026-12-27T08:59:59+00:00")).toBe(false);
    expect(memberBookingOpenAt("Sunday Reset", "2026-12-27T09:00:00+00:00")).toBe(true);
    expect(bookingOpenAt("Sunday Reset", "2026-12-27T09:00:00+00:00")).toBe(false);
    expect(visibleAt("Sunday Reset", "2026-12-29T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Sunday Reset", "2026-12-29T08:59:59+00:00")).toBe(false);
    expect(bookingOpenAt("Sunday Reset", "2026-12-29T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Sunday Reset", "2027-01-18T08:59:59+00:00")).toBe(true);
    expect(visibleAt("Sunday Reset", "2027-01-18T09:00:00+00:00")).toBe(false);
    expect(bookingOpenAt("Sunday Reset", "2027-01-18T09:00:00+00:00")).toBe(false);
  });

  test("Sunday Reset uses the five supplied studio booking links", () => {
    expect(event("Sunday Reset").locationLinks).toEqual({
      Limerick: "https://momence.com/l/nmhj8E1L",
      Clane: "https://momence.com/l/wyhvlDbO",
      "Kildare Town": "https://momence.com/l/MjhQ79nk",
      Blessington: "https://momence.com/l/MjhQ7W4W",
      Bray: "https://momence.com/l/x9hGgWg2",
    });
  });

  test("the page clock refreshes at the member booking boundary", () => {
    expect(nextEventBoundary(new Date("2026-12-26T12:00:00+00:00"))?.toISOString()).toBe("2026-12-27T09:00:00.000Z");
  });

  test("Valentine’s Day is visible beforehand, bookable from 14 January 2027 at 9am, and removed on 15 February", () => {
    expect(visibleAt("Valentine’s Day", "2027-01-14T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Valentine’s Day", "2027-01-14T08:59:59+00:00")).toBe(false);
    expect(bookingOpenAt("Valentine’s Day", "2027-01-14T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Valentine’s Day", "2027-02-14T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Valentine’s Day", "2027-02-15T00:00:00+00:00")).toBe(false);
    expect(bookingOpenAt("Valentine’s Day", "2027-02-15T00:00:00+00:00")).toBe(false);
  });

  test("Throwback Class is visible beforehand, bookable from 19 January 2027 at 9am, and removed on 20 February", () => {
    expect(visibleAt("Throwback Class", "2027-01-19T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Throwback Class", "2027-01-19T08:59:59+00:00")).toBe(false);
    expect(bookingOpenAt("Throwback Class", "2027-01-19T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Throwback Class", "2027-02-19T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Throwback Class", "2027-02-20T00:00:00+00:00")).toBe(false);
    expect(bookingOpenAt("Throwback Class", "2027-02-20T00:00:00+00:00")).toBe(false);
  });

  test("Mother’s Day is visible beforehand, bookable from 7 February 2027 at 9am, and removed on 8 March", () => {
    expect(visibleAt("Mother’s Day", "2027-02-07T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Mother’s Day", "2027-02-07T08:59:59+00:00")).toBe(false);
    expect(bookingOpenAt("Mother’s Day", "2027-02-07T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Mother’s Day", "2027-03-07T23:59:59+00:00")).toBe(true);
    expect(visibleAt("Mother’s Day", "2027-03-08T00:00:00+00:00")).toBe(false);
    expect(bookingOpenAt("Mother’s Day", "2027-03-08T00:00:00+00:00")).toBe(false);
  });

  test("Strong & Social is visible beforehand, bookable from 23 March 2027 at 9am, and removed on 24 April", () => {
    expect(visibleAt("Strong & Social", "2027-03-23T08:59:59+00:00")).toBe(true);
    expect(bookingOpenAt("Strong & Social", "2027-03-23T08:59:59+00:00")).toBe(false);
    expect(bookingOpenAt("Strong & Social", "2027-03-23T09:00:00+00:00")).toBe(true);
    expect(visibleAt("Strong & Social", "2027-04-23T23:59:59+01:00")).toBe(true);
    expect(visibleAt("Strong & Social", "2027-04-24T00:00:00+01:00")).toBe(false);
    expect(bookingOpenAt("Strong & Social", "2027-04-24T00:00:00+01:00")).toBe(false);
  });

  test("Pilates Day is visible beforehand, bookable from 1 April 2027 at 9am, and removed on 2 May", () => {
    expect(visibleAt("Pilates Day", "2027-04-01T08:59:59+01:00")).toBe(true);
    expect(bookingOpenAt("Pilates Day", "2027-04-01T08:59:59+01:00")).toBe(false);
    expect(bookingOpenAt("Pilates Day", "2027-04-01T09:00:00+01:00")).toBe(true);
    expect(visibleAt("Pilates Day", "2027-05-01T23:59:59+01:00")).toBe(true);
    expect(visibleAt("Pilates Day", "2027-05-02T00:00:00+01:00")).toBe(false);
    expect(bookingOpenAt("Pilates Day", "2027-05-02T00:00:00+01:00")).toBe(false);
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
