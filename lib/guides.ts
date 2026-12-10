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
  kind: "guide" | "city";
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
