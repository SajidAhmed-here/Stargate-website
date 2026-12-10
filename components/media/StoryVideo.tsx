"use client";

import { useRef, useState } from "react";
import styles from "./StoryVideo.module.css";

/*
 * A talking-to-camera video, so it never autoplays with sound. It shows a
 * poster with one clear play button; after that, the browser's own controls
 * (pause, seek, volume, full screen) take over.
 */
export default function StoryVideo({
  src,
  poster,
  title,
  duration,
}: {
  src: string;
  poster: string;
  title: string;
  duration?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    ref.current?.play();
  }

  return (
    <figure className={styles.frame}>
      <video
        ref={ref}
        className={styles.video}
        src={src}
        poster={poster}
        controls={started}
        playsInline
        preload="metadata"
        aria-label={title}
        onEnded={() => setStarted(false)}
      />
      {!started && (
        <button type="button" className={styles.play} onClick={play} aria-label={`Play video: ${title}`}>
          <span className={styles.ring} aria-hidden>
            <svg width="26" height="26" viewBox="0 0 26 26">
              <path d="M8 5v16l13-8z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.caption}>
            <strong>{title}</strong>
            {duration && <span>{duration}</span>}
          </span>
        </button>
      )}
    </figure>
  );
}
