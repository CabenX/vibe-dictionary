import type { DomainMeta } from '../types/dictionary.ts'

export const DOMAINS: DomainMeta[] = [
  {
    id: 'gamedev',
    name: { en: 'Video games', fr: 'Jeux vidéo' },
    tagline: { en: 'Describe how a game should play.', fr: 'Décris les sensations et les mécaniques d’un jeu.' },
    searchAliases: {
      en: ['game', 'video game', 'game dev', 'game development', 'gameplay', 'platformer', 'game feel', 'level design', 'controls', 'physics'],
      fr: ['jeu', 'jeu vidéo', 'game dev', 'gameplay', 'jeu de plateforme', 'sensations de jeu', 'level design', 'contrôles', 'physique'],
    },
    icon: 'gamepad-2',
  },
  {
    id: 'ai-video',
    name: { en: 'AI video & anime', fr: 'Vidéo IA & anime' },
    tagline: { en: 'Direct the camera, keep characters consistent and animate a scene.', fr: 'Dirige la caméra, garde les mêmes personnages et anime une scène.' },
    searchAliases: {
      en: ['AI video generation', 'anime', 'cinematic prompt', 'Kling', 'Veo', 'Sora', 'Runway', 'Hailuo'],
      fr: ['génération vidéo IA', 'anime', 'dessin animé', 'prompt cinéma', 'Kling', 'Veo', 'Sora', 'Runway', 'Hailuo'],
    },
    icon: 'clapperboard',
  },
  {
    id: 'web-ui',
    name: { en: 'Web / UI-UX', fr: 'Web / UI-UX' },
    tagline: { en: 'Describe a web interface.', fr: 'Décris une interface web.' },
    searchAliases: {
      en: ['website', 'web app', 'user interface', 'web design', 'ui', 'ux', 'landing page', 'frontend', 'css', 'layout', 'mockup', 'dashboard'],
      fr: ['site internet', 'site web', 'application web', 'interface utilisateur', 'maquette', 'page d’accueil', 'mise en page', 'front-end', 'css', 'tableau de bord'],
    },
    icon: 'monitor',
  },
  {
    id: 'ai-agents',
    name: { en: 'AI & Agents', fr: 'IA & Agents' },
    tagline: { en: 'Describe how an agent should think and act.', fr: 'Décris comment un agent doit réfléchir et agir.' },
    searchAliases: {
      en: ['artificial intelligence', 'ai agent', 'llm', 'language model', 'prompt', 'prompting', 'mcp', 'tool use', 'context window', 'rag', 'automation', 'chatbot', 'vibecoding'],
      fr: ['intelligence artificielle', 'agent ia', 'llm', 'modèle de langage', 'prompt', 'mcp', 'outils', 'fenêtre de contexte', 'rag', 'automatisation', 'chatbot', 'vibecoding'],
    },
    icon: 'bot',
  },
  {
    id: 'audio',
    name: { en: 'Audio / Sound Design', fr: 'Audio / Design sonore' },
    tagline: { en: 'Describe the sound you want.', fr: 'Décris le son que tu veux.' },
    searchAliases: {
      en: ['sound', 'music', 'podcast', 'mixing', 'mastering', 'voice', 'sfx', 'sound effects', 'recording', 'equalizer'],
      fr: ['son', 'musique', 'podcast', 'mixage', 'mastering', 'voix', 'bruitage', 'effets sonores', 'enregistrement', 'égaliseur'],
    },
    icon: 'audio-waveform',
  },
  {
    id: 'video',
    name: { en: 'Video / Editing', fr: 'Vidéo / Montage' },
    tagline: { en: 'Describe how a video should look and flow.', fr: 'Décris le rendu et le rythme d’une vidéo.' },
    searchAliases: {
      en: ['video editing', 'youtube', 'film', 'clip', 'footage', 'montage', 'cinematography', 'camera', 'shot', 'color grading', 'short'],
      fr: ['montage vidéo', 'youtube', 'film', 'clip', 'rushes', 'cadrage', 'caméra', 'plan', 'étalonnage', 'short'],
    },
    icon: 'film',
  },
  {
    id: 'typography',
    name: { en: 'Typography', fr: 'Typographie' },
    tagline: { en: 'Describe how text should read and feel.', fr: 'Décris la lecture et le caractère d’un texte.' },
    searchAliases: {
      en: ['fonts', 'typeface', 'lettering', 'text', 'headline', 'line height', 'kerning', 'readability', 'type scale'],
      fr: ['police', 'police de caractères', 'fonte', 'lettrage', 'texte', 'titre', 'interlignage', 'crénage', 'lisibilité'],
    },
    icon: 'type',
  },
  {
    id: '3d-lighting',
    name: { en: '3D & Lighting', fr: '3D & Lumière' },
    tagline: { en: 'Describe a 3D scene and its light.', fr: 'Décris une scène 3D et son éclairage.' },
    searchAliases: {
      en: ['3d', 'lighting', 'render', 'rendering', 'three.js', 'blender', 'shader', 'material', 'texture', 'shadows', 'camera lens'],
      fr: ['3d', 'lumière', 'éclairage', 'rendu', 'three.js', 'blender', 'shader', 'matériau', 'texture', 'ombres'],
    },
    icon: 'box',
  },
  {
    id: 'motion-ui',
    name: { en: 'Motion UI', fr: 'Animation UI' },
    tagline: { en: 'Describe how an interface should move.', fr: 'Décris comment une interface doit bouger.' },
    searchAliases: {
      en: ['animation', 'motion design', 'transition', 'micro interaction', 'hover effect', 'scroll animation', 'easing', 'spring', 'keyframes'],
      fr: ['animation', 'motion design', 'transition', 'micro-interaction', 'effet au survol', 'animation au défilement', 'courbe d’accélération', 'ressort', 'images clés'],
    },
    icon: 'sparkles',
  },
  {
    id: 'engineering',
    name: { en: 'Backend & Architecture', fr: 'Backend & Architecture' },
    tagline: { en: 'Describe how the system behind the screen should work.', fr: 'Décris le fonctionnement du système derrière l’écran.' },
    searchAliases: {
      en: ['backend', 'architecture', 'server', 'api', 'database', 'cache', 'deployment', 'scaling', 'performance', 'security', 'bug', 'devops'],
      fr: ['back-end', 'serveur', 'architecture logicielle', 'api', 'base de données', 'cache', 'déploiement', 'montée en charge', 'performance', 'sécurité', 'bug'],
    },
    icon: 'server',
  },
  {
    id: 'copy-product',
    name: { en: 'Copy & Product', fr: 'Copywriting & Produit' },
    tagline: { en: 'Describe what the product says and why people stay.', fr: 'Décris ce que dit le produit et pourquoi les gens restent.' },
    searchAliases: {
      en: ['copywriting', 'marketing', 'product', 'headline', 'call to action', 'cta', 'onboarding', 'conversion', 'pricing', 'positioning', 'growth'],
      fr: ['rédaction', 'marketing', 'produit', 'accroche', 'appel à l’action', 'cta', 'parcours d’accueil', 'conversion', 'tarification', 'positionnement', 'croissance'],
    },
    icon: 'megaphone',
  },
]
