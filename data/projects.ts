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
    slug: 'campagne-lumière',
    title: 'Campagne "Lumière"',
    category: 'campaign',
    tags: ['Instagram', 'TikTok', 'Branding'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format',
    description: 'Campagne intégrée pour le lancement d\'une marque de bougies artisanales. Gestion de communauté + création visuelle.',
    client: 'La Fabrique de Lumière',
    year: '2024',
    results: ['+180% engagement', '+15k followers', '3M impressions'],
    content: `Une collaboration complète avec La Fabrique de Lumière pour leur lancement.
    J'ai géré toute la stratégie social media tout en créant les visuels de la campagne.
    L'objectif était de créer une ambiance chaleureuse et premium sur Instagram et TikTok.`,
  },
  {
    id: '2',
    slug: 'rebranding-urban',
    title: 'Rebranding Urban Fit',
    category: 'design',
    tags: ['Branding', 'Logo', 'Guidelines'],
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&auto=format',
    description: 'Refonte complète de l\'identité visuelle d\'une salle de sport premium.',
    client: 'Urban Fit Club',
    year: '2024',
    results: ['Nouvelle identité', '+40% reconnaissance'],
    content: `Repenser l'image d'Urban Fit Club pour attirer une clientèle plus premium.
    Nouveau logo, palette de couleurs, typographie et guidelines complètes pour tous les supports.`,
  },
  {
    id: '3',
    slug: 'community-biovesa',
    title: 'Community BioVesa',
    category: 'community',
    tags: ['Instagram', 'TikTok', 'Engagement'],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format',
    description: 'Gestion de communauté et stratégie de contenu pour une marque de produits bios.',
    client: 'BioVesa',
    year: '2023',
    results: ['+95% engagement', '12k nouveaux followers', '40% reach'],
    content: `Développement d'une stratégie de contenu axée sur l'éducation et le mode de vie sain.
    Création d'une communauté engagée autour des valeurs de BioVesa.`,
  },
  {
    id: '4',
    slug: 'social-content-nova',
    title: 'Social Content Nova',
    category: 'design',
    tags: ['Content Design', 'Templates', 'Social Media'],
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&auto=format',
    description: 'Création d\'une library de templates et contenus pour les réseaux sociaux.',
    client: 'Nova Tech',
    year: '2024',
    results: ['100+ templates', '4h gain hebdo'],
    content: `Design d'une bibliothèque complète de templates pour les posts, stories et reels.
    Interface Caneva-like pour faciliter la création de contenu.`,
  },
  {
    id: '5',
    slug: 'lancement-produit-elys',
    title: 'Lancement Produit Elys',
    category: 'campaign',
    tags: ['Influencer', 'Instagram', 'Launch'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format',
    description: 'Campagne de lancement pour une nouvelle gamme de parfums.',
    client: 'Elys Parfums',
    year: '2024',
    results: ['+500k reach', '85% sentiment positif', 'ROI 3.2x'],
    content: `Stratégie influencer + community management pour le lancement d'une nouvelle fragrance.
    Coordination de 15 micro-influenceurs et gestion des泡泡泡.`,
  },
  {
    id: '6',
    slug: 'brand-identity-soleil',
    title: 'Brand Identity Soleil',
    category: 'design',
    tags: ['Branding', 'Packaging', 'Print'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format',
    description: 'Création d\'une identité de marque complète pour une marque de soins solaires.',
    client: 'Soleil Protect',
    year: '2023',
    results: ['Identité complète', 'Packaging primé'],
    content: `Logo, packaging, supports print et digitaux pour une marque de solaires éco-responsables.
    Design épuré inspiré des tons chauds et de la méditerranées.`,
  },
];
