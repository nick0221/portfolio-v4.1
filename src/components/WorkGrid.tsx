"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, ImageIcon } from "lucide-react";
import { portfolioData, type Portfolio } from "@/data/portfolio";
import { BLUR_DATA_URL } from "@/lib/constants";
import { Reveal } from "./Reveal";

const GalleryModal = dynamic(
  () => import("./GalleryModal").then((mod) => mod.GalleryModal),
  { ssr: false }
);

const featured = portfolioData.filter((p) => p.featured);
const archive = portfolioData.filter((p) => !p.featured);
const [lead, ...rest] = featured;

/** Title link that stretches over the whole card, so the image and text are all clickable. */
const stretchLink = "after:absolute after:inset-0 after:content-['']";

function ProjectLinks({
  project,
  onGallery,
}: {
  project: Portfolio;
  onGallery: () => void;
}) {
  const linkClass =
    "inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--accent)]";
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.projectUrl && (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          Live demo
          <ExternalLink
            size={14}
            className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <Code2 size={14} aria-hidden="true" /> Source
        </a>
      )}
      {project.projectGallery && project.projectGallery.length > 0 && (
        <button type="button" onClick={onGallery} className={linkClass}>
          <ImageIcon size={14} aria-hidden="true" /> Gallery ({project.projectGallery.length})
        </button>
      )}
    </div>
  );
}

function Cover({
  project,
  ratio,
  sizes,
  priority = false,
}: {
  project: Portfolio;
  ratio: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!project.imageUrl) return null;
  return (
    <div
      className={`relative ${ratio} overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]`}
    >
      <Image
        src={project.imageUrl}
        alt={project.title}
        fill
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {project.projectUrl && (
        <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-neutral-900 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Visit live site <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

export function WorkGrid() {
  const [gallery, setGallery] = useState<Portfolio | null>(null);

  return (
    <>
      {/* Lead project — full width */}
      {lead && (
        <Reveal>
          <article className="group relative rounded-2xl focus-within:outline focus-within:outline-2 focus-within:outline-offset-8 focus-within:outline-[var(--accent)]">
            <Cover
              project={lead}
              ratio="aspect-[16/10] sm:aspect-[16/9]"
              sizes="(min-width: 1024px) 960px, 100vw"
              priority
            />
            <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                  Featured project
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-[var(--foreground)] sm:text-3xl">
                  {lead.projectUrl ? (
                    <a
                      href={lead.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-start gap-2 transition-colors hover:text-[var(--accent)] ${stretchLink}`}
                    >
                      {lead.title}
                      <ArrowUpRight size={22} className="mt-1.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    lead.title
                  )}
                </h3>
                {lead.technologies && lead.technologies.length > 0 && (
                  <p className="mt-3 font-mono text-xs leading-relaxed text-[var(--foreground-tertiary)]">
                    {lead.technologies.join(" · ")}
                  </p>
                )}
                <div className="mt-4">
                  <ProjectLinks project={lead} onGallery={() => setGallery(lead)} />
                </div>
              </div>
              <p className="text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
                {lead.description}
              </p>
            </div>
          </article>
        </Reveal>
      )}

      {/* Remaining featured projects */}
      {rest.length > 0 && (
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <article className="group relative flex h-full flex-col rounded-2xl transition-transform duration-300 hover:-translate-y-1 focus-within:outline focus-within:outline-2 focus-within:outline-offset-8 focus-within:outline-[var(--accent)]">
                <Cover
                  project={project}
                  ratio="aspect-[16/10]"
                  sizes="(min-width: 640px) 50vw, 100vw"
                  priority={i === 0}
                />
                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[var(--foreground)]">
                  {project.projectUrl ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-start gap-1.5 transition-colors hover:text-[var(--accent)] ${stretchLink}`}
                    >
                      {project.title}
                      <ArrowUpRight size={18} className="mt-1 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--foreground-secondary)]">
                  {project.description}
                </p>
                {project.technologies && project.technologies.length > 0 && (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--foreground-tertiary)]">
                    {project.technologies.join(" · ")}
                  </p>
                )}
                <div className="mt-4">
                  <ProjectLinks project={project} onGallery={() => setGallery(project)} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* Archive */}
      {archive.length > 0 && (
        <div className="mt-20">
          <Reveal>
            <h3 className="font-serif text-xl font-semibold text-[var(--foreground)]">
              More projects
            </h3>
            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Earlier work, client systems, and internal tools.
            </p>
          </Reveal>
          <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {archive.map((project, i) => (
              <Reveal as="li" key={project.title} delay={i * 0.04}>
                <div className="group relative -mx-4 grid gap-4 rounded-xl px-4 py-5 transition-colors duration-200 hover:bg-[var(--surface-muted)] focus-within:outline focus-within:outline-2 focus-within:outline-[var(--accent)] sm:grid-cols-[72px_minmax(0,1fr)_auto] sm:items-start sm:gap-5">
                  {project.imageUrl && (
                    <div className="relative hidden h-[72px] w-[72px] shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:block">
                      <Image
                        src={project.imageUrl}
                        alt=""
                        fill
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        sizes="72px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h4 className="text-base font-semibold text-[var(--foreground)]">
                      {project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)] ${stretchLink}`}
                        >
                          {project.title}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        project.title
                      )}
                    </h4>
                    <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[var(--foreground-secondary)]">
                      {project.description}
                    </p>
                    {project.technologies && project.technologies.length > 0 && (
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--foreground-tertiary)]">
                        {project.technologies.join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="sm:pt-1">
                    <ProjectLinks project={project} onGallery={() => setGallery(project)} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      )}

      <AnimatePresence>
        {gallery?.projectGallery && (
          <GalleryModal
            images={gallery.projectGallery}
            onClose={() => setGallery(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
