import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { GUIDES, type GuideEntry } from "@/lib/guides";
import { SITE_URL, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Seller Guides and Service Areas",
  description:
    "Every Columbus Home Buyers guide in one place: cash offers, foreclosure, inherited houses, code violations, liens, divorce, tenants, fire damage and the cities we buy in.",
  alternates: { canonical: "/seller-guides" },
  openGraph: { url: "/seller-guides", title: "Seller Guides and Service Areas | Columbus Home Buyers" },
};

const GROUPS: { kind: GuideEntry["kind"]; heading: string; intro: string }[] = [
  { kind: "guide", heading: "How selling for cash works", intro: "Start here if you're comparing your options." },
  { kind: "situation", heading: "Selling in a hard situation", intro: "Plain answers for the situations that make a normal listing difficult." },
  { kind: "city", heading: "Cities we buy in", intro: "We also buy throughout Columbus itself." },
];

export default function SellerGuides() {
  const url = `${SITE_URL}/seller-guides`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: "Seller guides and service areas",
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    hasPart: GUIDES.map((g) => ({ "@id": `${SITE_URL}/${g.slug}#webpage` })),
  };
  return (
    <PageShell crumbs={[{ name: "Home", path: "/" }, { name: "Seller guides", path: "/seller-guides" }]}>
      <article className="legal guide">
        <h1>Seller Guides and Service Areas</h1>
        <p>
          Columbus Home Buyers buys houses for cash in Columbus and 15 nearby cities, as-is and in any condition. These guides explain
          how a cash sale works, how it compares with listing, and what to do in the situations sellers ask us about most.
        </p>
        {GROUPS.map(({ kind, heading, intro }) => (
          <section key={kind}>
            <h2>{heading}</h2>
            <p>{intro}</p>
            <ul>
              {GUIDES.filter((g) => g.kind === kind).map((g) => (
                <li key={g.slug}>
                  <Link href={`/${g.slug}`}>{g.title}</Link>
                  {kind !== "city" && <>: {g.summary}</>}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      </article>
    </PageShell>
  );
}
