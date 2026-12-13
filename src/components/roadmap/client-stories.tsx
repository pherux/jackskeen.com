import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clientVideos, type ClientVideo } from "@/data/client-stories";
import { ClientFilm } from "./client-film";
import styles from "./landing.module.css";

// Excerpts from public/media/captions/<slug>.vtt, keyed to their recordings.
const excerpts: Record<ClientVideo["slug"], string> = {
  "mohnish-pabrai":
    "I refer to my roadmap … every year and it’s been really a life changer.",
  "rob-fraser":
    "Honestly, it feels like a weight’s been lifted off my shoulders since going through the process.",
  "matt-clark":
    "Nothing really compared to having an expert like Jack who’d been doing this for so long to do this one-on-one with me.",
};

export function ClientStories() {
  return (
    <section
      className={styles.stories}
      id="stories"
      aria-labelledby="stories-title"
    >
      <div className={styles.shell}>
        <h2 id="stories-title" className={styles.heading}>
          Client stories
        </h2>
        <div className={styles.storyGrid}>
          {clientVideos.map((video) => (
            <article key={video.slug} aria-labelledby={video.slug}>
              <ClientFilm story={video} />
              <h3 id={video.slug}>{video.name}</h3>
              <p>{video.role}</p>
              <blockquote>&ldquo;{excerpts[video.slug]}&rdquo;</blockquote>
            </article>
          ))}
        </div>
        <Link className={styles.more} href="/success-stories">
          See all client stories <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
