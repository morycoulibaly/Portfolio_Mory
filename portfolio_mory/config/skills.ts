import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "HTML 5",
    description: "Structure de pages web accessibles, propres et sémantiques.",
    rating: 5,
    icon: Icons.html5,
  },
  {
    name: "CSS 3",
    description:
      "Interfaces responsives, mises en page modernes et intégration UI.",
    rating: 5,
    icon: Icons.css3,
  },
  {
    name: "Javascript",
    description:
      "Logique frontend, manipulation du DOM, appels API et interactions dynamiques.",
    rating: 5,
    icon: Icons.javascript,
  },
  {
    name: "Vue.js",
    description:
      "Développement d'interfaces progressives, réactives et maintenables avec Vue 3.",
    rating: 5,
    icon: Icons.vuejs,
  },
  {
    name: "Typescript",
    description:
      "Développement plus robuste avec typage statique et composants maintenables.",
    rating: 4,
    icon: Icons.typescript,
  },
  {
    name: "React",
    description:
      "Création d'interfaces dynamiques avec composants, hooks et état local.",
    rating: 4,
    icon: Icons.react,
  },
  {
    name: "Next.js",
    description:
      "Applications React full-stack avec SSR, routing et optimisation des performances.",
    rating: 4,
    icon: Icons.nextjs,
  },
  {
    name: "Tailwind CSS",
    description:
      "Interfaces modernes et responsives avec un workflow utility-first rapide.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "Laravel",
    description:
      "Applications web PHP, APIs REST, authentification et architecture MVC.",
    rating: 4,
    icon: Icons.laravel,
  },
  {
    name: "Nest.js",
    description:
      "APIs backend modulaires avec TypeScript, services, guards et controllers.",
    rating: 4,
    icon: Icons.nestjs,
  },
  {
    name: "Flask",
    description:
      "APIs Python légères, routes REST et intégration avec bases de données.",
    rating: 3,
    icon: Icons.flask,
  },
  {
    name: "React Native",
    description: "Applications mobiles cross-platform Android et iOS avec React.",
    rating: 3,
    icon: Icons.react,
  },
  {
    name: "MySQL",
    description:
      "Modélisation relationnelle, requêtes SQL et gestion de données applicatives.",
    rating: 4,
    icon: Icons.mysql,
  },
  {
    name: "Git",
    description:
      "Versioning, branches, pull requests et collaboration efficace sur GitHub.",
    rating: 4,
    icon: Icons.gitBranch,
  },
  {
    name: "Prisma",
    description:
      "ORM TypeScript moderne pour des requêtes sûres et une modélisation de données claire.",
    rating: 3,
    icon: Icons.prisma,
  },
  {
    name: "Firebase",
    description:
      "Base de données temps réel, authentification et hébergement cloud avec Firebase.",
    rating: 3,
    icon: Icons.firebase,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
