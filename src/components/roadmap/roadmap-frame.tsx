import type { ReactNode } from "react";
import { Newsreader } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import styles from "./frame.module.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-roadmap",
  display: "swap",
});

export function RoadmapFrame({
  children,
  booking = false,
}: {
  children: ReactNode;
  booking?: boolean;
}) {
  return (
    <div
      className={`${newsreader.variable} ${styles.page} ${booking ? styles.booking : ""}`}
    >
      <SiteHeader variant={booking ? "booking" : "landing"} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter roadmap />
    </div>
  );
}
