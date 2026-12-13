"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X, ArrowUpRight } from "lucide-react";
import type { ClientVideo } from "@/data/client-stories";
import styles from "./landing.module.css";

export function ClientFilm({ story }: { story?: ClientVideo }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const title = story
    ? `${story.name} on The Roadmap`
    : "The Roadmap in clients’ own words";
  const url = story
    ? `https://embed-v2.testimonial.to/v/${story.sourceId}/`
    : "https://www.youtube.com/watch?v=HWSykOKNGog";
  const portrait = story?.slug === "mohnish-pabrai";
  const poster = story && (
    <Image
      src={`/images/clients/${story.slug}.jpg`}
      alt=""
      fill
      sizes="(max-width: 760px) 90vw, (max-width: 1480px) 28vw, 405px"
    />
  );

  return (
    <>
      <button
        type="button"
        className={story ? styles.poster : styles.play}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {portrait ? (
          <>
            <span className={styles.portraitBackdrop}>{poster}</span>
            <span className={styles.portrait}>{poster}</span>
          </>
        ) : (
          poster
        )}
        <span className={styles.playIcon}>
          <Play size={14} fill="currentColor" aria-hidden="true" />
        </span>
        {story ? (
          <span className="sr-only">Watch {story.name}’s story</span>
        ) : (
          "Watch client stories"
        )}
        {!story && <small>1:23</small>}
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <p>{title}</p>
            <button
              type="button"
              aria-label="Close video"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </button>
          </header>
          {open &&
            (story ? (
              <video
                controls
                autoPlay
                playsInline
                aria-label={title}
                src={`https://stream.mux.com/${story.playbackId}/medium.mp4`}
              >
                <track
                  kind="captions"
                  src={`/media/captions/${story.slug}.vtt`}
                  srcLang="en"
                  label="English"
                />
              </video>
            ) : (
              <iframe
                src="https://www.youtube-nocookie.com/embed/HWSykOKNGog?autoplay=1&rel=0"
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ))}
          <a href={url} target="_blank" rel="noopener noreferrer">
            {story ? "Open original video" : "Watch on YouTube"}{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
