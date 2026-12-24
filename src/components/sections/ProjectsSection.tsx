"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion-primitives";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const openProject = (project: ProjectItem) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  const featured = t.projects.items.find((item) => item.featured);
  const secondary = t.projects.items.filter((item) => !item.featured);
  const activeGallery = activeProject?.details.gallery;
  const activeSlide = activeGallery?.[galleryIndex] ?? null;

  return (
    <section
      id="karya"
      className="scroll-mt-20 border-b border-border py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {t.projects.heading}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-fg-muted">
            {t.projects.subheading}
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-6">
          {/* Featured Project: full-width split */}
          {featured ? (
            <Reveal delay={0.05}>
              <article className="theme-surface grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-surface transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5 lg:grid-cols-12">
                <div className="relative bg-surface-muted lg:col-span-7">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={featured.width}
                    height={featured.height}
                    loading="lazy"
                    className="aspect-[16/10] h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-5 lg:p-8">
                  <div>
                    <Badge variant="accent">{featured.category}</Badge>
                    <h3 className="mt-3 text-xl font-bold text-fg leading-snug sm:text-2xl">
                      {featured.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                      {featured.summary}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {featured.tags.map((tag) => (
                        <li key={tag}>
                          <span className="inline-block rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-fg-muted">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => openProject(featured)}
                    >
                      {t.projects.readCaseStudy}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Secondary Projects: 2-column grid */}
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondary.map((project) => (
              <StaggerItem key={project.id}>
                <article className="theme-surface flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5">
                  <div className="bg-surface-muted">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div>
                      <Badge variant="teal">{project.category}</Badge>
                      <h3 className="mt-3 text-lg font-bold text-fg leading-snug sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                        {project.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <span className="inline-block rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-fg-muted">
                              {tag}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => openProject(project)}
                      >
                        {t.projects.readCaseStudy}
                      </Button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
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
                      "rounded-md object-cover",
                      activeSlide.isPortrait
                        ? "max-h-[340px] w-auto"
                        : "aspect-[16/10] w-full",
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
                            ? "border-accent bg-accent text-accent-fg"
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
                  className="aspect-[16/10] w-full object-cover"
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

            {/* Operational Impact BEFORE Tech Stack (aligned with /grill-me Q4) */}
            <section className="rounded-lg border border-border bg-surface-muted p-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-fg">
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
    </section>
  );
}
