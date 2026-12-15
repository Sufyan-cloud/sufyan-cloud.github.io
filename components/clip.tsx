"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: string; width: number; height: number; label: string; children: React.ReactNode };

/**
 * A short, silent clip that plays by itself while it's on screen. It always has a pause button, and
 * it waits to be started on devices that ask for less motion. The caption goes inside.
 */
export function Clip({ src, poster, width, height, label, children }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // by the visitor, or because their device asks for less motion
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current!;
    element.muted = true; // React leaves this out of the page's HTML, and browsers only autoplay muted video
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        else if (!stopped.current) element.play().catch(() => {}); // a browser may refuse; the button still works
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const element = video.current!;
    stopped.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };

  return (
    <figure>
      <video
        ref={video}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full rounded-2xl border border-white/10"
      />
      <div className="mt-3 flex items-start justify-between gap-6">
        <figcaption className="max-w-3xl text-sm text-muted">{children}</figcaption>
        <button
          type="button"
          onClick={toggle}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-medium text-white transition-colors hover:border-lilac hover:text-lilac"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
            {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}
          </svg>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </figure>
  );
}
