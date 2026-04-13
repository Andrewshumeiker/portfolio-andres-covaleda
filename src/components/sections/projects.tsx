"use client";

import Image from "next/image";
import React from "react";

import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language-context";

const featuredProjects = projects.slice(0, 3);

const ProjectsSection = () => {
  const { t } = useLanguage();
  return (
    <SectionWrapper id="projects" className="mx-auto max-w-7xl md:h-[130vh]">
      <SectionHeader id="projects" title={t.projects.title} />
      <div className="grid grid-cols-1 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} repositoryLabel={t.projects.repository} viewRepositoryLabel={t.projects.viewRepository} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({
  project,
  repositoryLabel,
  viewRepositoryLabel,
}: {
  project: Project;
  repositoryLabel: string;
  viewRepositoryLabel: string;
}) => {
  return (
    <div className="flex items-center justify-center">
      <ResponsiveDialog>
        <ResponsiveDialogTrigger className="flex justify-center bg-transparent">
          <div
            className="relative h-auto w-[400px] overflow-hidden rounded-lg"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute left-0 top-0 h-full w-full transition-all hover:scale-[1.05]"
              src={project.src}
              alt={project.title}
              width={300}
              height={300}
            />
            <div className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full bg-gradient-to-t from-background via-background/85 to-transparent">
              <div className="flex h-full flex-col items-start justify-end p-6">
                <div className="text-left text-lg">{project.title}</div>
                <div className="w-fit rounded-lg bg-primary px-2 text-xs text-primary-foreground">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="gap-0 overflow-hidden p-0 md:!flex md:h-[85vh] md:max-w-4xl md:flex-col">
          <div className="shrink-0 border-b border-border bg-background/80 px-8 py-5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex items-center gap-4">
                <h4 className="truncate font-display text-xl font-bold tracking-tight text-foreground md:text-2xl">
                  {project.title}
                </h4>
                <span className="shrink-0 rounded-full border border-border px-3 py-0.5 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {project.category}
                </span>
              </div>
              <div className="shrink-0 flex items-center gap-4">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
                  >
                    {repositoryLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-8 py-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-10 flex flex-col gap-6 md:flex-row md:gap-10"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center gap-2 md:items-start">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      Frontend
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center gap-2 md:items-start">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              <div className="mb-10 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {project.content}
              </motion.div>

              {project.github && (
                <div className="mt-8">
                  <Link
                    href={project.github}
                    target="_blank"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                  >
                    {viewRepositoryLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              )}
            </div>
          </ScrollArea>
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default ProjectsSection;
