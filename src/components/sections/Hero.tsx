"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import HeroStats from "@/components/ui/HeroStats";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!<>/\\|~^{}[]";

function useCodeScramble(real: string) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    timerRef.current = setInterval(() => {
      setScrambled(
        Array.from({ length: real.length || 1 }, () =>
          GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        ).join("")
      );
    }, 100);
  };

  const stop = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    setScrambled(null);
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  return { display: scrambled ?? real, start, stop };
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero({ visible }: { visible: boolean }) {
  const show = { opacity: 1, y: 0 };
  const hide = { opacity: 0, y: 40 };

  const amarendra = useCodeScramble("Amarendra");
  const mishra = useCodeScramble("Mishra");

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-14 pb-24 pt-24 max-w-[1400px] mx-auto overflow-hidden">
      <div
        className="absolute top-0 right-0 bottom-0 hidden lg:flex items-center justify-end pr-8 md:pr-14"
        style={{ width: "50%" }}
      >
        <HeroStats visible={visible} />
      </div>

      <div className="space-y-4 lg:max-w-[50%]">
        <motion.p
          {...fadeUp(0.1)}
          animate={visible ? show : hide}
          className="font-mono text-xs tracking-[0.4em] text-[#E01B22] uppercase"
        >
          CS Student & Developer
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          animate={visible ? show : hide}
          className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight text-foreground"
        >
          <span
            className="cursor-default inline-block"
            onMouseEnter={amarendra.start}
            onMouseLeave={amarendra.stop}
          >
            {amarendra.display}
          </span>
          <br />
          <span
            className="text-[#2E2E2E] cursor-default inline-block"
            onMouseEnter={mishra.start}
            onMouseLeave={mishra.stop}
          >
            {mishra.display}
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.45)}
          animate={visible ? show : hide}
          className="text-[#888] text-sm leading-relaxed pt-2"
        >
          CS student at SDSU building things from scratch. React, Next.js, and TypeScript
          on the frontend, compilers, assemblers, and security tools on the systems side.
          Passionate about understanding how things work at every layer of the stack.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 right-10 hidden md:flex items-center gap-3"
      >
        <div className="w-[1px] h-14 bg-[#333] relative overflow-hidden">
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#E01B22]"
            animate={{ y: ["0%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="font-mono text-[11px] tracking-[0.3em] text-[#666] uppercase">Scroll</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ delay: 1.1, duration: 0.7, ease: EASE }}
        className="absolute bottom-6 left-0 right-0 hidden md:flex items-center gap-12 px-8 md:px-14"
      >
        <div className="shrink-0">
          <p className="font-mono text-[13px] tracking-[0.2em] text-[#777] uppercase leading-snug">Technologies</p>
          <p className="font-mono text-[13px] tracking-[0.2em] text-[#777] uppercase leading-snug">I work with</p>
        </div>

        <div className="w-[1px] h-10 bg-[#2a2a2a] shrink-0" />

        <div className="flex items-center gap-14">
          <img src="/react.svg" alt="React" className="h-7 w-auto opacity-45 hover:opacity-75 transition-opacity duration-300" style={{ filter: "var(--logo-filter)" }} />
          <img src="/nextjs.svg" alt="Next.js" className="h-7 w-auto opacity-45 hover:opacity-75 transition-opacity duration-300" style={{ filter: "var(--logo-filter)" }} />
          <img src="/typescript.svg" alt="TypeScript" className="h-7 w-auto opacity-45 hover:opacity-75 transition-opacity duration-300" style={{ filter: "var(--logo-filter)" }} />
          <img src="/python.svg" alt="Python" className="h-7 w-auto opacity-45 hover:opacity-75 transition-opacity duration-300" style={{ filter: "var(--logo-filter)" }} />
        </div>
      </motion.div>
    </section>
  );
}
