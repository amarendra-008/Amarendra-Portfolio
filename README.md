# Hayden Thai — Portfolio

Personal portfolio site for Hayden Thai, frontend software engineer at CrowdStrike.

Built with Next.js, Tailwind CSS, and Framer Motion.

---

## Adding a Featured Project

Open `src/components/sections/Work.tsx` and append an object to the `PROJECTS` array at the top of the file:

```ts
{
  index: "03",                          // display number
  title: "Your Project Name",
  tags: ["React", "TypeScript"],        // tech stack badges
  description: "One or two sentences describing the project.",
  year: "2025",
  link: "https://github.com/haydenthai/your-repo",
  status: "Live",                       // "Live" | "Research" | "Archived"
},
```

The row renders automatically. No other changes needed.

---

## Adding a Work Experience Entry

Open `src/components/sections/Experience.tsx` and prepend an object to the `EXPERIENCE` array (newest role first):

```ts
{
  company: "Company Name",
  role: "Job Title",
  type: "Full-time",                    // "Full-time" | "Internship" | "Contract"
  period: "Jan 2026 — Present",
  location: "City, ST · Remote",
  description: "What you built and why it mattered.",
  tech: ["TypeScript", "React"],
},
```

The timeline renders automatically. No other changes needed.
