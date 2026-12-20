import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";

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

const COLUMN_TITLE = "text-label text-muted mb-6 border-b border-line pb-4";

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
    return (
        <div>
            <h3 className={COLUMN_TITLE}>{title}</h3>
            <ol className="relative ml-1.5 space-y-8 border-l border-line pb-1">
                {entries.map((entry, i) => (
                    <Reveal as="li" key={entry.title} index={i} className="relative pl-7">
                        <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border border-line-strong bg-surface" />
                        <p className="mb-1 font-mono text-xs text-muted">{entry.period}</p>
                        <h4 className="text-lg font-semibold tracking-tight text-ink">{entry.title}</h4>
                        <p className="text-[15px] text-body">{entry.place}</p>
                    </Reveal>
                ))}
            </ol>
        </div>
    );
}

interface SkillsProps {
    /** Position of the section on its page, for the "01 — Label" index. */
    index?: number;
}

export default function Skills({ index }: SkillsProps) {
    return (
        <section id="skills" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="Skills and experience"
                    title="Skills and experience"
                    lead="Combining modern web technologies with a security-first mindset and AI-driven efficiency."
                />

                <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
                    {/* Left: one vertical timeline for work, then education */}
                    <div className="space-y-14">
                        <Timeline title="Work experience" entries={experiences} />
                        <Timeline title="Education" entries={education} />
                    </div>

                    {/* Right: grouped skill tags */}
                    <Reveal>
                        <h3 className={COLUMN_TITLE}>My stack</h3>
                        <div className="space-y-8">
                            {skillGroups.map((group) => (
                                <div key={group.label}>
                                    <p className="mb-3 text-[15px] font-medium text-ink">{group.label}</p>
                                    <ul className="flex flex-wrap gap-2">
                                        {group.tools.map((tool) => (
                                            <li key={tool} className={TAG}>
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
