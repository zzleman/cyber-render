"use client";

import { useEffect, useRef } from "react";

/**
 * A looping full-bleed video decodes every frame for as long as it plays, so
 * it keeps costing frames long after the hero has scrolled away. Playback is
 * tied to visibility instead of autoplay.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const tooCostly = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 767px)",
    );
    if (tooCostly.matches) return;

    let onScreen = false;

    const sync = () => {
      if (onScreen && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.01 },
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-film-video"
      muted
      loop
      playsInline
      preload="metadata"
      poster="/hero/hero-poster.jpg"
      aria-hidden
    >
      <source src="/hero/hero-video.mp4" type="video/mp4" />
    </video>
  );
}
