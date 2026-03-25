"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const BIRTHDAY = new Date(2000, 11, 19);

function getLiveAge() {
  const now = Date.now();
  const diffMs = now - BIRTHDAY.getTime();
  const totalSec = Math.floor(diffMs / 1000);
  return {
    days: Math.floor(diffMs / 86_400_000),
    hours: Math.floor((totalSec % 86400) / 3600),
    mins: Math.floor((totalSec % 3600) / 60),
    secs: totalSec % 60,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function useBinaryScramble(realDisplay: string) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    const len = realDisplay.replace(/[^0-9A-Za-z]/g, "").length || 1;
    timerRef.current = setInterval(() => {
      setScrambled(
        Array.from({ length: len }, () => (Math.random() > 0.5 ? "1" : "0")).join("")
      );
    }, 65);
  };

  const stop = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    setScrambled(null);
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  return { display: scrambled ?? realDisplay, start, stop, isScrambling: scrambled !== null };
}

function useCountUp(target: number, trigger: boolean, duration = 4.0) {
  const [val, setVal] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) { setVal(0); return; }
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - t0) / (duration * 1000), 1);
      setVal(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [trigger, target, duration]);

  return val;
}

interface NumProps {
  realDisplay: string;
  suffix?: string;
  animDelay: number;
  trigger: boolean;
}

function AnimNumber({ realDisplay, suffix = "", animDelay, trigger }: NumProps) {
  const { display, start, stop, isScrambling } = useBinaryScramble(realDisplay);

  return (
    <div className="overflow-hidden mb-2 cursor-default" onMouseEnter={start} onMouseLeave={stop}>
      <motion.p
        className="font-bold leading-none tabular-nums"
        style={{ fontSize: "clamp(2.6rem, 3.8vw, 4rem)" }}
        initial={{ y: "100%", color: "var(--foreground)" }}
        animate={trigger ? { y: "0%", color: isScrambling ? "#E01B22" : "var(--foreground)" } : { y: "100%", color: "var(--foreground)" }}
        transition={{ duration: 0.8, delay: animDelay, ease: EASE }}
      >
        {display}
        {suffix && <span style={{ color: "#E01B22" }}>{suffix}</span>}
      </motion.p>
    </div>
  );
}

interface StatProps {
  target: number;
  suffix?: string;
  label: string;
  sub: string;
  delay: number;
  trigger: boolean;
  fmt?: (n: number) => string;
}

function Stat({ target, suffix = "", label, sub, delay, trigger, fmt }: StatProps) {
  const count = useCountUp(target, trigger, 4.0);
  const realDisplay = fmt ? fmt(count) : count.toLocaleString();

  return (
    <div>
      <AnimNumber realDisplay={realDisplay} suffix={suffix} animDelay={delay + 0.05} trigger={trigger} />
      <motion.div
        className="h-[2px] bg-[#E01B22] mb-3 origin-left"
        style={{ width: 32 }}
        initial={{ scaleX: 0 }}
        animate={trigger ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.5, delay: delay + 0.3, ease: EASE }}
      />
      <div className="overflow-hidden">
        <motion.p
          className="font-mono text-[11px] tracking-[0.28em] text-[#888] uppercase"
          initial={{ y: "100%" }}
          animate={trigger ? { y: "0%" } : { y: "100%" }}
          transition={{ duration: 0.5, delay: delay + 0.35, ease: EASE }}
        >
          {label}
        </motion.p>
      </div>
      <motion.p
        className="font-mono text-[9px] tracking-[0.2em] text-[#3d3d3d] uppercase mt-1"
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: delay + 0.5 }}
      >
        {sub}
      </motion.p>
    </div>
  );
}

function LiveStat({ delay, trigger }: { delay: number; trigger: boolean }) {
  const [age, setAge] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const countDays = useCountUp(age.days, trigger, 4.0);

  useEffect(() => {
    setAge(getLiveAge());
    const id = setInterval(() => setAge(getLiveAge()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <AnimNumber realDisplay={countDays.toLocaleString()} animDelay={delay + 0.05} trigger={trigger} />
      <motion.div
        className="h-[2px] bg-[#E01B22] mb-3 origin-left"
        style={{ width: 32 }}
        initial={{ scaleX: 0 }}
        animate={trigger ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.5, delay: delay + 0.3, ease: EASE }}
      />
      <div className="overflow-hidden">
        <motion.p
          className="font-mono text-[11px] tracking-[0.28em] text-[#888] uppercase"
          initial={{ y: "100%" }}
          animate={trigger ? { y: "0%" } : { y: "100%" }}
          transition={{ duration: 0.5, delay: delay + 0.35, ease: EASE }}
        >
          Days breathing
        </motion.p>
      </div>
      <motion.p
        className="font-mono text-[11px] tracking-[0.15em] text-[#E01B22] mt-1 tabular-nums"
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: delay + 0.5 }}
      >
        {pad(age.hours)} : {pad(age.mins)} : {pad(age.secs)}
      </motion.p>
      <motion.p
        className="font-mono text-[9px] tracking-[0.2em] text-[#3d3d3d] uppercase mt-1"
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: delay + 0.55 }}
      >
        since dec 19, 2000
      </motion.p>
    </div>
  );
}

export default function HeroStats({ visible }: { visible: boolean }) {
  return (
    <div className="flex flex-col gap-10 w-full max-w-[280px]">
      <Stat
        target={100000}
        suffix="+"
        label="Lines of code"
        sub="written"
        fmt={(n) => `${Math.floor(n / 1000)}K`}
        delay={0.9}
        trigger={visible}
      />
      <Stat
        target={4}
        suffix="+"
        label="Years of experience"
        sub="professionally"
        delay={1.1}
        trigger={visible}
      />
      <LiveStat delay={1.3} trigger={visible} />
      <Stat
        target={3}
        label="Companies"
        sub="amazon · tesla · crowdstrike"
        delay={1.5}
        trigger={visible}
      />
    </div>
  );
}
