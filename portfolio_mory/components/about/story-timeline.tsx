"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const chapters = [
  { year: "01", place: "Les premières lignes", title: "Le déclic", body: "Après le Baccalauréat, la curiosité pour l’informatique devient une envie de construire. Les premières bases en programmation ouvrent un terrain de jeu immense : comprendre, assembler, résoudre." },
  { year: "02", place: "PIGIER · Côte d’Ivoire", title: "Comprendre les fondations", body: "Programmation, architecture des ordinateurs, analyse des systèmes et conception numérique. Une première formation qui m’apprend à penser les problèmes avant de chercher la bonne solution." },
  { year: "03", place: "EPITECH · Wecode", title: "Apprendre en construisant", body: "Je rejoins le programme Wecode pour approfondir le développement Full-Stack. Les projets concrets deviennent mon meilleur cours : expérimenter, échouer vite, collaborer et livrer." },
  { year: "04", place: "Aujourd’hui · Abidjan", title: "Du produit à l’expérience", body: "Je développe des applications web avec React, Next.js, TypeScript et Node.js. Je cherche l’équilibre entre une base technique solide et des interfaces accessibles, performantes et agréables à utiliser." },
  { year: "05", place: "La suite", title: "Créer de l’impact", body: "Je veux continuer à progresser au contact d’équipes ambitieuses et contribuer à des produits utiles. Chaque projet est l’occasion d’apprendre quelque chose de neuf et de rendre le numérique un peu plus humain." },
];

export function StoryTimeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <section ref={ref} className="story-timeline" aria-label="Mon parcours">
    <div className="story-rail"><div className="story-rail-track" /><motion.div className="story-rail-progress" style={{ scaleY, transformOrigin: "top" }} /></div>
    {chapters.map((chapter, index) => <motion.article key={chapter.year} className="story-chapter" initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .38 }} transition={{ duration: .75, delay: .05, ease: [.22, 1, .36, 1] }}>
      <div className="story-marker">{chapter.year}</div><div className="story-copy"><p className="story-place">{chapter.place}</p><h2>{chapter.title}</h2><p>{chapter.body}</p></div><span className="story-watermark">{String(index + 1).padStart(2, "0")}</span>
    </motion.article>)}
  </section>;
}
