"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { InteractiveOrb } from "@/components/immersive/interactive-orb";
import { featuredProjects } from "@/config/projects";

const nav = [["Projets", "#work"], ["À propos", "#about"], ["Contact", "#contact"]];
const colors = ["project-mint", "project-violet", "project-orange"];

export default function IndexPage() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => { const max = document.documentElement.scrollHeight - innerHeight; setProgress(max ? scrollY / max : 0); };
    update(); addEventListener("scroll", update, { passive: true }); return () => removeEventListener("scroll", update);
  }, []);
  return <main className="immersive-site">
    <div className="scroll-meter" style={{ transform: `scaleX(${progress})` }} />
    <header className="immersive-header"><Link className="monogram" href="/">MC<span>©</span></Link><button className="role-pill" type="button">Développeur créatif <i /></button><nav aria-label="Navigation principale">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></header>
    <section className="immersive-hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Portfolio · Abidjan, Côte d’Ivoire <span>2026</span></p><h1 id="hero-title">Je construis<br /><em>des expériences</em><br />qui restent.</h1><p className="hero-intro">Mory Coulibaly est un développeur full-stack qui transforme des idées ambitieuses en produits web rapides, utiles et vivants.</p><a className="round-link" href="#work"><span>Découvrir<br />mon travail</span><b>↘</b></a></div><div className="orb-stage"><InteractiveOrb /><div className="orb-caption">REAL-TIME<br />DIGITAL MATTER</div></div><div className="hero-footer"><span>Scroll to explore</span><span className="scroll-line" /><span>01 / 04</span></div></section>
    <section className="statement-section" id="about"><p className="section-index">01 — À PROPOS</p><div className="statement-grid"><h2>Le code peut<br /><em>avoir une âme.</em></h2><div><p>Je conçois des interfaces et des applications où la technique s’efface derrière une expérience simple, expressive et mémorable.</p><p className="muted">Du premier wireframe à la mise en production, je travaille à la croisée du design, du produit et de l’ingénierie.</p><a className="text-link" href="/about">En savoir plus <span>↗</span></a></div></div></section>
    <section className="work-section" id="work"><div className="section-heading"><p className="section-index">02 — SÉLECTION</p><h2>Projets <em>récents</em></h2><p>Des produits pensés pour être utilisés,<br />des détails pensés pour être ressentis.</p></div><div className="project-list">{featuredProjects.map((project, index) => <Link className={`immersive-project ${colors[index % colors.length]}`} href={`/projects/${project.id}`} key={project.id}><div className="project-art"><div className="art-shape" /><span>{String(index + 1).padStart(2, "0")}</span></div><div className="project-meta"><div><h3>{project.companyName}</h3><p>{project.shortDescription}</p></div><div className="project-tags">{project.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div><b className="project-arrow">↗</b></div></Link>)}</div><Link className="text-link all-projects" href="/projects">Voir tous les projets <span>↗</span></Link></section>
    <section className="contact-section" id="contact"><p className="section-index">03 — CONTACT</p><h2>Une idée en tête ?<br /><a href="mailto:mory.coulibaly@epitech.eu"><em>Faisons-la exister.</em> ↗</a></h2><div className="contact-bottom"><p>Disponible pour un stage, une alternance<br />ou un projet qui sort du cadre.</p><div><a href="mailto:mory.coulibaly@epitech.eu">mory.coulibaly@epitech.eu</a><a href="https://github.com/morycoulibaly" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/fanzegue-mory-coulibaly" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></section>
    <footer className="immersive-footer"><span>© Mory Coulibaly — 2026</span><span>Fait avec curiosité et beaucoup de café</span><a href="#top">Retour en haut ↑</a></footer>
  </main>;
}
