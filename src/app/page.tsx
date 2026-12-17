import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Cloud,
  Database,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { WorkGrid } from "@/components/WorkGrid";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Stickman } from "@/components/Stickman";
import { DotRipple } from "@/components/DotRipple";
import { Reveal } from "@/components/Reveal";
import { aboutMe } from "@/data/aboutme";
import { portfolioData } from "@/data/portfolio";
import { experienceData } from "@/data/experience";
import technicalSkillsData from "@/data/technical-skills";
import { certificationData } from "@/data/certification";
import { educationData } from "@/data/education";

// Derive years of experience from the earliest start year in experienceData.
const startYears = experienceData.flatMap((e) =>
  (e.date.match(/\b(?:19|20)\d{2}\b/) ?? []).map(Number)
);
const experienceYears =
  startYears.length > 0 ? new Date().getFullYear() - Math.min(...startYears) : 0;

const stats = [
  { value: `${experienceYears}+`, label: "Years experience" },
  { value: portfolioData.length, label: "Projects shipped" },
  { value: certificationData.length, label: "Certifications" },
].filter((s) => typeof s.value !== "string" || parseInt(s.value) > 0);

const socials = [
  aboutMe.githubUsername && {
    href: `https://github.com/${aboutMe.githubUsername}`,
    label: "GitHub",
    Icon: Github,
  },
  aboutMe.linkedinUsername && {
    href: `https://www.linkedin.com/in/${aboutMe.linkedinUsername}`,
    label: "LinkedIn",
    Icon: Linkedin,
  },
  aboutMe.email && {
    href: `mailto:${aboutMe.email}`,
    label: "Email",
    Icon: Mail,
  },
].filter(Boolean) as { href: string; label: string; Icon: typeof Github }[];

const marqueeItems = Array.from(
  new Set(technicalSkillsData.flatMap((g) => g.skills))
);

const skillIcons: Record<string, LucideIcon> = {
  Backend: Server,
  Frontend: Monitor,
  Database: Database,
  "Cloud & Hosting": Cloud,
  "Tools & DevOps": Wrench,
};

function Section({
  id,
  num,
  title,
  lead,
  children,
}: {
  id: string;
  num: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-[var(--border)] py-16 sm:py-24">
      <Reveal className="mb-10">
        <p className="flex items-center gap-3 font-mono text-sm font-medium text-[var(--accent)]">
          {num}
          <span className="h-px w-10 bg-[var(--accent)]/40" aria-hidden="true" />
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          {title}
        </h2>
        {lead && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
            {lead}
          </p>
        )}
      </Reveal>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--accent-contrast)]"
      >
        Skip to content
      </a>
      <Nav />
      <DotRipple />
      <Stickman />

      <main id="main">
        {/* ── Hero ── */}
        <section
          id="top"
          className="relative mx-auto max-w-5xl px-6 pb-14 pt-14 sm:pb-16 sm:pt-24"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="rise-stagger">
              {aboutMe.available && (
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--foreground-secondary)] shadow-sm">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to work
                </p>
              )}
              <h1
                id="hero-name"
                className="font-serif text-5xl font-bold leading-[1.04] tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl"
              >
                {aboutMe.name}
              </h1>
              <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug text-[var(--foreground)] sm:text-[1.75rem]">
                I build{" "}
                <span className="text-[var(--accent)]">Laravel</span> backends and{" "}
                <span className="text-[var(--accent)]">Next.js</span> frontends that
                stay fast and maintainable.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
                {aboutMe.description}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[var(--foreground-tertiary)]">
                {aboutMe.title}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm shadow-[var(--accent)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                >
                  View work
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                {aboutMe.cvUrl && (
                  <a
                    href={aboutMe.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <FileDown size={16} aria-hidden="true" /> Download CV
                  </a>
                )}
              </div>

              <div className="mt-9 border-t border-[var(--border)] pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--foreground-tertiary)]">
                  Core stack
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {aboutMe.coreStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm font-medium text-[var(--foreground-secondary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {aboutMe.imageUrl && (
              <div className="rise-late relative isolate mx-auto w-56 sm:w-64 lg:mx-0 lg:w-full lg:max-w-[300px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -z-10 rotate-3 rounded-3xl bg-[var(--accent-soft)]"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] shadow-xl shadow-black/10">
                  <Image
                    src={aboutMe.imageUrl}
                    alt={aboutMe.name}
                    fill
                    priority
                    unoptimized
                    sizes="(min-width: 1024px) 300px, 256px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3.5 py-2.5 text-white backdrop-blur-md">
                    <span className="font-serif text-lg font-bold leading-none">
                      {experienceYears}+ yrs
                    </span>
                    <span className="text-xs text-white/80">Full-stack</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <dl className="rise-stagger mt-16 grid grid-cols-3 gap-6 border-y border-[var(--border)] py-7">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-serif text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm text-[var(--foreground-secondary)]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Tech strip ── */}
        <Reveal className="marquee relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-4">
          <div className="flex w-max animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                aria-hidden={i >= marqueeItems.length}
                className="flex shrink-0 items-center font-mono text-sm uppercase tracking-wider text-[var(--foreground-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mx-5 h-1 w-1 rounded-full bg-[var(--accent)]"
                />
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto max-w-5xl px-6">
          {/* ── 01 Selected work ── */}
          <Section
            id="work"
            num="01"
            title="Selected work"
            lead="Client sites, product experiences, and web applications I've designed and built."
          >
            <WorkGrid />
          </Section>

          {/* ── 02 Experience ── */}
          <Section id="experience" num="02" title="Experience">
            <ol className="relative ml-1.5 space-y-12 border-l border-[var(--border)] pl-8">
              {experienceData.map((job, i) => (
                <Reveal as="li" key={`${job.company}-${job.date}`} delay={i * 0.05} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[40px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--background)]"
                  />
                  <p className="font-mono text-sm text-[var(--accent)]">{job.date}</p>
                  <h3 className="mt-2 text-xl font-semibold leading-snug text-[var(--foreground)]">
                    {job.title}
                    <span className="font-normal text-[var(--foreground-tertiary)]"> · </span>
                    {job.companyUrl ? (
                      <a
                        href={job.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                      >
                        {job.company}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[var(--foreground-secondary)]">{job.company}</span>
                    )}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--foreground-secondary)] marker:text-[var(--accent)]">
                    {job.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </Section>

          {/* ── 03 Skills ── */}
          <Section
            id="skills"
            num="03"
            title="Skills & tools"
            lead="Technologies I reach for when building and shipping web applications."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {technicalSkillsData.map((group, i) => {
                const Icon = skillIcons[group.category] ?? Server;
                return (
                  <Reveal
                    key={group.category}
                    delay={i * 0.05}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/50"
                  >
                    <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      {group.category}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-sm text-[var(--foreground-secondary)] transition-colors duration-200 hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>
          </Section>

          {/* ── 04 Certifications ── */}
          {certificationData.length > 0 && (
            <Section id="certifications" num="04" title="Certifications">
              <div className="grid gap-4 sm:grid-cols-2">
                {certificationData.map((cert, i) => (
                  <Reveal
                    as="article"
                    key={cert.title}
                    delay={i * 0.05}
                    className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/50"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--foreground-tertiary)]">
                        {cert.issuer}
                      </p>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Award size={17} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--foreground)]">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1.5 transition-colors hover:text-[var(--accent)]"
                        >
                          {cert.title}
                          <ArrowUpRight size={16} className="mt-1 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        cert.title
                      )}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--foreground-tertiary)]">
                      {cert.date}
                    </p>
                    {cert.shortDescription &&
                      (cert.shortDescription.length > 140 ? (
                        <details className="group mt-3">
                          <summary className="inline-flex w-fit cursor-pointer list-none items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline [&::-webkit-details-marker]:hidden">
                            <span className="group-open:hidden">View completed courses</span>
                            <span className="hidden group-open:inline">Hide completed courses</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-200 group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                            {cert.shortDescription}
                          </p>
                        </details>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                          {cert.shortDescription}
                        </p>
                      ))}
                  </Reveal>
                ))}
              </div>
            </Section>
          )}

          {/* ── 05 Education ── */}
          {educationData.length > 0 && (
            <Section id="education" num="05" title="Education">
              <ul className="space-y-6">
                {educationData.map((edu, i) => (
                  <Reveal
                    as="li"
                    key={edu.institution}
                    delay={i * 0.05}
                    className="grid gap-2 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-baseline sm:gap-8"
                  >
                    <p className="font-mono text-sm text-[var(--accent)]">{edu.year}</p>
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--foreground)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-base text-[var(--foreground-secondary)]">
                        {edu.degree}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </Section>
          )}

          {/* ── 06 Contact ── */}
          <Section
            id="contact"
            num="06"
            title="Let's work together"
            lead="Have a project in mind, a role to fill, or just want to say hello? Send a message and I'll get back to you."
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
              <Reveal className="space-y-8">
                {aboutMe.email && (
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[var(--foreground-tertiary)]">
                      Email
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={`mailto:${aboutMe.email}`}
                        className="inline-block break-all font-serif text-2xl font-bold text-[var(--foreground)] underline decoration-[var(--accent)] decoration-2 underline-offset-[6px] transition-colors hover:text-[var(--accent)]"
                      >
                        {aboutMe.email}
                      </a>
                      <CopyEmailButton email={aboutMe.email} />
                    </div>
                  </div>
                )}
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[var(--foreground-tertiary)]">
                    Elsewhere
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {socials
                      .filter((s) => !s.href.startsWith("mailto:"))
                      .map(({ href, label, Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <Icon size={16} aria-hidden="true" /> {label}
                        </a>
                      ))}
                  </div>
                </div>
                {aboutMe.available && (
                  <p className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground-secondary)]">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                    Currently open to new opportunities
                  </p>
                )}
              </Reveal>
              <Reveal className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
                <ContactForm />
              </Reveal>
            </div>
          </Section>
        </div>
      </main>

      <footer className="relative mt-8 overflow-hidden border-t border-[var(--border)]">
        <Reveal
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 select-none"
        >
          <p className="whitespace-nowrap text-center font-serif text-[clamp(3.25rem,16vw,10.5rem)] font-bold leading-[0.72] tracking-tighter text-[var(--foreground)] opacity-[0.07] [mask-image:linear-gradient(to_bottom,black_10%,transparent_92%)]">
            NICK<span className="text-[var(--accent)]">DEVS</span>
          </p>
        </Reveal>
        <Reveal className="relative mx-auto flex max-w-5xl flex-col gap-5 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#top"
              className="font-mono text-sm font-semibold tracking-widest text-[var(--foreground)]"
            >
              NICK<span className="text-[var(--accent)]">DEVS</span>
            </a>
            <p className="mt-1.5 text-sm text-[var(--foreground-tertiary)]">
              © {new Date().getFullYear()} {aboutMe.name}. Built with Next.js &amp; Tailwind CSS.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="rounded-lg p-2 text-[var(--foreground-tertiary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--accent)]"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
            <a
              href="#top"
              className="ml-2 text-sm text-[var(--foreground-tertiary)] transition-colors hover:text-[var(--accent)]"
            >
              Back to top ↑
            </a>
          </div>
        </Reveal>
      </footer>
    </>
  );
}
