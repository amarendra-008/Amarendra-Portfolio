"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return { copied, copy };
}

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const SOCIALS = [
  {
    index: "01",
    label: "GitHub",
    handle: "@haydenthai",
    href: "https://github.com/haydenthai",
    desc: "Code, projects & open source",
  },
  {
    index: "02",
    label: "LinkedIn",
    handle: "haydenthai",
    href: "https://www.linkedin.com/in/haydenthai/",
    desc: "Professional background & experience",
  },
  {
    index: "03",
    label: "Discord",
    handle: "Cougarb8",
    href: null,
    desc: "Ping me for anything casual",
  },
  {
    index: "04",
    label: "X",
    handle: "@haydenthai_",
    href: "https://x.com/haydenthai_",
    desc: "Thoughts, tech & random drops",
  },
];

function ConnectModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      key="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[300] flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--modal-backdrop)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative w-full max-w-2xl border-gray-800"
        style={{ backgroundColor: "var(--modal-bg)", border: "1px solid var(--nav-border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: EASE }}
              className="font-mono text-[10px] tracking-[0.35em] text-[#E01B22] uppercase mb-1"
            >
              Connect
            </motion.p>
            <motion.h3
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.27, duration: 0.5, ease: EASE }}
              className="text-2xl font-bold text-foreground"
            >
              Pick your platform.
            </motion.h3>
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#555] hover:text-foreground hover:border-[#E01B22] transition-colors duration-200"
            style={{ border: "1px solid var(--nav-border)" }}
            aria-label="Close"
          >
            +
          </motion.button>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.5, ease: EASE }}
          className="px-8 pt-6 pb-2 text-[#555] text-sm leading-relaxed"
        >
          Got a collab, a cool idea, or just want to vibe over tech. The door is always open.
          Find me wherever feels right.
        </motion.p>

        {/* Social list */}
        <ul className="px-8 pt-4 pb-8 space-y-1">
          {SOCIALS.map((s, i) => (
            <SocialItem key={s.label} s={s} index={i} />
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

function SocialItem({ s, index }: { s: (typeof SOCIALS)[0]; index: number }) {
  const { copied, copy } = useCopy(s.handle);

  const inner = (
    <motion.div
      className="group flex items-center gap-5 py-4 border-b border-gray-800"
      whileHover={{ x: 6 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <span className="font-mono text-[10px] w-6 shrink-0 text-[#333] group-hover:text-[#E01B22] transition-colors duration-200">
        {s.index}
      </span>
      <div className="flex-1 min-w-0">
        <motion.div
          className="flex items-baseline gap-3"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <span className="text-lg font-semibold text-foreground group-hover:text-[#E01B22] transition-colors duration-200">
            {s.label}
          </span>
          <span className="font-mono text-xs text-[#555] group-hover:text-[#888] transition-colors duration-200">
            {s.handle}
          </span>
        </motion.div>
        <p className="font-mono text-[10px] tracking-wider text-[#333] group-hover:text-[#555] uppercase mt-0.5 transition-colors duration-200">
          {s.desc}
        </p>
      </div>
      <span className="font-mono text-[10px] text-[#333] group-hover:text-[#E01B22] shrink-0 transition-colors duration-200">
        {s.href ? "→" : copied ? "copied!" : "copy"}
      </span>
    </motion.div>
  );

  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.35 + index * 0.07, duration: 0.45, ease: EASE }}
    >
      {s.href ? (
        <a href={s.href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <button className="w-full text-left" onClick={copy}>
          {inner}
        </button>
      )}
    </motion.li>
  );
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="contact" className="px-8 md:px-14 py-32 max-w-[1400px] mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className="text-center space-y-8"
      >
        <p className="font-mono text-xs tracking-[0.4em] text-red-brand uppercase">
          05. Get In Touch
        </p>

        <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold leading-[0.95] tracking-tight">
          Let&apos;s build
          <br />
          <span className="text-gray-700">something.</span>
        </h2>

        <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
          Currently available for full-time opportunities and select freelance projects.
          If you&apos;ve got something interesting in mind, let&apos;s talk.
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-3 font-mono text-sm tracking-widest uppercase border border-red-brand px-8 py-4 text-foreground hover:bg-red-brand hover:text-white transition-colors duration-300 group"
        >
          Say Hello
          <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {modalOpen && <ConnectModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
