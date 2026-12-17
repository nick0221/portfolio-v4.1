import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { WorkGrid } from "@/components/WorkGrid";
import { ContactForm } from "@/components/ContactForm";
import { aboutMe } from "@/data/aboutme";
import { portfolioData } from "@/data/portfolio";
import { experienceData } from "@/data/experience";
import technicalSkillsData from "@/data/technical-skills";
import { certificationData } from "@/data/certification";
import { educationData } from "@/data/education";
import { BLUR_DATA_URL } from "@/lib/constants";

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

function Section({
  id,
  num,
  title,
  lead,
  children,
  className = "",
}: {
  id: string;
  num: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-[var(--border)] py-16 sm:py-20 ${className}`}>
      <div className="mb-10">
        <p className="font-mono text-sm font-medium text-[var(--accent)]">{num}</p>
        <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {title}
        </h2>
        {lead && (
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)]">
            {lead}
          </p>
        )}
      </div>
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

      <main id="main" className="mx-auto max-w-5xl px-6">
        {/* ── Hero ── */}
        <section id="top" className="pb-14 pt-14 sm:pb-16 sm:pt-24">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_260px] md:items-center md:gap-14">
            <div className="animate-rise">
              {aboutMe.available && (
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground-secondary)]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to work
                </p>
              )}
              <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-[3.4rem]">
                {aboutMe.name}
              </h1>
              <p className="mt-4 font-serif text-xl leading-snug text-[var(--foreground)] sm:text-2xl">
                {aboutMe.headline}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--foreground-secondary)]">
                {aboutMe.description}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[var(--foreground-tertiary)]">
                {aboutMe.title}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  View work <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                {aboutMe.cvUrl && (
                  <a
                    href={aboutMe.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <FileDown size={16} aria-hidden="true" /> Download CV
                  </a>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <Icon size={16} aria-hidden="true" /> {label}
                  </a>
                ))}
              </div>
            </div>

            {aboutMe.imageUrl && (
              <div className="order-first md:order-last">
                <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] shadow-sm sm:w-52 md:w-full md:max-w-[260px]">
                  <Image
                    src={aboutMe.imageUrl}
                    alt={aboutMe.name}
                    fill
                    priority
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    sizes="(min-width: 768px) 260px, 208px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-y border-[var(--border)] py-7">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-serif text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-[var(--foreground-tertiary)] sm:text-sm sm:normal-case sm:tracking-normal">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>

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
          <ol className="space-y-12">
            {experienceData.map((job) => (
              <li
                key={`${job.company}-${job.date}`}
                className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8"
              >
                <p className="font-mono text-sm text-[var(--accent)] sm:pt-1">{job.date}</p>
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-[var(--foreground)]">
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
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[var(--foreground-secondary)]">{job.company}</span>
                    )}
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--foreground-secondary)] marker:text-[var(--foreground-tertiary)]">
                    {job.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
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
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {technicalSkillsData.map((group) => (
              <div key={group.category}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--foreground-tertiary)]">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm text-[var(--foreground)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 04 Certifications ── */}
        {certificationData.length > 0 && (
          <Section id="certifications" num="04" title="Certifications">
            <div className="grid gap-4 sm:grid-cols-2">
              {certificationData.map((cert) => (
                <article
                  key={cert.title}
                  className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p className="flex items-center gap-2 font-mono text-xs text-[var(--foreground-tertiary)]">
                    <Award size={14} className="text-[var(--accent)]" aria-hidden="true" />
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[var(--foreground)]">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1 transition-colors hover:text-[var(--accent)]"
                      >
                        {cert.title}
                        <ArrowUpRight size={15} className="mt-1 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      cert.title
                    )}
                  </h3>
                  {cert.shortDescription && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                      {cert.shortDescription}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}

        {/* ── 05 Education ── */}
        {educationData.length > 0 && (
          <Section id="education" num="05" title="Education">
            <ul className="space-y-6">
              {educationData.map((edu) => (
                <li
                  key={edu.institution}
                  className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8"
                >
                  <p className="font-mono text-sm text-[var(--accent)]">{edu.year}</p>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-[15px] text-[var(--foreground-secondary)]">
                      {edu.degree}
                    </p>
                  </div>
                </li>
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
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14">
            <div className="space-y-6">
              {aboutMe.email && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-tertiary)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${aboutMe.email}`}
                    className="mt-1 inline-flex items-center gap-2 break-all text-lg font-medium text-[var(--accent)] hover:underline"
                  >
                    <Mail size={18} aria-hidden="true" /> {aboutMe.email}
                  </a>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-tertiary)]">
                  Elsewhere
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {socials
                    .filter((s) => !s.href.startsWith("mailto:"))
                    .map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--accent)]"
                      >
                        <Icon size={16} aria-hidden="true" /> {label}
                      </a>
                    ))}
                </div>
              </div>
              {aboutMe.available && (
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--foreground-secondary)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  Currently open to new opportunities
                </p>
              )}
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="mt-8 border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-[var(--foreground-tertiary)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {aboutMe.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <a href="#top" className="transition-colors hover:text-[var(--accent)]">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
