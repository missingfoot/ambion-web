"use client";

import { useState } from "react";

type Props = {
  title: string;
  /** Cover image shown until the visitor presses play. */
  poster: string;
  /** Length shown on the cover, e.g. "1:39". */
  duration?: string;
  /** Self-hosted MP4 (e.g. /video/ambion.mp4). When set it is played with the browser's own player. */
  src?: string;
  /** Vimeo fallback used while there is no self-hosted file. Loaded only on play (no cookies before). */
  vimeoId?: string;
};

export default function VideoPlayer({ title, poster, duration, src, vimeoId }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing && src) {
    return (
      <div className="video">
        <video src={src} poster={poster} controls autoPlay playsInline preload="auto" />
      </div>
    );
  }
  if (playing && vimeoId) {
    return (
      <div className="video">
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&color=045544&title=0&byline=0&portrait=0&dnt=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video">
      <button className="video__cover" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}${duration ? ` (${duration})` : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt="" loading="lazy" />
        <span className="video__play" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24">
            <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
          </svg>
        </span>
        <span className="video__meta" aria-hidden="true">
          <span className="video__title">{title}</span>
          {duration && <span className="video__duration">{duration}</span>}
        </span>
      </button>
    </div>
  );
}
