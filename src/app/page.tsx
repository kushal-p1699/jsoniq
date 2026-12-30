import { JsoniqWorkspace } from "@/components/jsoniq-workspace";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SeoSection } from "@/components/seo-section";
import { FAQ_ITEMS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Format and beautify JSON with 2 spaces, 4 spaces, or tabs",
        "Validate JSON syntax with exact line and column error reporting",
        "Minify JSON to a single line",
        "Syntax highlighting, line numbers, code folding, and search",
        "100% browser-local processing with zero data uploads",
        "Light and dark theme support",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <JsoniqWorkspace />
      <SeoSection />
      <SpeedInsights />
    </>
  );
}
