export const profile = {
  name: 'Yassine El-Khadraoui',
  role: 'Développeur Full-Stack & Mobile',
  city: 'Fès, Maroc',
  email: 'elkhadraouiyassine@gmail.com',
  phone: '+212 657 057 078',
  whatsapp: 'https://wa.me/212657057078',
  linkedin: 'https://linkedin.com/in/yassine-el-khadraoui-157541257',
  github: 'https://github.com/khyassine2',
}

export type Experience = {
  company: string
  role: string
  period: string
  current?: boolean
  summary: string
  points: string[]
  stack: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Altek Agency',
    role: 'Développeur Full-Stack & Mobile',
    period: 'Fév. 2026 — Aujourd’hui',
    current: true,
    summary:
      "Conception et livraison de produits web et mobiles pour les clients de l'agence, du back-end à l'application en production.",
    points: [
      '4 applications mobiles iOS & Android livrées avec React Native (projets clients sous NDA)',
      'Back-ends, APIs REST et panneaux d’administration avec Laravel / PHP',
      'Sites et plateformes web performants avec Next.js et React',
    ],
    stack: ['React Native', 'Laravel', 'PHP', 'Next.js', 'React'],
  },
  {
    company: 'Twins Groupe',
    role: 'Développeur Full-Stack',
    period: 'Sept. 2023 — Fév. 2026',
    summary:
      'Deux ans et demi sur des APIs et applications mobiles en production, dont des intégrations de services bancaires.',
    points: [
      'Création d’APIs RESTful robustes et scalables avec Node.js',
      'Intégration d’APIs externes, incluant des services bancaires',
      'Conception et développement de plus de 6 applications mobiles React Native (sous NDA)',
    ],
    stack: ['Node.js', 'Express', 'React Native', 'REST APIs'],
  },
  {
    company: 'Maktoub Tech',
    role: 'Stage — Développeur Web',
    period: 'Fév. — Mai 2023',
    summary: 'Stage de fin de formation : trois projets web livrés sur trois stacks différentes.',
    points: [
      'Site de recrutement avec Laravel',
      'Site web avec ReactJS et Firebase',
      'E-commerce de liquidation avec la stack MERN',
    ],
    stack: ['Laravel', 'React', 'Firebase', 'MERN'],
  },
]

export type Project = {
  name: string
  kind: string
  place?: string
  description: string
  features: string[]
  url: string
  repo?: string
  // visual identity of the generated preview
  theme: { bg: string; fg: string; accent: string; font: 'serif' | 'sans' | 'mono' }
  // real screenshot (under /public); replaces the generated preview when set
  image?: string
  // screenshots shown in a viewer on click, instead of opening `url`
  gallery?: { src: string; caption: string }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'WebPulse Restaurant Suite',
    kind: 'SaaS multi-tenant pour restaurants',
    place: 'Maroc',
    description:
      'Plateforme SaaS : chaque restaurant obtient son site sur son sous-domaine (FR / AR / EN), un menu digital avec QR codes, la commande en ligne et un tableau de bord avec caisse et suivi des commandes en temps réel. Next.js 16, Express 5, Prisma, PostgreSQL.',
    features: ['Multi-tenant', 'Menu & QR codes', 'Commandes en ligne', 'Caisse', 'FR / AR / EN'],
    url: 'https://github.com/khyassine2/restaurant.back',
    repo: 'khyassine2/restaurant.back',
    theme: { bg: '#18202b', fg: '#f4f6f8', accent: '#14a38b', font: 'sans' },
    image: '/projects/restaurant/23-dashboard-pos.jpg',
    gallery: [
      { src: '/projects/restaurant/01-landing.jpg', caption: 'Landing de la plateforme' },
      { src: '/projects/restaurant/10-site-home.jpg', caption: 'Site public d’un restaurant' },
      { src: '/projects/restaurant/11-site-menu.jpg', caption: 'Menu digital et commande en ligne' },
      { src: '/projects/restaurant/13-site-menu-ar.jpg', caption: 'Menu en arabe (RTL)' },
      { src: '/projects/restaurant/31-mobile-menu.jpg', caption: 'Menu sur mobile' },
      { src: '/projects/restaurant/20-dashboard.jpg', caption: 'Tableau de bord du restaurateur' },
      { src: '/projects/restaurant/22-dashboard-orders.jpg', caption: 'Suivi des commandes en temps réel' },
      { src: '/projects/restaurant/23-dashboard-pos.jpg', caption: 'Prise de commande (caisse)' },
      { src: '/projects/restaurant/21-dashboard-menu.jpg', caption: 'Gestion du menu' },
      { src: '/projects/restaurant/25-dashboard-qr.jpg', caption: 'QR codes de table' },
    ],
    featured: true,
  },
  {
    name: 'Palais du Bonheur',
    kind: 'Mode homme & trousseau de mariage',
    place: 'Fès',
    description:
      'Vitrine élégante pour une maison de costumes, smokings et tenues traditionnelles : collections, page « Le Marié », prise de rendez-vous WhatsApp et carte OpenStreetMap.',
    features: ['Collections', 'RDV WhatsApp', 'Carte OSM', 'FR / AR'],
    url: 'https://palais-nine.vercel.app',
    repo: 'khyassine2/palais',
    theme: { bg: '#0d0b08', fg: '#f3e6c8', accent: '#c9a45c', font: 'serif' },
    featured: true,
  },
  {
    name: 'Fil & Ligne',
    kind: 'E-boutique de vêtements',
    place: 'Maroc',
    description:
      'Boutique en ligne minimaliste : catalogue par catégories, panier avec ajout rapide, prix en MAD, paiement à la livraison et newsletter.',
    features: ['Panier', 'Catalogue', 'Paiement à la livraison', 'Newsletter'],
    url: 'https://vente-navy.vercel.app',
    repo: 'khyassine2/vente',
    theme: { bg: '#ece6dc', fg: '#2b2620', accent: '#8a7458', font: 'serif' },
    featured: true,
  },
  {
    name: 'Maison Chorfa',
    kind: 'Traiteur mariages & événements',
    place: 'Salé · Rabat · Témara',
    description:
      'Site de traiteur événementiel : services, packs par invité, menus, galerie et formulaire de demande de devis.',
    features: ['Packs & menus', 'Galerie', 'Demande de devis'],
    url: 'https://traiteur-vncm.vercel.app',
    repo: 'khyassine2/traiteur',
    theme: { bg: '#2a1610', fg: '#f6e7d4', accent: '#e08a4f', font: 'serif' },
  },
  {
    name: 'Dragées & Fiançailles',
    kind: 'Dragées, buffets & décoration',
    place: 'Fès',
    description:
      'Univers poudré et romantique : formules, galerie, page de prise de rendez-vous et infos showroom. Optimisé mobile.',
    features: ['Formules', 'Galerie', 'Prise de RDV'],
    url: 'https://dragees.vercel.app',
    repo: 'khyassine2/Dragees',
    theme: { bg: '#f6e9e6', fg: '#4a2f33', accent: '#c98a93', font: 'serif' },
  },
  {
    name: 'WebPulse',
    kind: 'Studio web & mobile',
    place: 'Casablanca',
    description:
      'Site d’agence : offres et tarifs, portfolio de réalisations clients, process en étapes et formulaire de contact.',
    features: ['Offres & tarifs', 'Portfolio', 'Contact'],
    url: 'https://webpulse-nine.vercel.app',
    repo: 'khyassine2/webpulse',
    theme: { bg: '#0a1024', fg: '#e8edff', accent: '#5b8cff', font: 'sans' },
  },
  {
    name: 'Velora',
    kind: 'Boutique en ligne full-stack',
    description:
      'E-commerce complet découpé en deux projets : un front-end React et une API back-end dédiée, déployés séparément.',
    features: ['E-commerce', 'Front React', 'API back-end'],
    url: 'https://velora-beige-six.vercel.app',
    repo: 'khyassine2/velora',
    theme: { bg: '#15101f', fg: '#efe9ff', accent: '#a78bfa', font: 'sans' },
  },
]

export const skills = [
  { group: 'Mobile', items: ['React Native', 'iOS & Android', 'Intégration d’APIs', 'UI mobile'] },
  { group: 'Front-end', items: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'] },
  { group: 'Back-end', items: ['Laravel', 'PHP', 'Node.js', 'Express', 'APIs REST'] },
  { group: 'Données', items: ['MySQL', 'MongoDB', 'Firebase', 'SQL & NoSQL'] },
  { group: 'Méthodes & outils', items: ['Git / GitHub / GitLab', 'Vercel', 'Architecture MVC', 'UML & Merise'] },
]

export const stackMarquee = [
  'React Native', 'Laravel', 'Next.js', 'React', 'PHP', 'Node.js', 'Express',
  'MongoDB', 'MySQL', 'Firebase', 'Tailwind CSS', 'Git', 'Vercel',
]

export const sphereItems = [
  'React Native', 'Laravel', 'Next.js', 'React', 'Node.js', 'PHP', 'Express', 'MongoDB',
  'MySQL', 'Firebase', 'Tailwind CSS', 'JavaScript', 'REST APIs', 'Git', 'GitHub', 'GitLab',
  'Vercel', 'MVC', 'UML', 'Merise', 'HTML5', 'CSS3', 'iOS', 'Android',
]
