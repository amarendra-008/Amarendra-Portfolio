"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// To add a new role, append an entry to this array.
// Fields: company, role, type ("Full-time" | "Internship" | "Contract"), period, location, description, tech (array of strings)
const EXPERIENCE = [
  {
    company: "CrowdStrike",
    role: "Software Engineer",
    type: "Full-time",
    period: "Jun 2025 — Present",
    location: "Remote",
    description:
      "Building and maintaining core product features at CrowdStrike. Working across the stack on high-scale security platform products.",
    tech: ["TypeScript", "Ember.js"],
  },
  {
    company: "Tesla",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "Sep 2024 — Jan 2025",
    location: "Draper, UT · On-site",
    description:
      "Developed features for internal tooling and customer-facing applications within Tesla's software engineering team.",
    tech: ["TypeScript", "React.js"],
  },
  {
    company: "CrowdStrike",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "May 2024 — Aug 2024",
    location: "Remote",
    description:
      "Contributed to CrowdStrike's platform as a software engineering intern, working on frontend systems used by security teams worldwide.",
    tech: ["TypeScript", "Ember.js"],
  },
  {
    company: "Amazon",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "May 2023 — Aug 2023",
    location: "Seattle, WA · Hybrid",
    description:
      "Built and shipped features on Amazon's engineering teams, working with large-scale distributed systems and cloud infrastructure.",
    tech: ["TypeScript", "AWS"],
  },
  {
    company: "Amazon",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "May 2022 — Aug 2022",
    location: "Seattle, WA",
    description:
      "Contributed to Amazon's software infrastructure, gaining hands-on experience with cloud services and scalable backend systems.",
    tech: ["TypeScript", "AWS"],
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ExperienceItem({ item, index }: { item: (typeof EXPERIENCE)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
      className="group relative grid md:grid-cols-[200px_1fr] gap-4 md:gap-12 py-10 border-b border-gray-800"
    >
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs text-gray-400">{item.period}</span>
        <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">{item.location}</span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h3 className="text-lg font-medium text-foreground">{item.role}</h3>
          <span className="font-mono text-xs text-red-brand">@ {item.company}</span>
          <span className="font-mono text-[10px] tracking-widest text-gray-400 uppercase border border-gray-700 px-2 py-0.5">
            {item.type}
          </span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {item.tech.map((t) => (
            <span key={t} className="font-mono text-[10px] tracking-widest text-gray-500 uppercase">
              {t}
            </span>
          ))}
        </div>
      </div>

      <motion.div className="absolute left-[-24px] top-0 bottom-0 w-[2px] bg-red-brand origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
    </motion.div>
  );
}

export default function Experience() {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="experience" className="px-8 md:px-14 py-24 max-w-[1400px] mx-auto">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex items-baseline gap-4 mb-16 border-b border-gray-800 pb-6"
      >
        <span className="font-mono text-xs text-red-brand">03.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Experience</h2>
      </motion.div>

      <div>
        {EXPERIENCE.map((item, i) => (
          <ExperienceItem key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
