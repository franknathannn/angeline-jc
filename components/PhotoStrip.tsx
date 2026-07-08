"use client";

import { useState } from "react";
import Image from "next/image";
import { Ribbon } from "./Ribbon";

type Photo = { src: string; caption: string };

export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const photo = photos[index] ?? photos[0];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <Ribbon />
        <div className="relative w-fit max-w-[300px] sm:max-w-[360px] rounded-sm bg-[var(--ivory-dim)] p-3 pb-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] rotate-[-1.2deg]">
          <div className="overflow-hidden rounded-[2px] bg-[var(--wine-800)]">
            {photo?.src ? (
              <img
                src={photo.src}
                alt={photo.caption}
                className="block w-[276px] sm:w-[336px] h-auto object-contain"
              />
            ) : (
              <div className="aspect-[13/9] w-[276px] sm:w-[336px] grid place-items-center">
                <PlaceholderMark caption="drop a photo in /public/photos" />
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-[13px] font-serif-alt italic text-[var(--ink)]/70">
            {photo?.caption}
          </p>
        </div>
      </div>

      {photos.length > 1 && (
        <div className="flex items-center gap-3">
          <button
            aria-label="Previous photo"
            onClick={() => setIndex((i) => (i - 1 + photos.length) % photos.length)}
            className="grid h-8 w-8 place-items-center rounded-full border border-[var(--gold)]/40 text-gold hover:bg-[var(--gold)]/10 transition"
          >
            ‹
          </button>
          <div className="flex gap-1.5">
            {photos.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to photo ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-[var(--gold)]" : "w-1.5 bg-[var(--gold)]/30"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next photo"
            onClick={() => setIndex((i) => (i + 1) % photos.length)}
            className="grid h-8 w-8 place-items-center rounded-full border border-[var(--gold)]/40 text-gold hover:bg-[var(--gold)]/10 transition"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

function PlaceholderMark({ caption }: { caption: string }) {
  return (
    <div className="grid place-items-center w-full h-full bg-[var(--wine-800)] pointer-events-none">
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="opacity-40">
          <path
            d="M4 7h3l1.5-2h7L17 7h3a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z"
            stroke="var(--gold-soft)"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="13" r="3.4" stroke="var(--gold-soft)" strokeWidth="1.4" />
        </svg>
        <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--gold-soft)]/60">
          {caption}
        </span>
      </div>
    </div>
  );
}

