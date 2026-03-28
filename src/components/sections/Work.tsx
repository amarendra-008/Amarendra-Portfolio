"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import LockModal from "@/components/ui/LockModal";

// To add a new project, append an entry to this array.
// Fields: index (display number), title, tags (tech stack), description, year, link (GitHub/URL), status ("Live" | "Research" | "Archived")
const PROJECTS = [
  {
    index: "01",
    title: "TrackHabits",
    tags: ["React Native", "Expo", "TypeScript", "iOS"],
    description:
      "Habit tracking mobile app built with React Native and Expo, published on the Apple App Store. Features daily focus tracking, streak management, and persistent local storage. Designed for real users from day one.",
    year: "2024",
    link: "#",
    status: "Live",
  },
  {
    index: "02",
    title: "Cookie Theft Detector",
    tags: ["Python", "macOS", "Security"],
    description:
      "Defensive security tool for macOS that monitors browser cookie databases for unauthorized access. Detects suspicious process activity, SQLite WAL file changes, and outbound network connections across Chrome, Brave, Firefox, Edge, and Safari.",
    year: "2024",
    link: "https://github.com/amarendra-008/Cookie-Theft-Detector",
    status: "Live",
  },
  {
    index: "03",
    title: "C Compiler",
    tags: ["Python", "MIPS32", "Compiler Design"],
    description:
      "A compiler for a subset of C that generates MIPS32 assembly. Built from scratch with a hand-written lexer, recursive descent parser, AST construction, and code generator. Includes a MIPS interpreter to execute the output directly.",
    year: "2025",
    link: "https://github.com/amarendra-008/litecc",
    status: "Research",
  },
  {
    index: "04",
    title: "Assembler & Disassembler",
    tags: ["Python", "MIPS32", "Systems"],
    description:
      "Bidirectional MIPS32 assembler and disassembler. Two-pass assembler with symbol table for forward label resolution across R/I/J-type instructions. Verified with 34 pytest unit tests including roundtrip binary checks.",
    year: "2025",
    link: "https://github.com/amarendra-008/Assembler-And-Disassembler",
    status: "Research",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectRow({ project, index, onLock }: { project: (typeof PROJECTS)[0]; index: number; onLock: (action: () => void) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onLock(() => {
      if (project.link && project.link !== "#") {
        window.open(project.link, "_blank", "noopener noreferrer");
      }
    });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      <div
        onClick={handleClick}
        className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 border-b border-gray-800 hover:border-red-brand/30 transition-colors duration-300 cursor-pointer"
      >
        <span className="font-mono text-xs text-gray-700 w-8 shrink-0">{project.index}</span>

        <h3 className="text-xl md:text-2xl font-medium text-foreground group-hover:text-red-brand transition-colors duration-300 min-w-[220px]">
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2 md:w-72 shrink-0">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] tracking-widest text-gray-600 uppercase border border-gray-800 px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-gray-500 text-sm leading-relaxed flex-1 hidden md:block line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-xs text-gray-700">{project.year}</span>
          <span
            className={`font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border ${
              project.status === "Live"
                ? "text-green-500 border-green-500/30"
                : "text-red-brand border-red-brand/30"
            }`}
          >
            {project.status}
          </span>
        </div>

        <span className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[10px] text-gray-600 group-hover:text-red-brand transition-colors duration-300">
          🔒
        </span>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  return (
    <section id="work" className="px-8 md:px-14 py-24 max-w-[1400px] mx-auto">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex items-baseline justify-between mb-16 border-b border-gray-800 pb-6"
      >
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-red-brand">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
        </div>
        <span className="font-mono text-xs text-gray-700 hidden md:block">
          {PROJECTS.length} Projects
        </span>
      </motion.div>

      <div>
        {PROJECTS.map((project, i) => (
          <ProjectRow
            key={project.index}
            project={project}
            index={i}
            onLock={(action) => setPendingAction(() => action)}
          />
        ))}
      </div>

      <AnimatePresence>
        {pendingAction && (
          <LockModal
            onSuccess={pendingAction}
            onClose={() => setPendingAction(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
