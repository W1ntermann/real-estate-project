"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Props = {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  /** Show large overlay button (for hero). Default: false → small chip. */
  large?: boolean;
};

/**
 * Cinematic looping video with play/pause + mute controls.
 * Autoplays muted on mount (browser policy), user can toggle either.
 */
export function CinemaVideo({ src, poster, alt, className = "", large = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };
  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div className={`relative w-full h-full ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={alt}
        playsInline
        loop
        muted
        preload="metadata"
        className="w-full h-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {large ? (
        // Big overlay control for hero — centered, faint until hover
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Призупинити відео" : "Відтворити відео"}
          className="group absolute inset-0 z-20 flex items-center justify-center"
        >
          <span
            className="flex items-center justify-center h-20 w-20 rounded-full border border-chalk/30 bg-black/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
          >
            <PlayPauseIcon playing={playing} />
          </span>
        </button>
      ) : null}

      {/* Floating control chip — always visible bottom-right */}
      <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2">
        <ControlChip onClick={toggle} label={playing ? "Pause" : "Play"} ariaLabel={playing ? "Призупинити" : "Відтворити"}>
          <PlayPauseIcon playing={playing} small />
        </ControlChip>
        {large && (
          <ControlChip onClick={toggleMute} label={muted ? "Sound on" : "Mute"} ariaLabel={muted ? "Увімкнути звук" : "Вимкнути звук"}>
            <SoundIcon muted={muted} />
          </ControlChip>
        )}
      </div>
    </div>
  );
}

function ControlChip({
  onClick, children, label, ariaLabel,
}: { onClick: () => void; children: React.ReactNode; label: string; ariaLabel: string }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-label={ariaLabel}
      className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/10 hover:bg-white/[0.16] transition-colors"
      style={{ boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)" }}
    >
      {children}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={label}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 4 }}
          transition={{ duration: 0.2 }}
          className="meta-caps text-chalk"
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function PlayPauseIcon({ playing, small = false }: { playing: boolean; small?: boolean }) {
  const s = small ? 12 : 22;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {playing ? (
        <>
          <rect x="6" y="5" width="4" height="14" fill="#fff" />
          <rect x="14" y="5" width="4" height="14" fill="#fff" />
        </>
      ) : (
        <path d="M7 5 L19 12 L7 19 Z" fill="#fff" />
      )}
    </svg>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 L6 9 H3 v6 h3 l5 4 Z" fill="#fff" stroke="none" />
      {muted ? (
        <>
          <line x1="16" y1="9" x2="22" y2="15" />
          <line x1="22" y1="9" x2="16" y2="15" />
        </>
      ) : (
        <>
          <path d="M16 8 Q19 12 16 16" />
          <path d="M19 6 Q23 12 19 18" />
        </>
      )}
    </svg>
  );
}
