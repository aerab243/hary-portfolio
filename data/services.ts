export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export const services: Service[] = [
  {
    id: 'community-management',
    title: 'Community Management',
    description: 'Je gère et anime vos communautés en ligne avec une approche structurée et organisée pour maximiser l\'engagement.',
    features: [
      'Gestion des échanges en temps réel',
      'Rédaction de contenu engageant',
      'Modération et service client',
      'Veille stratégique',
      'Reporting et analyse',
    ],
    icon: 'Users',
  },
  {
    id: 'collecte-analyse',
    title: 'Collecte & Analyse de Données',
    description: 'Je effectue des recherches et collectes de données pertinentes pour alimenter vos projets avec des informations de qualité.',
    features: [
      'Recherche et collecte d\'articles',
      'Classification selon critères définis',
      'Analyse de pertinence',
      'Sélection stratégique',
      'Organisation des données',
    ],
    icon: 'MagnifyingGlass',
  },
  {
    id: 'redaction',
    title: 'Rédaction & Contenu',
    description: 'Je crée du contenu écrit de qualité, adapté à différents supports et objectifs de communication.',
    features: [
      'Rédaction web et réseaux sociaux',
      'Contenu éditorial',
      'Adaptation de ton et style',
      'Correction et relecture',
      'Bureautique avancée',
    ],
    icon: 'PaintBrush',
  },
  {
    id: 'assistance',
    title: 'Assistance & Organisation',
    description: 'Je propose mes services pour organiser, planifier et assurer le bon fonctionnement de vos opérations digitales.',
    features: [
      'Organisation de données',
      'Planification de contenu',
      'Suivi de projets',
      'Coordination de tâches',
      'Support administratif',
    ],
    icon: 'Rocket',
  },
];
