"use client";

import type { LyricSection } from "@/lib/songs";

export function LyricsPanel({
  sections,
}: {
  sections: LyricSection[];
}) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mt-4 space-y-8">
        {sections.map((section, i) => (
          <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--gold)] mb-2">
              {section.label}
            </p>
            <div className="space-y-1.5">
              {section.lines.map((line, j) => (
                <p
                  key={j}
                  className="text-[19px] sm:text-[21px] leading-snug font-serif-alt text-[var(--ivory-dim)]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
