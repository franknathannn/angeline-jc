"use client";

import { useState, useRef, useEffect } from "react";
import type { Song } from "@/lib/songs";
import Image from "next/image";

export function StickyAudioPlayer({ song }: { song: Song }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] bg-black/90 backdrop-blur-md rounded-[24px] p-3 shadow-2xl z-50 flex flex-col gap-3 border border-[var(--gold)]/20">
      {song.audioSrc && <audio ref={audioRef} src={song.audioSrc} preload="metadata" />}
      
      <div className="flex items-center gap-3">
        {/* Album Art (Photobooth pic) */}
        <div className="relative w-12 h-12 shrink-0 rounded-[10px] overflow-hidden bg-[var(--wine-800)]">
          {/* Using photo 4.jpg globally as the album art, as requested */}
          <Image src="/photos/4.jpg" alt="Photobooth album art" fill className="object-cover object-top" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white text-[15px] font-medium truncate">{song.title}</h3>
          <p className="text-[var(--gold-soft)]/70 text-[12px] truncate">{song.artist}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 pr-2">
          <button 
            className="text-white/70 hover:text-white transition hidden sm:block"
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          
          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition active:scale-95"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>

          <button 
            className="text-white/70 hover:text-white transition hidden sm:block"
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
