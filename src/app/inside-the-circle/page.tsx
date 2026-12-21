import type { Metadata } from "next";
import { PodcastHub } from "@/components/podcast/podcast-pages";
import { podcastEpisodes } from "@/data/podcast";
import { pageRobots } from "@/lib/indexing";
const latest = podcastEpisodes[0];
export const metadata: Metadata = {
  title: "Inside the Circle | Conversations with Dr. Jack Skeen",
  description:
    "Join Dr. Jack Skeen and his guests for conversations on purpose, natural strengths, leadership, and life after achievement.",
  alternates: { canonical: "/inside-the-circle" },
  robots: pageRobots(),
  openGraph: {
    title: "Inside the Circle — A fuller picture of success",
    description:
      "Dr. Jack Skeen and his guests on purpose, leadership and life beyond achievement.",
    url: "/inside-the-circle",
    images: [
      {
        url: latest.thumbnail,
        width: 1280,
        height: 720,
        alt: `${latest.name} in conversation with Dr. Jack Skeen`,
      },
    ],
  },
};
export default function Page() {
  return <PodcastHub />;
}
