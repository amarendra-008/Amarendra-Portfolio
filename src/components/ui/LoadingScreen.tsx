"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

// Panel starts with diagonal left-edge off-screen LEFT, sweeps to off-screen RIGHT.
// The "\" left edge: top at x=-100%, bottom at x=-20%  →  Δx=80% over 100% height ≈ 35° diagonal.
// On exit the same edge sweeps to: top at x=120%, bottom at x=200%.
// Pure clip-path interpolation = no rotation artifact.
const PANEL_IN  = "polygon(-100% 0%, 100% 0%, 100% 100%, -20% 100%)";
const PANEL_OUT = "polygon( 120% 0%, 240% 0%, 240% 100%, 200% 100%)";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [exiting, setExiting] = useState(false);
  const [done, setDone]       = useState(false);
  const called = useRef(false);

  const exit = () => {
    if (called.current) return;
    called.current = true;
    setExiting(true);
    setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
      onComplete();
    }, 1150);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(exit, 2200);
    const t2 = setTimeout(exit, 6000); // hard fallback
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ""; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[9998]" aria-hidden="true">

      {/* Red sliding panel — clip-path only, no transform = no rotation */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: "#E01B22" }}
        initial={{ clipPath: PANEL_IN }}
        animate={{ clipPath: exiting ? PANEL_OUT : PANEL_IN }}
        transition={exiting ? { duration: 1.0, ease: EASE } : { duration: 0 }}
      />

      {/* Loading content — fades out as panel starts to exit */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{
          gap: 10,
          opacity: exiting ? 0 : 1,
          transition: "opacity 0.15s ease",
        }}
      >
        {/* 3 squish-bounce squares */}
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              style={{ width: 13, height: 13, backgroundColor: "#080808" }}
              animate={{ scaleY: [1, 0.12, 1] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.13, ease: "easeInOut" }}
            />
          ))}
        </div>

        <p style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: 11,
          letterSpacing: "0.55em",
          textTransform: "uppercase",
          color: "#080808",
        }}>
          Loading
        </p>
      </div>
    </div>
  );
}
