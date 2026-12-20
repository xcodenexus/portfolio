"use client";

import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

interface TimelineEntry {
    period: string;
    title: string;
    place: string;
}

const experiences: TimelineEntry[] = [
    { period: "2019 - Present", title: "Full Stack Developer", place: "Freelance / XcodeNexus studio" },
    { period: "2017 - 2025", title: "Graphic Designer", place: "Freelance, brand and graphic design" },
    { period: "2017 - 2024", title: "Web Designer", place: "Freelance, website design" },
];

const education: TimelineEntry[] = [
    { period: "2014 - 2020", title: "Federal Government College", place: "Ogbomoso, Oyo State, Nigeria" },
    { period: "2020 - 2026", title: "Ladoke Akintola University of Technology", place: "Ogbomoso, Oyo State, Nigeria" },
];

const skillGroups = [
    { label: "Frontend", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { label: "Backend and databases", tools: ["Node.js", "Python", "Laravel", "PostgreSQL", "MongoDB"] },
    { label: "Security", tools: ["OWASP Top 10", "Burp Suite", "nmap", "gobuster", "OSINT Tools", "Kali Linux"] },
    {
        label: "Tools",
        tools: [
            "Git & GitHub",
            "GitHub Actions (CI/CD)",
            "Vercel / Netlify",
            "VS Code",
            "Claude Code",
            "Postman",
            "Figma",
            "Linux (Ubuntu)",
        ],
    },
];

const COLUMN_TITLE = "text-2xl font-black mb-10 border-b border-gray-800 pb-6";

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
    return (
        <div>
            <h3 className={COLUMN_TITLE}>{title}</h3>
            <ol className="relative ml-2 border-l border-gray-800 space-y-10 pb-2">
                {entries.map((entry, i) => (
                    <Reveal as="li" key={entry.title} delay={i * 0.1} className="relative pl-8">
                        <span
                            aria-hidden="true"
                            className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-accent bg-black"
                        />
                        <p className="text-gray-500 font-bold text-xs uppercase tracking-[0.2em] mb-2">{entry.period}</p>
                        <h4 className="text-xl font-black mb-1">{entry.title}</h4>
                        <p className="text-accent text-sm font-bold">{entry.place}</p>
                    </Reveal>
                ))}
            </ol>
        </div>
    );
}

interface SkillsProps {
    /** Adds a divider line, for when the section follows another black section. */
    divided?: boolean;
}

export default function Skills({ divided = false }: SkillsProps) {
    return (
        <section id="skills" className={`py-32 px-6 lg:px-20 bg-black text-white ${divided ? "border-t border-gray-800" : ""}`}>
            <div className="max-w-[1400px] mx-auto">
                <Reveal className="text-center mb-24">
                    <SectionLabel className="mb-6 justify-center">Skills / experience</SectionLabel>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Skills and experience</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Combining modern web technologies with a security-first mindset and AI-driven efficiency.
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left: one vertical timeline for work, then education */}
                    <div className="space-y-16">
                        <Timeline title="Work experience" entries={experiences} />
                        <Timeline title="Education" entries={education} />
                    </div>

                    {/* Right: grouped skill chips */}
                    <Reveal>
                        <h3 className={COLUMN_TITLE}>My stack</h3>
                        <div className="space-y-10">
                            {skillGroups.map((group) => (
                                <div key={group.label}>
                                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-4">{group.label}</p>
                                    <ul className="flex flex-wrap gap-3">
                                        {group.tools.map((tool) => (
                                            <li
                                                key={tool}
                                                className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 border border-gray-800 text-gray-300 rounded-sm"
                                            >
                                                {tool}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
