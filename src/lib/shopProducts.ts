import gripSocksAsset from "@/assets/grip-socks-christmas.png.asset.json";
import toteBagAsset from "@/assets/balance-tote-bag-christmas.png.asset.json";
import bagSocksBundleAsset from "@/assets/bag-socks-bundle-christmas.png.asset.json";

const gripSocks = gripSocksAsset.url;
const toteBag = toteBagAsset.url;
const bagSocksBundle = bagSocksBundleAsset.url;

export const STUDIOS = [
  { slug: "blessington", name: "Blessington" },
  { slug: "clane", name: "Clane" },
  { slug: "kildare", name: "Kildare Town" },
  { slug: "enfield", name: "Enfield" },
  { slug: "bray", name: "Bray" },
] as const;

export type StudioSlug = (typeof STUDIOS)[number]["slug"];

export interface ShopItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  /** Stripe payment link per studio. Missing = not yet available for that studio. */
  links: Partial<Record<StudioSlug, string>>;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "grip-socks",
    title: "balance Grip Socks",
    description: "Our signature grip socks — secure, breathable and made for the reformer.",
    price: 15,
    image: gripSocks,
    links: {
      blessington: "https://buy.stripe.com/6oU00k7XtfL14FzaY0b7y0g",
      clane: "https://buy.stripe.com/14A28sfpV2Yf2xrgikb7y0h",
      enfield: "https://buy.stripe.com/4gMcN6fpV0Q70pj2rub7y0d",
      bray: "https://buy.stripe.com/3cI8wQcdJ56nfkd3vyb7y0e",
      kildare: "https://buy.stripe.com/6oU5kEb9F9mDc81eacb7y0f",
    },
  },
  {
    id: "tote-bag",
    title: "balance Tote Bag",
    description: "A soft, roomy tote for studio days and everything after.",
    price: 20,
    image: toteBag,
    links: {
      blessington: "https://buy.stripe.com/4gM8wQ3HdeGX8VPaY0b7y0p",
      bray: "https://buy.stripe.com/aFaaEY7XtfL17RL0jmb7y0o",
      kildare: "https://buy.stripe.com/00w28selRbuLfkd5DGb7y0q",
      enfield: "https://buy.stripe.com/aFa00k91x7evfkd4zCb7y0r",
      clane: "https://buy.stripe.com/aFa9AU6Tp1Ub3Bv9TWb7y0n",
    },
  },
  {
    id: "bag-socks-bundle",
    title: "balance Bag & Socks Bundle",
    description: "Our signature grip socks together with a soft, roomy tote — the studio starter set.",
    price: 30,
    image: bagSocksBundle,
    links: {
      blessington: "https://buy.stripe.com/eVqeVea5B56n5JD1nqb7y0l",
      clane: "https://buy.stripe.com/00w14o1z542j2xraY0b7y0j",
      kildare: "https://buy.stripe.com/6oUfZi91x56ndc5c24b7y0i",
      enfield: "https://buy.stripe.com/00w4gA91x0Q75JD3vyb7y0m",
      bray: "https://buy.stripe.com/cNidRa5Pl1Ubeg94zCb7y0k",
    },
  },
];
