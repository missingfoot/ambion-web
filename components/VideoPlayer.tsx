"use client";

import { useState } from "react";

/** Click-to-load Vimeo embed, so the player (and its cookies) only load on demand. */
export default function VideoPlayer({ vimeoId, title }: { vimeoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video">
      {playing ? (
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&color=045544&title=0&byline=0&portrait=0&dnt=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button className="video__play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
            <circle cx="36" cy="36" r="36" fill="#444" />
            <path d="M29 23.5v25l20-12.5-20-12.5z" fill="#fff" />
          </svg>
        </button>
      )}
    </div>
  );
}
