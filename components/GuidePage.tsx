import Link from "next/link";
import PageShell from "@/components/PageShell";
import { GUIDES, formatDate, guide } from "@/lib/guides";
import { PHONE_PRIMARY, SITE_URL, jsonLd } from "@/lib/site";

export type GuideFaq = { q: string; a: string };
export type GuideSource = { label: string; url: string };

/**
 * Layout for guide and city pages. Renders the H1, a visible "updated" date, the short answer box that
 * answer engines lift, the page body, an optional FAQ, sources, a call to action and related links,
 * plus one JSON-LD graph (WebPage/Article + FAQPage) tied to the site's #business and #website nodes.
 */
export default function GuidePage({
  slug,
  h1,
  answer,
  faqs = [],
  sources = [],
  children,
}: {
  slug: string;
  h1: string;
  /** 40-60 word direct answer to the page's main question. Plain text. */
  answer: string;
  faqs?: GuideFaq[];
  sources?: GuideSource[];
  children: React.ReactNode;
}) {
  const g = guide(slug);
  const url = `${SITE_URL}/${slug}`;
  const related = GUIDES.filter((x) => x.slug !== slug && (g.kind === "city" ? true : x.kind === "guide"));

  const page: Record<string, unknown> = {
    "@type": g.kind === "guide" ? ["WebPage", "Article"] : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: h1,
    headline: h1,
    description: answer,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    author: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#business` },
    dateModified: g.updated,
    datePublished: g.updated,
  };
  if (sources.length) page.citation = sources.map((s) => s.url);
  const graph: Record<string, unknown>[] = [page];
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }

  return (
    <PageShell crumbs={[{ name: "Home", path: "/" }, { name: g.title, path: `/${slug}` }]}>
      <article className="legal guide">
        <h1>{h1}</h1>
        <p className="legal__updated">Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time> by Columbus Home Buyers</p>

        <div className="guide__answer">
          <p className="guide__answer-label">Short answer</p>
          <p>{answer}</p>
        </div>

        {children}

        {faqs.length > 0 && (
          <section className="guide__faq">
            <h2>Common questions</h2>
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
        )}

        <aside className="guide__cta">
          <h2>Want a no-obligation cash offer?</h2>
          <p>Tell us about the house and we&rsquo;ll get you a written cash offer within 24 hours. No repairs, no fees, no commissions.</p>
          <p className="guide__cta-actions">
            <a href="/#offer" className="btn btn--primary">Get my cash offer</a>
            <a href={`tel:${PHONE_PRIMARY.tel}`} className="btn btn--dark">Call {PHONE_PRIMARY.display}</a>
          </p>
        </aside>

        {sources.length > 0 && (
          <section className="guide__sources">
            <h2>Sources</h2>
            <ul>
              {sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          </section>
        )}

        <nav className="guide__related" aria-label="More seller guides">
          <h2>{g.kind === "city" ? "More from Columbus Home Buyers" : "More seller guides"}</h2>
          <ul>
            {related.map((r) => (
              <li key={r.slug}><Link href={`/${r.slug}`}>{r.title}</Link></li>
            ))}
          </ul>
        </nav>

        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@graph": graph })} />
      </article>
    </PageShell>
  );
}
