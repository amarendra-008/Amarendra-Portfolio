"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ACCESS_CODE = process.env.NEXT_PUBLIC_ACCESS_CODE ?? "";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function LockModal({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    setTimeout(() => refs.current[0]?.focus(), 100);
  }, []);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    setError(false);
    if (val && i < 5) refs.current[i + 1]?.focus();

    if (next.every((d) => d !== "")) {
      if (next.join("") === ACCESS_CODE) {
        onSuccess();
        onClose();
      } else {
        setError(true);
        setTimeout(() => {
          setDigits(["", "", "", "", "", ""]);
          setError(false);
          refs.current[0]?.focus();
        }, 800);
      }
    }
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[400] flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--modal-backdrop)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="w-full max-w-sm p-8 space-y-8"
        style={{ backgroundColor: "var(--modal-bg)", border: "1px solid var(--nav-border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1">
          <p className="font-mono text-[10px] tracking-[0.35em] text-[#E01B22] uppercase">Locked</p>
          <h3 className="text-xl font-bold text-foreground">Enter access code</h3>
          <p className="font-mono text-[10px] text-gray-500 tracking-wider">6-digit code required</p>
        </div>

        <div className="flex gap-3 justify-center">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-10 h-12 text-center font-mono text-lg bg-transparent outline-none transition-colors duration-200"
              style={{
                border: "1px solid",
                borderColor: error ? "#ef4444" : d ? "#E01B22" : "var(--nav-border)",
                color: error ? "#ef4444" : "var(--foreground)",
              }}
            />
          ))}
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-[10px] text-red-500 text-center tracking-widest uppercase"
          >
            Incorrect code
          </motion.p>
        )}

        <button
          onClick={onClose}
          className="w-full font-mono text-xs text-gray-500 hover:text-foreground transition-colors duration-200 py-2"
          style={{ border: "1px solid var(--nav-border)" }}
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
}
