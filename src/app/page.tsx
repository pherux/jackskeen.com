import type { Metadata } from "next";
import { RoadmapHome } from "@/components/roadmap/landing";
import { canonicalOrigin, pageRobots } from "@/lib/indexing";

const title = "What’s Next for Your Career? The Roadmap | Dr. Jack Skeen";
const description =
  "Decide what to do next with Dr. Jack Skeen. The Roadmap combines assessments, confidential interviews and private sessions in a personal written report.";
const images = [
  {
    url: "/images/roadmap-coast-morning.webp",
    width: 1859,
    height: 846,
    alt: "A road winding along the coast in the morning",
  },
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website", url: "/", images },
  twitter: { card: "summary_large_image", title, description, images },
  alternates: { canonical: "/" },
  robots: pageRobots(),
};

export default function Home() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "The Roadmap",
    description,
    url: `${canonicalOrigin}/roadmap`,
    provider: {
      "@type": "Person",
      "@id": `${canonicalOrigin}/about#jack-skeen`,
      name: "Jack Skeen",
      honorificPrefix: "Dr.",
      jobTitle: "Executive coach",
      worksFor: { "@type": "Organization", name: "Skeen Leadership" },
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <RoadmapHome />
    </>
  );
}
