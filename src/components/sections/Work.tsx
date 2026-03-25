"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// To add a new project, append an entry to this array.
// Fields: index (display number), title, tags (tech stack), description, year, link (GitHub/URL), status ("Live" | "Research" | "Archived")
const PROJECTS = [
  {
    index: "01",
    title: "FPGA Neural Network Inferencer",
    tags: ["C", "Verilog", "VHDL", "Python"],
    description:
      "Full hardware SoC implementation of a 3-layer neural network accelerator for MNIST digit classification on a Basys3 Artix-7 FPGA. Integrates a RISC-V soft-core processor, custom memory-mapped Verilog modules, and Q8.8 fixed-point arithmetic with results displayed live on 7-segment LED via UART.",
    year: "2024",
    link: "https://github.com/haydenthai/FPGA-Neural-Network-Inferencer",
    status: "Research",
  },
  {
    index: "02",
    title: "LinkedIn Discord Job Scraper Bot",
    tags: ["Python", "Discord API", "SQLite", "JobSpy"],
    description:
      "Discord bot that autonomously scrapes job listings from LinkedIn, Indeed, Glassdoor, Google, and ZipRecruiter and pipes them into a Discord channel. Deduplicates postings via SQLite and runs as a persistent background process.",
    year: "2024",
    link: "https://github.com/haydenthai/Linkedin-Discord-Job-Scraper-Bot",
    status: "Live",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectRow({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 border-b border-gray-800 hover:border-red-brand/30 transition-colors duration-300"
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

        <motion.span
          className="absolute right-0 top-1/2 -translate-y-1/2 text-red-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </a>
    </motion.div>
  );
}

export default function Work() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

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
          <ProjectRow key={project.index} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
