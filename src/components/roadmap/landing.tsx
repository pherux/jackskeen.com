import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RoadmapFaq } from "@/components/sections/roadmap-sections";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { getLegacyArticles } from "@/lib/content-catalog";
import { podcastEpisodes, episodePath } from "@/data/podcast";
import { ClientFilm } from "./client-film";
import { ClientStories } from "./client-stories";
import { CompanyCarousel } from "./company-carousel";
import compass from "@/app/icon.png";
import { RoadmapFrame } from "./roadmap-frame";
import styles from "./landing.module.css";

function BookCall() {
  return (
    <Link href="/start" className={styles.book}>
      Book a free 15-minute call <ArrowRight size={19} aria-hidden="true" />
    </Link>
  );
}

function RoadmapHero() {
  return (
    <section className={styles.hero} aria-labelledby="roadmap-title">
      <Image
        src="/images/roadmap-coast-morning.webp"
        fill
        preload
        sizes="100vw"
        alt=""
        className={styles.coast}
      />
      <div className={styles.shell}>
        <div className={styles.heroCopy}>
          <h1 id="roadmap-title">
            You’ve made it.
            <br />
            <em>Now what?</em>
          </h1>
          <p className={styles.lead}>
            You can be good at what you do and still dread Monday morning. Dr.
            Jack Skeen’s Roadmap helps you decide what to keep doing, what to
            hand off, and what to pursue next.
          </p>
          <div className={styles.actions}>
            <BookCall />
            <ClientFilm />
          </div>
        </div>
        <a className={styles.meet} href="#jack">
          <Image
            src="/images/jack-skeen-office.jpg"
            width={200}
            height={292}
            sizes="(max-width: 760px) 72px, 100px"
            alt=""
          />
          <span>
            Meet Dr. Jack Skeen<small>Executive coach</small>
          </span>
          <ArrowUpRight size={23} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

const steps = [
  [
    "Get an outside perspective",
    "You take two personality assessments. Jack interviews five or six people who know you well, asking for specific moments when they’ve seen you at your best.",
  ],
  [
    "Spot the pattern with Jack",
    "In one-on-one conversations, you and Jack compare those stories with your own experience. What work absorbs you? What drains you, even when you’re good at it?",
  ],
  [
    "Make the decision in front of you",
    "Jack writes your personal Roadmap. It names your strengths, blind spots and ideal working conditions so you can judge a new role, a business exit or a change of pace on your own terms.",
  ],
] as const;

function RoadmapExample() {
  return (
    <figure id="document-title" className={styles.example}>
      <figcaption>
        <Image src={compass} width={32} height={32} alt="" />
        The Roadmap
        <span>Example</span>
      </figcaption>
      <Image
        src="/images/roadmap-coastal-drive.webp"
        alt=""
        width={1352}
        height={520}
        sizes="(max-width: 760px) 90vw, (max-width: 1440px) 38vw, 540px"
      />
      <div className={styles.exampleBody}>
        <h3>Should I sell my company?</h3>
        <p>
          When your team describes you at your best, you’re at a whiteboard with
          a customer, working through a problem together. You lose track of time
          in those conversations. In the weekly operations meeting, you watch
          the clock.
        </p>
        <p className={styles.exampleQuestion}>
          <span>A different question</span>
          <em>If someone else ran operations, would you still want to sell?</em>
        </p>
      </div>
    </figure>
  );
}

function Process() {
  return (
    <section
      id="value"
      className={`${styles.shell} ${styles.split} ${styles.process}`}
      aria-labelledby="value-title"
    >
      <div>
        <p className={styles.kicker}>How The Roadmap works</p>
        <h2 id="value-title" className={styles.heading}>
          What do others see <em>that you miss?</em>
        </h2>
        <p className={styles.copy}>
          You may love building a company and hate running it. The Roadmap helps
          you understand why.
        </p>
        <ol>
          {steps.map(([title, body], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.processLinks}>
          <BookCall />
          <Link className={styles.more} href="/roadmap">
            Explore The Roadmap <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <RoadmapExample />
    </section>
  );
}

function MeetJack() {
  return (
    <section
      id="jack"
      className={`${styles.shell} ${styles.split} ${styles.bio}`}
      aria-labelledby="jack-title"
    >
      <Image
        src="/images/jack-skeen-coaching.jpg"
        alt="Dr. Jack Skeen speaking with a small group"
        width={667}
        height={667}
        sizes="(max-width:760px) 90vw, (max-width:1400px) 38vw, 510px"
      />
      <div>
        <p className={styles.kicker}>Your guide</p>
        <h2 id="jack-title" className={styles.heading}>
          Meet Dr. Jack Skeen
        </h2>
        <p className={styles.copy}>
          Before becoming an executive coach, Jack spent ten years working as a
          psychologist and also served as a Presbyterian minister. He holds a
          Ph.D. in psychology and a Master of Divinity.
        </p>
        <p className={styles.copy}>
          As the founder of Skeen Leadership, he’s coached hundreds of
          executives over more than 25 years. He created The Roadmap to help
          people recognize the gifts they use so naturally they barely notice
          them.
        </p>
        <Link className={styles.more} href="/about">
          More about Jack <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </section>
  );
}

async function Insights() {
  const articles = await getLegacyArticles().catch((error: unknown) => {
    console.error(
      "Homepage article unavailable",
      error instanceof Error ? error.name : "Unknown error",
    );
    return [];
  });
  const article = articles.find(
    (a) => a.kind === "article" && !a.noIndex && a.topic === "Your Genius",
  );
  const episode = podcastEpisodes[0];
  return (
    <section
      className={`${styles.shell} ${styles.insights}`}
      aria-labelledby="ideas-title"
    >
      <div>
        <h2 id="ideas-title" className={styles.kicker}>
          From Jack
        </h2>
        {article && (
          <Link href={article.pathname}>
            <span>Article</span>
            {article.title}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        )}
        <Link href={episodePath(episode)}>
          <span>Inside the Circle podcast</span>
          {episode.headline} with {episode.name}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <NewsletterSection />
    </section>
  );
}

function Invitation() {
  return (
    <section className={styles.invitation} aria-labelledby="next-title">
      <Image src={compass} width={68} height={68} alt="" />
      <h2 id="next-title" className={styles.heading}>
        What decision are <em>you facing?</em>
      </h2>
      <p>
        Bring it to Jack. In 15 minutes, you can explore whether The Roadmap is
        right for you.
      </p>
      <BookCall />
    </section>
  );
}

export function RoadmapHome() {
  return (
    <RoadmapFrame>
      <RoadmapHero />
      <CompanyCarousel />
      <Process />
      <ClientStories />
      <MeetJack />
      <RoadmapFaq />
      <Invitation />
      <Insights />
    </RoadmapFrame>
  );
}
