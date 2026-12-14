"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";
import styles from "./company-carousel.module.css";

// Optical sizes for wide wordmarks and compact symbols.
const companies: readonly [
  name: string,
  file: string,
  width: number,
  height: number,
][] = [
  ["Google", "google.svg", 108, 33],
  ["Amazon", "amazon.svg", 105, 35],
  ["Verizon", "verizon.svg", 108, 24],
  ["Motorola", "motorola.svg", 132, 30],
  ["Kraft Foods", "kraft.svg", 108, 43],
  ["Coors", "coors.svg", 101, 44],
  ["Five Below", "five-below.svg", 116, 17],
  ["Franklin Templeton", "franklin-templeton.webp", 142, 27],
  ["State Street Investment Management", "state-street.svg", 148, 22],
  ["ServiceMaster", "servicemaster.svg", 148, 20],
  ["Young Presidents' Organization (YPO)", "ypo.png", 46, 46],
  ["Vistage International", "vistage.svg", 110, 22],
  ["Society for Human Resource Management (SHRM)", "shrm.svg", 83, 33],
  ["R.R. Donnelley", "rrd.svg", 44, 44],
  ["Standard Life", "standard-life.svg", 131, 27],
  ["Qwest", "qwest.svg", 114, 36],
  ["Ameritech", "ameritech.svg", 124, 39],
  ["Sands Capital Management", "sands-capital.svg", 147, 31],
  ["Acadian Asset Management", "acadian.svg", 138, 16],
  ["Cohen & Steers", "cohen-steers.svg", 145, 17],
  ["Avoya Travel", "avoya.svg", 109, 37],
  ["Anthony Marano Company", "anthony-marano.png", 140, 33],
  ["SullivanCotter", "sullivancotter.png", 100, 45],
  ["Whiteford, Taylor & Preston", "whiteford.png", 137, 32],
  ["Sales and Marketing Executives International (SMEI)", "smei.png", 103, 42],
];

export function CompanyCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const pointerX = useRef(0);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        list.toggleAttribute("data-offscreen", entry.intersectionRatio < 0.5),
      { threshold: 0.5 },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  function shift(list: HTMLUListElement, slots: number) {
    offset.current = (offset.current + slots) % companies.length;
    list.style.setProperty("--offset", String(offset.current));
  }

  return (
    <section
      className={styles.companies}
      aria-labelledby="companies-label"
      aria-roledescription="carousel"
    >
      <p id="companies-label">Jack has coached leaders at</p>
      <ul
        ref={track}
        className={styles.track}
        style={{ "--count": companies.length } as CSSProperties}
        aria-labelledby="companies-label"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          event.preventDefault();
          shift(event.currentTarget, event.key === "ArrowRight" ? 1 : -1);
        }}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          pointerX.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const list = event.currentTarget;
          if (!list.hasPointerCapture(event.pointerId)) return;
          shift(
            list,
            (pointerX.current - event.clientX) / list.children[0].clientWidth,
          );
          pointerX.current = event.clientX;
        }}
      >
        {companies.map(([name, file, width, height], index) => (
          <li key={name} style={{ "--index": index } as CSSProperties}>
            <Image
              src={`/brand/${file}`}
              alt={name}
              width={width}
              height={height}
              loading="eager"
              fetchPriority="low"
              draggable={false}
              unoptimized
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
