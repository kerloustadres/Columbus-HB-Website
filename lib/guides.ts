/**
 * Every guide and city page outside the home page. The sitemap, footer, related-links lists and llms.txt
 * are built from (or kept in step with) this list. Each entry's page lives at app/<slug>/page.tsx.
 */
export type GuideEntry = {
  slug: string;
  /** Short link text. */
  title: string;
  /** One sentence for link lists and llms.txt. */
  summary: string;
  kind: "guide" | "situation" | "city";
  /** Date the content last changed in a meaningful way (YYYY-MM-DD). */
  updated: string;
};

export const GUIDES: GuideEntry[] = [
  {
    slug: "how-we-calculate-cash-offers",
    title: "How we calculate your cash offer",
    summary: "What goes into a cash offer on a Columbus house, and how it compares with what you'd net from a listing.",
    kind: "guide",
    updated: "2026-12-11",
  },
  {
    slug: "cash-buyer-vs-agent-vs-ibuyer",
    title: "Cash buyer vs. agent vs. iBuyer",
    summary: "An honest side-by-side of the three ways to sell a house in Columbus: costs, timelines and who each one suits.",
    kind: "guide",
    updated: "2026-12-11",
  },
  {
    slug: "cash-home-buyer-scams",
    title: "How to spot a cash home buyer scam",
    summary: "A checklist for vetting any \"we buy houses\" company before you sign.",
    kind: "guide",
    updated: "2026-12-11",
  },
  {
    slug: "sell-inherited-house-columbus",
    title: "Selling an inherited house in Columbus",
    summary: "How probate works in Franklin County and how to sell an inherited house before, during or after it.",
    kind: "guide",
    updated: "2026-12-11",
  },
  {
    slug: "stop-foreclosure-columbus",
    title: "Facing foreclosure in Columbus",
    summary: "How Ohio's foreclosure process and timeline work, and the options you have before the sheriff's sale.",
    kind: "guide",
    updated: "2026-12-11",
  },
  {
    slug: "we-buy-houses-westerville",
    title: "We buy houses in Westerville",
    summary: "Selling a house for cash in Westerville, Ohio.",
    kind: "city",
    updated: "2026-12-11",
  },
  {
    slug: "we-buy-houses-dublin",
    title: "We buy houses in Dublin",
    summary: "Selling a house for cash in Dublin, Ohio.",
    kind: "city",
    updated: "2026-12-11",
  },
  {
    slug: "we-buy-houses-hilliard",
    title: "We buy houses in Hilliard",
    summary: "Selling a house for cash in Hilliard, Ohio.",
    kind: "city",
    updated: "2026-12-11",
  },
  {
    slug: "we-buy-houses-grove-city",
    title: "We buy houses in Grove City",
    summary: "Selling a house for cash in Grove City, Ohio.",
    kind: "city",
    updated: "2026-12-11",
  },
  {
    slug: "sell-house-code-violations-columbus",
    title: "Selling a house with code violations",
    summary: "How Columbus code enforcement works and how to sell a house with open violations or orders.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "sell-house-tax-liens-columbus",
    title: "Selling a house with back taxes or liens",
    summary: "How delinquent property taxes and liens work in Franklin County and how they're paid off when you sell.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "sell-house-during-divorce-columbus",
    title: "Selling a house during a divorce",
    summary: "How a shared house is handled in an Ohio divorce or dissolution and how a quick sale can help.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "sell-rental-with-tenants-columbus",
    title: "Selling a rental with tenants",
    summary: "What Ohio law says about selling a rental with tenants in place, and your options as a landlord.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "sell-fire-damaged-house-columbus",
    title: "Selling a fire-damaged house",
    summary: "Your options after a house fire in Columbus: insurance, repairs or selling as-is.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "sell-vacant-house-columbus",
    title: "Selling a vacant house",
    summary: "The costs and risks of an empty house in Columbus, from vacant-property rules to insurance, and how to sell it.",
    kind: "situation",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-reynoldsburg",
    title: "We buy houses in Reynoldsburg",
    summary: "Selling a house for cash in Reynoldsburg, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-gahanna",
    title: "We buy houses in Gahanna",
    summary: "Selling a house for cash in Gahanna, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-upper-arlington",
    title: "We buy houses in Upper Arlington",
    summary: "Selling a house for cash in Upper Arlington, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-worthington",
    title: "We buy houses in Worthington",
    summary: "Selling a house for cash in Worthington, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-pickerington",
    title: "We buy houses in Pickerington",
    summary: "Selling a house for cash in Pickerington, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-groveport",
    title: "We buy houses in Groveport",
    summary: "Selling a house for cash in Groveport, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-new-albany",
    title: "We buy houses in New Albany",
    summary: "Selling a house for cash in New Albany, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-canal-winchester",
    title: "We buy houses in Canal Winchester",
    summary: "Selling a house for cash in Canal Winchester, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-whitehall",
    title: "We buy houses in Whitehall",
    summary: "Selling a house for cash in Whitehall, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-delaware",
    title: "We buy houses in Delaware",
    summary: "Selling a house for cash in Delaware, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
  {
    slug: "we-buy-houses-lancaster",
    title: "We buy houses in Lancaster",
    summary: "Selling a house for cash in Lancaster, Ohio.",
    kind: "city",
    updated: "2026-12-16",
  },
];

export function guide(slug: string): GuideEntry {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide slug: ${slug}`);
  return g;
}

/** "December 11, 2026" from "2026-12-11", without time-zone drift. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
