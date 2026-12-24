"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Reveal } from "@/components/ui/motion-primitives";
import { Scroll3DCard } from "@/components/ui/scroll-3d-card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const openProject = (project: ProjectItem) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  const activeGallery = activeProject?.details.gallery;
  const activeSlide = activeGallery?.[galleryIndex] ?? null;

  return (
    <section id="karya" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-gold">
              02 / {lang === "id" ? "STUDI KASUS" : "CASE STUDIES"}
            </span>
            <span
              className="h-px w-12 bg-gradient-to-r from-amber-500/70 to-transparent"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-fg-muted">
            {t.projects.subheading}
          </p>
        </Reveal>

        {/* 3D Scroll-Driven Sticky Perspective Deck */}
        <div className="mt-10 flex flex-col gap-8 lg:gap-12 lg:pb-12">
          {t.projects.items.map((project, index) => (
            <Scroll3DCard
              key={project.id}
              index={index}
              total={t.projects.items.length}
            >
              <SpotlightCard
                beam={project.featured}
                className="group overflow-hidden shadow-sm dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]"
              >
                <article className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Unclipped 16:10 screenshot preview */}
                  <div className="relative flex items-center justify-center overflow-hidden border-b border-border bg-surface-muted lg:col-span-7 lg:border-b-0 lg:border-r dark:bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                      className="aspect-[16/10] h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Case Study Details */}
                  <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-5 lg:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <Badge variant={project.featured ? "accent" : "teal"}>
                          {project.category}
                        </Badge>
                        <span className="font-mono text-xs font-semibold text-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-xl font-bold text-fg leading-snug sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                        {project.summary}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <span className="inline-block rounded-md border border-border bg-surface-muted px-2.5 py-0.5 font-mono text-xs text-fg-muted dark:border-zinc-800">
                              {tag}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-border pt-5 dark:border-amber-500/20">
                      <Button
                        variant={project.featured ? "primary" : "outline"}
                        size="md"
                        onClick={() => openProject(project)}
                      >
                        {t.projects.readCaseStudy}
                      </Button>
                      <span className="font-mono text-xs text-fg-muted">
                        {project.details.gallery
                          ? `${project.details.gallery.length} ${lang === "id" ? "layar" : "screens"}`
                          : project.details.stack[0]}
                      </span>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </Scroll3DCard>
          ))}
        </div>
      </div>

      {/* Case Study Drawer */}
      <Drawer
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        titleId="case-study-drawer-title"
        title={activeProject?.title ?? ""}
        subtitle={activeProject?.category}
        closeLabel={t.projects.closeDrawer}
      >
        {activeProject ? (
          <div className="flex flex-col gap-6">
            {/* Multi-screen gallery for flagship project, single preview otherwise */}
            {activeGallery && activeSlide ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-center overflow-hidden rounded-lg border border-border bg-surface-muted p-2">
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    width={activeSlide.width}
                    height={activeSlide.height}
                    className={cn(
                      "rounded-md",
                      activeSlide.isPortrait
                        ? "max-h-[380px] w-auto object-contain"
                        : "aspect-[16/10] w-full object-contain",
                    )}
                  />
                </div>
                <fieldset
                  aria-label={t.projects.galleryLabel}
                  className="flex flex-wrap gap-2"
                >
                  {activeGallery.map((slide, idx) => {
                    const pressed = idx === galleryIndex;
                    return (
                      <button
                        key={slide.key}
                        type="button"
                        aria-pressed={pressed}
                        onClick={() => setGalleryIndex(idx)}
                        className={cn(
                          "min-h-10 rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                          pressed
                            ? "border-accent bg-accent text-accent-fg dark:border-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                            : "border-border bg-surface text-fg-muted hover:bg-surface-muted hover:text-fg",
                        )}
                      >
                        {slide.label}
                      </button>
                    );
                  })}
                </fieldset>
              </div>
            ) : (
              <div className="overflow-hidden rounded-lg border border-border bg-surface-muted">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  width={activeProject.width}
                  height={activeProject.height}
                  className="aspect-[16/10] w-full object-contain"
                />
              </div>
            )}

            <div className="rounded-lg border border-border bg-surface-muted px-3.5 py-2.5 text-xs text-fg-muted">
              {activeProject.details.demoNote}
            </div>

            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-accent-text">
                {t.projects.challengeLabel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted sm:text-base">
                {activeProject.details.challenge}
              </p>
            </section>

            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-accent-text">
                {t.projects.solutionLabel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted sm:text-base">
                {activeProject.details.solution}
              </p>
            </section>

            {/* Operational Impact BEFORE Tech Stack */}
            <section className="rounded-lg border border-border bg-surface-muted p-4 dark:border-amber-500/25">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-gold">
                {t.projects.outcomeLabel}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                {activeProject.details.outcome}
              </p>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-fg-muted list-disc pl-4">
                {activeProject.details.impactHighlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-accent-teal-text">
                {t.projects.stackLabel}
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.details.stack.map((tech) => (
                  <li key={tech}>
                    <span className="inline-block rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-fg">
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
      </Drawer>

      <div className="gold-hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}
