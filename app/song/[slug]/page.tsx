import Link from "next/link";
import { notFound } from "next/navigation";
import { songs, getSong } from "@/lib/songs";
import { SongSlides } from "@/components/SongSlides";
import { StickyAudioPlayer } from "@/components/StickyAudioPlayer";

export function generateStaticParams() {
  return songs.map((s) => ({ slug: s.slug }));
}

export default async function SongPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) return notFound();

  const idx = songs.findIndex((s) => s.slug === slug);
  const prev = songs[(idx - 1 + songs.length) % songs.length];
  const next = songs[(idx + 1) % songs.length];

  return (
    <main className="relative min-h-screen px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-[13px] tracking-wide text-[var(--gold-soft)]/70 hover:text-[var(--gold-soft)] transition"
          >
            ← Back
          </Link>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold-soft)]/40">
            {idx + 1} / {songs.length}
          </span>
        </div>

        <div className="hairline-gold mb-10 opacity-40" />

        <header className="mb-12 text-center">
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--ivory)]">{song.title}</h1>
          <p className="mt-2 text-[13px] uppercase tracking-[0.2em] text-[var(--gold-soft)]/60">
            {song.artist}
          </p>
          <p className="mt-4 font-serif-alt italic text-[16px] text-[var(--gold-soft)]/80">
            {song.dedication}
          </p>
        </header>
      </div>

      <SongSlides song={song} />

      <div className="mx-auto mt-16 flex max-w-2xl items-center justify-between">
        <Link
          href={`/song/${prev.slug}`}
          className="text-[13px] text-[var(--gold-soft)]/50 hover:text-[var(--gold-soft)] transition"
        >
          ← {prev.title}
        </Link>
        <Link
          href={`/song/${next.slug}`}
          className="text-[13px] text-[var(--gold-soft)]/50 hover:text-[var(--gold-soft)] transition"
        >
          {next.title} →
        </Link>
      </div>

      <StickyAudioPlayer song={song} />
    </main>
  );
}
