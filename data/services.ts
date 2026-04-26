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
    description: 'Je construis et anime des communautés engageantes qui deviennent de véritables ambassadeurs de votre marque.',
    features: [
      'Stratégie de contenu éditorial',
      'Planning et rédaction',
      'Modération et engagement',
      'Veille et analyse',
      'Gestion de crise',
    ],
    icon: 'Users',
  },
  {
    id: 'design-social',
    title: 'Design Social',
    description: 'Je crée des visuels qui arrêtent le scroll et renforcent votre identité de marque sur chaque plateforme.',
    features: [
      'Charte graphique',
      'Templates pour réseaux sociaux',
      'Posts et stories',
      'Reels et vidéos',
      'Contenu motion design',
    ],
    icon: 'PaintBrush',
  },
  {
    id: 'campagnes',
    title: 'Campagnes Intégrées',
    description: 'Je combine CM et Design pour des campagnes cohérentes et à fort impact.',
    features: [
      'Stratégie cross-plateforme',
      'Coordination influencer',
      'Création de contenu',
      'Community management',
      'Reporting et optimisation',
    ],
    icon: 'Rocket',
  },
  {
    id: 'consultation',
    title: 'Consultation & Audit',
    description: 'J\'analyse votre présence actuelle et vous donne une roadmap claire pour progresser.',
    features: [
      'Audit de présence sociale',
      'Benchmark concurrentiel',
      'Recommandations stratégiques',
      'Formation d\'équipe',
      'Workshops créatifs',
    ],
    icon: 'MagnifyingGlass',
  },
];
