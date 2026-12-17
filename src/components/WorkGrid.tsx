"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, ImageIcon } from "lucide-react";
import { portfolioData, type Portfolio } from "@/data/portfolio";
import { BLUR_DATA_URL } from "@/lib/constants";

const GalleryModal = dynamic(
  () => import("./GalleryModal").then((mod) => mod.GalleryModal),
  { ssr: false }
);

const featured = portfolioData.filter((p) => p.featured);
const archive = portfolioData.filter((p) => !p.featured);

function ProjectLinks({
  project,
  onGallery,
}: {
  project: Portfolio;
  onGallery: () => void;
}) {
  const linkClass =
    "inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--accent)]";
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.projectUrl && (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          Live demo <ExternalLink size={14} aria-hidden="true" />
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

export function WorkGrid() {
  const [gallery, setGallery] = useState<Portfolio | null>(null);

  return (
    <>
      {/* Selected work */}
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {featured.map((project) => (
          <article key={project.title} className="group flex flex-col">
            {project.imageUrl && (
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            )}
            <h3 className="font-serif text-xl font-semibold leading-snug text-[var(--foreground)]">
              {project.projectUrl ? (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 transition-colors hover:text-[var(--accent)]"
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
            <div className="mt-4 pt-0">
              <ProjectLinks project={project} onGallery={() => setGallery(project)} />
            </div>
          </article>
        ))}
      </div>

      {/* Archive */}
      {archive.length > 0 && (
        <div className="mt-20">
          <h3 className="font-serif text-xl font-semibold text-[var(--foreground)]">
            More projects
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Earlier work, client systems, and internal tools.
          </p>
          <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {archive.map((project) => (
              <li
                key={project.title}
                className="grid gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8"
              >
                <div className="min-w-0">
                  <h4 className="text-base font-semibold text-[var(--foreground)]">
                    {project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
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
              </li>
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
