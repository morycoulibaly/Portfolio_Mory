"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import ProjectCard from "@/components/projects/project-card";
import SkillsCard from "@/components/skills/skills-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { featuredProjects } from "@/config/projects";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { featuredSkills } from "@/config/skills";
import { cn } from "@/lib/utils";
import profileImg from "@/public/profile-img.jpg";

// ── Typewriter hook ──────────────────────────────────────────────────────────
const PHRASES = [
  "Développeur Full-Stack 💻",
  "Créateur d'APIs REST 🔌",
  "Développeur Mobile 📱",
  "Étudiant We.Code · Epitech 🎓",
];

function useTypewriter(phrases: string[], speed = 90, deleteSpeed = 55, pauseMs = 1800) {
  const [text, setText] = useState("");
  const [pi, setPi] = useState(0);
  const [ci, setCi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[pi];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, ci + 1));
        if (ci + 1 === current.length) {
          setTimeout(() => setDeleting(true), pauseMs);
          return;
        }
        setCi((c) => c + 1);
      } else {
        setText(current.slice(0, ci - 1));
        if (ci - 1 === 0) {
          setDeleting(false);
          setPi((p) => (p + 1) % phrases.length);
          setCi(0);
          return;
        }
        setCi((c) => c - 1);
      }
    }, deleting ? deleteSpeed : speed);
    return () => clearTimeout(timeout);
  }, [ci, deleting, pi, phrases, speed, deleteSpeed, pauseMs]);

  return text;
}

// ── Structured data (JSON-LD) ─────────────────────────────────────────────
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.authorName,
  url: siteConfig.url,
  image: siteConfig.ogImage,
  jobTitle: "Développeur Fullstack Junior",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  knowsAbout: [
    "HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue.js",
    "React Native", "Laravel", "NestJS", "Flask", "MySQL", "Git", "GitHub",
  ],
  sameAs: [
    siteConfig.links.github,
    "https://www.linkedin.com/in/fanzegue-mory-coulibaly",
  ],
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Portfolio Mory Coulibaly",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Person", name: siteConfig.authorName, url: siteConfig.url },
};

// ── Page ──────────────────────────────────────────────────────────────────
export default function IndexPage() {
  const typed = useTypewriter(PHRASES);

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-software"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* ── HERO ── */}
      <section className="space-y-6 pb-8 pt-6 mb-0 md:pb-12 md:py-20 lg:py-32 min-h-screen flex items-center">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center -mt-20">

          {/* Badge disponible */}
          <AnimatedText delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Disponible pour un stage · Abidjan, CI
            </span>
          </AnimatedText>

          <Image
            src={profileImg}
            height={100}
            width={100}
            sizes="100vw"
            className="aspect-square bg-primary rounded-full mb-0 md:mb-2 w-[60%] max-w-[16rem] border-8 border-primary object-cover"
            alt="Mory Coulibaly - Développeur Fullstack Junior à Abidjan"
            priority
          />

          <AnimatedText
            as="h1"
            delay={0.2}
            className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Mory Coulibaly
          </AnimatedText>

          {/* Typewriter */}
          <AnimatedText delay={0.3}>
            <p className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl text-primary min-h-[2rem]">
              {typed}
              <span className="animate-pulse">|</span>
            </p>
          </AnimatedText>

          <div className="mt-2 max-w-[42rem] text-center">
            <p className="leading-normal text-muted-foreground text-sm sm:text-base">
              Créer <strong>des applications web et mobiles</strong> grâce à des outils modernes et aux meilleures pratiques pour offrir une exceptionnelle expérience utilisateur.
            </p>
          </div>

          <div className="flex flex-col mt-8 items-center justify-center sm:flex-row sm:space-x-4 gap-3">
            <AnimatedText delay={0.6}>
              <Link
                href={"/resume"}
                target="_blank"
                className={cn(buttonVariants({ size: "lg" }))}
                aria-label="Voir le CV"
              >
                <Icons.post className="w-4 h-4 mr-2" /> Mon CV
              </Link>
            </AnimatedText>
            <AnimatedText delay={0.75}>
              <Link
                href={"/projects"}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="Voir les projets"
              >
                <Icons.chevronRight className="w-4 h-4 mr-2" /> Mes projets
              </Link>
            </AnimatedText>
            <AnimatedText delay={0.9}>
              <Link
                href={"/contact"}
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="Contacter Mory Coulibaly"
              >
                <Icons.contact className="w-4 h-4 mr-2" /> Contact
              </Link>
            </AnimatedText>
          </div>

          <AnimatedText delay={1.2}>
            <Icons.chevronDown className="h-6 w-6 mt-10" />
          </AnimatedText>
        </div>
      </section>

      {/* ── À PROPOS ── */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="about"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            À Propos
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            Développeur Full-Stack passionné, je conçois et développe des applications web complètes, de l'interface utilisateur jusqu'à la logique métier et la gestion des données. J'accorde une attention particulière à la performance, à l'expérience utilisateur et à la qualité du code afin de créer des solutions fiables, évolutives et intuitives.
          </AnimatedText>
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/about">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> En savoir plus
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* ── PROJETS ── */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="projects"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.projects.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.projects.description}
          </AnimatedText>
        </div>
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full items-stretch">
            {featuredProjects.map((exp, index) => (
              <AnimatedSection
                key={exp.id}
                delay={0.1 * (index + 1)}
                direction="up"
                className="h-full w-full min-w-0"
              >
                <ProjectCard project={exp} />
              </AnimatedSection>
            ))}
          </div>
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/projects">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> Voir tous les projets
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* ── COMPÉTENCES ── */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="skills"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.skills.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.skills.description}
          </AnimatedText>
        </div>
        <SkillsCard skills={featuredSkills} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/skills">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> Voir toutes mes compétences
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* ── CONTACT CTA ── */}
      <AnimatedSection
        direction="up"
        className="container py-16 my-14"
        id="contact-cta"
      >
        <div className="mx-auto max-w-[48rem] rounded-2xl border border-border bg-muted p-10 text-center space-y-6">
          <AnimatedText as="h2" className="font-heading text-3xl sm:text-4xl md:text-5xl">
            Travaillons ensemble
          </AnimatedText>
          <AnimatedText as="p" delay={0.15} className="text-muted-foreground sm:text-lg leading-relaxed">
            Une idée, un projet ou une opportunité de stage ? Je suis disponible et prêt à relever de nouveaux défis. N'hésitez pas à me contacter.
          </AnimatedText>
          <AnimatedText delay={0.3} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }))}
              aria-label="Me contacter"
            >
              <Icons.contact className="w-4 h-4 mr-2" /> Me contacter
            </Link>
            <a
              href="mailto:mory.coulibaly@epitech.eu"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              aria-label="Envoyer un email"
            >
              <Icons.gmail className="w-4 h-4 mr-2" /> mory.coulibaly@epitech.eu
            </a>
          </AnimatedText>
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
