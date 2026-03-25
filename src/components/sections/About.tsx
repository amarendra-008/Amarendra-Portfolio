"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

const SKILLS = [
  { category: "Languages", items: ["TypeScript", "Python", "Go", "C++", "Rust"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "FastAPI", "gRPC", "REST APIs"] },
  { category: "Infrastructure", items: ["AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis"] },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PhotoCard() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <div style={{ perspective: "800px" }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/3] p-3"
      >
        <div className="absolute top-0 left-0 w-10 h-10 border-t-[3px] border-l-[3px] border-[#E01B22]" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-[3px] border-r-[3px] border-[#E01B22]" style={{ transform: "translateZ(20px)" }} />
        <div className="w-full h-full border border-gray-800 overflow-hidden">
          <img src="/hayden.jpg" alt="Hayden Thai" className="w-full h-full object-cover object-top" />
        </div>
      </motion.div>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="px-8 md:px-14 py-24 max-w-[1400px] mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex items-baseline gap-4 mb-16 border-b border-gray-800 pb-6"
      >
        <span className="font-mono text-xs text-red-brand">04.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">About</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="space-y-6"
        >
          <PhotoCard />
          <div className="space-y-4 text-gray-400 text-sm leading-relaxed">
            <p>
              Software engineer with a passion for building fast, accessible, and maintainable
              digital products. Specializing in full-stack development with a focus on frontend
              performance and developer experience.
            </p>
            <p>
              Outside of work, exploring hardware acceleration, contributing to open source,
              and hiking. Great software lives at the intersection of technical rigor and human empathy.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="space-y-8"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-red-brand uppercase mb-4">
              Education
            </p>
            <div className="flex items-center gap-5 border border-gray-800 px-5 py-4 hover:border-red-brand/30 transition-colors duration-300">
              <img src="/sdsu.svg" alt="SDSU" className="h-8 w-auto shrink-0" />
              <div className="w-[1px] h-10 bg-gray-800 shrink-0" />
              <div>
                <p className="text-foreground text-sm font-medium leading-snug">B.S. Computer Engineering</p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase mt-1">
                  San Diego State University · 2025
                </p>
              </div>
            </div>
          </div>

          {SKILLS.map(({ category, items }) => (
            <div key={category}>
              <p className="font-mono text-[10px] tracking-[0.35em] text-red-brand uppercase mb-3">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs text-gray-400 border border-gray-800 px-3 py-1.5 hover:border-red-brand/40 hover:text-foreground transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
