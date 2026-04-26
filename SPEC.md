# Portfolio — Community Manager & Designer

## 1. Concept & Vision

Un portfolio qui incarne l'énergie du social media avec la sophistication du design éditorial. L'identité duale (Community Manager + Designer) n'est pas deux sections séparées — c'est **une seule personnalité créative** qui comprend à la fois l'art de capter l'attention et celui de créer des visuels mémorables.

**Tone:** Audacieux mais raffiné. L'énergie d'un feed Instagram réussi rencontre l'élégance d'un magazine de design.

**Différenciation:** Le portfolio lui-même est une démonstration des compétences — chaque scroll, chaque interaction raconte l'histoire d'un·e expert·e du digital.

---

## 2. Design Language

### Aesthetic Direction
**"Editorial Social"** — Fusion entre le magazine de design haut de gamme et l'énergie dynamique des réseaux sociaux. Grosses typographies éditoriales, animations fluides inspirées du scroll natif, palette inattendue qui sort des clichés tech.

### Color Palette
```css
:root {
  /* Primary - Un coral/roseburn deep */
  --color-primary: #E8505B;
  --color-primary-light: #FF6B7A;

  /* Secondary - Un vert sauge sophistication */
  --color-secondary: #2D5A4A;
  --color-secondary-light: #3D7A64;

  /* Accent - Jaune moutarde vibrant */
  --color-accent: #F4C430;

  /* Neutres */
  --color-cream: #FAF7F2;
  --color-charcoal: #1A1A1A;
  --color-warm-gray: #6B6B6B;

  /* Surfaces */
  --surface-primary: #FAFAFA;
  --surface-elevated: #FFFFFF;
  --surface-dark: #0D0D0D;
}
```

### Typography
- **Display:** `Instrument Serif` (Google Fonts) — Serif éditorial avec personnalité
- **Headlines:** `Syne` (Google Fonts) — Géométrique, moderne, distinctive
- **Body:** `DM Sans` (Google Fonts) — Lisible, friendly, moderne
- **Accent/Mono:** `JetBrains Mono` — Pour les stats/metrics

```css
--font-display: 'Instrument Serif', Georgia, serif;
--font-heading: 'Syne', sans-serif;
--font-body: 'DM Sans', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Spatial System
```css
--space-xs: 0.25rem;   /* 4px */
--space-sm: 0.5rem;    /* 8px */
--space-md: 1rem;      /* 16px */
--space-lg: 2rem;      /* 32px */
--space-xl: 4rem;      /* 64px */
--space-2xl: 8rem;     /* 128px */
--space-3xl: 12rem;     /* 192px */
```

### Motion Philosophy
- **Page load:** Staggered reveal (opacity 0→1, translateY 30px→0, 600ms ease-out, 100ms stagger)
- **Scroll:** Parallax subtil sur hero, éléments qui "pop" au scroll
- **Hover:** Scale 1.02, shadow lift, cursor follow sur certains éléments
- **Transitions:** 300ms ease-out par défaut, spring physics sur interactive elements
- **Signature animation:** Un effet "cursor trail" sur le hero avec des particules

### Visual Assets
- **Icons:** Phosphor Icons (regular weight) — cohérent, moderne
- **Images:** Photos authentiques (Unsplash pour placeholder), grain overlay optionnel
- **Decorative:** Formes géométriques SVG animées, lignes de construction visibles

---

## 3. Layout & Structure

### Architecture des Pages

```
/                     → Hero + Teaser (scroll reveal)
/about               → Story + Personalité
/work                → Projets/Case Studies (filtrables)
/services            → Ce que je fais (CM + Design)
//stats               → Metrics & Résultats (ombres chiffres)
//contact             → Formulaire + Social Links
```

### Page Structure

#### Hero (/)
- **Full viewport height**
- Nom en Display font très large (clamp 4rem-12rem)
- Tagline animées qui cycle: "Community Manager" ↔ "Designer" ↔ "Stratège Digital"
- Cursor trail particles effect
- Scroll indicator animé en bas
- Mini feed social preview en background (subtil)

#### About (/about)
- **Split layout:** Photo à gauche (parallax), texte à droite
- "Ma philosophie" en grandes citations
- Timeline visuelle des jalons карьерные
-价值观/ Personality en tags stylisés

#### Work (/work)
- **Masonry grid** de projets
- Filtres: Tous / Community Management / Design / Campagnes
- Chaque carte: image hover zoom, overlay avec titre, tags
- Modal/Page projet avec case study complet

#### Services (/services)
- **Two-column comparison:** CM vs Design (mais fusionés)
- Service cards avec hover expand
- "Je fais les deux" section qui bridge les deux expertises

#### Stats (/stats)
- Grosses animations de chiffres (count-up)
- Graphiques minimalistes
- Témoignages/resultats clients

#### Contact (/contact)
- Formulaire avec validation
- Liens sociaux avec hover effects
- CTA fort: "Travaillons ensemble"

### Responsive Strategy
- **Desktop-first** avec breakpoints à 1024px, 768px, 480px
- Mobile: Stack vertical, hamburger menu, touch-friendly
- Tablet: Hybrid layouts

---

## 4. Features & Interactions

### Navigation
- **Desktop:** Fixed header transparent → solid on scroll
- **Mobile:** Full-screen overlay menu with staggered link reveal
- Active state indicator on current page

### Hero Interactions
- Mouse move parallax sur les éléments décoratifs
- Cursor trail (canvas-based, subtle particles)
- Tagline cycle auto (3s) + pause on hover

### Portfolio Grid
- Hover: Scale 1.03, shadow lift, reveal overlay
- Click: Navigate to project detail
- Filter animation: Items fade/scale out/in

### Forms
- Real-time validation
- Success/error states with animations
- Honeypot field pour spam
- Rate limiting awareness

### Social Links
- Hover: Lift + brand color accent
- Click: Open in new tab with rel="noopener noreferrer"

### Scroll Animations
- Intersection Observer for reveal animations
- Parallax layers (CSS + JS hybrid)
- Progress indicator on long pages

---

## 5. Component Inventory

### `<Header />`
- **States:** Transparent (top), Solid (scrolled), Mobile menu open
- **Elements:** Logo/name, Nav links, CTA button, Mobile hamburger
- **Animation:** Background fade transition on scroll

### `<Hero />`
- **States:** Loading (skeleton pulse), Loaded (full animation sequence)
- **Elements:** Display name, Rotating tagline, Particles canvas, Scroll indicator
- **Animation:** Staggered reveal on mount, cursor tracking

### `<ProjectCard />`
- **States:** Default, Hover, Active, Loading
- **Elements:** Image, Title, Category tags, Hover overlay
- **Animation:** Scale + shadow on hover, overlay slide-up

### `<ServiceCard />`
- **States:** Default, Hover (expanded), Active
- **Elements:** Icon, Title, Description, "En savoir plus" link
- **Animation:** Height expand on hover, icon rotate

### `<StatCounter />`
- **States:** Idle, Counting, Complete
- **Elements:** Number (animated), Label, Optional icon
- **Animation:** Count-up from 0 on scroll-into-view

### `<ContactForm />`
- **States:** Idle, Focused, Submitting, Success, Error
- **Fields:** Name, Email, Message, Honeypot (hidden)
- **Validation:** Real-time, error messages below fields

### `<Footer />`
- **Elements:** Social links, Copyright, Back to top button
- **Animation:** Fade in on scroll

### `<Button />`
- **Variants:** Primary (filled), Secondary (outlined), Ghost
- **States:** Default, Hover, Active, Disabled, Loading
- **Animation:** Background fill on hover, scale 0.98 on click

### `<Tag />`
- **Variants:** Category tags, Skill tags
- **States:** Default, Hover
- **Animation:** Background color shift on hover

---

## 6. Technical Approach

### Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** CSS Modules + CSS Variables (pas de Tailwind)
- **Animations:** Framer Motion (React) + CSS animations
- **Icons:** Phosphor Icons (React)
- **Fonts:** Google Fonts (next/font pour optimization)
- **Form:** React Hook Form + Zod validation
- **Deployment:** Vercel (recommandé)

### Project Structure
```
/app
  /layout.tsx           # Root layout avec fonts, metadata
  /page.tsx             # Hero
  /about/page.tsx
  /work/page.tsx
  /work/[slug]/page.tsx # Dynamic project detail
  /services/page.tsx
  /stats/page.tsx
  /contact/page.tsx
  /globals.css          # CSS variables, resets, base styles
/components
  /ui                   # Button, Tag, Card primitives
  /layout               # Header, Footer, Container
  /sections             # Hero, About preview, etc.
  /forms                # ContactForm
/lib
  /utils.ts             # cn(), formatDate(), etc.
  /constants.ts         # Navigation, social links
/data
  /projects.ts          # Projects data
  /services.ts          # Services data
/public
  /images               # Optimized images
```

### Security Best Practices

#### Input Validation
- All form inputs validated with Zod (server-side + client-side)
- XSS prevention: React auto-escapes, sanitize any dangerouslySetInnerHTML
- SQL injection: Prisma ORM with parameterized queries (si DB)

#### Dependencies
- `npm audit` régulier
- Dépendances à jour
- Pas de packages inconnus

#### API Routes (si utilisées)
- Rate limiting avec upstash/ratelimit
- CSRF tokens pour form submissions
- CORS configuré correctement
- Environment variables pour secrets

#### Headers de Sécurité
```tsx
// next.config.js
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ];
}
```

#### Environment Variables
- `.env.local` pour développement (jamais commité)
- `.env.production` sur Vercel (via dashboard)
- Variables sensibles: API keys, secrets

#### Image Security
- next/image avec remote patterns whitelist
- Pas de user-upload sans validation stricte

#### Social Media Links
- `rel="noopener noreferrer"` sur tous les liens externes
- URL validation avant rendering

---

## 7. Roadmap d'Implémentation

### Phase 1: Fondation (Jours 1-2)
- [ ] Initialiser Next.js avec App Router
- [ ] Configurer fonts (next/font), couleurs, CSS variables
- [ ] Créer structure de dossiers
- [ ] Implémenter Header + Footer
- [ ] Setup global styles et CSS reset

### Phase 2: Pages Core (Jours 3-5)
- [ ] Hero page avec animations
- [ ] About page
- [ ] Work/Portfolio grid
- [ ] Project detail page (dynamic route)
- [ ] Navigation entre pages

### Phase 3: Features (Jours 6-8)
- [ ] Services page
- [ ] Stats page avec count-up animations
- [ ] Contact form avec validation
- [ ] Scroll animations (Intersection Observer)

### Phase 4: Polish (Jours 9-10)
- [ ] Responsive check et corrections
- [ ] Animations de transition entre pages
- [ ] Loading states et skeletons
- [ ] Favicon, meta tags, SEO basics
- [ ] Security headers

### Phase 5: Launch Prep (Jour 11)
- [ ] Test sur mobile (Chrome DevTools)
- [ ] Audit Lighthouse (performance, a11y)
- [ ] Deploy sur Vercel
- [ ] Custom domain setup

---

## 8. Content Strategy (pour le client)

### Hero
- Nom: [Prénom Nom]
- Taglines: "Je transforme des communautés en ambassadeurs" / "Je crée des visuels qui arrêtent le scroll"

### Projets (minimum 6)
- 2 Community Management (croissance, engagement)
- 2 Design (branding, social content)
- 2 Campagnes intégrées (CM + Design)

### Stats à afficher
- Taux d'engagement moyen
- Croissance communauté
- Projets réalisés
- Années d'expérience

### Témoignages (2-3)
- Avec nom, entreprise, photo (ou initiales)
