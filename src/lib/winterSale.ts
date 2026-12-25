// Winter Sale 2026–27 — 26 December to 4 January inclusive, Irish time (equal to UTC in winter).
// Shared sale gate: every purchase surface reads its sale prices and checkout links from here.
import type { MembershipPlan } from "./membershipPlans";

export const WINTER_SALE_START = new Date("2026-12-26T00:00:00Z");
export const WINTER_SALE_END = new Date("2027-01-05T00:00:00Z"); // exclusive
export const WINTER_SALE_DATES = "26 December – 4 January";
export const WINTER_SALE_MIN_MONTHS = 6;
// Flip to true to retire the sale everywhere, previews included.
const WINTER_SALE_RETIRED = false;

type PackOffer = { usual: number; sale: number; link?: string };
type PlanOffer = { firstMonth: number; link?: string };

/** Usual Momence pack link -> usual price, sale price and the sale checkout link. */
export const winterPacks: Record<string, PackOffer> = {
  "https://momence.com/Balance/membership/6-Reformer-Classes/573990": { usual: 130, sale: 115, link: "https://momence.com/m/986693" },
  "https://momence.com/Balance/membership/10-Reformer-Classes/573992": { usual: 215, sale: 190, link: "https://momence.com/m/988575" },
  "https://momence.com/Balance/membership/20-Reformer-Classes/573995": { usual: 400, sale: 370, link: "https://momence.com/m/988593" },
  "https://momence.com/m/771509": { usual: 42, sale: 36, link: "https://momence.com/m/986689" },
  "https://momence.com/m/771510": { usual: 84, sale: 70, link: "https://momence.com/m/986691" },
};

/** Usual Momence membership link -> half-price first month and its Winter Sale checkout. */
export const winterMemberships: Record<string, PlanOffer> = {
  "https://momence.com/m/971003": { firstMonth: 42.5, link: "https://momence.com/m/1017563" }, // Reformer 4
  "https://momence.com/m/971006": { firstMonth: 77.5, link: "https://momence.com/m/1017564" }, // Reformer 8
  "https://momence.com/m/971005": { firstMonth: 105, link: "https://momence.com/m/1018182" }, // Reformer 12
  "https://momence.com/m/771514": { firstMonth: 25, link: "https://momence.com/m/1018183" }, // Mat, Barre & Yoga 4
  "https://momence.com/m/971008": { firstMonth: 45, link: "https://momence.com/m/1018184" }, // Mat, Barre & Yoga 8
};

/** Editor preview or ?sale=preview: shows the sale early so it can be reviewed. */
export const isSalePreview = (): boolean => {
  if (WINTER_SALE_RETIRED || typeof window === "undefined") return false;
  const { search, hostname } = window.location;
  return hostname.includes("id-preview--") || hostname.includes("lovableproject.com") || new URLSearchParams(search).get("sale") === "preview";
};

export const isWinterSale = (now?: Date): boolean => {
  if (WINTER_SALE_RETIRED) return false;
  if (!now && isSalePreview()) return true;
  const t = now ?? new Date();
  return t >= WINTER_SALE_START && t < WINTER_SALE_END;
};

// An offer without its own checkout link never reaches visitors: the usual checkout would charge full price.
const offered = <T extends { link?: string }>(offer: T | undefined, now?: Date): T | undefined =>
  offer && isWinterSale(now) && (offer.link || (!now && isSalePreview())) ? offer : undefined;

/** Sale price for a pack link, or undefined when it is not on sale. */
export const salePackPrice = (link: string, now?: Date): number | undefined => offered(winterPacks[link], now)?.sale;

/** Checkout link to use: the sale link while the sale runs, otherwise the usual one. */
export const salePackLink = (link: string, now?: Date): string => offered(winterPacks[link], now)?.link ?? link;

/** Adds sale price + oldPrice (formatted strings) to string-priced packs. */
export const withWinterSale = <T extends { price: string; link: string; oldPrice?: string }>(packs: T[]): T[] =>
  packs.map((p) => {
    const sale = salePackPrice(p.link);
    return sale === undefined ? p : { ...p, oldPrice: p.price, price: `€${sale}`, link: salePackLink(p.link) };
  });

/** Half-price first month for a membership plan; `link` is missing only in previews awaiting a checkout link. */
export const winterPlanOffer = (plan: MembershipPlan, now?: Date): PlanOffer | undefined =>
  plan.link ? offered(winterMemberships[plan.link], now) : undefined;
