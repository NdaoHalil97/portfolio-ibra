import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Menu, X, Mail, ExternalLink, Code, Briefcase, MapPin, Phone, GraduationCap,
  ArrowUpRight, ArrowRight, ArrowUp, Sparkles, Database, Terminal, Zap, Bot, Globe,
  ShoppingBag, HeartPulse, Car, Users, FileText, Layers, Send, CheckCircle2,
  AlertCircle, Sun, Moon, Monitor, Check
} from 'lucide-react';

/* ============================================================
   Icônes de marque (lucide-react ne les exporte plus)
   ============================================================ */
const Github = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

/* ============================================================
   Données
   ============================================================ */
const SECTIONS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'apropos', label: 'À propos' },
  { id: 'experience', label: 'Parcours' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
];

const PROJETS = [
  {
    titre: 'ÂNIRAM',
    sousTitre: 'Boutique en ligne de compléments alimentaires',
    categorie: 'Web',
    tag: 'En ligne',
    annee: '2026',
    description:
      "Site de vente en ligne conçu et développé pour l'entreprise ÂNIRAM, spécialisée en compléments alimentaires au Sénégal : catalogue, panier et commande validée directement par WhatsApp, avec prix en FCFA.",
    points: ['Panier et commande validée par WhatsApp', 'Prix affichés en FCFA', 'Interface pensée mobile d\'abord'],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'WhatsApp'],
    icon: ShoppingBag,
    from: '#059669',
    to: '#0891b2',
    lien: null,
    site: 'https://aniramsn.com',
    vedette: true,
  },
  {
    titre: 'Portfolio Ibra Ndao',
    sousTitre: 'Le site que vous êtes en train de visiter',
    categorie: 'Web',
    tag: 'En ligne',
    annee: '2026',
    description:
      "Application React conçue de A à Z : thèmes clair/sombre automatiques, interface responsive, formulaire de contact relié à EmailJS et déploiement continu sur Vercel à chaque push GitHub.",
    points: ['Vite 8 + Tailwind CSS v4', 'Formulaire EmailJS fonctionnel', 'Déploiement continu Vercel'],
    technologies: ['React', 'Vite', 'Tailwind v4', 'EmailJS', 'Vercel'],
    icon: Globe,
    from: '#7c3aed',
    to: '#db2777',
    lien: 'https://github.com/NdaoHalil97/portfolio-ibra',
    site: 'https://portfolio-ibra-theta.vercel.app/',
  },
  {
    titre: 'OptiCv',
    sousTitre: 'API de gestion des utilisateurs · Studio Orfolio',
    categorie: 'Entreprise',
    annee: '2025',
    description:
      "API RESTful complète avec ASP.NET Core pour la gestion dynamique des utilisateurs, interface Razor Pages, intégration Google Maps et gestion avancée des consentements.",
    points: ['API documentée avec Swagger', 'Intégration Google Maps', 'Gestion des consentements'],
    technologies: ['ASP.NET Core', 'Swagger', 'Razor Pages', 'SQL Server'],
    icon: FileText,
    from: '#2563eb',
    to: '#0d9488',
    lien: 'https://github.com/NdaoOrfolio/OptiCv.git',
  },
  {
    titre: 'OrfolioÉquipe',
    sousTitre: 'Plateforme RH · Studio Orfolio',
    categorie: 'Entreprise',
    annee: '2025',
    description:
      "Plateforme RH : candidats, mandats, contrats et suivi des heures. Architecture MVC avec Entity Framework en Database First.",
    points: ['Architecture MVC', 'Entity Framework', 'Collaboration Agile'],
    technologies: ['ASP.NET MVC', 'Entity Framework', 'SQL Server', 'GitHub'],
    icon: Users,
    from: '#9333ea',
    to: '#e11d48',
    lien: 'https://github.com/NdaoOrfolio/EquipeOrfolio.git',
  },
  {
    titre: 'Taxi RAPS',
    sousTitre: 'Mobilité urbaine & chatbot de support',
    categorie: 'IA',
    annee: '2025',
    description:
      "Plateforme de mobilité urbaine avec API REST et chatbot Python (NLP) pour le support client. Rôle de chef de projet en méthodologie Agile/Scrum.",
    points: ['Chatbot NLP', 'Gestion Scrum sur Jira', 'Chef de projet'],
    technologies: ['API REST', 'Python', 'NLP', 'Jira'],
    icon: Car,
    from: '#d97706',
    to: '#dc2626',
    lien: null,
  },
  {
    titre: 'MedSync',
    sousTitre: 'Gestion de dossiers médicaux',
    categorie: 'Entreprise',
    annee: '2025',
    description:
      "Gestion de dossiers médicaux : authentification sécurisée, gestion des patients, prise de rendez-vous et optimisation de la base de données SQL Server.",
    points: ['Authentification sécurisée', 'Rendez-vous automatisés', 'Optimisation SQL'],
    technologies: ['ASP.NET', 'SQL Server', 'GitLab', 'Scrum'],
    icon: HeartPulse,
    from: '#16a34a',
    to: '#0891b2',
    lien: null,
  },
  {
    titre: 'Sites e-commerce',
    sousTitre: 'Projets clients · FreewayPulse',
    categorie: 'Web',
    annee: '2025',
    description:
      "Création et personnalisation de sites marchands avec React et Laravel : produits, panier, paiement sécurisé et administration.",
    points: ['Paiement en ligne', 'Back-office d\'administration', 'Projets pour des clients'],
    technologies: ['React', 'Laravel', 'PHP', 'MySQL'],
    icon: Layers,
    from: '#4f46e5',
    to: '#db2777',
    lien: null,
  },
  {
    titre: 'Chatbot IA',
    sousTitre: 'Agents conversationnels',
    categorie: 'IA',
    annee: '2025',
    description:
      "Agents conversationnels en Python : traitement du langage naturel, intégration OpenAI / Google AI et prompt engineering.",
    points: ['NLP et TensorFlow', 'APIs OpenAI / Google AI', 'Prompt engineering'],
    technologies: ['Python', 'TensorFlow', 'OpenAI API', 'NLP'],
    icon: Bot,
    from: '#0891b2',
    to: '#4f46e5',
    lien: null,
  },
];

const FILTRES = ['Tous', 'Web', 'Entreprise', 'IA'];

const EXPERIENCES = [
  {
    role: 'Agent administratif',
    org: "Santé Québec (ex-CIUSSS de l'Ouest-de-l'Île-de-Montréal)",
    periode: 'Avril 2026 – Présent',
    lieu: 'Montréal',
    actif: true,
    icon: Briefcase,
    points: [
      'Gestion administrative et traitement de documents institutionnels',
      'Soutien aux équipes multidisciplinaires du secteur de la santé',
      'Coordination des activités et organisation des dossiers',
      'Utilisation de systèmes informatiques de gestion de données médicales',
    ],
  },
  {
    role: "Développeur web & concepteur d'applications",
    org: 'FreewayPulse',
    periode: 'Août 2025 – Présent',
    lieu: 'Télétravail',
    actif: true,
    icon: Code,
    points: [
      'Création et personnalisation de sites e-commerce avec React et Laravel / PHP',
      'Développement de chatbots Python intégrant OpenAI et Google AI',
      'Conception de bases de données MySQL, MongoDB et Firebase',
    ],
  },
  {
    role: 'Développeur Full Stack — stagiaire',
    org: 'Studio Orfolio',
    periode: 'Mars – Juin 2025 · 240 h',
    lieu: 'Montréal',
    actif: false,
    icon: Terminal,
    points: [
      'API RESTful ASP.NET Core pour OptiCv, documentée avec Swagger',
      "Contribution à l'application RH OrfolioÉquipe (ASP.NET MVC)",
      'Modélisation et optimisation SQL Server, versioning Git/GitHub en mode Agile',
    ],
  },
];

const COMPETENCES = [
  { categorie: 'Backend & APIs', icon: Database, skills: [['ASP.NET Core', 90], ['C#', 85], ['API REST', 90], ['Entity Framework', 80], ['PHP / Laravel', 70], ['Node.js', 65]] },
  { categorie: 'Frontend', icon: Code, skills: [['JavaScript', 85], ['React', 85], ['HTML5 / CSS3', 90], ['Tailwind CSS', 85], ['Razor Pages', 75]] },
  { categorie: 'IA & Chatbots', icon: Sparkles, skills: [['Python', 80], ['NLP', 75], ['OpenAI / Google AI', 80], ['TensorFlow', 65], ['Prompt engineering', 85]] },
  { categorie: 'Données', icon: Terminal, skills: [['SQL Server', 85], ['MySQL', 80], ['MongoDB', 70], ['Firebase', 70], ['Procédures stockées', 80]] },
  { categorie: 'Outils & méthodes', icon: Zap, skills: [['Git / GitHub', 85], ['Agile / Scrum', 85], ['Swagger / Postman', 85], ['Jira', 75], ['Vercel / CI-CD', 70]] },
];

const SOFT_SKILLS = ['Résolution de problèmes', "Travail d'équipe", 'Adaptation rapide', 'Communication', 'Gestion du temps', 'Rigueur', 'Bilingue FR / EN'];

const MARQUEE = ['ASP.NET Core', 'C#', 'React', 'JavaScript', 'Python', 'SQL Server', 'Laravel', 'Tailwind CSS', 'OpenAI', 'Git', 'Scrum', 'Firebase', 'MongoDB', 'Swagger'];

/* ============================================================
   Styles : thèmes clair / sombre / automatique, accessibilité
   ============================================================ */
const CUSTOM_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

/* --- Jeu de couleurs CLAIR (par défaut) --- */
.pf-root {
  color-scheme: light;
  --bg:#f6f5fc; --bg-soft:#ffffff; --surface:rgba(255,255,255,.78); --surface-strong:#ffffff;
  --ink:#13132b; --ink-soft:#2c2c4d; --muted:#55557a; --line:rgba(19,19,43,.13);
  --a:#6d28d9; --b:#0e7490; --c:#be185d; --accent-text:#5b21b6;
  --btn-from:#6d28d9; --btn-to:#0e7490; --btn-ink:#ffffff;
  --halo-a:rgba(124,58,237,.20); --halo-b:rgba(6,182,212,.18); --halo-c:rgba(236,72,153,.14);
  --particle:109,40,217; --shadow:0 18px 50px -24px rgba(60,30,120,.35);
  --code-bg:#14142b; --code-ink:#e9e9f7; --chip:rgba(109,40,217,.09); --ok:#047857; --ok-bg:rgba(4,120,87,.10); --err:#b91c1c; --err-bg:rgba(185,28,28,.08);
}
/* --- Jeu de couleurs SOMBRE (système) --- */
@media (prefers-color-scheme: dark) {
  .pf-root:not([data-theme="light"]) {
    color-scheme: dark;
    --bg:#0a0a1c; --bg-soft:#10102a; --surface:rgba(255,255,255,.06); --surface-strong:#15153a;
    --ink:#eeeefa; --ink-soft:#d6d6ee; --muted:#b2b2d0; --line:rgba(255,255,255,.14);
    --a:#a78bfa; --b:#22d3ee; --c:#f472b6; --accent-text:#c4b5fd;
    --halo-a:rgba(124,58,237,.42); --halo-b:rgba(6,182,212,.26); --halo-c:rgba(236,72,153,.22);
    --particle:167,139,250; --shadow:0 18px 50px -24px rgba(0,0,0,.8);
    --code-bg:#0d0d20; --chip:rgba(167,139,250,.13); --ok:#6ee7b7; --ok-bg:rgba(52,211,153,.12); --err:#fca5a5; --err-bg:rgba(248,113,113,.10);
  }
}
/* --- SOMBRE forcé par le bouton --- */
.pf-root[data-theme="dark"] {
  color-scheme: dark;
  --bg:#0a0a1c; --bg-soft:#10102a; --surface:rgba(255,255,255,.06); --surface-strong:#15153a;
  --ink:#eeeefa; --ink-soft:#d6d6ee; --muted:#b2b2d0; --line:rgba(255,255,255,.14);
  --a:#a78bfa; --b:#22d3ee; --c:#f472b6; --accent-text:#c4b5fd;
  --halo-a:rgba(124,58,237,.42); --halo-b:rgba(6,182,212,.26); --halo-c:rgba(236,72,153,.22);
  --particle:167,139,250; --shadow:0 18px 50px -24px rgba(0,0,0,.8);
  --code-bg:#0d0d20; --chip:rgba(167,139,250,.13); --ok:#6ee7b7; --ok-bg:rgba(52,211,153,.12); --err:#fca5a5; --err-bg:rgba(248,113,113,.10);
}
/* --- Contraste renforcé si l'appareil le demande --- */
@media (prefers-contrast: more) {
  .pf-root { --line: color-mix(in srgb, var(--ink) 55%, transparent); --muted: var(--ink-soft); }
}

.pf-root { font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--ink); -webkit-text-size-adjust: 100%; text-rendering: optimizeLegibility; transition: background-color .35s, color .35s; }
.pf-display { font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif; letter-spacing: -0.025em; }
.pf-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
.pf-ink { color: var(--ink); } .pf-ink-soft { color: var(--ink-soft); } .pf-muted { color: var(--muted); } .pf-accent { color: var(--accent-text); }
.pf-grad { background: linear-gradient(110deg, var(--a) 0%, var(--c) 40%, var(--b) 80%, var(--a) 100%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: pf-shine 9s linear infinite; }
@keyframes pf-shine { to { background-position: 200% center; } }

.pf-wrap { width: 100%; max-width: 72rem; margin-inline: auto; padding-inline: max(1.25rem, env(safe-area-inset-left)); padding-right: max(1.25rem, env(safe-area-inset-right)); }
.pf-section { padding-block: clamp(4.5rem, 10vw, 8rem); scroll-margin-top: 4rem; }
.pf-h1 { font-size: clamp(2.5rem, 8.5vw, 5.25rem); line-height: 1.02; font-weight: 700; }
.pf-h2 { font-size: clamp(2rem, 5.5vw, 3.5rem); line-height: 1.06; font-weight: 700; }
.pf-lead { font-size: clamp(1rem, 2.2vw, 1.2rem); line-height: 1.7; }

.pf-card { background: var(--surface); border: 1px solid var(--line); border-radius: 22px; box-shadow: var(--shadow); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); transition: border-color .3s, transform .35s cubic-bezier(.2,.7,.2,1), background .3s; }
@media (hover: hover) { .pf-card:hover { border-color: color-mix(in srgb, var(--a) 55%, transparent); } }
.pf-chip { background: var(--chip); border: 1px solid var(--line); color: var(--ink-soft); border-radius: 10px; }
.pf-icon-box { background: linear-gradient(135deg, color-mix(in srgb, var(--a) 24%, transparent), color-mix(in srgb, var(--b) 18%, transparent)); border: 1px solid var(--line); color: var(--accent-text); }
.pf-sep { border-color: var(--line); }

.pf-btn { display:inline-flex; align-items:center; justify-content:center; gap:.55rem; min-height:48px; padding:.8rem 1.4rem; border-radius:14px; font-weight:600; transition: transform .25s, box-shadow .3s, background .25s; cursor:pointer; text-align:center; }
.pf-btn-primary { background: linear-gradient(120deg, var(--btn-from), var(--btn-to)); color: var(--btn-ink); box-shadow: 0 10px 30px -12px var(--btn-from); }
@media (hover: hover) { .pf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 40px -10px var(--btn-from); } .pf-btn-ghost:hover { background: var(--chip); } }
.pf-btn-ghost { border: 1px solid var(--line); color: var(--ink); background: var(--surface); }
.pf-btn:disabled { opacity:.6; cursor:not-allowed; }
.pf-btn:focus-visible, .pf-link:focus-visible, button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible { outline: 3px solid var(--a); outline-offset: 3px; border-radius: 10px; }

.pf-nav-link { position:relative; padding:.5rem .9rem; font-size:.92rem; color: var(--muted); border-radius:10px; transition: color .2s; min-height:40px; }
.pf-nav-link:hover, .pf-nav-link[aria-current="true"] { color: var(--ink); }
.pf-nav-link[aria-current="true"]::after { content:''; position:absolute; left:.9rem; right:.9rem; bottom:2px; height:2px; border-radius:2px; background: linear-gradient(90deg, var(--a), var(--b)); }
.pf-icon-btn { width:44px; height:44px; display:inline-flex; align-items:center; justify-content:center; border-radius:12px; border:1px solid var(--line); background: var(--surface); color: var(--ink); transition: background .2s, transform .2s; }
@media (hover: hover) { .pf-icon-btn:hover { background: var(--chip); transform: translateY(-1px); } }

.pf-reveal { opacity:0; transform: translateY(26px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
.pf-reveal.in { opacity:1; transform:none; }

.pf-spot { position:relative; overflow:hidden; }
.pf-spot::before { content:''; position:absolute; inset:0; background: radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--a) 18%, transparent), transparent 45%); opacity:0; transition: opacity .3s; pointer-events:none; }
@media (hover: hover) { .pf-spot:hover::before { opacity:1; } }

.pf-tilt { transform-style: preserve-3d; will-change: transform; }

@keyframes pf-spin { to { transform: rotate(360deg); } }
.pf-ring { animation: pf-spin 9s linear infinite; background: conic-gradient(from 0deg, var(--a), var(--c), var(--b), #f59e0b, var(--a)); }
@keyframes pf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.pf-marquee { animation: pf-marquee 34s linear infinite; }
@keyframes pf-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
.pf-float { animation: pf-float 6s ease-in-out infinite; }
@keyframes pf-blink { 50% { opacity: 0; } }
.pf-caret { animation: pf-blink 1s steps(1) infinite; }
@keyframes pf-pulse-dot { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.55);} 100% { box-shadow: 0 0 0 10px rgba(16,185,129,0);} }
.pf-live { animation: pf-pulse-dot 2s infinite; }
@keyframes pf-aurora { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(3%,-4%,0) scale(1.12); } }
.pf-aurora { animation: pf-aurora 18s ease-in-out infinite; }
@keyframes pf-pop { from { opacity:0; transform: translateY(16px) scale(.97); } to { opacity:1; transform:none; } }
.pf-pop { animation: pf-pop .35s cubic-bezier(.2,.7,.2,1); }
@keyframes pf-fade { from { opacity:0; } to { opacity:1; } }
.pf-fade { animation: pf-fade .25s ease-out; }

.pf-bar { transform-origin:left; transform: scaleX(0); transition: transform 1.2s cubic-bezier(.2,.7,.2,1); }
.in .pf-bar { transform: scaleX(1); }

.pf-input { width:100%; min-height:48px; background: var(--surface-strong); border:1px solid var(--line); border-radius:14px; padding:.85rem 1rem; color: var(--ink); font-size:1rem; transition: border-color .2s, box-shadow .2s; }
.pf-input:focus { outline:none; border-color: var(--a); box-shadow: 0 0 0 4px color-mix(in srgb, var(--a) 22%, transparent); }
.pf-input::placeholder { color: color-mix(in srgb, var(--muted) 75%, transparent); }

.pf-code { background: var(--code-bg); color: var(--code-ink); }

.pf-grain { position:fixed; inset:0; pointer-events:none; z-index:1; opacity:.035; background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }

html { scroll-behavior: smooth; }
body { overflow-x: hidden; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .pf-reveal { opacity:1; transform:none; transition:none; }
  .pf-ring, .pf-grad, .pf-marquee, .pf-float, .pf-live, .pf-caret, .pf-aurora, .pf-pop, .pf-fade { animation: none; }
  .pf-bar { transform: scaleX(1); transition: none; }
  .pf-tilt { transform: none !important; }
}
@media print {
  .pf-nav, .pf-grain, canvas { display:none !important; }
  .pf-reveal { opacity:1; transform:none; }
}
@media (forced-colors: active) {
  .pf-card, .pf-btn, .pf-input { border: 1px solid CanvasText; }
  .pf-grad { color: LinkText; background: none; }
}
`;

/* ============================================================
   Utilitaires & petits composants
   ============================================================ */
const THEME_KEY = 'pf-theme';
const safeGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } };

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); obs.disconnect(); }
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`pf-reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setVal(to); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function SectionTitle({ num, kicker, title, subtitle }) {
  return (
    <Reveal className="mb-10 md:mb-14 max-w-3xl">
      <div className="pf-mono text-sm pf-accent mb-3 flex items-center gap-3">
        <span className="inline-block w-8 h-px" style={{ background: 'var(--a)' }} />
        {num} — {kicker}
      </div>
      <h2 className="pf-display pf-h2 pf-ink">{title}</h2>
      {subtitle && <p className="pf-lead pf-muted mt-4">{subtitle}</p>}
    </Reveal>
  );
}

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function tiltMove(e) {
  spotlight(e);
  if (!canHover() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
}
function tiltLeave(e) { e.currentTarget.style.transform = ''; }

/* ============================================================
   Application
   ============================================================ */
export default function Portfolio() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    const t = safeGet(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : 'auto';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('accueil');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [filtre, setFiltre] = useState('Tous');
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({ nom: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);

  /* --- Thème : applique le choix et garde la mémoire --- */
  const cycleTheme = () => {
    const next = theme === 'auto' ? 'light' : theme === 'light' ? 'dark' : 'auto';
    setTheme(next);
    safeSet(THEME_KEY, next);
  };
  const themeMeta = {
    auto: { icon: Monitor, label: "Thème : automatique (suit l'appareil)" },
    light: { icon: Sun, label: 'Thème : clair' },
    dark: { icon: Moon, label: 'Thème : sombre' },
  }[theme];
  const ThemeIcon = themeMeta.icon;

  /* Barre d'état du navigateur (mobile) synchronisée avec le thème */
  useEffect(() => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    const update = () => {
      const bg = rootRef.current ? getComputedStyle(rootRef.current).getPropertyValue('--bg').trim() : '';
      if (bg) meta.setAttribute('content', bg);
    };
    update();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [theme]);

  /* --- Effet machine à écrire --- */
  const phrases = useMemo(
    () => ['Développeur Full Stack .NET & JavaScript', "Concepteur d'API REST", 'Créateur de chatbots IA', 'Bâtisseur de sites e-commerce'],
    []
  );
  const [typed, setTyped] = useState('');
  const [pi, setPi] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = phrases[pi];
    let t;
    if (!deleting && typed === current) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && typed === '') { setDeleting(false); setPi((p) => (p + 1) % phrases.length); }
    else t = setTimeout(() => setTyped(deleting ? current.slice(0, typed.length - 1) : current.slice(0, typed.length + 1)), deleting ? 26 : 65);
    return () => clearTimeout(t);
  }, [typed, deleting, pi, phrases]);

  /* --- Réseau de particules adaptatif (couleur selon le thème) --- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, pts = [], raf, frame = 0, rgb = '167,139,250';
    const mouse = { x: -999, y: -999 };

    const setup = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(60, Math.floor((w * h) / 22000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.5 + 0.7,
      }));
    };
    const readColor = () => {
      if (rootRef.current) {
        const v = getComputedStyle(rootRef.current).getPropertyValue('--particle').trim();
        if (v) rgb = v;
      }
    };
    const draw = () => {
      if (frame++ % 40 === 0) readColor();
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = w; else if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h; else if (p.y > h) p.y = 0;
        }
        ctx.fillStyle = `rgba(${rgb},.55)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${rgb},${0.16 * (1 - d / 120)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 150) {
          ctx.strokeStyle = `rgba(${rgb},${0.3 * (1 - dm / 150)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    const onResize = () => { dpr = Math.min(window.devicePixelRatio || 1, 2); setup(); };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) draw(); };
    setup(); readColor(); draw();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  /* --- Scroll : progression + barre de navigation --- */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  /* --- Section active --- */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  /* --- Menu mobile & modale : verrouillage du scroll + touche Échap --- */
  useEffect(() => {
    const lock = menuOpen || selected;
    document.body.style.overflow = lock ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); setSelected(null); } };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [menuOpen, selected]);
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const go = useCallback((id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nom.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSendStatus('error: Veuillez remplir tous les champs avant d\'envoyer.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setSendStatus('error: Veuillez saisir une adresse email valide.');
      return;
    }
    setSending(true);
    setSendStatus(null);

    // Configuration EmailJS
    const SERVICE_ID = 'service_67c1lzs';
    const TEMPLATE_ID = 'template_zlyynbm';
    const PUBLIC_KEY = 'CNutCVcQi3VYRPfg3';

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: {
            name: formData.nom,
            email: formData.email,
            message: formData.message,
            title: 'Nouveau message depuis le portfolio',
          },
        }),
      });
      if (response.ok) {
        setSendStatus('success');
        setFormData({ nom: '', email: '', message: '' });
      } else {
        const errorText = await response.text();
        setSendStatus(`error: ${response.status} - ${errorText}`);
      }
    } catch (error) {
      setSendStatus(`error: ${error.message}`);
    } finally {
      setSending(false);
    }
  };

  const projetsFiltres = PROJETS.filter((p) => filtre === 'Tous' || p.categorie === filtre);
  const SelIcon = selected?.icon;

  return (
    <div ref={rootRef} data-theme={theme === 'auto' ? undefined : theme} className="pf-root min-h-[100dvh] relative overflow-x-clip">
      <style>{CUSTOM_CSS}</style>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] pf-btn pf-btn-primary">Aller au contenu</a>

      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
      <div className="pf-grain" aria-hidden="true" />

      {/* Halos d'ambiance */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="pf-aurora absolute -top-40 -left-40 w-[70vw] max-w-[560px] aspect-square rounded-full blur-[110px]" style={{ background: 'var(--halo-a)' }} />
        <div className="pf-aurora absolute top-1/3 -right-40 w-[65vw] max-w-[520px] aspect-square rounded-full blur-[110px]" style={{ background: 'var(--halo-b)', animationDelay: '-6s' }} />
        <div className="pf-aurora absolute -bottom-40 left-1/4 w-[65vw] max-w-[520px] aspect-square rounded-full blur-[110px]" style={{ background: 'var(--halo-c)', animationDelay: '-12s' }} />
      </div>

      {/* Barre de progression */}
      <div className="fixed top-0 left-0 h-[3px] z-[60]" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, var(--a), var(--c), var(--b))' }} aria-hidden="true" />

      {/* ============ NAVIGATION ============ */}
      <header className={`pf-nav fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl' : ''}`} style={scrolled ? { background: 'color-mix(in srgb, var(--bg) 82%, transparent)', borderBottom: '1px solid var(--line)' } : undefined}>
        <nav className="pf-wrap h-16 flex items-center justify-between gap-3" aria-label="Navigation principale">
          <button onClick={() => go('accueil')} className="flex items-center gap-3 group min-h-[44px]" aria-label="Ibra Ndao — retour à l'accueil">
            <span className="w-10 h-10 rounded-xl flex items-center justify-center pf-display font-bold text-sm text-white group-hover:rotate-6 transition-transform" style={{ background: 'linear-gradient(135deg, var(--btn-from), var(--btn-to))' }}>IN</span>
            <span className="pf-display font-semibold pf-ink hidden sm:block">Ibra Ndao</span>
          </button>

          <div className="hidden md:flex items-center gap-0.5">
            {SECTIONS.map((s) => (
              <button key={s.id} onClick={() => go(s.id)} className="pf-nav-link" aria-current={active === s.id ? 'true' : undefined}>{s.label}</button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={cycleTheme} className="pf-icon-btn" aria-label={themeMeta.label} title={themeMeta.label}>
              <ThemeIcon size={19} />
            </button>
            <div className="hidden lg:block">
              <button onClick={() => go('contact')} className="pf-btn pf-btn-primary !min-h-[44px] !py-2 text-sm">
                Travaillons ensemble <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="md:hidden">
              <button className="pf-icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Menu mobile plein écran */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden pf-fade flex flex-col pt-20 pb-8 px-6" style={{ background: 'color-mix(in srgb, var(--bg) 96%, transparent)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}>
          <div className="flex-1 flex flex-col justify-center gap-1">
            {SECTIONS.map((s, i) => (
              <button key={s.id} onClick={() => go(s.id)} className="pf-display text-3xl font-semibold text-left py-3 border-b pf-sep flex items-center justify-between" style={{ color: active === s.id ? 'var(--accent-text)' : 'var(--ink)' }}>
                <span><span className="pf-mono text-sm pf-muted mr-3">0{i + 1}</span>{s.label}</span>
                <ArrowRight size={20} className="pf-muted" />
              </button>
            ))}
          </div>
          <button onClick={() => go('contact')} className="pf-btn pf-btn-primary w-full mt-6">Travaillons ensemble <ArrowUpRight size={18} /></button>
        </div>
      )}

      <main id="contenu" className="relative z-10">
        {/* ============ ACCUEIL ============ */}
        <section id="accueil" className="min-h-[100dvh] flex items-center pt-24 pb-14">
          <div className="pf-wrap grid lg:grid-cols-[1.15fr_.85fr] gap-12 lg:gap-14 items-center">
            <div className="min-w-0">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm mb-6" style={{ color: 'var(--ok)', background: 'var(--ok-bg)', border: '1px solid color-mix(in srgb, var(--ok) 35%, transparent)' }}>
                  <span className="w-2 h-2 rounded-full pf-live" style={{ background: 'var(--ok)' }} />
                  Disponible pour de nouvelles opportunités
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="pf-display pf-h1 pf-ink">
                  Salut, je suis <span className="pf-grad">Ibra&nbsp;Ndao</span>.
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="pf-mono text-base sm:text-lg md:text-xl mt-5 min-h-[3.2rem] sm:min-h-[2rem] break-words" style={{ color: 'var(--b)' }} aria-label="Développeur Full Stack .NET et JavaScript">
                  <span aria-hidden="true">&gt; {typed}<span className="pf-caret">▌</span></span>
                </p>
              </Reveal>
              <Reveal delay={240}>
                <p className="pf-lead pf-muted mt-5 max-w-xl">
                  Diplômé en Techniques de l'informatique (Programmation Web et IA), je conçois des applications web fiables :
                  API REST en ASP.NET Core, interfaces React soignées et chatbots intelligents. Basé à Montréal.
                </p>
              </Reveal>
              <Reveal delay={320} className="flex flex-col sm:flex-row gap-3 mt-8">
                <button onClick={() => go('projets')} className="pf-btn pf-btn-primary group">
                  Voir mes projets <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => go('contact')} className="pf-btn pf-btn-ghost"><Mail size={18} /> Me contacter</button>
              </Reveal>
              <Reveal delay={400} className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-8 pf-muted">
                <a href="https://github.com/NdaoHalil97" target="_blank" rel="noopener noreferrer" className="pf-icon-btn" aria-label="GitHub"><Github className="w-5 h-5" /></a>
                <a href="https://www.linkedin.com/in/ibra-ndao-7a8a1229b/" target="_blank" rel="noopener noreferrer" className="pf-icon-btn" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                <a href="mailto:ndaoibra034@gmail.com" className="pf-icon-btn" aria-label="Envoyer un email"><Mail className="w-5 h-5" /></a>
                <span className="inline-flex items-center gap-2 text-sm"><MapPin size={16} /> Lachine, Québec</span>
              </Reveal>
            </div>

            {/* Avatar + carte code */}
            <Reveal delay={200} className="relative min-w-0 max-w-md w-full mx-auto lg:max-w-none">
              <div className="relative flex justify-center mb-8">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44">
                  <div className="pf-ring absolute inset-0 rounded-full blur-[2px]" />
                  <div className="absolute inset-[5px] rounded-full flex items-center justify-center" style={{ background: 'var(--bg-soft)' }}>
                    <span className="pf-display text-5xl sm:text-6xl font-bold pf-grad">IN</span>
                  </div>
                  {[['C#', '-top-2 -left-6', '#7c3aed,#db2777'], ['React', 'top-4 -right-10', '#0891b2,#2563eb'], ['Python', '-bottom-1 -left-10', '#d97706,#dc2626'], ['SQL', 'bottom-2 -right-6', '#059669,#0d9488']].map(([t, pos, g]) => (
                    <span key={t} className={`absolute ${pos} px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg`} style={{ background: `linear-gradient(90deg,${g})` }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="pf-float relative rounded-2xl overflow-hidden pf-code" style={{ border: '1px solid var(--line)', boxShadow: 'var(--shadow)' }}>
                <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,.08)', background: 'rgba(255,255,255,.03)' }}>
                  <span className="w-3 h-3 rounded-full bg-red-400/80" /><span className="w-3 h-3 rounded-full bg-yellow-400/80" /><span className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="pf-mono text-xs ml-3 opacity-70">ibra.config.js</span>
                </div>
                <pre className="pf-mono text-[12.5px] sm:text-sm leading-7 p-4 sm:p-5 overflow-x-auto">
<span style={{ color: '#c4b5fd' }}>const</span> <span style={{ color: '#67e8f9' }}>ibra</span> = {'{'}{'\n'}
{'  '}role: <span style={{ color: '#86efac' }}>"Full Stack .NET & JS"</span>,{'\n'}
{'  '}formation: <span style={{ color: '#86efac' }}>"DEC Teccart · Web & IA"</span>,{'\n'}
{'  '}stack: [<span style={{ color: '#86efac' }}>"ASP.NET Core"</span>, <span style={{ color: '#86efac' }}>"React"</span>,{'\n'}
{'          '}<span style={{ color: '#86efac' }}>"Python"</span>, <span style={{ color: '#86efac' }}>"SQL"</span>],{'\n'}
{'  '}langues: [<span style={{ color: '#86efac' }}>"FR"</span>, <span style={{ color: '#86efac' }}>"EN"</span>],{'\n'}
{'  '}ville: <span style={{ color: '#86efac' }}>"Montréal, QC"</span>,{'\n'}
{'  '}ouvertAuxOffres: <span style={{ color: '#fcd34d' }}>true</span>{'\n'}
{'}'};
                </pre>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Bandeau technologies */}
        <div className="py-5 overflow-hidden" style={{ borderBlock: '1px solid var(--line)', background: 'var(--surface)' }} aria-hidden="true">
          <div className="pf-marquee flex w-max gap-10 pf-mono text-sm pf-muted">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">{t}<span style={{ color: 'var(--a)' }}>✦</span></span>
            ))}
          </div>
        </div>

        {/* ============ À PROPOS ============ */}
        <section id="apropos" className="pf-section">
          <div className="pf-wrap">
            <SectionTitle num="01" kicker="à propos" title="Du code propre, des produits utiles." subtitle="Je transforme des besoins concrets en applications simples à utiliser et solides à maintenir." />
            <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-5 md:gap-6">
              <Reveal className="pf-card p-6 sm:p-8 md:p-10">
                <p className="pf-lead pf-ink-soft">
                  Diplômé d'un <b className="pf-ink">DEC en Techniques de l'informatique</b> (Institut Teccart, spécialisation Programmation Web et
                  Intelligence Artificielle), j'ai fait mes armes lors d'un stage de <b className="pf-ink">240 heures chez Studio Orfolio</b> :
                  API REST, plateforme RH et bases de données SQL Server, en équipe Agile.
                </p>
                <p className="pf-lead pf-ink-soft mt-5">
                  Aujourd'hui, je poursuis avec des projets web et IA pour <b className="pf-ink">FreewayPulse</b> en télétravail (sites e-commerce
                  React/Laravel, chatbots Python), tout en travaillant comme agent administratif dans le réseau de la santé — un environnement qui m'a
                  appris la rigueur, la confidentialité et le sens du service.
                </p>
                <div className="grid sm:grid-cols-3 gap-3 mt-8">
                  {[['API & Backend', 'ASP.NET Core, REST, SQL'], ['Interfaces', 'React, Tailwind, UX soignée'], ['IA appliquée', 'Chatbots, NLP, OpenAI']].map(([t, d]) => (
                    <div key={t} className="pf-chip p-4">
                      <div className="font-semibold pf-ink text-sm">{t}</div>
                      <div className="text-xs pf-muted mt-1">{d}</div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-4 content-start">
                {[{ n: 240, s: '+', l: 'heures de stage' }, { n: 3, s: '', l: 'expériences' }, { n: 8, s: '', l: 'projets réalisés' }, { n: 15, s: '+', l: 'technologies' }].map((st, i) => (
                  <Reveal key={st.l} delay={i * 90} className="pf-card p-5 sm:p-6 text-center">
                    <div className="pf-display text-4xl sm:text-5xl font-bold pf-grad"><Counter to={st.n} suffix={st.s} /></div>
                    <div className="text-sm pf-muted mt-2">{st.l}</div>
                  </Reveal>
                ))}
                <Reveal delay={400} className="pf-card p-5 sm:p-6 col-span-2 flex items-center gap-4">
                  <div className="pf-icon-box w-12 h-12 rounded-xl flex items-center justify-center shrink-0"><GraduationCap className="w-6 h-6" /></div>
                  <div className="min-w-0">
                    <div className="font-semibold pf-ink">DEC · Institut Teccart</div>
                    <div className="text-sm pf-muted">Janvier 2023 – Août 2025 · Montréal</div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PARCOURS ============ */}
        <section id="experience" className="pf-section">
          <div className="pf-wrap">
            <SectionTitle num="02" kicker="parcours" title="Expériences professionnelles" subtitle="Entre développement logiciel et secteur de la santé." />
            <div className="relative pl-7 sm:pl-10">
              <div className="absolute left-[9px] sm:left-[13px] top-2 bottom-2 w-px" style={{ background: 'linear-gradient(to bottom, var(--a), var(--b), transparent)' }} />
              {EXPERIENCES.map((x, i) => {
                const Icon = x.icon;
                return (
                  <Reveal key={x.org} delay={i * 80} className="relative mb-6 md:mb-8 last:mb-0">
                    <span className="absolute -left-7 sm:-left-10 top-7 w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-soft)', border: `2px solid ${x.actif ? 'var(--ok)' : 'var(--a)'}` }}>
                      <span className={`w-2 h-2 rounded-full ${x.actif ? 'pf-live' : ''}`} style={{ background: x.actif ? 'var(--ok)' : 'var(--a)' }} />
                    </span>
                    <div className="pf-card pf-spot p-5 sm:p-7 md:p-9" onMouseMove={spotlight}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5 relative">
                        <div className="flex items-start gap-4 min-w-0">
                          <div className="pf-icon-box w-12 h-12 rounded-xl flex items-center justify-center shrink-0"><Icon className="w-6 h-6" /></div>
                          <div className="min-w-0">
                            <h3 className="pf-display text-xl sm:text-2xl font-semibold pf-ink leading-snug">{x.role}</h3>
                            <div className="font-medium mt-0.5 pf-accent">{x.org}</div>
                          </div>
                        </div>
                        <div className="text-sm pf-muted sm:text-right shrink-0">
                          <div className="pf-mono">{x.periode}</div>
                          <div className="flex items-center gap-1.5 sm:justify-end mt-1"><MapPin size={13} /> {x.lieu}</div>
                          {x.actif && <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ color: 'var(--ok)', background: 'var(--ok-bg)', border: '1px solid color-mix(in srgb, var(--ok) 35%, transparent)' }}>En cours</span>}
                        </div>
                      </div>
                      <ul className="space-y-2.5 relative">
                        {x.points.map((p) => (
                          <li key={p} className="flex gap-3 pf-ink-soft">
                            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--a)' }} />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ PROJETS ============ */}
        <section id="projets" className="pf-section">
          <div className="pf-wrap">
            <SectionTitle num="03" kicker="projets" title="Ce que j'ai construit" subtitle="Projets professionnels, académiques et personnels : de l'API au site e-commerce. Touchez un projet pour voir le détail." />

            <Reveal className="flex flex-wrap gap-2 mb-8 md:mb-10" >
              <div role="tablist" aria-label="Filtrer les projets" className="flex flex-wrap gap-2">
                {FILTRES.map((f) => (
                  <button key={f} role="tab" aria-selected={filtre === f} onClick={() => setFiltre(f)}
                    className="px-4 min-h-[44px] rounded-full text-sm font-medium transition-colors"
                    style={filtre === f ? { background: 'var(--ink)', color: 'var(--bg)', border: '1px solid var(--ink)' } : { border: '1px solid var(--line)', color: 'var(--muted)', background: 'var(--surface)' }}>
                    {f}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
              {projetsFiltres.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.titre} delay={(i % 2) * 90} className={p.vedette && filtre === 'Tous' ? 'sm:col-span-2' : ''}>
                    <article
                      className={`pf-card pf-spot pf-tilt h-full flex flex-col overflow-hidden group cursor-pointer ${p.vedette && filtre === 'Tous' ? 'md:flex-row' : ''}`}
                      style={{ borderTop: `3px solid ${p.from}` }}
                      onMouseMove={tiltMove} onMouseLeave={tiltLeave}
                      onClick={() => setSelected(p)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(p); } }}
                      tabIndex={0} role="button" aria-label={`Voir le détail du projet ${p.titre}`}
                    >
                      <div className={`relative overflow-hidden shrink-0 ${p.vedette && filtre === 'Tous' ? 'h-44 md:h-auto md:w-[42%]' : 'h-40 sm:h-44'}`} style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
                        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,.85) 1px, transparent 0)', backgroundSize: '18px 18px' }} />
                        <div className="absolute right-5 top-14 w-32 sm:w-40 rounded-lg p-2.5 space-y-1.5 group-hover:-translate-y-1 transition-transform" style={{ background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.35)', backdropFilter: 'blur(4px)' }} aria-hidden="true">
                          <div className="h-2 w-2/3 rounded bg-white/70" /><div className="h-1.5 w-full rounded bg-white/40" /><div className="h-1.5 w-5/6 rounded bg-white/40" />
                          <div className="flex gap-1.5 pt-1"><div className="h-5 w-10 rounded bg-white/60" /><div className="h-5 w-10 rounded bg-white/30" /></div>
                        </div>
                        <div className="absolute -right-6 -bottom-8 opacity-25 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500" aria-hidden="true"><Icon className="w-40 h-40 text-white" strokeWidth={1} /></div>
                        <div className="absolute left-5 top-5 flex items-center gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-white/70" /><span className="w-2.5 h-2.5 rounded-full bg-white/50" /><span className="w-2.5 h-2.5 rounded-full bg-white/30" /></div>
                        <div className="absolute left-5 bottom-5 w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(0,0,0,.28)', border: '1px solid rgba(255,255,255,.3)', backdropFilter: 'blur(6px)' }}><Icon className="w-7 h-7 text-white" /></div>
                        <div className="absolute right-4 top-4 flex gap-2">
                          {p.tag && <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-slate-900">{p.tag}</span>}
                          <span className="px-2.5 py-1 rounded-full text-xs text-white" style={{ background: 'rgba(0,0,0,.35)', border: '1px solid rgba(255,255,255,.25)' }}>{p.annee}</span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex flex-col flex-1 relative min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h3 className="pf-display text-xl sm:text-2xl font-semibold pf-ink">{p.titre}</h3>
                          <span className="pf-mono text-xs pf-muted rounded-md px-2 py-0.5 shrink-0" style={{ border: '1px solid var(--line)' }}>{p.categorie}</span>
                        </div>
                        <p className="text-sm pf-accent font-medium mb-3">{p.sousTitre}</p>
                        <p className="pf-muted leading-relaxed">{p.description}</p>
                        <div className="flex flex-wrap gap-2 mt-5 flex-1 content-end">
                          {p.technologies.map((t) => <span key={t} className="pf-chip pf-mono text-xs px-2.5 py-1">{t}</span>)}
                        </div>
                        <div className="mt-5 pt-4 flex items-center justify-between gap-3 text-sm font-semibold" style={{ borderTop: '1px solid var(--line)' }}>
                          <span className="pf-accent inline-flex items-center gap-1.5">Voir le détail <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
                          {p.site && <span className="pf-muted inline-flex items-center gap-1.5 font-medium"><Globe size={14} /> En ligne</span>}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ COMPÉTENCES ============ */}
        <section id="competences" className="pf-section">
          <div className="pf-wrap">
            <SectionTitle num="04" kicker="compétences" title="Ma boîte à outils" subtitle="Les technologies que j'utilise, avec mon niveau d'aisance estimé." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {COMPETENCES.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.categorie} delay={(i % 3) * 80} className="pf-card p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="pf-icon-box w-10 h-10 rounded-xl flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                      <h3 className="pf-display text-lg sm:text-xl font-semibold pf-ink">{c.categorie}</h3>
                    </div>
                    <div className="space-y-4">
                      {c.skills.map(([name, lvl]) => (
                        <div key={name}>
                          <div className="flex justify-between text-sm mb-1.5">
                            <span className="pf-ink-soft">{name}</span>
                            <span className="pf-mono text-xs pf-muted">{lvl}%</span>
                          </div>
                          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--chip)' }} role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={lvl}>
                            <div className="pf-bar h-full rounded-full" style={{ width: `${lvl}%`, background: 'linear-gradient(90deg, var(--a), var(--b))' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                );
              })}
              <Reveal delay={160} className="pf-card p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-6">
                  <div className="pf-icon-box w-10 h-10 rounded-xl flex items-center justify-center"><Users className="w-5 h-5" /></div>
                  <h3 className="pf-display text-lg sm:text-xl font-semibold pf-ink">Savoir-être</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SOFT_SKILLS.map((s) => <span key={s} className="pf-chip text-sm px-3 py-1.5">{s}</span>)}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="pf-section">
          <div className="pf-wrap">
            <SectionTitle num="05" kicker="contact" title="Discutons de votre projet." subtitle="Une offre, une idée, une question ? Je réponds rapidement." />
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-5 md:gap-6">
              <Reveal className="space-y-4 min-w-0">
                {[
                  { icon: Mail, label: 'Email', value: 'ndaoibra034@gmail.com', href: 'mailto:ndaoibra034@gmail.com' },
                  { icon: Phone, label: 'Téléphone', value: '+1 (438) 622-3252', href: 'tel:+14386223252' },
                  { icon: MapPin, label: 'Localisation', value: 'Lachine, Montréal (Québec)', href: null },
                ].map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <div className="pf-card p-4 sm:p-5 flex items-center gap-4">
                      <div className="pf-icon-box w-11 h-11 rounded-xl flex items-center justify-center shrink-0"><Icon className="w-5 h-5" /></div>
                      <div className="min-w-0">
                        <div className="text-xs pf-muted">{label}</div>
                        <div className="font-medium pf-ink break-words">{value}</div>
                      </div>
                    </div>
                  );
                  return href ? <a key={label} href={href} className="block">{inner}</a> : <div key={label}>{inner}</div>;
                })}
                <div className="grid grid-cols-2 gap-4">
                  <a href="https://github.com/NdaoHalil97" target="_blank" rel="noopener noreferrer" className="pf-card p-4 sm:p-5 flex items-center justify-center gap-3 pf-ink">
                    <Github className="w-6 h-6" /> <span className="font-semibold">GitHub</span>
                  </a>
                  <a href="https://www.linkedin.com/in/ibra-ndao-7a8a1229b/" target="_blank" rel="noopener noreferrer" className="pf-card p-4 sm:p-5 flex items-center justify-center gap-3 pf-ink">
                    <Linkedin className="w-6 h-6" style={{ color: '#0a66c2' }} /> <span className="font-semibold">LinkedIn</span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={100} className="min-w-0">
                <form onSubmit={handleSubmit} className="pf-card p-5 sm:p-7 md:p-9 space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-medium mb-2 pf-ink">Nom</label>
                      <input id="nom" type="text" name="nom" value={formData.nom} onChange={handleInputChange} className="pf-input" placeholder="Votre nom" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2 pf-ink">Email</label>
                      <input id="email" type="email" name="email" value={formData.email} onChange={handleInputChange} className="pf-input" placeholder="vous@exemple.com" autoComplete="email" inputMode="email" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 pf-ink">Message</label>
                    <textarea id="message" rows={6} name="message" value={formData.message} onChange={handleInputChange} className="pf-input resize-none" placeholder="Parlez-moi de votre projet..." />
                  </div>
                  <button type="submit" disabled={sending} className="pf-btn pf-btn-primary w-full">
                    <Send size={18} /> {sending ? 'Envoi en cours...' : 'Envoyer le message'}
                  </button>
                  <div aria-live="polite">
                    {sendStatus === 'success' && (
                      <p role="status" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm" style={{ color: 'var(--ok)', background: 'var(--ok-bg)', border: '1px solid color-mix(in srgb, var(--ok) 35%, transparent)' }}>
                        <CheckCircle2 size={18} /> Message envoyé ! Je vous réponds très bientôt.
                      </p>
                    )}
                    {sendStatus && sendStatus.startsWith('error') && (
                      <p role="alert" className="flex items-start gap-2 rounded-xl px-4 py-3 text-sm break-words" style={{ color: 'var(--err)', background: 'var(--err-bg)', border: '1px solid color-mix(in srgb, var(--err) 35%, transparent)' }}>
                        <AlertCircle size={18} className="shrink-0 mt-0.5" /> {sendStatus.replace(/^error:\s*/, '')}
                      </p>
                    )}
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ============ PIED DE PAGE ============ */}
      <footer className="relative z-10 py-10" style={{ borderTop: '1px solid var(--line)', paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}>
        <div className="pf-wrap flex flex-col md:flex-row items-center justify-between gap-6 text-sm pf-muted text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg flex items-center justify-center pf-display font-bold text-xs text-white shrink-0" style={{ background: 'linear-gradient(135deg, var(--btn-from), var(--btn-to))' }}>IN</span>
            <span>© {new Date().getFullYear()} Ibra Ndao · Développeur Full Stack .NET & JavaScript</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://github.com/NdaoHalil97" target="_blank" rel="noopener noreferrer" className="pf-icon-btn" aria-label="GitHub"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/ibra-ndao-7a8a1229b/" target="_blank" rel="noopener noreferrer" className="pf-icon-btn" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:ndaoibra034@gmail.com" className="pf-icon-btn" aria-label="Email"><Mail className="w-5 h-5" /></a>
            <button onClick={() => go('accueil')} className="pf-icon-btn" aria-label="Retour en haut"><ArrowUp className="w-5 h-5" /></button>
          </div>
        </div>
      </footer>

      {/* ============ MODALE PROJET ============ */}
      {selected && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6 pf-fade" role="dialog" aria-modal="true" aria-label={`Détail du projet ${selected.titre}`}>
          <button className="absolute inset-0 w-full h-full cursor-default" style={{ background: 'rgba(8,8,24,.6)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }} onClick={() => setSelected(null)} aria-label="Fermer" tabIndex={-1} />
          <div className="pf-pop relative w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl" style={{ background: 'var(--bg-soft)', border: '1px solid var(--line)', boxShadow: 'var(--shadow)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
            <div className="relative h-36 sm:h-44" style={{ background: `linear-gradient(135deg, ${selected.from}, ${selected.to})` }}>
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,.85) 1px, transparent 0)', backgroundSize: '18px 18px' }} />
              <SelIcon className="absolute -right-4 -bottom-6 w-44 h-44 text-white opacity-25" strokeWidth={1} />
              <div className="absolute left-6 bottom-5 w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(0,0,0,.28)', border: '1px solid rgba(255,255,255,.3)' }}><SelIcon className="w-7 h-7 text-white" /></div>
              <button onClick={() => setSelected(null)} className="absolute right-4 top-4 w-11 h-11 rounded-full flex items-center justify-center text-white" style={{ background: 'rgba(0,0,0,.4)', border: '1px solid rgba(255,255,255,.3)' }} aria-label="Fermer la fenêtre" autoFocus><X size={20} /></button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="pf-mono text-xs pf-muted rounded-md px-2 py-0.5" style={{ border: '1px solid var(--line)' }}>{selected.categorie}</span>
                <span className="pf-mono text-xs pf-muted">{selected.annee}</span>
              </div>
              <h3 className="pf-display text-2xl sm:text-3xl font-bold pf-ink">{selected.titre}</h3>
              <p className="pf-accent font-medium mt-1">{selected.sousTitre}</p>
              <p className="pf-ink-soft leading-relaxed mt-4">{selected.description}</p>
              <ul className="mt-5 space-y-2">
                {selected.points.map((pt) => (
                  <li key={pt} className="flex gap-3 pf-ink-soft"><Check className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--ok)' }} />{pt}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-6">
                {selected.technologies.map((t) => <span key={t} className="pf-chip pf-mono text-xs px-2.5 py-1">{t}</span>)}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                {selected.site && (
                  <a href={selected.site} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-primary"><Globe size={18} /> Visiter le site <ExternalLink size={15} /></a>
                )}
                {selected.lien && (
                  <a href={selected.lien} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-ghost"><Github className="w-[18px] h-[18px]" /> Voir le code <ExternalLink size={15} /></a>
                )}
                {!selected.site && !selected.lien && (
                  <p className="text-sm pf-muted">Code privé : démonstration disponible sur demande via le formulaire de contact.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
