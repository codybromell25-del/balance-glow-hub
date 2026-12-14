// Christmas 2026 ends after New Year's Day in Ireland.
export function isChristmasBrand(now = new Date()): boolean {
  return now >= new Date("2026-12-14T00:00:00Z") && now < new Date("2027-01-02T00:00:00Z");
}
