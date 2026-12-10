import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { EMAIL, PHONE_PRIMARY, PHONE_SECONDARY, SERVICE_AREAS, SITE_NAME, SITE_URL, TRUSTPILOT_URL, jsonLd } from "@/lib/site";

// Self-hosted at build time: no request to Google Fonts and a size-matched fallback, so text doesn't shift when it loads.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "We Buy Houses in Columbus for Cash | Columbus Home Buyers",
    template: "%s | Columbus Home Buyers",
  },
  description:
    "Get a fair cash offer on your Columbus, OH house in 24 hours. No repairs, no fees, no commissions. Sell as-is and close in as little as 7 days.",
  applicationName: SITE_NAME,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    // The 1200x630 share image comes from app/opengraph-image.tsx, which applies to every page.
  },
  twitter: { card: "summary_large_image" },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Hostinger only if you verify Search Console with the HTML tag method.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a111d",
};

// Counties the service-area cities sit in, for "we buy houses <county>" searches.
const COUNTIES = ["Franklin County", "Delaware County", "Fairfield County"];

const localBusiness = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "We buy houses fast for cash in Columbus, OH and surrounding areas. No repairs, no fees, no commissions.",
  // One canonical number; the second line is listed as an extra contact point.
  telephone: PHONE_PRIMARY.tel,
  contactPoint: [PHONE_PRIMARY, PHONE_SECONDARY].map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "customer service",
    areaServed: "US-OH",
    availableLanguage: "English",
  })),
  email: EMAIL,
  logo: `${SITE_URL}/assets/images/logo.webp`,
  image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/assets/images/logo.webp`],
  sameAs: [TRUSTPILOT_URL],
  // Service-area business: city and state only until a street address is published.
  address: { "@type": "PostalAddress", addressLocality: "Columbus", addressRegion: "OH", addressCountry: "US" },
  areaServed: [
    ...SERVICE_AREAS.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Ohio" },
    })),
    ...COUNTIES.map((name) => ({
      "@type": "AdministrativeArea",
      name: `${name}, Ohio`,
    })),
  ],
  knowsAbout: [
    "Selling a house for cash",
    "Selling a house as-is",
    "Inherited and probate property",
    "Foreclosure",
    "Tenant-occupied rental property",
    "Code violations",
    "Fire-damaged houses",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en-US",
  publisher: { "@id": `${SITE_URL}/#business` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@graph": [localBusiness, website] })} />
        {/* Enables the CSS entrance animations only when JS runs */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
