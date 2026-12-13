"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const siteLinks = [
  ["The Roadmap", "/roadmap"],
  ["Client Stories", "/success-stories"],
  ["Inside the Circle", "/inside-the-circle"],
  ["Insights", "/insights"],
  ["Meet Jack", "/about"],
] as const;

const roadmapLinks = [
  ["The Roadmap", "/#value"],
  ["Client Stories", "/#stories"],
  ["Meet Jack", "/#jack"],
  ["Insights", "/insights"],
] as const;

export function SiteHeader({
  variant = "default",
}: {
  variant?: "default" | "landing" | "booking";
}) {
  const pathname = usePathname();
  const branded = variant !== "default";
  const links = branded ? roadmapLinks : siteLinks;
  const booking = variant === "booking";
  const action = booking ? "Contact Jack" : "Start Your Roadmap";
  const destination = booking ? "/contact" : "/start";
  const menu = useRef<HTMLDetailsElement>(null);
  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <header className="brand-header">
      <a className="rm-skip" href="#main-content">
        Skip to content
      </a>
      <div className="rm-container brand-header__inner">
        <Link
          href="/"
          className="brand-header__logo"
          aria-label="Jack Skeen home"
        >
          <Image
            src="/brand/jack-skeen-original.png"
            alt="Jack Skeen Executive Coaching"
            width={1200}
            height={200}
            sizes="(max-width: 370px) 180px, (max-width: 760px) 205px, (max-width: 1100px) 215px, 290px"
            priority
          />
        </Link>
        <nav className="brand-header__nav" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="rm-button brand-header__cta" href={destination}>
          {action} {branded && <ArrowUpRight size={16} aria-hidden="true" />}
        </Link>
        <details
          ref={menu}
          className="brand-menu"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
              menu.current?.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>
            <Menu className="menu-open" size={22} aria-hidden="true" />
            <X className="menu-close" size={22} aria-hidden="true" />
            <span>Menu</span>
          </summary>
          <nav aria-label="Mobile navigation" onClick={closeMenu}>
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            <Link className="rm-button" href={destination}>
              {action}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
