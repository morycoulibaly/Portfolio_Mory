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
    id: "aurea",
    companyName: "AUREA",
    type: "Personal",
    category: ["Frontend", "Web Dev", "3D Modeling"],
    shortDescription:
      "Expérience immersive pour une maison d'accessoires de beauté et de haute fantaisie, pensée autour d'une collection hiver 2026.",
    websiteLink: "https://aurea-ochre.vercel.app/",
    techStack: ["Three.js", "WebGL"],
    startDate: new Date("2026-11"),
    endDate: new Date("2026-11"),
    companyLogoImg: "/projects/aurea-home.gif",
    pagesInfoArr: [
      {
        title: "Une collection mise en scène",
        description:
          "La page d'accueil présente les montres, bagues et chaînes dans une direction artistique dorée, avec une ouverture animée et une scène 3D interactive.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "AUREA est une expérience web conceptuelle qui imagine la vitrine numérique d'une maison d'accessoires de beauté et de haute fantaisie.",
        "Le projet explore la présentation d'une collection hiver 2026 à travers une interface éditoriale immersive, des animations d'ouverture et une mise en scène 3D pensée pour donner du relief à l'univers de la marque.",
      ],
      bullets: [
        "Direction artistique inspirée de l'ochre, du métal et de la haute fantaisie.",
        "Présentation de montres, bagues et chaînes dans une collection saisonnière.",
        "Expérience d'ouverture animée avec scène 3D et rendu WebGL.",
        "Navigation responsive adaptée aux écrans desktop et mobile.",
      ],
    },
  },
  {
    id: "post-it",
    companyName: "Post-it",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Application de prise de notes avec liste de publications, consultation détaillée et actions de modification et suppression.",
    websiteLink: "https://post-it-xi.vercel.app",
    githubLink: "https://github.com/morycoulibaly/Post-it",
    techStack: ["Next.js", "Typescript", "Tailwind CSS", "Firebase"],
    startDate: new Date("2025-04"),
    endDate: new Date("2025-04"),
    companyLogoImg: "/projects/post-it-home.gif",
    pagesInfoArr: [
      {
        title: "Notes en un coup d'œil",
        description:
          "Tableau de bord interactif offrant un aperçu des notes et des actions rapides.",
        imgArr: ["/projects/portfolio/add_post-it.svg"],
      },
      {
        title: "Édition et organisation",
        description:
          "Création, modification et suppression de notes avec synchronisation instantanée via Firebase.",
        imgArr: ["/projects/portfolio/cart_post-it.svg"],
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
        "Accès à la création d'une note depuis la navigation principale.",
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
      "Dashboard personnalisable pour suivre des widgets météo par ville et les gérer depuis un espace centralisé.",
    websiteLink: "https://dashboard-two-delta-46.vercel.app/dashboard",
    githubLink: "https://github.com/morycoulibaly/dashboard",
    techStack: ["React", "Nest.js", "CSS 3"],
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-05-01"),
    companyLogoImg: "/projects/dashboard-home.png",
    pagesInfoArr: [
      {
        title: "Vue d'ensemble",
        description:
          "Espace personnalisé avec ajout de widgets météo par ville, suivi du nombre de widgets actifs et suppression individuelle.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Dashboard web personnalisé qui rassemble des widgets météo pour différentes villes. L'espace affiche un accueil utilisateur et les données météo sous forme de cartes consultables.",
        "Le formulaire permet de choisir un type de widget, saisir une ville puis l'ajouter au tableau de bord. Chaque widget peut ensuite être supprimé individuellement.",
      ],
      bullets: [
        "Widgets météo configurés par ville.",
        "Ajout de widgets depuis un formulaire intégré.",
        "Compteur du nombre de widgets actifs et suppression des widgets.",
        "Interface React connectée à une API Nest.js (stack déclarée).",
      ],
    },
  },
  {
    id: "showtime",
    companyName: "Showtime",
    type: "Personal",
    category: ["Full Stack", "Backend"],
    shortDescription:
      "Application de billetterie pour découvrir des événements et réserver sa place en ligne.",
    websiteLink: "https://ticketer-ife6.onrender.com/",
    techStack: ["Nest.js", "Typescript", "Next.js", "CSS 3"],
    startDate: new Date("2026-08-07"),
    endDate: new Date("2026-06-11"),
    companyLogoImg: "/projects/showtime-home.gif",
    pagesInfoArr: [
      {
        title: "Recherche et réservation",
        description:
          "Listing d'événements, sélection de places et workflow de réservation complet.",
        imgArr: [],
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
      "Landing page de gestion de tontines et collectes : progression visible, versements et statut des membres en temps réel.",
    websiteLink: "https://cotappli-landing.vercel.app",
    techStack: ["Next.js", "Typescript", "Tailwind CSS", "Nest.js"],
    startDate: new Date("2025-08-07"),
    endDate: new Date("2025-08-10"),
    companyLogoImg: "/projects/cotappli-home.gif",
    pagesInfoArr: [
      {
        title: "Tableau de bord des cotisations",
        description:
          "L'aperçu public montre une collecte à 64 %, le montant atteint et le statut de versement de chaque membre.",
        imgArr: [
          "/projects/portfolio/img1.png",
          "/projects/portfolio/img2.png",
          "/projects/portfolio/img3.png",
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "COT'APPLI centralise les cotisations de tontines, associations et collectes. La landing page publique présente le suivi de la progression et des versements sans obliger les membres à créer un compte.",
        "L'organisateur crée un groupe, enregistre les versements puis partage un lien public. L'état des membres — à jour ou en attente — se met à jour au fil de la collecte.",
      ],
      bullets: [
        "Groupes et objectifs de collecte partageables par lien public.",
        "Enregistrement des montants, dates et modes de paiement.",
        "Progression de collecte et statut des membres visibles en temps réel.",
        "Connexion Google pour l'organisateur ; aucun compte requis pour les membres.",
      ],
    },
  },
];

// Show the most recently started projects first, matching the project listing.
export const featuredProjects = [...Projects]
  .sort((a, b) => b.startDate.getTime() - a.startDate.getTime())
  .slice(0, 3);
