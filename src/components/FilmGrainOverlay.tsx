"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Props = { src: string };

/**
 * Site-wide cinematic film grain overlay (fixed, pointer-events none).
 * Includes a tiny floating toggle so users can disable it.
 */
export function FilmGrainOverlay({ src }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (on) v.play().catch(() => {});
    else v.pause();
  }, [on]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] mix-blend-overlay"
        style={{ opacity: on ? 0.22 : 0 }}
      >
        <video
          ref={ref}
          src={src}
          playsInline
          loop
          muted
          preload="metadata"
          className="w-full h-full object-cover"
        />
      </div>

      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-label={on ? "Вимкнути плівковий грейн" : "Увімкнути плівковий грейн"}
        className="fixed bottom-5 left-5 z-[70] flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 hover:bg-white/[0.14] transition-colors"
        style={{ boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)" }}
      >
        <span className="relative flex h-2 w-2">
          <span className={`absolute inset-0 rounded-full ${on ? "bg-chalk" : "bg-smoke"}`} />
          {on && <span className="absolute inset-0 rounded-full bg-chalk animate-ping" />}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={on ? "on" : "off"}
            initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 4 }}
            transition={{ duration: 0.2 }}
            className="meta-caps text-chalk"
          >
            Grain · {on ? "On" : "Off"}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
