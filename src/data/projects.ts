import type { ComponentType } from "react";
import {
  BoardGame,
  ChatThread,
  Containers,
  Lotus,
  Magnifier,
  NearestNeighbors,
} from "../components/illustrations";

export type Project = {
  id: string;
  title: string;
  context: string;
  description: string[];
  stack: string[];
  Illustration: ComponentType;
  link?: { href: string; label: string };
};

export const FEATURED_PROJECT: Project = {
  id: "wraith",
  title: "Wraith",
  context: "Projet personnel",
  description: [
    "Une application de bureau pour gérer Docker sans terminal\u00a0: démarrer, arrêter et supprimer ses conteneurs depuis une interface native.",
    "Elle se met à jour toute seule, parle plusieurs langues et se pilote à distance grâce à un accès web sécurisé.",
  ],
  stack: ["Tauri", "Rust", "React", "TypeScript", "Tailwind CSS", "Docker"],
  Illustration: Containers,
  link: {
    href: "https://github.com/LouisBEDU/Wraith",
    label: "Voir le code sur GitHub",
  },
};

/** Projets en ligne, affichés sur deux colonnes. */
export const LIVE_PROJECTS: Project[] = [
  {
    id: "resalib",
    title: "Resalib",
    context: "En entreprise",
    description: [
      "La plateforme qui met en relation praticiens du bien-être et clients. J'y ajoute des fonctionnalités, je corrige des bugs et j'entretiens l'existant.",
    ],
    stack: [
      "JavaScript",
      "Sails.js",
      "Waterline",
      "AngularJS",
      "Vue.js",
      "PostgreSQL",
      "Docker",
    ],
    Illustration: Lotus,
    link: { href: "https://resalib.fr", label: "Visiter resalib.fr" },
  },
  {
    id: "ccheky",
    title: "C'Cheky",
    context: "Projet universitaire",
    description: [
      "Des clients publient une demande de service, des professionnels y répondent. Réalisé en équipe en 5\u00a0jours\u00a0; je me suis occupé du back-end\u00a0: API, logique métier et données.",
    ],
    stack: ["Spring Boot", "React", "Tailwind CSS", "PostgreSQL", "Docker"],
    Illustration: Magnifier,
    link: { href: "https://ccheky.fr/", label: "Visiter ccheky.fr" },
  },
];

/** Projets réalisés pendant le BUT, affichés sur trois colonnes. */
export const SCHOOL_PROJECTS: Project[] = [
  {
    id: "classigit",
    title: "ClassiGit",
    context: "Projet de BUT",
    description: [
      "On charge un jeu de données, on explore ses projections, et l'algorithme k\u2011NN classe les nouveaux points. On compare ensuite les résultats selon\u00a0k.",
    ],
    stack: ["Java"],
    Illustration: NearestNeighbors,
  },
  {
    id: "pedagopic",
    title: "Pédagopic",
    context: "Projet de BUT",
    description: [
      "Un jeu de plateau éducatif de 1 à 7\u00a0joueurs. On avance en répondant à des questions de plus en plus difficiles, niveau après niveau.",
    ],
    stack: ["Java"],
    Illustration: BoardGame,
  },
  {
    id: "campustalk",
    title: "CampusTalk",
    context: "Projet de BUT",
    description: [
      "Une messagerie à fils de discussion, avec comptes, réponses, likes et modération. Les messages disparaissent au bout de 24\u00a0heures.",
    ],
    stack: ["Java", "Tomcat"],
    Illustration: ChatThread,
  },
];

export const PROJECTS: Project[] = [
  FEATURED_PROJECT,
  ...LIVE_PROJECTS,
  ...SCHOOL_PROJECTS,
];
