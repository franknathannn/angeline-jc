import Link from "next/link";
import { songs } from "@/lib/songs";
import { Ribbon } from "@/components/Ribbon";
import { IntroLetter } from "@/components/IntroLetter";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 sm:py-28">
      <IntroLetter />
      <CurtainSwag />

      <div className="relative mx-auto max-w-xl text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--gold-soft)]/60">
          a playlist, dedicated
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl text-[var(--ivory)]">
          For you! :)
        </h1>
        <div className="mx-auto mt-6 h-px w-16 bg-[var(--gold)]/60" />
        <p className="mt-6 font-serif-alt italic text-[17px] text-[var(--gold-soft)]/70">
          three songs, three letters, one jc.
        </p>
      </div>

      <div className="relative mx-auto mt-16 flex max-w-3xl flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-6">
        {songs.map((song, i) => (
          <Link
            key={song.slug}
            href={`/song/${song.slug}`}
            className="group relative w-full max-w-[260px] shrink-0"
            style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)` }}
          >
            <div className="ticket-edge relative bg-[var(--ivory)] px-6 py-8 shadow-[0_25px_60px_-18px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0">
              <Ribbon className="left-1/2 -translate-x-1/2" />
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--wine-700)]/60">
                Dedicated Music {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-2xl text-[var(--ink)]">{song.title}</h2>
              <p className="mt-1 text-[12px] uppercase tracking-[0.15em] text-[var(--wine-700)]/70">
                {song.artist}
              </p>
              <div className="my-5 border-t border-dashed border-[var(--wine-700)]/25" />
              <p className="font-serif-alt italic text-[13px] text-[var(--ink)]/60">
                {song.dedication}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.15em] text-[var(--wine-600)]">
                Open
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M1 6H11M11 6L6.5 1.5M11 6L6.5 10.5" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="relative mt-20 text-center text-[11px] uppercase tracking-[0.25em] text-[var(--gold-soft)]/30">
        dedicated to my baby
      </p>
    </main>
  );
}

function CurtainSwag() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-40 w-full opacity-70"
      viewBox="0 0 1000 160"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 0H1000V40C820 90 700 10 500 60C300 110 180 20 0 55V0Z"
        fill="var(--wine-800)"
        opacity="0.6"
      />
      <path
        d="M0 0H1000V15C820 55 700 -10 500 30C300 70 180 5 0 30V0Z"
        fill="var(--wine-700)"
        opacity="0.5"
      />
    </svg>
  );
}
