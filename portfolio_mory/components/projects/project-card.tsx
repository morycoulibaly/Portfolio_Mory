"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { ProjectInterface } from "@/config/projects";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 8}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 8}deg`);
    event.currentTarget.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
  };
  const resetPointer = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.article
      className="project-card-3d relative p-6 w-full bg-background border border-border rounded-lg h-full flex flex-col"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      initial={{ opacity: 0, y: 35, rotateX: 4 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: .65, ease: [.22, 1, .36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -9, scale: 1.015 }}
    >
      <div className="project-card-art relative w-full h-[200px] flex-shrink-0">
        <div className="project-card-orbit orbit-a" />
        <div className="project-card-orbit orbit-b" />
        <span className="project-card-index">{project.category[0]}</span>
        {project.companyLogoImg ? <Image
          className="project-card-image rounded-lg border border-border object-cover"
          src={project.companyLogoImg}
          alt={`${project.companyName} — aperçu du projet`}
          fill
        /> : <span className="project-card-fallback" aria-label={`Visuel ${project.companyName}`}>{project.companyName.slice(0, 2).toUpperCase()}</span>}
        <div className="project-card-glint" />
        <span className="project-card-corner" aria-hidden="true">↗</span>
      </div>
      <div className="pt-5 space-y-3 flex flex-col flex-grow">
        <h5 className="text-2xl font-bold tracking-tight text-foreground">
          {project.companyName}
        </h5>
        <p className="line-clamp-3 font-normal text-muted-foreground flex-grow">
          {project.shortDescription}
        </p>
        <div className="flex gap-2 flex-wrap">
          <ChipContainer textArr={project.category} />
        </div>
        <Link href={`/projects/${project.id}`} className="mt-auto">
          <Button variant={"default"} className="mt-2 w-full sm:w-auto">
            Voir le projet
            <Icons.chevronRight className="w-4 ml-1" />
          </Button>
        </Link>
      </div>
      <div className="absolute bottom-4 right-4 p-3 rounded-full bg-background border border-border hidden md:block">
        {project.type === "Personal" ? (
          <Icons.userFill className="h-4 w-4" />
        ) : (
          <Icons.work className="h-4 w-4" />
        )}
      </div>
    </motion.article>
  );
}
