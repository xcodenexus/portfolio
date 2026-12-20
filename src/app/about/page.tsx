import { Github, Linkedin, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import XIcon from "@/components/XIcon";
import Skills from "@/components/Skills";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import { CARD, CONTAINER, DISPLAY, H2, H3, SECTION } from "@/components/ui/layout";
import { CONTACT_EMAIL, SOCIAL_URLS, START_PROJECT_LINK, WHATSAPP_CHAT } from "@/lib/site";

const focusAreas = [
    {
        title: "Application security and penetration testing",
        desc: "Understanding how systems break so I can build them stronger.",
    },
    {
        title: "OSINT and intelligence automation",
        desc: "Building tools that aggregate and automate information gathering.",
    },
    {
        title: "Blockchain and the Solana ecosystem",
        desc: "Exploring decentralized systems and their security implications.",
    },
    {
        title: "Ancient knowledge and modern technology",
        desc: "How different worldviews and knowledge systems shape how we build technology.",
    },
];

const socials = [
    { Icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
    { Icon: XIcon, href: SOCIAL_URLS.x, label: "@xcodenexus" },
    { Icon: WhatsAppIcon, href: "https://wa.me/2349033211222", label: "+234 903 321 1222" },
    { Icon: Github, href: SOCIAL_URLS.github, label: "github.com/xcodenexus" },
    { Icon: Linkedin, href: SOCIAL_URLS.linkedin, label: "Olakanla Olayide" },
];

const stats = [
    { number: "2019", label: "Started full-stack development" },
    { number: "40+", label: "Projects delivered" },
    { number: "7+", label: "Years in tech" },
    { number: "∞", label: "Things still to learn" },
];

const PROSE = "space-y-5 text-lg leading-relaxed text-body";

/** The founder's story, in the first person. */
export default function AboutPage() {
    return (
        <main className="overflow-x-clip">
            {/* Intro */}
            <header className="bg-paper px-6 pb-16 pt-32 md:pb-24 md:pt-40">
                <div className={CONTAINER}>
                    <p className="mb-6 text-label text-muted">About — The founder&apos;s story</p>
                    <h1 className={DISPLAY}>
                        Behind <span className="text-accent-large">the code</span>
                    </h1>
                    <p className="mt-7 max-w-[62ch] text-lead">
                        XcodeNexus is a studio founded by Olakanla Olayide. This is his story, in his own words.
                    </p>
                    <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-body">
                        I&apos;m a full-stack developer from Oyo State, Nigeria, building secure web applications and security tools. My journey into tech started
                        with curiosity, grew through constraint, and has become a mission to make technology more accessible and secure.
                    </p>
                </div>
            </header>

            {/* The beginning + Finding space to learn */}
            <section className={`border-t border-line bg-paper ${SECTION}`}>
                <div className={`${CONTAINER} grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20`}>
                    <Reveal>
                        <SectionLabel index={1}>The beginning</SectionLabel>
                        <h2 className={`mb-6 ${H2}`}>A computer shop in rural Nigeria</h2>
                        <div className={PROSE}>
                            <p>
                                My story with computers started in the early 2000s in a rural part of Oyo State, where computers were rare. My father owned a computer
                                shop, and I&apos;d spend time watching people use these fascinating machines. That&apos;s where the seed was planted.
                            </p>
                            <p>
                                Around 2013, my parents brought home two laptops (an HP 655 with 2GB of RAM), purchased on installment. They weren&apos;t meant for me,
                                but I used them secretly whenever I could. Then one day, I accidentally corrupted the Windows OS.
                            </p>
                            <p>That moment of debugging a broken system and bringing it back to life made me fall in love with computers.</p>
                        </div>
                    </Reveal>

                    <Reveal index={1}>
                        <SectionLabel index={2}>Finding space to learn</SectionLabel>
                        <h2 className={`mb-6 ${H2}`}>Six years of consistent access</h2>
                        <div className={PROSE}>
                            <p>
                                When I got admission to Federal Government College Ogbomoso, everything shifted. For six years, I finally had consistent access to
                                computers and the internet, something I didn&apos;t have at home.
                            </p>
                            <p>
                                Back then, electricity was scarce, so I&apos;d strategically charge my laptop during church services and use those windows of time to
                                learn. It wasn&apos;t ideal, but it made me resourceful.
                            </p>
                            <p>
                                At school, we had a Cisco ICT program where I studied operating systems, networking basics, and IoT. I also learned web development
                                through tutorials and by editing templates, skills that serve me well today.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* University + Why security matters: the page's one dark section */}
            <section className={`bg-ink-surface text-white ${SECTION}`}>
                <div className={`${CONTAINER} grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20`}>
                    <Reveal className="lg:col-span-5">
                        <SectionLabel index={3} tone="onDark">University and beyond</SectionLabel>
                        <h2 className="mb-6 text-[1.75rem] font-medium leading-tight tracking-tight text-white">Ladoke Akintola University of Technology</h2>
                        <div className="space-y-5 leading-relaxed text-gray-300">
                            <p>
                                I studied Computer Science at LAUTECH, Ogbomoso. The journey wasn&apos;t easy, but it deepened my understanding of how systems work at a
                                fundamental level.
                            </p>
                            <p>
                                After graduation, I&apos;ve been shipping projects, learning in public, and building tools that solve real problems, from web
                                applications to security tooling.
                            </p>
                        </div>
                    </Reveal>

                    <Reveal index={1} className="lg:col-span-7">
                        <SectionLabel index={4} tone="onDark">Why security matters</SectionLabel>
                        <h2 className="mb-6 text-[1.75rem] font-medium leading-tight tracking-tight text-white">It became personal</h2>
                        <div className="space-y-5 leading-relaxed text-gray-300">
                            <p>
                                My commitment to cybersecurity became real when my mom was socially engineered. Someone targeted her to steal her OTP and gain access to
                                her accounts. I was able to help her understand what happened and prevent the attack.
                            </p>
                            <p>
                                That moment showed me that security isn&apos;t just about technical exploits. It&apos;s about protecting real people from harm. Now, I
                                build with security in mind from day one.
                            </p>
                        </div>
                        <blockquote className="mt-10 border-l border-white/30 pl-6">
                            <p className="text-xl font-medium leading-snug tracking-tight text-white">
                                &ldquo;Security isn&apos;t just about technical exploits. It&apos;s about protecting real people from harm.&rdquo;
                            </p>
                        </blockquote>
                    </Reveal>
                </div>
            </section>

            {/* Skills and experience, below the founder story */}
            <Skills index={5} />

            {/* Focus areas */}
            <Section divided>
                <SectionHeader index={6} label="What I'm focused on now" title="Current explorations" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {focusAreas.map((area, idx) => (
                        <Reveal as="li" key={area.title} index={idx}>
                            <div className={CARD}>
                                <p className="mb-6 font-mono text-xs text-muted">{String(idx + 1).padStart(2, "0")}</p>
                                <h3 className={H3}>{area.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{area.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            {/* Beyond the terminal */}
            <Section divided>
                <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
                    <Reveal className="lg:col-span-7">
                        <SectionLabel index={7}>Outside of code</SectionLabel>
                        <h2 className={`mb-6 ${H2}`}>Beyond the terminal</h2>
                        <div className={PROSE}>
                            <p>
                                I&apos;m curious about spirituality, ancient history, and civilizations. I spend time thinking about how technology reflects and shapes
                                human consciousness, and how ancient wisdom systems might offer different perspectives on modern problems.
                            </p>
                            <p>
                                I&apos;m also exploring crypto trading and the economics of decentralized systems. The intersection of technology and financial
                                sovereignty is something I find deeply compelling.
                            </p>
                            <p>
                                Above all, I&apos;m passionate about making tech accessible to non-technical people — helping others understand how computers work, why
                                security matters, and how technology connects with different perspectives on the world.
                            </p>
                        </div>
                    </Reveal>

                    <Reveal index={1} className="lg:col-span-5">
                        <dl className="grid grid-cols-2 border-l border-t border-line">
                            {stats.map((stat) => (
                                <div key={stat.label} className="flex flex-col-reverse justify-end border-b border-r border-line p-6">
                                    <dt className="mt-2 text-sm text-muted">{stat.label}</dt>
                                    <dd className="font-mono text-3xl font-medium text-ink">{stat.number}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
            </Section>

            {/* Let's connect */}
            <FinalCta
                title="Interested in building together?"
                text="If you're interested in building secure software, exploring security automation, or just want to chat about technology and ideas, I'd love to hear from you."
                primary={{ href: START_PROJECT_LINK.href, label: START_PROJECT_LINK.name, location: "about_final" }}
                secondary={{ href: WHATSAPP_CHAT, label: "WhatsApp me", location: "about_final_whatsapp", newTab: true, whatsapp: true }}
            >
                <ul className="mt-10 grid grid-cols-1 gap-x-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
                    {socials.map(({ Icon, href, label }) => (
                        <li key={href}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-11 items-center gap-3 text-gray-300 transition-colors hover:text-white"
                            >
                                <Icon size={18} />
                                <span className="break-all">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </FinalCta>
        </main>
    );
}
