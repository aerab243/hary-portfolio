export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'community' | 'design' | 'campaign';
  tags: string[];
  image: string;
  description: string;
  client: string;
  year: string;
  results?: string[];
  content: string;
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'agent-pige-dcdm',
    title: 'Agent PIGE - DCDM Maurice',
    category: 'campaign',
    tags: ['Recherche', 'Analyse', 'Classification'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format',
    description: 'Mission de veille et collecte d\'articles pour le compte de DCDM Maurice.',
    client: 'DCDM Maurice',
    year: '2024-2025',
    results: ['+500 articles collectés', 'Classification précise', 'Rapports détaillés'],
    content: `En tant qu'Agent Pige pour DCDM Maurice, j'effectue une veille stratégique et collecte des articles sur des sites web prédéfinis.
    Je classe les informations selon des critères définis (secteur, client, pertinence) et analyse chaque contenu pour sa valeur ajoutée.`,
  },
  {
    id: '2',
    slug: 'teleoperatrice-groupe-externalisation',
    title: 'Téléopératrice Tchat',
    category: 'community',
    tags: ['Client', 'Tchat', 'Temps réel'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format',
    description: 'Gestion des échanges clients par tchat en temps réel pour Groupe-externalisation.',
    client: 'Groupe-externalisation',
    year: '2024',
    results: ['98% satisfaction', 'Réponses < 2min', '300+ conversations/jour'],
    content: `Gestion des échanges clients par tchat en temps réel pour Groupe-externalisation.
    Accompagnement client, résolution de problématiques et maintien d'un service de qualité.`,
  },
  {
    id: '3',
    slug: 'redaction-contenu-marketing',
    title: 'Rédaction Contenu Marketing',
    category: 'design',
    tags: ['Rédaction', 'Contenu', 'Web'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format',
    description: 'Création de contenu rédactionnel pour différents supports digitaux.',
    client: 'Clients Divers',
    year: '2024',
    results: ['20+ articles', '+15k lectures'],
    content: `Rédaction de contenu web optimisé pour le SEO et les réseaux sociaux.
    Adaptation du ton et du style selon les marques et les audiences ciblées.`,
  },
  {
    id: '4',
    slug: 'organisation-donnees',
    title: 'Organisation & Classification',
    category: 'campaign',
    tags: ['Organisation', 'Données', 'Analyse'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format',
    description: 'Structuration et organisation de bases de données pour analyse stratégique.',
    client: 'DCDM Maurice',
    year: '2024-2025',
    results: ['Base de données structurée', 'Rapports hebdos', 'Suivi performant'],
    content: `Organisation rigoureuse des données collectées selon des critères définis.
    Création de rapports structurés et de suivi pour faciliter l'analyse et la prise de décision.`,
  },
];
