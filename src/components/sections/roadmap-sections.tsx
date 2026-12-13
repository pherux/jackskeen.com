import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { roadmapQuestions } from "@/data/roadmap-faq";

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

export function RoadmapFaq() {
  return (
    <section
      className="rm-container rm-section rm-faq"
      aria-labelledby="faq-title"
    >
      <div className="rm-faq-heading">
        <p className="rm-eyebrow">Before you decide</p>
        <h2 id="faq-title">Roadmap questions</h2>
      </div>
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
