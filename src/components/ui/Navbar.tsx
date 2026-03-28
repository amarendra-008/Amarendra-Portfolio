"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePageTransition } from "@/context/TransitionContext";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LockModal from "@/components/ui/LockModal";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const NAV_LINKS = [
  { label: "Home",       href: "#"           },
  { label: "Work",       href: "#work"       },
  { label: "Experience", href: "#experience" },
  { label: "About",      href: "#about"      },
  { label: "Contact",    href: "#contact"    },
];

function AboutCard() {
  const { navigate } = usePageTransition();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const onClick = () => {
    navigate(() => {
      const el = document.querySelector("#about");
      if (el) el.scrollIntoView();
    });
  };

  return (
    <div style={{ perspective: "600px" }} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full cursor-pointer"
      >
        <div className="w-full aspect-square mb-2 overflow-hidden relative" style={{ border: "1px solid var(--nav-border)" }}>
          <img src="/amarendra.png" alt="Amarendra Mishra" className="w-full h-full object-cover object-center" />
          <div
            className="absolute bottom-3 left-3 w-7 h-7 border border-[#E01B22] flex items-center justify-center"
            style={{ transform: "translateZ(12px)" }}
          >
            <span className="font-mono text-[9px] text-white">AM</span>
          </div>
        </div>
        <p className="font-mono text-[10px] tracking-[0.35em] text-[#555] uppercase">About Me</p>
      </motion.div>
    </div>
  );
}

export default function Navbar({ visible }: { visible: boolean }) {
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [navUnlocked, setNavUnlocked] = useState(false);
  const [lockOpen, setLockOpen] = useState(false);
  const { navigate }            = usePageTransition();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => { setOpen(false); setNavUnlocked(false); };

  const handleNav = (e: React.MouseEvent, href: string, label?: string) => {
    e.preventDefault();
    if (label) setActive(label);
    close();
    navigate(() => {
      if (href === "#") {
        window.scrollTo({ top: 0 });
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView();
      }
    });
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-[200] grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4"
        style={{
          backgroundColor: open ? "var(--nav-bg-open)" : scrolled ? "var(--nav-bg-scrolled)" : "transparent",
          backdropFilter: (open || scrolled) ? "blur(16px)" : "none",
          WebkitBackdropFilter: (open || scrolled) ? "blur(16px)" : "none",
          borderBottom: (open || scrolled) ? "1px solid var(--nav-border)" : "none",
          transition: "background-color 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease",
        }}
      >
        <a href="#" onClick={(e) => handleNav(e, "#", "Home")} className="flex items-center gap-2">
          <div className="w-9 h-9 border border-[#E01B22] flex items-center justify-center">
            <span className="font-mono text-xs text-white">AM</span>
          </div>
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-3 group outline-none"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="font-mono text-xs tracking-[0.3em] text-foreground uppercase inline-block w-[3.2rem] text-right">
            {open ? "Close" : "Menu"}
          </span>
          <div className="relative w-4 h-4 flex items-center justify-center">
            <motion.span
              animate={open ? { rotate: 45, y: 0, width: 14 } : { rotate: 0, y: -4, width: 14 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute block bg-foreground origin-center rounded-sm"
              style={{ width: 14, height: 1.5 }}
            />
            <motion.span
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.15 }}
              className="absolute block bg-foreground rounded-sm"
              style={{ width: 14, height: 1.5 }}
            />
            <motion.span
              animate={open ? { rotate: -45, y: 0, width: 14 } : { rotate: 0, y: 4, width: 14 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute block bg-foreground origin-center rounded-sm"
              style={{ width: 14, height: 1.5 }}
            />
          </div>
        </button>

        <div className="flex justify-end items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "#contact", "Contact")}
            className="hidden md:block group"
          >
            <div className="relative overflow-hidden" style={{ width: "184px", height: "44px" }}>
              <div
                className="absolute top-0 left-0 w-[140px] h-full overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-11"
                style={{ backgroundColor: "#E01B22" }}
              >
                <span className="absolute inset-0 flex items-center justify-center px-6 font-mono text-[11px] tracking-[0.2em] uppercase text-white whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  Get in Touch
                </span>
                <span className="absolute inset-0 flex items-center justify-center px-6 font-mono text-[11px] tracking-[0.2em] uppercase text-white whitespace-nowrap translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  Get in Touch
                </span>
              </div>
              <div
                className="absolute top-0 left-0 w-11 h-full flex items-center justify-center text-white text-lg z-10 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] translate-x-[140px] group-hover:translate-x-0"
                style={{ backgroundColor: "#c01520" }}
              >
                <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-45">
                  +
                </span>
              </div>
            </div>
          </a>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-[199] flex flex-col backdrop-blur-md"
            style={{ backgroundColor: "var(--nav-bg-open)" }}
          >
            <div className="h-[72px]" style={{ borderBottom: "1px solid var(--nav-border)" }} />

            <div className="flex flex-1 overflow-hidden">
              <div className="flex flex-col justify-center px-10 md:px-20 py-12 w-full md:w-[42%] gap-1">
                {NAV_LINKS.map((link, i) => (
                  <div key={link.href} className="overflow-hidden">
                    <motion.a
                      href={link.href}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "110%", opacity: 0 }}
                      transition={{ duration: 0.55, delay: 0.15 + i * 0.08, ease: EASE }}
                      onClick={(e) => handleNav(e, link.href, link.label)}
                      className="group flex items-center gap-4 py-2"
                    >
                      <span
                        className="w-3 h-3 shrink-0 transition-colors duration-200"
                        style={{
                          backgroundColor: active === link.label ? "#E01B22" : "transparent",
                          border: "1px solid",
                          borderColor: active === link.label ? "#E01B22" : "transparent",
                        }}
                      />
                      <span
                        className="text-[clamp(2.2rem,5vw,4rem)] font-bold leading-none tracking-tight transition-colors duration-200"
                        style={{ color: active === link.label ? "#E01B22" : "var(--foreground)" }}
                      >
                        {link.label}
                      </span>
                    </motion.a>
                  </div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                className="hidden md:flex flex-col justify-center px-12 py-12 w-[26%] gap-8"
                style={{ borderLeft: "1px solid var(--nav-border)" }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-mono text-[10px] tracking-[0.35em] text-[#555] uppercase">Contact</p>
                    {!navUnlocked && (
                      <button
                        onClick={() => setLockOpen(true)}
                        className="font-mono text-[9px] tracking-widest text-[#444] hover:text-[#E01B22] transition-colors duration-200"
                      >
                        🔒 unlock
                      </button>
                    )}
                  </div>
                  {navUnlocked ? (
                    <>
                      <a href="mailto:amarendra.mishra@gmail.com" className="block font-mono text-xs text-[#888] hover:text-foreground transition-colors duration-300">
                        amarendra.mishra@gmail.com
                      </a>
                      <a href="https://github.com/amarendra-008" target="_blank" rel="noopener noreferrer" className="block font-mono text-xs text-[#888] hover:text-foreground transition-colors duration-300">
                        GitHub: @amarendra-008
                      </a>
                      <a href="https://www.linkedin.com/in/amarendra006/" target="_blank" rel="noopener noreferrer" className="block font-mono text-xs text-[#888] hover:text-foreground transition-colors duration-300">
                        LinkedIn: @amarendra006
                      </a>
                    </>
                  ) : (
                    <button onClick={() => setLockOpen(true)} className="w-full text-left space-y-2">
                      <p className="font-mono text-xs text-[#888] select-none" style={{ filter: "blur(5px)" }}>
                        amarendra.mishra@gmail.com
                      </p>
                      <p className="font-mono text-xs text-[#888] select-none" style={{ filter: "blur(5px)" }}>
                        GitHub: @amarendra-008
                      </p>
                      <p className="font-mono text-xs text-[#888] select-none" style={{ filter: "blur(5px)" }}>
                        LinkedIn: @amarendra006
                      </p>
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[10px] tracking-[0.35em] text-[#555] uppercase mb-3">Status</p>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full shrink-0 animate-pulse" style={{ backgroundColor: "#E01B22" }} />
                    <p className="font-mono text-[10px] tracking-wider text-[#888] uppercase leading-relaxed">
                      CS Student at<br />SDSU · Class of 2028
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#E01B22" }} />
                    <p className="font-mono text-[10px] tracking-wider text-[#888] uppercase">
                      Building compilers, apps<br />and security tools
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
                className="hidden lg:flex flex-col justify-center px-12 py-12 w-[32%] gap-6"
                style={{ borderLeft: "1px solid var(--nav-border)" }}
              >
                <AboutCard />

                <div className="group cursor-pointer">
                  <div
                    className="w-full aspect-[16/9] mb-2 flex items-center justify-center"
                    style={{ backgroundColor: "var(--modal-bg)", border: "1px solid var(--nav-border)" }}
                  >
                    <span className="font-mono text-[10px] text-[#333] uppercase tracking-widest">
                      Featured Project
                    </span>
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.35em] text-[#555] uppercase">Latest Work</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lockOpen && (
          <LockModal
            onSuccess={() => setNavUnlocked(true)}
            onClose={() => setLockOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
