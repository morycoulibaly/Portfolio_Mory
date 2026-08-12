import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "post-it",
    companyName: "Post-it",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Application web de gestion de notes interactives permettant la création, modification et suppression de notes en temps réel.",
    websiteLink: "https://post-it-xi.vercel.app",
    githubLink: "https://github.com/morycoulibaly/Post-it",
    techStack: ["Next.js", "Typescript", "Tailwind CSS", "Firebase"],
    startDate: new Date("2025-04"),
    endDate: new Date("2025-04"),
    companyLogoImg: "/projects/portfolio/project-placeholders/post-it-logo.svg",
    pagesInfoArr: [
      {
        title: "Notes en un coup d'œil",
        description:
          "Tableau de bord interactif offrant un aperçu des notes et des actions rapides.",
        imgArr: ["/projects/portfolio/add_post-it.png"],
      },
      {
        title: "Édition et organisation",
        description:
          "Création, modification et suppression de notes avec synchronisation instantanée via Firebase.",
        imgArr: ["/projects/portfolio/cart_post-it.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Post-it est une application web de gestion de notes interactive, conçue pour suivre idées et tâches en temps réel grâce à Firebase Realtime Database.",
        "L'interface réactive et intuitive permet aux utilisateurs de créer, modifier et supprimer des notes instantanément, avec une synchronisation sans rechargement de page.",
      ],
      bullets: [
        "Création, modification et suppression de notes en temps réel (Firebase).",
        "Interface claire avec regroupement et recherche rapide des notes.",
        "Authentification utilisateur et persistance des données.",
        "Design responsive adapté mobile et desktop.",
      ],
    },
  },
  {
    id: "dashboard",
    companyName: "Dashboard",
    type: "Personal",
    category: ["Frontend", "Web Dev", "UI/UX"],
    shortDescription:
      "Dashboard analytique moderne permettant la visualisation de données avec graphiques interactifs et authentification.",
    websiteLink: "https://dashboard-two-delta-46.vercel.app",
    githubLink: "https://github.com/morycoulibaly/dashboard",
    techStack: ["React", "Nest.js", "CSS 3"],
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-05-01"),
    companyLogoImg: "/projects/portfolio/dashboard.png",
    pagesInfoArr: [
      {
        title: "Vue d'ensemble",
        description:
          "Page d'aperçu du dashboard avec KPI, graphiques et tableaux de données interactifs.",
        imgArr: ["/projects/portfolio/dashboard.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Dashboard analytique React conçu pour la visualisation claire et efficace de données métier via des graphiques et indicateurs clés.",
        "Le projet intègre un système d'authentification, des filtres dynamiques et une interface épurée construite sans dépendance à un framework CSS tiers.",
      ],
      bullets: [
        "Graphiques interactifs et tableaux de bord avec indicateurs KPI.",
        "Système d'authentification et gestion des accès.",
        "Filtres et tri dynamique des données.",
        "Interface responsive construite avec React et CSS pur.",
      ],
    },
  },
  {
    id: "yowl",
    companyName: "YOWL",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Réseau social Full-Stack permettant les interactions entre utilisateurs : publications, profils et authentification via une architecture MVC moderne.",
    techStack: ["Next.js", "Nest.js", "Typescript", "Tailwind CSS"],
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-12-01"),
    companyLogoImg: "/projects/portfolio/project-placeholders/YOWL.svg",
    pagesInfoArr: [
      {
        title: "Fil d'actualité",
        description:
          "Interface principale avec publications, likes et interactions entre utilisateurs.",
        imgArr: ["/projects/portfolio/YOWL.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "YOWL est un réseau social Full-Stack développé avec Next.js côté frontend et NestJS côté backend, permettant aux utilisateurs de publier du contenu, interagir et gérer leur profil.",
        "Le projet suit une architecture MVC stricte avec séparation frontend/backend, authentification JWT et gestion des relations entre utilisateurs.",
      ],
      bullets: [
        "Authentification JWT, gestion des sessions et des profils.",
        "Système de publications, likes et interactions en temps réel.",
        "Architecture MVC avec API REST NestJS et interface Next.js.",
        "Base de données relationnelle avec ORM pour la gestion des entités.",
      ],
    },
  },
  {
    id: "rotten-tomatoes",
    companyName: "Rotten Tomatoes",
    type: "Personal",
    category: ["Frontend", "Full Stack"],
    shortDescription:
      "Plateforme de découverte de films intégrant l'API TMDB avec authentification sécurisée, recherche avancée et gestion des favoris.",
    techStack: ["Next.js", "Typescript", "Tailwind CSS", "Prisma"],
    startDate: new Date("2024-09-01"),
    endDate: new Date("2025-01-01"),
    companyLogoImg: "/projects/portfolio/project-placeholders/rotten_logo.svg",
    pagesInfoArr: [
      {
        title: "Catalogue films",
        description:
          "Recherche, filtres et fiches détaillées utilisant l'API TMDB en temps réel.",
        imgArr: ["/projects/portfolio/Rotten_tomatoes.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Plateforme de découverte de films construite avec Next.js et TypeScript, intégrant l'API TMDB pour afficher films, séries et informations détaillées en temps réel.",
        "Le projet inclut un système d'authentification via NextAuth, une gestion des favoris persistée avec Prisma/SQLite et une interface inspirée des grandes plateformes de streaming.",
      ],
      bullets: [
        "Intégration complète de l'API TMDB : recherche, filtres, fiches détaillées.",
        "Authentification sécurisée avec NextAuth (Google, credentials).",
        "Gestion des favoris persistée avec Prisma ORM et SQLite.",
        "Interface responsive avec Tailwind CSS et animations fluides.",
      ],
    },
  },
  {
    id: "showtime",
    companyName: "Showtime",
    type: "Personal",
    category: ["Full Stack", "Backend", "Backend"],
    shortDescription:
      "Application de gestion et suivi en temps réel des cotisations d'une association, tontine ou collecte d'événement.",
    techStack: ["Nest.js", "Typescript", "Next.js", "CSS 3"],
    startDate: new Date("2026-08-07"),
    endDate: new Date("2026-06-11"),
    companyLogoImg: "",
    pagesInfoArr: [
      {
        title: "Recherche et réservation",
        description:
          "Listing d'événements, sélection de places et workflow de réservation complet.",
        imgArr: ["/projects/portfolio/img2"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Showtime est une application de réservation de tickets pour événements, développée avec NestJS au backend et Next.js au frontend, mettant l'accent sur la robustesse de l'architecture.",
        "Le système gère les sessions d'événements, l'inventaire de places disponibles et les réservations utilisateurs avec une API REST modulaire et typée.",
      ],
      bullets: [
        "Gestion des événements : création, sessions et inventaire de places.",
        "Workflow de réservation complet avec confirmation et suivi.",
        "API REST modulaire avec NestJS, TypeScript et validation des données.",
        "Interface utilisateur Next.js connectée à l'API via des services typés.",
      ],
    },
  },
  {
    id: "cotappli",
    companyName: "COT'APPLI",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Application de gestion de cotisations transparente pour associations, tontines et collectes.",
    websiteLink: "https://cotappli-landing.vercel.app",
    techStack: ["Next.js", "Typescript", "Tailwind CSS", "Nest.js"],
    startDate: new Date("2025-08-07"),
    endDate: new Date("2025-08-10"),
    companyLogoImg: "/projects/portfolio/logo.png",
    pagesInfoArr: [
      {
        title: "Tableau de bord des cotisations",
        description:
          "Vue d'ensemble des collectes et contributions avec filtres et historique.",
        imgArr: [
          "/projects/portfolio/img1.png",
          "/projects/portfolio/img2.png",
          "/projects/portfolio/img3.png",
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "COT'APPLI facilite la gestion des cotisations en offrant un suivi transparent des contributions, échéances et bénéficiaires.",
        "Conçue pour les associations et tontines, l'application permet de créer des collectes, suivre les paiements et générer des rapports.",
      ],
      bullets: [
        "Suivi des cotisations et des membres.",
        "Interface responsive et sécurisée.",
      ],
    },
  },
];

export const featuredProjects = (() => {
  const cot = Projects.find((p) => p.id === "cotappli");
  const others = Projects.filter((p) => p.id !== "cotappli").slice(0, 2);
  return cot ? [cot, ...others] : Projects.slice(0, 3);
})();
