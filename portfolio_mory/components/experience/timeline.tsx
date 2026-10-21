"use client";

import Link from "next/link";
import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import { ExperienceInterface } from "@/config/experience";

// Helper function to extract year from date
const getYearFromDate = (date: Date): string => {
  return new Date(date).getFullYear().toString();
};

// Helper function to get duration text
const getDurationText = (
  startDate: Date,
  endDate: Date | "Present"
): string => {
  const startYear = getYearFromDate(startDate);
  const endYear =
    typeof endDate === "string" ? "Present" : getYearFromDate(endDate);
  return `${startYear} - ${endYear}`;
};

interface TimelineProps {
  experiences: ExperienceInterface[];
}

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  // Sort experiences by date (most recent first)
  const sortedExperiences = [...experiences].sort((a, b) => {
    const dateA = a.endDate === "Present" ? new Date() : a.endDate;
    const dateB = b.endDate === "Present" ? new Date() : b.endDate;
    return dateB.getTime() - dateA.getTime();
  });

  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start center", "end center"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return <div className="experience-timeline" ref={timelineRef} style={{ position: "relative" }}>
    <div className="experience-line"><div className="experience-line-track" /><motion.div className="experience-line-progress" style={{ scaleY: lineScale, transformOrigin: "top" }} /></div>
    {sortedExperiences.map((experience, index) => <motion.article key={experience.id} className="experience-entry" initial={{ opacity: 0, y: 55, rotateX: 5 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .75, delay: index * .08, ease: [.22, 1, .36, 1] }} whileHover={reduceMotion ? undefined : { rotateY: index % 2 ? -1.5 : 1.5, z: 14 }}>
      <div className="experience-node"><span>0{index + 1}</span></div>
      <div className="experience-card-3d">
        <div className="experience-card-top"><span className="experience-date">{getDurationText(experience.startDate, experience.endDate)}</span><span className="experience-index">CHAPTER 0{index + 1}</span></div>
        <div className="experience-card-main">
          <div className="experience-logo-orbit" aria-hidden="true"><div className="experience-logo-ring" /><span className="experience-logo">{String(index + 1).padStart(2, "0")}</span></div>
          <div className="experience-card-copy"><p className="experience-company">{experience.company} · {experience.location}</p><h2>{experience.position}</h2><p className="experience-description">{experience.description[0]}</p><div className="experience-skill-cloud">{experience.skills.slice(0, 5).map((skill, skillIndex) => <motion.span key={skill} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .18 + skillIndex * .07 }}>{skill}</motion.span>)}</div></div>
          <div className="experience-card-action"><Link href={`/experience/${experience.id}`} aria-label={`Découvrir ${experience.position}`}>↗</Link></div>
        </div>
        <div className="experience-card-bottom"><span>PARCOURS PROFESSIONNEL</span><Link href={`/experience/${experience.id}`}>Voir cette étape <Icons.chevronRight className="h-4 w-4" /></Link></div>
      </div>
    </motion.article>)}
  </div>;
};

export default Timeline;
