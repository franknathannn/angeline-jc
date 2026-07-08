"use client";

import { useState } from "react";
import type { Song } from "@/lib/songs";
import { LyricsPanel } from "./LyricsPanel";
import { PhotoStrip } from "./PhotoStrip";
import { LetterCard } from "./LetterCard";

const SLIDES = ["Lyrics", "Photos", "Letter"] as const;
type Slide = (typeof SLIDES)[number];

export function SongSlides({ song }: { song: Song }) {
  const [slide, setSlide] = useState<Slide>("Lyrics");

  return (
    <div>
      <nav className="mx-auto mb-12 flex w-fit gap-1 rounded-full border border-[var(--gold)]/25 bg-black/15 p-1">
        {SLIDES.map((s) => (
          <button
            key={s}
            onClick={() => setSlide(s)}
            className={`rounded-full px-5 py-2 text-[13px] tracking-wide transition ${
              slide === s
                ? "bg-[var(--wine-600)] text-[var(--ivory)] shadow-sm"
                : "text-[var(--gold-soft)]/60 hover:text-[var(--gold-soft)]"
            }`}
          >
            {s}
          </button>
        ))}
      </nav>

      <div key={slide} className="animate-fade-up pb-24">
        {slide === "Lyrics" && <LyricsPanel sections={song.lyrics} duration={song.duration} />}
        {slide === "Photos" && <PhotoStrip photos={song.photos} />}
        {slide === "Letter" && (
          <LetterCard
            heading={song.letter.heading}
            paragraphs={song.letter.paragraphs}
            signOff={song.letter.signOff}
            photo={song.photos[0]}
          />
        )}
      </div>
    </div>
  );
}
