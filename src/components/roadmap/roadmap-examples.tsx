"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import compass from "@/app/icon.png";
import styles from "./roadmap-examples.module.css";

const examples = [
  {
    image: "coastal-drive",
    question: "Should I sell my company?",
    story:
      "When your team describes you at your best, you’re at a whiteboard with a customer, working through a problem together. You lose track of time in those conversations. In the weekly operations meeting, you watch the clock.",
    reframe: "If someone else ran operations, would you still want to sell?",
  },
  {
    image: "commute",
    question: "Should I take the promotion?",
    story:
      "You’ve wanted this job for years. Then you see the travel schedule. You’d be on the road three nights a week, including Wednesday, the night you coach your daughter’s soccer team.",
    reframe: "What would you want to negotiate besides salary?",
  },
  {
    image: "lake",
    question: "Am I ready to retire?",
    story:
      "You won’t miss the quarterly reviews. But last week a young founder asked you for advice over coffee. Two hours flew by, and you found yourself thinking about her business all the way home.",
    reframe: "Whose calls would you still want to take on a Monday morning?",
  },
] as const;

const reducedMotion = "(prefers-reduced-motion: reduce)";

function turnPage(
  stack: HTMLElement,
  from: number,
  to: number,
  forward: boolean,
) {
  stack
    .getAnimations({ subtree: true })
    .forEach((animation) => animation.cancel());
  if (window.matchMedia(reducedMotion).matches) return;

  const sheet = stack.children[forward ? from : to];
  const underneath = stack.children[forward ? to : from];
  const back = sheet.lastElementChild!;
  const { width, height } = sheet.getBoundingClientRect();
  const timing: KeyframeAnimationOptions = {
    duration: 850,
    easing: "cubic-bezier(.38, .05, .22, 1)",
    direction: forward ? "normal" : "reverse",
  };

  // The crease travels from the lower right to the spine. Reflect the
  // page corner across it so the back stays attached as the paper lifts.
  const face: Keyframe[] = [];
  const fold: Keyframe[] = [];
  for (let i = 0; i <= 16; i++) {
    const progress = i / 16;
    const angle = 0.32 * (1 - progress) ** 2;
    const distance = progress * width;
    const bottom = width - distance;
    const top = bottom + height * Math.tan(angle);
    const x = width - distance * (1 + Math.cos(2 * angle));
    const y = -distance * Math.sin(2 * angle);
    face.push({
      visibility: "visible",
      zIndex: 2,
      clipPath: `polygon(0 0, ${top}px 0, ${bottom}px 100%, 0 100%)`,
    });
    fold.push({
      opacity: 1,
      transform: `translate(${x}px, ${y}px) rotate(${2 * angle}rad)`,
    });
  }
  underneath.animate(
    [{ visibility: "visible" }, { visibility: "visible" }],
    timing,
  );
  sheet.animate(face, timing);
  back.animate(fold, timing);
}

export function RoadmapExamples() {
  const stack = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);

  const turn = useCallback(
    (direction: 1 | -1) => {
      const next = (index + direction + examples.length) % examples.length;
      if (stack.current) turnPage(stack.current, index, next, direction > 0);
      setIndex(next);
    },
    [index],
  );

  function browse(direction: 1 | -1) {
    setPlaying(false);
    turn(direction);
  }

  useEffect(() => {
    const book = stack.current;
    if (!book) return;
    const preference = window.matchMedia(reducedMotion);
    const updateMotion = () => setPlaying(!preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.55),
      { threshold: 0.55 },
    );
    observer.observe(book);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) turn(1);
    }, 14000);
    return () => window.clearInterval(timer);
  }, [playing, inView, hovered, turn]);

  return (
    <section
      className={styles.book}
      id="document-title"
      aria-label="Roadmap examples"
      aria-roledescription="carousel"
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          browse(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        className={styles.stack}
        ref={stack}
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={({ touches }) => {
          touch.current =
            touches.length === 1
              ? { x: touches[0].clientX, y: touches[0].clientY }
              : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!touch.current) return;
          const dx = changedTouches[0].clientX - touch.current.x;
          const dy = changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
            browse(dx < 0 ? 1 : -1);
        }}
      >
        {examples.map(({ image, question, story, reframe }, number) => (
          <figure
            key={image}
            className={styles.sheet}
            aria-hidden={number !== index}
          >
            <figcaption>
              <Image src={compass} width={32} height={32} alt="" />
              The Roadmap
              <span>
                Example {number + 1} of {examples.length}
              </span>
            </figcaption>
            <Image
              src={`/images/roadmap-${image}.webp`}
              alt=""
              width={1352}
              height={520}
              sizes="(max-width: 760px) 90vw, (max-width: 1440px) 38vw, 540px"
            />
            <div className={styles.exampleBody}>
              <h3>{question}</h3>
              <p>{story}</p>
              <p className={styles.exampleQuestion}>
                <span>A different question</span>
                <em>{reframe}</em>
              </p>
            </div>
            <div className={styles.reverse} aria-hidden="true" />
          </figure>
        ))}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => browse(-1)}
          aria-label="Previous example"
        >
          <ArrowLeft aria-hidden="true" size={18} /> Previous
        </button>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={
            playing ? "Pause automatic page turns" : "Play automatic page turns"
          }
        >
          {playing ? (
            <Pause size={15} aria-hidden="true" />
          ) : (
            <Play size={15} aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => browse(1)}
          aria-label="Next example"
        >
          Next <ArrowRight aria-hidden="true" size={18} />
        </button>
      </div>
      <span
        className="sr-only"
        aria-live={playing ? "off" : "polite"}
        aria-atomic="true"
      >
        Example {index + 1} of {examples.length}. {examples[index].question}
      </span>
    </section>
  );
}
