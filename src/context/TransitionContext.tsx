"use client";

import { createContext, useCallback, useContext, useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const NUM = 7;
const DUR_IN = 0.42;
const DUR_OUT = 0.38;
const S_IN = 0.055;
const S_OUT = 0.045;
const TOTAL_IN_MS = (DUR_IN + (NUM - 1) * S_IN) * 1000;
const TOTAL_OUT_MS = (DUR_OUT + (NUM - 1) * S_OUT) * 1000;

type Phase = "idle" | "in" | "out";

const Ctx = createContext<{ navigate: (fn: () => void) => void }>({
  navigate: (fn) => fn(),
});

export const usePageTransition = () => useContext(Ctx);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");

  const setP = (p: Phase) => { phaseRef.current = p; setPhase(p); };

  const navigate = useCallback((fn: () => void) => {
    if (phaseRef.current !== "idle") return;
    setP("in");
    setTimeout(() => {
      fn();
      setP("out");
      setTimeout(() => setP("idle"), TOTAL_OUT_MS);
    }, TOTAL_IN_MS);
  }, []);

  return (
    <Ctx.Provider value={{ navigate }}>
      {children}
      <div className="fixed inset-0 z-[9999] pointer-events-none flex flex-col">
        {Array.from({ length: NUM }).map((_, i) => {
          const delay =
            phase === "in" ? i * S_IN
            : phase === "out" ? (NUM - 1 - i) * S_OUT
            : 0;
          const dur = phase === "out" ? DUR_OUT : phase === "in" ? DUR_IN : 0;
          const xVal = phase === "in" ? "0%" : phase === "out" ? "101%" : "-101%";

          return (
            <motion.div
              key={i}
              className="flex-1 w-full"
              style={{ backgroundColor: "#E01B22" }}
              initial={{ x: "-101%" }}
              animate={{ x: xVal }}
              transition={{ duration: dur, delay, ease: dur > 0 ? EASE : undefined }}
            />
          );
        })}
      </div>
    </Ctx.Provider>
  );
}
