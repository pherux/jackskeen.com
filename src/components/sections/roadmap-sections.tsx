import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { roadmapBenefits, roadmapQuestions } from "@/data/roadmap";

export function RoadmapHero({ detail = false }: { detail?: boolean }) {
  return (
    <section
      className={
        detail
          ? "rm-container rm-hero"
          : "rm-container rm-hero rm-hero--portrait"
      }
      aria-labelledby="roadmap-title"
    >
      <div className="rm-hero__copy">
        <p className="rm-eyebrow">The Roadmap with Jack Skeen</p>
        <h1 id="roadmap-title">
          {detail ? (
            <>
              A clearer picture.
              <br />A direction of
              <br />
              your own.
            </>
          ) : (
            <>
              Success
              <br />
              brought you here.
              <br />
              <em>What comes next?</em>
            </>
          )}
        </h1>
        <p className="rm-lead">
          For accomplished leaders seeking a clearer understanding of their
          strengths, priorities, and next chapter.
        </p>
        <div className="rm-actions">
          <Link className="rm-button" href="/start">
            Start Your Roadmap <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <a
            className={detail ? "rm-button rm-button--outline" : "rm-text-link"}
            href="#value"
          >
            Explore the value
          </a>
        </div>
      </div>
      {detail ? (
        <div className="rm-hero__image">
          <Image
            src="/images/jack-skeen-diamonds.webp"
            alt="Jack Skeen speaking, coaching, and in conversation"
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
            priority
            fetchPriority="high"
          />
        </div>
      ) : (
        <figure className="rm-hero-portrait">
          <div className="rm-hero-portrait__photo">
            <Image
              src="/images/jack-skeen-office.jpg"
              alt="Jack Skeen seated in his office"
              fill
              sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 43vw, 530px"
              priority
              fetchPriority="high"
            />
          </div>
          <figcaption>Jack Skeen · Executive coach</figcaption>
        </figure>
      )}
    </section>
  );
}

export function RoadmapValue() {
  return (
    <section
      className="rm-container rm-section rm-value"
      id="value"
      aria-labelledby="value-title"
    >
      <div className="rm-section-heading">
        <h2 id="value-title">
          Know what matters.
          <br />
          Choose with intention.
        </h2>
        <p>
          Greater self-awareness can lead to clearer decisions and a more
          fulfilling next chapter.
        </p>
      </div>
      <div className="rm-benefits">
        {roadmapBenefits.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function RoadmapDocument() {
  return (
    <section className="rm-document" aria-labelledby="document-title">
      <div className="rm-container rm-section rm-document__inner">
        <div>
          <p className="rm-eyebrow">Something to return to</p>
          <h2 id="document-title">
            A personal reference for your next chapter.
          </h2>
          <p>
            Your personalized written Roadmap brings your strengths and
            priorities into focus—a reference for the decisions ahead.
          </p>
          <p id="stories">
            <Link className="rm-text-link" href="/success-stories">
              View Client Stories <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </p>
        </div>
        <figure>
          <Image
            src="/images/roadmap-report-concept.png"
            alt="Illustrative concept for The Roadmap report, showing a blue and white cover and open pages"
            width={1200}
            height={900}
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          <figcaption>
            Illustrative document concept · Format to be confirmed
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function MeetJack() {
  return (
    <section
      className="rm-container rm-section rm-jack"
      id="jack"
      aria-labelledby="jack-title"
    >
      <div className="rm-jack__photo">
        <Image
          src="/images/jack-skeen-coaching.jpg"
          alt="Jack Skeen in a coaching conversation"
          width={667}
          height={667}
          sizes="(max-width: 760px) 100vw, 28vw"
        />
      </div>
      <div>
        <p className="rm-eyebrow">Meet Jack Skeen</p>
        <h2 id="jack-title">A steady guide for what’s next.</h2>
        <p>
          Jack works with accomplished people at consequential moments in their
          lives, helping them gain clarity, see what matters now, and move
          toward a more fulfilling next chapter.
        </p>
        <Link className="rm-text-link" href="/about">
          More about Jack <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <aside>
        For those who have achieved a great deal—and are asking what matters
        now.
      </aside>
    </section>
  );
}

export function RoadmapFaq() {
  return (
    <section
      className="rm-container rm-section rm-faq"
      aria-labelledby="faq-title"
    >
      <h2 id="faq-title">
        Straightforward <br />
        answers.
      </h2>
      <div>
        {roadmapQuestions.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <Plus size={21} aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RoadmapCta() {
  return (
    <section className="rm-cta" aria-labelledby="next-title">
      <div className="rm-container">
        <h2 id="next-title">
          Your next chapter
          <br />
          deserves intention.
        </h2>
        <Link className="rm-button rm-button--white" href="/start">
          Start Your Roadmap <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <p>
          Clarity{" · "}
          <br />
          Purpose{" · "}
          <br />
          What’s next
        </p>
      </div>
    </section>
  );
}
