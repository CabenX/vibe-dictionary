import type { TermEntry } from '../../types/dictionary.ts'

export const motionUiTerms: TermEntry[] = [
  {
    id: 'spring-physics',
    domain: 'motion-ui',
    subCategory: { en: 'Physics and curves', fr: 'Physique et courbes' },
    term: 'Spring Physics',
    localTerm: { fr: 'Animation par ressort' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Motion driven by mass, stiffness and damping rather than a fixed duration, so elements preserve velocity and settle organically.',
      fr: 'Un mouvement piloté par une masse, une raideur et un amortissement plutôt que par une durée fixe, pour garder l’élan et se stabiliser naturellement.',
    },
    whyItMatters: {
      en: 'It replaces robotic fixed-duration transitions with fluid, velocity-preserving motion like iOS sheets and popovers.',
      fr: 'Ce mot remplace des transitions rigides à durée fixe par un mouvement vivant qui conserve la vitesse, façon iOS.',
    },
    symptoms: {
      en: ['animation feels robotic and stiff', 'iOS natural bounce feel', 'Framer Motion spring', 'smooth organic UI motion', 'cards snap rigidly'],
      fr: ['animation robotique et raide', 'rebond naturel façon Apple', 'ressort Framer Motion', 'mouvement d’interface organique', 'ouverture trop mécanique'],
    },
    vaguePrompt: {
      en: 'Make the modal open with a natural Apple-like bounce instead of a boring CSS fade.',
      fr: 'Fais s’ouvrir la fenêtre avec un mouvement naturel façon Apple plutôt qu’un fondu plat.',
    },
    promptTemplate: {
      en: 'Animate the popover with spring physics (stiffness: 380, damping: 28, mass: 0.9) on scale from 0.94 to 1 and opacity from 0 to 1, inheriting velocity if interrupted.',
      fr: 'Anime l’ouverture du popover avec une physique spring (stiffness : 380, damping : 28, mass : 0,9) sur scale de 0,94 à 1 et opacity de 0 à 1, en conservant la vitesse en cas d’interruption.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.22, 1.38, 0.36, 1],
      durationMs: 620,
    },
  },
  {
    id: 'staggered-entrance',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Staggered Entrance',
    localTerm: { fr: 'Entrée échelonnée (cascade)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Items in a list or grid animate in one shortly after another (such as 40ms apart) instead of appearing as a single heavy wall.',
      fr: 'Les éléments d’une liste ou d’une grille apparaissent l’un après l’autre avec un léger décalage (par exemple 40ms) au lieu de surgir d’un seul bloc.',
    },
    whyItMatters: {
      en: 'It guides the eye across cards in reading order while capping total cascade delay so the user never waits.',
      fr: 'Ce mot guide le regard dans l’ordre de lecture tout en plafonnant le délai total pour ne jamais ralentir l’utilisateur.',
    },
    symptoms: {
      en: ['cards appear one after another', 'cascade list animation', 'grid items fade in sequence', 'waterfall entrance effect', 'whole page pops in clumsily'],
      fr: ['cartes qui arrivent l’une après l’autre', 'animation de liste en cascade', 'apparition décalée de la grille', 'effet vague à l’affichage', 'tout apparaît d’un bloc brutal'],
    },
    vaguePrompt: {
      en: 'Have the dashboard cards fade in nicely one by one instead of all at the same time.',
      fr: 'Fais apparaître les cartes du tableau de bord une par une en douceur plutôt que toutes d’un coup.',
    },
    promptTemplate: {
      en: 'Use a staggered entrance on the grid cards: translateY(12px -> 0) and opacity(0 -> 1) over 260ms ease-out, with a 40ms stagger per item capped at 320ms total.',
      fr: 'Applique une entrée échelonnée (stagger) aux cartes : translateY(12px -> 0) et opacity(0 -> 1) en 260ms ease-out, avec 40ms de décalage par carte plafonné à 320ms au total.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 6,
      beforeStyle: { gap: '2px', opacity: '0.5' },
      afterStyle: { gap: '10px', opacity: '1' },
    },
  },
  {
    id: 'scrollytelling',
    domain: 'motion-ui',
    subCategory: { en: 'Scroll motion', fr: 'Animation au défilement' },
    term: 'Scrollytelling',
    localTerm: { fr: 'Narration au défilement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sticky visual stage updates step by step as narrative text chapters scroll past it, turning a long story into an interactive sequence.',
      fr: 'Une scène visuelle épinglée évolue étape par étape pendant que les paragraphes défilent à côté, transformant un récit en séquence interactive.',
    },
    whyItMatters: {
      en: 'It specifies a pinned graphic synchronized to discrete chapter triggers without hijacking native browser scroll speed.',
      fr: 'Ce mot demande un visuel sticky synchronisé à des chapitres précis, sans jamais confisquer ni bloquer la molette native du navigateur.',
    },
    symptoms: {
      en: ['Apple product page scroll story', 'NYT interactive article scroll', 'diagram stays fixed while text scrolls by', 'step by step scroll narrative', 'landing page story chapters'],
      fr: ['page produit façon Apple au scroll', 'article interactif qui évolue en descendant', 'visuel fixe qui change selon le paragraphe', 'histoire étape par étape au défilement', 'chapitres animés au scroll'],
    },
    vaguePrompt: {
      en: 'Make a cool landing page where the diagram on the right changes as you read down the left side.',
      fr: 'Fais une belle page où le schéma à droite change au fur et à mesure qu’on lit à gauche.',
    },
    promptTemplate: {
      en: 'Build a scrollytelling section: keep a sticky right-hand stage (top: 15vh) across 4 left-column chapters, crossfading stage states via IntersectionObserver at threshold 0.55 without scroll-jacking, stacking cleanly on mobile.',
      fr: 'Crée une section scrollytelling : garde une scène sticky à droite (top: 15vh) face à 4 chapitres à gauche, fais évoluer l’état via IntersectionObserver au seuil 0,55 sans scroll-jacking, et empile proprement sur mobile.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Hijack the mouse wheel to step through 4 full-screen slides.',
        fr: 'Bloque la molette pour passer 4 écrans l’un après l’autre.',
      },
      precise: {
        en: 'Use native scroll scrollytelling: a sticky visual pane driven by IntersectionObserver chapters, keeping native scrollbar and touch momentum intact.',
        fr: 'Utilise du scrollytelling sur défilement natif : un panneau visuel sticky piloté par IntersectionObserver sur les chapitres, en conservant le défilement tactile natif.',
      },
      outcome: {
        en: 'Delivers a cinematic narrative sequence without frustrating mouse-wheel hijacking.',
        fr: 'Offre une narration visuelle fluide sans jamais piéger ni ralentir le défilement.',
      },
    },
  },
  {
    id: 'scroll-reveal',
    domain: 'motion-ui',
    subCategory: { en: 'Scroll motion', fr: 'Animation au défilement' },
    term: 'Scroll Reveal',
    localTerm: { fr: 'Apparition au défilement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Triggering a one-time entrance animation when a section crosses into the viewport as the user scrolls down.',
      fr: 'Déclencher une animation d’apparition unique au moment où une section entre dans la zone visible lors de la descente dans la page.',
    },
    whyItMatters: {
      en: 'It tells the agent to trigger once on viewport entry (unobserving afterward) instead of re-hiding content every time the user scrolls back up.',
      fr: 'Ce mot précise de ne jouer l’entrée qu’une seule fois à l’arrivée à l’écran, sans faire disparaître le contenu quand on remonte.',
    },
    symptoms: {
      en: ['fade in sections when scrolling down', 'elements slide up into view', 'content flickers every time I scroll back up', 'viewport entrance trigger', 'landing page reveal'],
      fr: ['faire apparaître les blocs en descendant', 'sections qui glissent doucement à l’écran', 'le texte disparaît et rejoue quand je remonte', 'déclenchement à l’entrée dans l’écran', 'apparition douce au scroll'],
    },
    vaguePrompt: {
      en: 'Animate each section of the landing page when the user scrolls down to it.',
      fr: 'Anime chaque section de la page quand l’utilisateur descend jusqu’à elle.',
    },
    promptTemplate: {
      en: 'Add a one-shot scroll reveal via IntersectionObserver (rootMargin: "0px 0px -10% 0px"): animate opacity 0 -> 1 and translateY 16px -> 0 in 380ms cubic-bezier(0.22, 1, 0.36, 1), then unobserve.',
      fr: 'Ajoute un scroll reveal joué une seule fois via IntersectionObserver (rootMargin: "0px 0px -10% 0px") : anime opacity 0 -> 1 et translateY 16px -> 0 en 380ms cubic-bezier(0.22, 1, 0.36, 1), puis désactive l’écoute.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.55, 0, 0.9, 0.4],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 480,
    },
  },
  {
    id: 'scroll-linked-animation',
    domain: 'motion-ui',
    subCategory: { en: 'Scroll motion', fr: 'Animation au défilement' },
    term: 'Scroll-Linked Animation',
    localTerm: { fr: 'Animation indexée au défilement (scrub)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Mapping an animation’s progress (0% to 100%) directly to the exact scroll offset so scrubbing up and down rewinds and advances every frame.',
      fr: 'Relier directement l’avancement d’une animation (de 0 % à 100 %) à la position exacte de défilement, pour qu’elle avance et recule au fil du geste.',
    },
    whyItMatters: {
      en: 'It distinguishes continuous scroll-scrubbed timelines (CSS animation-timeline: view()) from one-time threshold triggers.',
      fr: 'Ce mot distingue une animation continue pilotée image par image par le scroll d’un simple déclenchement unique.',
    },
    symptoms: {
      en: ['animation rewinds when scrolling up', 'scrub animation with scrollbar', 'CSS scroll-driven animation', 'scale card proportionally to scroll', 'GSAP ScrollTrigger scrub'],
      fr: ['l’animation rembobine quand on remonte', 'contrôler l’animation avec la molette', 'CSS scroll-timeline', 'agrandir l’image proportionnellement au scroll', 'effet scrub au défilement'],
    },
    vaguePrompt: {
      en: 'Make the product mockup rotate and scale in real time matching how far I scroll.',
      fr: 'Fais tourner et grandir le visuel produit en direct selon la distance défilée.',
    },
    promptTemplate: {
      en: 'Drive the hero preview with a scroll-linked animation using CSS animation-timeline: view() (entry 10% to cover 50%), interpolating scale(0.9 -> 1) and rotateX(10deg -> 0deg) on the compositor.',
      fr: 'Pilote l’aperçu principal avec une scroll-linked animation via CSS animation-timeline: view() (de entry 10% à cover 50%), en interpolant scale(0.9 -> 1) et rotateX(10deg -> 0deg) sur le compositeur.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.85, 0, 0.15, 1],
      afterBezier: [0, 0, 1, 1],
      durationMs: 900,
    },
  },
  {
    id: 'flip-animation',
    domain: 'motion-ui',
    subCategory: { en: 'Layout transitions', fr: 'Transitions de mise en page' },
    term: 'FLIP Animation',
    localTerm: { fr: 'Technique FLIP (First, Last, Invert, Play)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Measuring an element before and after a DOM layout change, applying an inverse transform so it starts at the old spot, then animating transform back to zero at 60fps.',
      fr: 'Mesurer un élément avant et après un changement de mise en page, appliquer un transform inverse pour le replacer à son point de départ, puis l’animer fluidement vers zéro à 60 FPS.',
    },
    whyItMatters: {
      en: 'It animates flexbox/grid reordering, filtering and reparenting smoothly on the GPU without animating slow width/top/left properties.',
      fr: 'Ce mot permet d’animer le tri ou le filtrage d’une grille CSS sur le GPU sans toucher aux propriétés lentes comme top, left ou width.',
    },
    symptoms: {
      en: ['items teleport when filtering a grid', 'animate flex or grid reordering', 'smoothly shuffle list items', 'move element to a new parent container smoothly', 'Framer layout prop'],
      fr: ['les cartes se téléportent quand je filtre la grille', 'animer le tri d’une liste ou d’un tableau', 'réorganiser des blocs CSS Grid en douceur', 'déplacer un élément vers un autre conteneur sans saut', 'transition de position fluide'],
    },
    vaguePrompt: {
      en: 'When I filter or sort the cards, make the remaining ones glide to their new spots instead of jumping.',
      fr: 'Quand je filtre ou trie les cartes, fais glisser celles qui restent vers leur nouvelle place au lieu de sauter.',
    },
    promptTemplate: {
      en: 'Animate grid filtering with the FLIP technique: snapshot getBoundingClientRect() before state update, invert delta X/Y via translate3d() with transition: none, then play back to translate3d(0,0,0) in 280ms cubic-bezier(0.2, 0.9, 0.3, 1).',
      fr: 'Anime le filtrage de la grille avec la technique FLIP : capture getBoundingClientRect() avant la mise à jour, inverse l’écart X/Y via translate3d() sans transition, puis joue le retour vers translate3d(0,0,0) en 280ms cubic-bezier(0.2, 0.9, 0.3, 1).',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      itemCount: 4,
      beforeStyle: { justifyContent: 'flex-start', gap: '4px' },
      afterStyle: { justifyContent: 'space-between', flexDirection: 'row-reverse' },
    },
  },
  {
    id: 'shared-element-transition',
    domain: 'motion-ui',
    subCategory: { en: 'Layout transitions', fr: 'Transitions de mise en page' },
    term: 'Shared Element Transition',
    localTerm: { fr: 'Transition d’élément partagé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A thumbnail, avatar or active pill morphs its bounds and glides seamlessly into the hero header or new active tab between two states.',
      fr: 'Une miniature, un avatar ou une pilule d’onglet actif glisse et adapte ses dimensions en continu pour devenir l’en-tête de la vue suivante ou le nouvel onglet.',
    },
    whyItMatters: {
      en: 'It preserves spatial continuity so the user sees the clicked card expand into the detail view rather than a jarring cut.',
      fr: 'Ce mot maintient la continuité spatiale : l’utilisateur voit la carte cliquée s’agrandir en vue détaillée au lieu d’une coupure sèche.',
    },
    symptoms: {
      en: ['sliding active tab pill indicator', 'card expands smoothly into detail modal', 'App Store card zoom transition', 'layoutId Framer Motion', 'thumbnail morphs into hero image'],
      fr: ['pilule d’onglet actif qui glisse d’un bouton à l’autre', 'carte qui s’agrandit en vue détaillée', 'zoom de carte façon App Store', 'miniature qui devient l’image principale', 'continuité entre liste et détail'],
    },
    vaguePrompt: {
      en: 'Make the background pill slide behind whichever navigation tab I click, and expand cards smoothly when opened.',
      fr: 'Fais glisser le fond coloré sous l’onglet sur lequel je clique, et agrandis les cartes en douceur à l’ouverture.',
    },
    promptTemplate: {
      en: 'Connect the card thumbnail and detail hero with a shared element transition (matching view-transition-name or layoutId), morphing position, aspect ratio and border-radius over 300ms cubic-bezier(0.22, 1, 0.36, 1).',
      fr: 'Relie la miniature de la carte et l’image de détail par une shared element transition (via view-transition-name ou layoutId), en interpolant position, ratio et border-radius en 300ms cubic-bezier(0.22, 1, 0.36, 1).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 360,
    },
  },
  {
    id: 'view-transitions-api',
    domain: 'motion-ui',
    subCategory: { en: 'Layout transitions', fr: 'Transitions de mise en page' },
    term: 'View Transitions API',
    localTerm: { fr: 'API View Transitions native' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The native browser API (document.startViewTransition) that snapshots old and new DOM states and crossfades or morphs named elements without heavy animation libraries.',
      fr: 'L’API native du navigateur (document.startViewTransition) qui capture l’ancien et le nouvel état du DOM pour fondre ou interpoler les éléments nommés sans bibliothèque lourde.',
    },
    whyItMatters: {
      en: 'It unlocks zero-dependency crossfades, theme wipes and shared-element morphs with automatic graceful fallback on older browsers.',
      fr: 'Ce mot active des fondus, transitions de thème ou éléments partagés sans aucune dépendance externe, avec repli immédiat si non supporté.',
    },
    symptoms: {
      en: ['animate DOM change without Framer Motion', 'native browser page transition', 'Circular dark mode theme wipe', 'document.startViewTransition', 'zero bundle size layout transition'],
      fr: ['animer un changement de vue sans librairie', 'transition native du navigateur', 'transition circulaire mode sombre', 'utiliser startViewTransition', 'transition légère sans dépendance'],
    },
    vaguePrompt: {
      en: 'Animate switching between grid view and list view using built-in modern browser features without installing packages.',
      fr: 'Anime le passage entre vue grille et vue liste avec les fonctions natives du navigateur sans installer de paquet.',
    },
    promptTemplate: {
      en: 'Wrap the grid/list state update in document.startViewTransition() with a feature-detection fallback, assign unique view-transition-name values per item ID, and set ::view-transition-group(*) duration to 240ms.',
      fr: 'Enveloppe le basculement grille/liste dans document.startViewTransition() avec repli si l’API est absente, attribue un view-transition-name unique par ID d’élément et règle ::view-transition-group(*) sur 240ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Install an animation library just to crossfade filtered tabs.',
        fr: 'Installe une grosse librairie d’animation juste pour fondre le changement d’onglet.',
      },
      precise: {
        en: 'Use the native View Transitions API (if (!document.startViewTransition) update(); else document.startViewTransition(update)) with 220ms CSS pseudo-element timing.',
        fr: 'Utilise la View Transitions API native (if (!document.startViewTransition) update(); else document.startViewTransition(update)) avec un réglage CSS de 220ms.',
      },
      outcome: {
        en: 'Zero JS bundle bloat and silky compositor-level snapshots across state changes.',
        fr: 'Aucun poids ajouté au bundle JS et une transition fluide gérée directement par le navigateur.',
      },
    },
  },
  {
    id: 'magnetic-button',
    domain: 'motion-ui',
    subCategory: { en: 'Pointer interactions', fr: 'Interactions pointeur' },
    term: 'Magnetic Button',
    localTerm: { fr: 'Bouton magnétique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A call-to-action gently pulls toward the cursor within a short hover radius and springs back to its exact origin on pointer leave.',
      fr: 'Un bouton principal est légèrement attiré vers le curseur à faible distance, puis revient avec souplesse à sa place dès que la souris s’éloigne.',
    },
    whyItMatters: {
      en: 'It constrains pull distance and disables the effect on touch screens so the button feels playful without running away from clicks.',
      fr: 'Ce mot plafonne le déplacement à quelques pixels et le coupe sur écran tactile pour garder un clic fiable et agréable.',
    },
    symptoms: {
      en: ['button subtly follows mouse on hover', 'Awwwards style interactive CTA', 'cursor attraction effect', 'button pulls toward pointer', 'tactile hero button'],
      fr: ['bouton attiré par la souris au survol', 'CTA interactif façon site primé', 'effet aimant sur un bouton', 'bouton qui suit légèrement le curseur', 'retour élastique quand la souris sort'],
    },
    vaguePrompt: {
      en: 'Give the main CTA button that subtle magnet effect when the mouse gets close to it.',
      fr: 'Donne au bouton principal ce petit effet aimanté quand la souris passe dessus.',
    },
    promptTemplate: {
      en: 'Make the primary CTA a magnetic button on fine pointers (@media (pointer: fine)): translate up to 8px max (20% of pointer offset from center), move inner label at 30% for depth, and spring back in 350ms on pointerleave.',
      fr: 'Transforme le CTA principal en magnetic button sur pointeur précis (@media (pointer: fine)) : translation limitée à 8px max (20 % de l’écart au centre), texte interne à 30 % pour le relief, et retour élastique en 350ms sur pointerleave.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.25, 1.45, 0.45, 1],
      durationMs: 420,
    },
  },
  {
    id: 'kinetic-typography',
    domain: 'motion-ui',
    subCategory: { en: 'Text motion', fr: 'Typographie animée' },
    term: 'Kinetic Typography',
    localTerm: { fr: 'Typographie cinétique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Expressive headline motion that animates masked lines, words or variable-font axes (weight, width, slant) while keeping an accessible screen-reader label.',
      fr: 'Une mise en mouvement expressive des titres (lignes masquées, mots ou axes de police variable comme la graisse et la chasse) tout en préservant la lecture par les lecteurs d’écran.',
    },
    whyItMatters: {
      en: 'It ensures split-word or variable-font motion hides visual spans behind aria-label instead of spelling letters horribly to screen readers.',
      fr: 'Ce mot garantit qu’un titre découpé en mots ou animé sur sa graisse reste lisible d’un bloc pour l’accessibilité (aria-label).',
    },
    symptoms: {
      en: ['animated hero headline words', 'variable font weight animation', 'masked line rise text effect', 'expressive moving display type', 'editorial title reveal'],
      fr: ['titre animé mot par mot', 'animation de graisse sur police variable', 'lignes de titre qui montent sous un masque', 'typographie vivante en ouverture', 'effet éditorial sur gros titre'],
    },
    vaguePrompt: {
      en: 'Make the big hero headline come alive with a modern editorial text animation.',
      fr: 'Donne vie au grand titre de la page d’accueil avec une belle animation typographique éditoriale.',
    },
    promptTemplate: {
      en: 'Apply kinetic typography to the hero H1: reveal each masked line from translateY(105%) to 0 with a 55ms stagger and interpolate font-variation-settings "wght" 350 -> 720 in 500ms, keeping aria-label on the parent H1.',
      fr: 'Applique de la kinetic typography au H1 : révèle chaque ligne sous overflow:hidden de translateY(105%) à 0 avec 55ms de décalage et interpole font-variation-settings "wght" de 350 à 720 en 500ms, avec aria-label complet sur le H1.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Motion With Intent', fr: 'Le Mouvement Juste' },
      beforeCss: { fontWeight: '350', letterSpacing: '0.06em', opacity: '0.65' },
      afterCss: { fontWeight: '750', letterSpacing: '-0.03em', opacity: '1' },
      labelBefore: { en: 'wght 350 · wide tracking', fr: 'graisse 350 · approche ouverte' },
      labelAfter: { en: 'wght 750 · tight display', fr: 'graisse 750 · titrage serré' },
    },
  },
  {
    id: 'shape-morphing',
    domain: 'motion-ui',
    subCategory: { en: 'Vector motion', fr: 'Animation vectorielle' },
    term: 'Shape Morphing',
    localTerm: { fr: 'Morphing de formes SVG' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Smoothly interpolating one vector path or container silhouette into another by matching anchor point counts and winding direction.',
      fr: 'Transformer en continu un tracé vectoriel ou un contour en un autre en alignant le nombre de points d’ancrage et le sens du tracé.',
    },
    whyItMatters: {
      en: 'It warns the agent that raw SVG d-attribute transitions break or twist unless both paths share identical command structures.',
      fr: 'Ce mot rappelle à l’agent qu’une interpolation SVG d échoue ou se tord si les deux tracés n’ont pas exactement la même structure de points.',
    },
    symptoms: {
      en: ['play icon morphs into pause icon', 'SVG path twists weirdly during transition', 'pill button morphs into circle checkmark', 'liquid blob morph', 'smooth vector shape change'],
      fr: ['icône lecture qui se transforme en pause', 'tracé SVG qui se tord pendant l’animation', 'bouton pilule qui devient un rond validé', 'forme organique qui évolue', 'transformation fluide entre deux formes'],
    },
    vaguePrompt: {
      en: 'Smoothly morph the play triangle icon into the two pause bars when clicked.',
      fr: 'Transforme de façon fluide le triangle lecture en deux barres de pause au clic.',
    },
    promptTemplate: {
      en: 'Implement SVG shape morphing between Play and Pause using two normalized sub-paths with identical cubic command counts and clockwise winding, interpolated over 220ms cubic-bezier(0.32, 0.72, 0, 1).',
      fr: 'Implémente un shape morphing SVG entre Lecture et Pause avec deux sous-tracés normalisés ayant exactement le même nombre de points cubiques et le même sens horaire, interpolés en 220ms cubic-bezier(0.32, 0.72, 0, 1).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.32, 0.72, 0, 1],
      durationMs: 380,
    },
  },
  {
    id: 'overshoot-and-settle',
    domain: 'motion-ui',
    subCategory: { en: 'Physics and curves', fr: 'Physique et courbes' },
    term: 'Overshoot & Settle',
    localTerm: { fr: 'Dépassement et stabilisation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An element travels slightly past its final target (such as scaling to 1.04) before settling gently onto 1.0, conveying crisp physical momentum.',
      fr: 'Un élément dépasse légèrement sa cible finale (par exemple une échelle à 1,04) avant de se poser à 1,0, ce qui donne une impression d’élan physique net.',
    },
    whyItMatters: {
      en: 'It sets subtle UI overshoot (3% to 6%) instead of cartoonish 40% rubbery bouncing that cheapens a product.',
      fr: 'Ce mot dose un dépassement subtil (3 % à 6 %) au lieu d’un rebond caoutchouteux exagéré qui fatigue vite.',
    },
    symptoms: {
      en: ['badge pop animation feels flat', 'too bouncy cartoon easing', 'subtle snap past target', 'cubic-bezier back out', 'tactile toggle switch'],
      fr: ['apparition de badge un peu plate', 'rebond trop exagéré façon cartoon', 'léger dépassement avant de se caler', 'courbe back-out subtile', 'interrupteur tactile nerveux'],
    },
    vaguePrompt: {
      en: 'Give the notification pill a tiny little pop when it appears, not too cartoonish.',
      fr: 'Donne à la pastille de notification un léger petit rebond net à l’apparition, sans faire dessin animé.',
    },
    promptTemplate: {
      en: 'Animate the badge with controlled overshoot & settle: scale(0.86 -> 1) over 260ms using cubic-bezier(0.34, 1.42, 0.64, 1) so peak overshoot stays around ~4% before resting cleanly.',
      fr: 'Anime la pastille avec un overshoot & settle maîtrisé : scale(0.86 -> 1) en 260ms avec cubic-bezier(0.34, 1.42, 0.64, 1) pour limiter le dépassement autour de 4 % avant stabilisation.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.25, 0.1, 0.25, 1],
      afterBezier: [0.34, 1.42, 0.64, 1],
      durationMs: 520,
    },
  },
  {
    id: 'anticipation',
    media: {
      kind: 'youtube', creator: 'Alan Becker', videoId: 'uDqjIdI4bF4', start: 127,
      caption: {
        en: 'Watch the small preparatory move that makes the main action easier to read.',
        fr: 'Observe le petit mouvement préparatoire qui rend l’action principale plus lisible.',
      },
    },
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Anticipation',
    localTerm: { fr: 'Anticipation (prise d’élan)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A brief preparatory dip or pull backward in the opposite direction right before launching forward, like pressing down before jumping.',
      fr: 'Un bref mouvement préparatoire dans le sens inverse juste avant le départ, comme une légère flexion avant un saut.',
    },
    whyItMatters: {
      en: 'It gives dismiss gestures, rocket launches or drag drops a crisp wind-up while keeping it brief enough (<70ms) not to feel laggy.',
      fr: 'Ce mot donne un élan lisible à un envoi ou une fermeture tout en limitant la préparation (<70ms) pour ne jamais paraître lent.',
    },
    symptoms: {
      en: ['swipe away card needs a wind-up', 'pull back slightly before shooting forward', 'button dips down before launching item', 'Disney animation principle in UI', 'back-in easing'],
      fr: ['léger recul avant de partir', 'prise d’élan sur une carte envoyée', 'bouton qui s’enfonce avant d’expédier', 'principe d’anticipation en interface', 'courbe avec y1 négatif'],
    },
    vaguePrompt: {
      en: 'Make the send icon pull back slightly before flying off when the user submits.',
      fr: 'Fais légèrement reculer l’icône d’envoi avant qu’elle ne file quand l’utilisateur valide.',
    },
    promptTemplate: {
      en: 'Add brief anticipation to the send icon on submit: pull back -5px and scale(0.92) over 60ms, then launch forward +28px and fade out over 220ms using cubic-bezier(0.36, -0.32, 0.66, 1).',
      fr: 'Ajoute une brève anticipation à l’icône d’envoi : recul de -5px et scale(0.92) sur 60ms, puis départ à +28px avec fondu en 220ms via cubic-bezier(0.36, -0.32, 0.66, 1).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.36, -0.35, 0.66, 1],
      durationMs: 650,
    },
  },
  {
    id: 'follow-through',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Follow-Through (Overlapping Action)',
    localTerm: { fr: 'Continuité et chevauchement (follow-through)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Child elements—like an avatar, title and action row inside a sliding drawer—arrive a few milliseconds after their container and settle softly.',
      fr: 'Les éléments enfants (avatar, titre, boutons d’un panneau) terminent leur course quelques millisecondes après leur conteneur au lieu de bouger comme un bloc figé.',
    },
    whyItMatters: {
      en: 'It breaks the wooden "cardboard cutout" feel where a panel and every child inside freeze on the exact same millisecond.',
      fr: 'Ce mot casse l’effet « carton rigide » où le panneau et tout son contenu s’arrêtent exactement à la même milliseconde.',
    },
    symptoms: {
      en: ['drawer opens like a stiff block of wood', 'inner content settles slightly after modal', 'secondary motion on card elements', 'overlapping animation timing', 'fluid layered panel entrance'],
      fr: ['le tiroir s’ouvre comme une planche rigide', 'le contenu interne se pose juste après le panneau', 'mouvement secondaire des éléments enfants', 'animations qui se chevauchent avec souplesse', 'entrée fluide à plusieurs niveaux'],
    },
    vaguePrompt: {
      en: 'Make the contents inside the side panel feel layered and fluid when the panel slides open, not glued like a screenshot.',
      fr: 'Fais en sorte que le contenu du panneau latéral arrive avec souplesse à l’ouverture, pas figé comme une capture d’écran.',
    },
    promptTemplate: {
      en: 'Add follow-through to the slide-over drawer: slide the shell in over 280ms cubic-bezier(0.22, 1, 0.36, 1), while inner header and body sections start 45ms later and settle 70ms after the shell.',
      fr: 'Ajoute du follow-through au tiroir latéral : fais glisser le conteneur en 280ms cubic-bezier(0.22, 1, 0.36, 1), pendant que l’en-tête et le corps démarrent 45ms plus tard et se posent 70ms après lui.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.4, 0, 1, 1],
      afterBezier: [0.16, 1, 0.3, 1],
      durationMs: 560,
    },
  },
  {
    id: 'parallax-depth',
    domain: 'motion-ui',
    subCategory: { en: 'Scroll motion', fr: 'Animation au défilement' },
    term: 'Parallax Depth',
    localTerm: { fr: 'Profondeur parallaxe UI' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Translating foreground, midground and background UI layers at slightly different ratios on scroll or pointer move to create subtle spatial separation.',
      fr: 'Déplacer l’arrière-plan, le plan moyen et le premier plan à des vitesses légèrement différentes au scroll ou au curseur pour créer un relief subtil.',
    },
    whyItMatters: {
      en: 'It constrains offsets to subtle pixel ranges (12px to 40px) on GPU translate3d so the page gains depth without causing motion sickness.',
      fr: 'Ce mot borne le décalage à quelques dizaines de pixels en translate3d GPU pour donner du relief sans provoquer de vertige ni de saccades.',
    },
    symptoms: {
      en: ['hero layers look completely flat', 'subtle multi-layer depth on scroll', 'floating badges move faster than card', 'parallax causes jitter or nausea', 'Apple TV card depth'],
      fr: ['visuel d’accueil trop plat', 'léger relief multicouche au défilement', 'badges flottants qui bougent un peu plus vite', 'parallaxe qui saccade ou donne le tournis', 'effet de profondeur par plans'],
    },
    vaguePrompt: {
      en: 'Give the floating UI cards in the hero section a nice sense of 3D depth when scrolling.',
      fr: 'Donne aux cartes flottantes de la section d’accueil une vraie impression de profondeur au défilement.',
    },
    promptTemplate: {
      en: 'Create subtle parallax depth across 3 hero layers using GPU translate3d only: background grid at -16px, main window at 0px, and floating callout badges at +28px over the hero scroll range, disabled under prefers-reduced-motion.',
      fr: 'Crée une parallax depth subtile sur 3 plans uniquement via translate3d GPU : grille de fond à -16px, fenêtre centrale à 0px et badges flottants à +28px sur la hauteur du hero, coupée si prefers-reduced-motion est actif.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.7, 0, 0.84, 0],
      afterBezier: [0.25, 1, 0.5, 1],
      durationMs: 800,
    },
  },
  {
    id: 'lottie-animation',
    domain: 'motion-ui',
    subCategory: { en: 'Vector motion', fr: 'Animation vectorielle' },
    term: 'Lottie Animation',
    localTerm: { fr: 'Animation vectorielle Lottie' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Playing lightweight JSON/dotLottie vector animations exported from motion tools, with programmatic control over playback segments, triggers and themes.',
      fr: 'Lire une animation vectorielle légère au format JSON ou dotLottie avec un contrôle précis par le code sur les segments, le déclenchement et les couleurs.',
    },
    whyItMatters: {
      en: 'It tells the agent to lazy-load the player, play specific frame segments on hover/success, and avoid shipping heavy looping MP4/GIF files.',
      fr: 'Ce mot demande un chargement différé du lecteur et la lecture de segments d’images précis au clic ou au succès, au lieu d’un GIF lourd et flou.',
    },
    symptoms: {
      en: ['GIF looks blurry on retina screens', 'play custom vector illustration on success', 'control After Effects JSON in React', 'dotLottie lazy loading', 'play frame 0 to 30 on click'],
      fr: ['mon GIF est flou et trop lourd', 'jouer une illustration animée nette au succès', 'piloter un fichier JSON After Effects en React', 'charger dotLottie sans alourdir la page', 'jouer un segment précis au clic'],
    },
    vaguePrompt: {
      en: 'Embed our custom animated illustration cleanly without a blurry heavy GIF and play it when onboarding finishes.',
      fr: 'Intègre notre illustration animée proprement sans GIF flou et joue-la à la fin de l’inscription.',
    },
    promptTemplate: {
      en: 'Lazy-load the dotLottie player with React.lazy, render the vector checkmark once on completion (loop: false, playSegments([0, 48], true)), provide a static final-frame SVG for prefers-reduced-motion, and destroy the instance on unmount.',
      fr: 'Charge le lecteur dotLottie en différé avec React.lazy, joue l’animation une seule fois au succès (loop: false, playSegments([0, 48], true)), affiche l’image finale SVG statique si prefers-reduced-motion est actif, et détruis l’instance au démontage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Import lottie-web at the top of App.tsx and autoplay infinite loops everywhere.',
        fr: 'Importe lottie-web en haut de App.tsx et lance des boucles infinies partout.',
      },
      precise: {
        en: 'Lazy-load @lottiefiles/dotlottie-web only when visible, play bounded interaction segments once, and pause when off-screen.',
        fr: 'Charge @lottiefiles/dotlottie-web uniquement à l’affichage, joue un segment borné à l’interaction et mets en pause hors écran.',
      },
      outcome: {
        en: 'Keeps initial bundle tiny and CPU at 0% idle while delivering razor-sharp vector motion.',
        fr: 'Garde le bundle initial léger et le processeur au repos tout en offrant un rendu vectoriel net.',
      },
    },
  },
  {
    id: 'keyframe-interpolation',
    domain: 'motion-ui',
    subCategory: { en: 'Physics and curves', fr: 'Physique et courbes' },
    term: 'Keyframe Interpolation',
    localTerm: { fr: 'Interpolation d’images clés' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Defining multi-step states (0%, 40%, 100%) and controlling the easing curve between each individual pair of keyframes rather than across the whole timeline.',
      fr: 'Définir plusieurs étapes intermédiaires (0 %, 40 %, 100 %) en réglant la courbe d’accélération propre à chaque segment plutôt qu’une courbe unique globale.',
    },
    whyItMatters: {
      en: 'It prevents awkward pauses at intermediate CSS @keyframes stops caused by forgetting per-keyframe animation-timing-function.',
      fr: 'Ce mot évite les arrêts maladroits à mi-parcours dans un @keyframes CSS en réglant l’animation-timing-function par étape.',
    },
    symptoms: {
      en: ['multi-step CSS keyframe pauses awkwardly in the middle', 'toast enters holds then exits', 'smooth curve across 3 animation stages', 'Web Animations API keyframes', 'per-segment easing'],
      fr: ['mon @keyframes marque un arrêt bizarre à 50 %', 'animation en plusieurs étapes fluide', 'entrée rapide puis léger flottement puis sortie', 'régler la courbe entre chaque étape', 'séquence multi-étapes CSS'],
    },
    vaguePrompt: {
      en: 'Fix my 3-step CSS animation so it flows smoothly without hitching at the 50% mark.',
      fr: 'Corrige mon animation CSS en 3 étapes pour qu’elle s’enchaîne sans marquer d’arrêt brutal à 50 %.',
    },
    promptTemplate: {
      en: 'Define multi-step keyframe interpolation with per-stop timing: 0% (scale 0.85, opacity 0, ease-out) -> 45% (scale 1.03, opacity 1, ease-in-out) -> 100% (scale 1, opacity 1) over 340ms.',
      fr: 'Définis une keyframe interpolation avec courbe par segment : 0 % (scale 0.85, opacity 0, ease-out) -> 45 % (scale 1.03, opacity 1, ease-in-out) -> 100 % (scale 1, opacity 1) sur 340ms.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.9, 0.05, 0.1, 0.95],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 540,
    },
  },
  {
    id: 'prefers-reduced-motion',
    domain: 'motion-ui',
    subCategory: { en: 'Accessibility and performance', fr: 'Accessibilité et performance' },
    term: 'Reduced Motion (prefers-reduced-motion)',
    localTerm: { fr: 'Mouvement réduit (accessibilité)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Honoring the operating system’s vestibular accessibility setting by replacing large spatial slides, zooms and parallax with calm opacity crossfades.',
      fr: 'Respecter le réglage d’accessibilité du système en remplaçant les grands déplacements, zooms et effets parallaxe par de simples fondus d’opacité doux.',
    },
    whyItMatters: {
      en: 'It tells the agent to preserve state-change clarity via gentle fades instead of lazily deleting every transition and breaking animationend listeners.',
      fr: 'Ce mot demande de remplacer les translations par un fondu court plutôt que de casser brutalement l’interface ou les événements animationend.',
    },
    symptoms: {
      en: ['animations trigger dizziness or motion sickness', 'WCAG motion accessibility', 'prefers-reduced-motion media query', 'disable parallax for accessibility', 'replace slide with fade'],
      fr: ['les animations donnent le vertige', 'accessibilité WCAG sur les mouvements', 'gérer prefers-reduced-motion proprement', 'couper la parallaxe pour les personnes sensibles', 'remplacer les glissements par un fondu'],
    },
    vaguePrompt: {
      en: 'Make sure our animations are accessible for people who turn off motion in their OS settings.',
      fr: 'Assure-toi que nos animations respectent les utilisateurs qui désactivent les effets de mouvement sur leur appareil.',
    },
    promptTemplate: {
      en: 'Support @media (prefers-reduced-motion: reduce) and a reactive useReducedMotion() hook: disable parallax, infinite marquees and spatial translate/scale sweeps, replacing state transitions with a 120ms opacity crossfade while keeping functional progress indicators intact.',
      fr: 'Prends en charge @media (prefers-reduced-motion: reduce) et un hook réactif useReducedMotion() : désactive parallaxe, bandeaux infinis et grands déplacements translate/scale, remplace les transitions d’état par un fondu d’opacité de 120ms tout en gardant les barres de progression lisibles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add * { animation: none !important; transition: none !important; } for reduced motion.',
        fr: 'Mets * { animation: none !important; transition: none !important; } pour couper les animations.',
      },
      precise: {
        en: 'Under prefers-reduced-motion: reduce, suppress spatial transforms/parallax/autoplay loops while preserving 120ms opacity fades and essential loading spinners.',
        fr: 'Sous prefers-reduced-motion: reduce, supprime les déplacements spatiaux, la parallaxe et les boucles décoratives, mais conserve un fondu d’opacité de 120ms et les indicateurs de chargement.',
      },
      outcome: {
        en: 'Protects vestibular comfort without breaking UI feedback or transitionend callbacks.',
        fr: 'Protège le confort visuel sans supprimer les repères d’état ni casser les écouteurs JS.',
      },
    },
  },
  {
    id: 'gpu-compositor-properties',
    domain: 'motion-ui',
    subCategory: { en: 'Accessibility and performance', fr: 'Accessibilité et performance' },
    term: 'GPU Compositor Properties (transform / opacity)',
    localTerm: { fr: 'Propriétés du compositeur GPU' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Restricting continuous animations to transform, opacity, filter and clip-path so the GPU moves cached textures at 60-120fps without recalculating page layout.',
      fr: 'Limiter les animations continues à transform, opacity, filter et clip-path pour que le GPU déplace des calques à 60-120 FPS sans recalculer toute la mise en page.',
    },
    whyItMatters: {
      en: 'It stops the agent from animating top, left, width, margin or box-shadow on the main thread, which causes dropped frames on mobile and laptops.',
      fr: 'Ce mot interdit d’animer top, left, width, margin ou box-shadow, qui saturent le processeur et font saccader les mobiles.',
    },
    symptoms: {
      en: ['CSS transition stutters on mobile', 'animating width or top lags', 'box-shadow hover animation drops frames', '60fps smooth drawer slide', 'high CPU usage during CSS animation'],
      fr: ['la transition CSS saccade sur téléphone', 'animer width ou left fait ramer la page', 'l’animation d’ombre portée perd des images', 'tiroir fluide à 60 FPS', 'ventilateur qui souffle pendant une animation'],
    },
    vaguePrompt: {
      en: 'My sliding sidebar and glowing hover cards feel choppy on mobile, make them silky smooth 60fps.',
      fr: 'Mon menu latéral et le survol de mes cartes saccadent sur mobile, rends-les ultra fluides à 60 FPS.',
    },
    promptTemplate: {
      en: 'Refactor animations to GPU compositor properties only: replace left/width transitions with transform: translate3d() and scaleX(), and replace animated box-shadow with a pre-rendered ::after shadow pseudo-element whose opacity transitions.',
      fr: 'Refactorise les animations uniquement sur les propriétés compositeur GPU : remplace left/width par transform: translate3d() et scaleX(), et remplace l’animation de box-shadow par un pseudo-élément ::after pré-rendu dont seule l’opacité varie.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Animate sidebar from left: -320px to left: 0px and card hover via margin-top: -6px and box-shadow.',
        fr: 'Anime le menu de left: -320px à left: 0px et la carte avec margin-top: -6px et box-shadow.',
      },
      precise: {
        en: 'Animate sidebar via transform: translate3d(-100%, 0, 0) -> translate3d(0, 0, 0) and card lift via transform: translateY(-6px) + ::after shadow opacity.',
        fr: 'Anime le menu via transform: translate3d(-100%, 0, 0) -> translate3d(0, 0, 0) et le survol via transform: translateY(-6px) + opacité d’ombre sur ::after.',
      },
      outcome: {
        en: 'Eliminates per-frame layout/paint work for locked 60/120fps across low-power devices.',
        fr: 'Supprime les recalculs de mise en page à chaque image pour un 60/120 FPS constant même sur mobile.',
      },
    },
  },
  {
    id: 'layout-thrashing',
    domain: 'motion-ui',
    subCategory: { en: 'Accessibility and performance', fr: 'Accessibilité et performance' },
    term: 'Layout Thrashing',
    localTerm: { fr: 'Emballement de recalculs DOM (reflow forcé)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Alternating DOM geometry reads (offsetHeight, getBoundingClientRect) and style writes inside a loop, forcing the browser to recalculate layout dozens of times in one frame.',
      fr: 'Alterner lectures de géométrie DOM (offsetHeight, getBoundingClientRect) et écritures de style dans une boucle, forçant le navigateur à recalculer la page des dizaines de fois par image.',
    },
    whyItMatters: {
      en: 'It tells the agent to batch all DOM measurements first and apply all style mutations second inside requestAnimationFrame.',
      fr: 'Ce mot impose de regrouper toutes les mesures DOM d’abord, puis toutes les écritures de style ensuite dans un seul requestAnimationFrame.',
    },
    symptoms: {
      en: ['scroll or drag handler freezes the browser', 'forced synchronous reflow warning in DevTools', 'measuring getBoundingClientRect in a loop lags', 'purple layout bars in Chrome Performance tab', 'janky JS animation'],
      fr: ['le glisser-déposer ou le scroll fige la page', 'alerte forced reflow dans les DevTools', 'boucle avec getBoundingClientRect qui rame', 'grosses barres violettes Layout dans Chrome', 'animation JavaScript saccadée'],
    },
    vaguePrompt: {
      en: 'Fix the severe lag when dragging items or resizing cards in our interactive list.',
      fr: 'Corrige le gros ralentissement quand on déplace des éléments ou redimensionne la liste.',
    },
    promptTemplate: {
      en: 'Eliminate layout thrashing in the pointermove loop: batch all getBoundingClientRect() reads in phase 1 (or cache bounds on pointerdown/ResizeObserver), then write all transform updates together inside a single requestAnimationFrame tick.',
      fr: 'Élimine le layout thrashing dans la boucle pointermove : regroupe toutes les lectures getBoundingClientRect() en phase 1 (ou mets-les en cache au pointerdown/ResizeObserver), puis applique toutes les écritures transform dans un seul requestAnimationFrame.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      itemCount: 4,
      beforeStyle: { gap: '2px', opacity: '0.55' },
      afterStyle: { gap: '8px', opacity: '1' },
    },
  },
  {
    id: 'interruptible-animation',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Interruptible Animation',
    localTerm: { fr: 'Animation interruptible' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'An in-flight motion can be reversed, redirected or grabbed mid-way without snapping to 0% or forcing the user to wait until it finishes.',
      fr: 'Une animation en cours peut être inversée, redirigée ou reprise au vol à mi-chemin sans sauter brutalement ni bloquer l’utilisateur jusqu’à la fin.',
    },
    whyItMatters: {
      en: 'It favours CSS transitions or spring controllers over rigid non-cancellable keyframe locks when users toggle tabs or menus rapidly.',
      fr: 'Ce mot privilégie les transitions CSS ou ressorts réactifs plutôt que des séquences verrouillées qui sautent quand on clique vite.',
    },
    symptoms: {
      en: ['clicking toggle fast makes menu jump to start', 'UI ignores clicks while animating', 'hovering in and out quickly causes a visual pop', 'smooth mid-flight reversal', 'responsive tab switching'],
      fr: ['cliquer vite fait sauter l’animation au début', 'l’interface bloque les clics pendant la transition', 'passer et sortir vite la souris crée un saut visuel', 'demi-tour fluide à mi-course', 'changement d’onglet ultra réactif'],
    },
    vaguePrompt: {
      en: 'Stop the dropdown and tab indicator from glitching and jumping when someone clicks back and forth quickly.',
      fr: 'Empêche le menu et l’indicateur d’onglet de sauter bizarrement quand on clique très vite d’un côté à l’autre.',
    },
    promptTemplate: {
      en: 'Make the drawer and tab indicator fully interruptible: drive them from live state via CSS transitions or a velocity-preserving spring so mid-flight reversals redirect smoothly from the current interpolated position without resetting.',
      fr: 'Rends le tiroir et l’indicateur d’onglet totalement interruptibles : pilote-les via des transitions CSS ou un ressort conservant la vitesse afin qu’une inversion à mi-course reparte exactement de la position courante sans saut.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.85, 0, 0.95, 0.3],
      afterBezier: [0.2, 0.95, 0.3, 1],
      durationMs: 360,
    },
  },
  {
    id: 'velocity-based-drag',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Velocity-Based Drag',
    localTerm: { fr: 'Glisser sensible à la vitesse (flick)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Deciding whether a dragged sheet or card dismisses based on release speed (px/ms) as well as distance, so a quick short flick dismisses effortlessly.',
      fr: 'Décider de la fermeture d’un tiroir ou d’une carte selon la vitesse au relâchement (px/ms) autant que la distance, pour qu’une pichenette rapide suffise.',
    },
    whyItMatters: {
      en: 'It avoids the clumsy feel of distance-only sheets that snap back in your face after a fast swipe just because you stopped at 48% height.',
      fr: 'Ce mot évite l’irritation d’un panneau qui remonte au visage après un balayage franc simplement parce qu’il n’a parcouru que 48 % de la hauteur.',
    },
    symptoms: {
      en: ['fast swipe snaps back frustratingly', 'have to drag bottom sheet all the way down to close', 'flick gesture dismiss card', 'swipe velocity threshold', 'mobile sheet feels heavy'],
      fr: ['un balayage rapide échoue et le tiroir remonte', 'obligé de tirer le panneau tout en bas pour fermer', 'fermer une carte d’une pichenette rapide', 'seuil de vitesse au relâchement', 'tiroir mobile lourd et pénible'],
    },
    vaguePrompt: {
      en: 'Let users close the mobile bottom sheet with a quick short flick downward, not just dragging past halfway.',
      fr: 'Permets de fermer le tiroir mobile d’un geste rapide vers le bas, sans devoir le tirer jusqu’en bas.',
    },
    promptTemplate: {
      en: 'Implement velocity-based drag on the bottom sheet: track smoothed pointer velocity over the last 60ms, dismiss if drag offset > 40% of height OR downward release velocity > 0.55 px/ms, and feed release velocity into the exit spring.',
      fr: 'Implémente un velocity-based drag sur le tiroir bas : calcule la vitesse lissée du pointeur sur les 60 dernières ms, ferme si la distance dépasse 40 % de la hauteur OU si la vitesse dépasse 0,55 px/ms vers le bas, et injecte cette vitesse dans le ressort de sortie.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0.05, 0.9, 0.2, 1],
      durationMs: 340,
    },
  },
  {
    id: 'gesture-inertia',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Gesture Inertia / Momentum',
    localTerm: { fr: 'Inertie gestuelle (élan)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'After lifting a finger or releasing a drag on a carousel or canvas, movement glides forward along exponential friction before coming to rest on a snap target.',
      fr: 'Après avoir levé le doigt d’un carrousel ou d’un canevas, le mouvement poursuit sa lancée avec une friction progressive avant de se poser sur un cran.',
    },
    whyItMatters: {
      en: 'It stops custom dragged carousels or timelines from halting dead the instant pointerup fires.',
      fr: 'Ce mot évite qu’un carrousel ou une frise s’arrête net comme sur du papier de verre à la milliseconde où l’on relâche le doigt.',
    },
    symptoms: {
      en: ['draggable carousel stops dead on mouse release', 'no momentum when swiping timeline', 'glide and decelerate after drag', 'project target snap point from momentum', 'touch scroll feel on canvas'],
      fr: ['le carrousel s’arrête net dès qu’on lâche la souris', 'aucun élan au balayage horizontal', 'glisser puis ralentir naturellement', 'calculer le cran d’arrivée selon l’élan', 'sensation tactile fluide'],
    },
    vaguePrompt: {
      en: 'Make our horizontal card slider keep gliding naturally and land cleanly on a card after you flick it.',
      fr: 'Fais en sorte que notre carrousel horizontal continue sur sa lancée et s’arrête proprement sur une carte après un balayage.',
    },
    promptTemplate: {
      en: 'Add gesture inertia on pointerup: project final resting offset using releaseVelocity * 220ms friction factor, pick the nearest card snap index from that projected point, and animate there with a critically damped spring.',
      fr: 'Ajoute une gesture inertia au pointerup : projette la position d’arrêt avec vitesseRelachement * 220ms de friction, sélectionne la carte d’accroche la plus proche de ce point projeté et anime jusque-là avec un ressort amorti.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.12, 0.96, 0.24, 1],
      durationMs: 750,
    },
  },
  {
    id: 'rubber-band-overscroll',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Rubber-Band Overscroll',
    localTerm: { fr: 'Résistance élastique hors limite' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Dragging past a boundary meets increasing resistance (diminishing movement per pixel pulled) and snaps back smoothly on release.',
      fr: 'Tirer un élément au-delà de sa limite rencontre une résistance progressive (chaque pixel tiré déplace de moins en moins) avant de revenir souplement au relâchement.',
    },
    whyItMatters: {
      en: 'It signals an edge limit softly with hyperbolic resistance instead of a brick-wall stop or letting the sheet detach from its frame.',
      fr: 'Ce mot signale élégamment qu’on a atteint le bout, sans blocage sec ni décollement cassé du panneau.',
    },
    symptoms: {
      en: ['pulling top of sheet detaches it from screen', 'hard dead stop at end of carousel', 'iOS elastic pull resistance', 'stretch resistance past boundary', 'overscroll damping formula'],
      fr: ['tirer le tiroir vers le haut décolle le bas de l’écran', 'arrêt sec brutal en bout de liste', 'résistance élastique façon iOS', 'freiner progressivement hors limite', 'retour souple au bord'],
    },
    vaguePrompt: {
      en: 'When someone pulls the bottom sheet upward past its max height, make it resist nicely like elastic instead of breaking.',
      fr: 'Quand on tire le panneau vers le haut au-delà de son maximum, fais-le résister comme un élastique au lieu de casser.',
    },
    promptTemplate: {
      en: 'Apply rubber-band overscroll resistance past max height using offset = maxDrag * (1 - 1 / (1 + overPull / maxDrag * 0.55)) with maxDrag = 48px, springing back to 0 in 320ms on release.',
      fr: 'Applique une résistance rubber-band au-delà de la hauteur max via offset = maxDrag * (1 - 1 / (1 + overPull / maxDrag * 0.55)) avec maxDrag = 48px, et retour ressort vers 0 en 320ms au relâchement.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.18, 1.32, 0.38, 1],
      durationMs: 480,
    },
  },
  {
    id: 'pull-to-reveal',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Pull-to-Reveal',
    localTerm: { fr: 'Tirer pour révéler (ou rafraîchir)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pulling down at scrollTop 0 progressively scales and rotates an indicator up to an armed threshold, triggering an action only if released past that threshold.',
      fr: 'Tirer vers le bas tout en haut d’une liste fait grandir un indicateur jusqu’à un seuil d’armement, qui ne déclenche l’action que si l’on relâche au-delà.',
    },
    whyItMatters: {
      en: 'It distinguishes the progressive unarmed pull, the clear threshold snap, the pinned loading hold, and the collapse back to zero.',
      fr: 'Ce mot structure les 4 états : traction progressive, franchissement franc du seuil, maintien pendant le chargement, puis fermeture fluide.',
    },
    symptoms: {
      en: ['pull down to refresh feed', 'pull down to open search bar on mobile', 'accidental refresh on tiny scroll up', 'progressive spinner on downward drag', 'threshold feedback on pull'],
      fr: ['tirer vers le bas pour rafraîchir le flux', 'tirer en haut de liste pour afficher la recherche', 'rafraîchissement accidentel au moindre geste', 'icône qui tourne au fur et à mesure qu’on tire', 'retour net au franchissement du seuil'],
    },
    vaguePrompt: {
      en: 'Let mobile users pull down at the top of the feed to refresh it with a nice animated spinner.',
      fr: 'Permets sur mobile de tirer le haut du flux vers le bas pour actualiser avec une icône animée.',
    },
    promptTemplate: {
      en: 'Implement pull-to-reveal active only when scrollTop === 0: apply 0.5x rubber-band drag, arm at 72px with a subtle scale pop on the indicator, pin at 52px while awaiting the async refresh, then spring closed.',
      fr: 'Implémente un pull-to-reveal actif uniquement à scrollTop === 0 : applique un freinage élastique 0,5x, arme à 72px avec un léger rebond d’échelle sur l’icône, maintiens à 52px pendant la requête puis referme en ressort.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.6, 0, 0.9, 0.5],
      afterBezier: [0.28, 1.35, 0.5, 1],
      durationMs: 560,
    },
  },
  {
    id: 'drawer-spring-snap',
    domain: 'motion-ui',
    subCategory: { en: 'Gesture and physics', fr: 'Gestes et physique' },
    term: 'Drawer Spring Snap',
    localTerm: { fr: 'Crans magnétiques de tiroir (detents)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A bottom sheet or side drawer settles magnetically onto predefined height detents (such as Peek 35%, Half 55%, Full 92% or Closed) based on drag position and flick velocity.',
      fr: 'Un tiroir mobile s’aimante souplement sur des paliers de hauteur prédéfinis (Aperçu 35 %, Moitié 55 %, Plein 92 % ou Fermé) selon la position et la vitesse du geste.',
    },
    whyItMatters: {
      en: 'It gives map apps and mobile inspectors predictable multi-stage heights without letting the sheet stop awkwardly in no-man’s-land.',
      fr: 'Ce mot offre des paliers nets façon Apple Plans sans jamais laisser le tiroir flotter à une hauteur bâtarde.',
    },
    symptoms: {
      en: ['Apple Maps multi-height bottom sheet', 'Vaul drawer snap points', 'sheet stops halfway awkwardly', 'peek half and full screen sheet detents', 'magnetic snap heights'],
      fr: ['tiroir bas à plusieurs hauteurs façon Plans', 'paliers d’accroche sur un bottom sheet', 'panneau mobile qui reste coincé entre deux tailles', 'mode aperçu puis plein écran en tirant', 'crans magnétiques en ressort'],
    },
    vaguePrompt: {
      en: 'Make a mobile bottom sheet like Apple Maps that can sit small at the bottom or pull up to full screen.',
      fr: 'Fais un panneau bas sur mobile comme Apple Plans qu’on peut laisser petit en bas ou étirer en plein écran.',
    },
    promptTemplate: {
      en: 'Configure drawer spring snap detents at [0.32, 0.6, 0.92] of viewport height plus dismiss at 0: project drag release with velocity * 180ms to pick the target detent, and settle via spring (stiffness: 420, damping: 36).',
      fr: 'Configure des crans drawer spring snap à [0,32 ; 0,6 ; 0,92] de la hauteur d’écran plus fermeture à 0 : projette le relâchement avec vitesse * 180ms pour choisir le palier cible, et stabilise par ressort (stiffness : 420, damping : 36).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.2, 1.18, 0.35, 1],
      durationMs: 460,
    },
  },
  {
    id: 'ripple-effect',
    domain: 'motion-ui',
    subCategory: { en: 'Pointer interactions', fr: 'Interactions pointeur' },
    term: 'Ripple Effect',
    localTerm: { fr: 'Onde d’impact au clic' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A soft radial circle expands outward from the exact pointer coordinates inside an overflow-clipped button and fades cleanly on release.',
      fr: 'Une onde circulaire douce part des coordonnées exactes du clic à l’intérieur d’un bouton masqué (overflow: hidden) puis s’estompe proprement.',
    },
    whyItMatters: {
      en: 'It confirms exact touch location on dense rows or action buttons while cleaning up its DOM node or CSS variables after completion.',
      fr: 'Ce mot confirme l’endroit exact du toucher sur mobile ou sur une ligne dense tout en nettoyant l’élément après le fondu.',
    },
    symptoms: {
      en: ['expanding circle from click point', 'Material style touch feedback wave', 'radial press confirmation inside button', 'ripple leaks outside rounded corners', 'touch feedback on list row'],
      fr: ['cercle qui grandit depuis l’endroit du clic', 'onde tactile dans un bouton', 'retour visuel radial à l’appui', 'l’onde dépasse des coins arrondis du bouton', 'confirmation tactile sur une ligne'],
    },
    vaguePrompt: {
      en: 'Add a nice expanding wave from wherever the user clicks inside the button.',
      fr: 'Ajoute une onde douce qui part de l’endroit exact où l’utilisateur clique dans le bouton.',
    },
    promptTemplate: {
      en: 'Trigger a clipped ripple effect on pointerdown at (clientX - rect.left, clientY - rect.top): expand scale(0 -> 2.4) over 420ms cubic-bezier(0.2, 0.8, 0.2, 1) at 14% currentColor opacity inside overflow: hidden, fading out and removing on animationend.',
      fr: 'Déclenche un ripple effect masqué au pointerdown en (clientX - rect.left, clientY - rect.top) : agrandis scale(0 -> 2,4) en 420ms cubic-bezier(0.2, 0.8, 0.2, 1) à 14 % d’opacité currentColor sous overflow: hidden, puis efface et retire le nœud à animationend.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.5, 0, 0.5, 1],
      afterBezier: [0.2, 0.8, 0.2, 1],
      durationMs: 440,
    },
  },
  {
    id: 'shimmer-sweep',
    domain: 'motion-ui',
    subCategory: { en: 'Feedback and loaders', fr: 'Retours et chargements' },
    term: 'Shimmer Sweep',
    localTerm: { fr: 'Reflet glissant (shimmer)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A diagonal translucent light band glides across a skeleton placeholder or badge via GPU translateX to signal active background work.',
      fr: 'Un reflet lumineux oblique glisse à travers un bloc de chargement ou un badge via translateX GPU pour signaler qu’une opération est active.',
    },
    whyItMatters: {
      en: 'It animates a translated ::after gradient overlay on the compositor instead of repainting background-position on the CPU every frame.',
      fr: 'Ce mot anime un calque ::after en translateX sur le GPU au lieu de repeindre background-position sur le processeur à chaque image.',
    },
    symptoms: {
      en: ['diagonal light glint across skeleton loader', 'shiny sweep across AI generating text', 'background-position shimmer uses high CPU', 'subtle sheen on primary badge', 'loading glint animation'],
      fr: ['reflet lumineux qui traverse le squelette de chargement', 'lueur glissante pendant que l’IA génère', 'animation de reflet qui fait chauffer le CPU', 'reflet brillant discret sur un badge', 'balayage lumineux de chargement'],
    },
    vaguePrompt: {
      en: 'Put a smooth moving light shine across the loading placeholders while data fetches.',
      fr: 'Ajoute un reflet lumineux fluide qui traverse les blocs gris pendant le chargement des données.',
    },
    promptTemplate: {
      en: 'Render a GPU-friendly shimmer sweep using an overflow-clipped ::after overlay with a 110deg translucent gradient, translating transform: translateX(-100%) to translateX(100%) every 1.6s ease-in-out, falling back to static tint under prefers-reduced-motion.',
      fr: 'Crée un shimmer sweep sur le GPU via un pseudo-élément ::after masqué portant un dégradé translucide à 110deg, animé de transform: translateX(-100%) à translateX(100%) toutes les 1,6 s ease-in-out, et fixe si prefers-reduced-motion est actif.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.4, 0, 0.2, 1],
      durationMs: 1300,
    },
  },
  {
    id: 'text-scramble-reveal',
    domain: 'motion-ui',
    subCategory: { en: 'Text motion', fr: 'Typographie animée' },
    term: 'Text Scramble / Cipher Reveal',
    localTerm: { fr: 'Décodage de texte (effet matriciel)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Characters cycle briefly through same-width glyphs from left to right before locking onto the real word, giving a crisp technical or terminal feel.',
      fr: 'Les caractères défilent brièvement à travers des signes de chasse fixe de gauche à droite avant de se verrouiller sur le vrai mot, façon terminal technique.',
    },
    whyItMatters: {
      en: 'It enforces tabular/monospace glyph widths and preserves original spaces so the line width never jitters wildly while decoding.',
      fr: 'Ce mot impose une police à chasse fixe (ou tabular-nums) et préserve les espaces pour que la largeur du mot ne tremble jamais pendant le décodage.',
    },
    symptoms: {
      en: ['hacker terminal decoding text effect', 'letters cycle randomly before settling', 'text width jumps wildly while scrambling', 'cyberpunk technical label hover', 'cipher reveal animation'],
      fr: ['effet décodage de texte façon terminal', 'lettres aléatoires qui se calent sur le bon mot', 'le bouton change de largeur pendant le décodage', 'survol technique sur un label mono', 'apparition par déchiffrement'],
    },
    vaguePrompt: {
      en: 'Give our monospace tags that cool terminal decoding animation when they appear.',
      fr: 'Donne à nos étiquettes techniques ce petit effet de décodage terminal quand elles s’affichent.',
    },
    promptTemplate: {
      en: 'Add a 320ms text scramble reveal in monospace: preserve spaces and punctuation, resolve characters left-to-right over 14 frames using ASCII symbols of equal width, and keep aria-label with the final string on the wrapper.',
      fr: 'Ajoute un text scramble reveal de 320ms en police monospace : conserve les espaces et la ponctuation, verrouille les lettres de gauche à droite sur 14 images avec des caractères de même chasse, et garde le texte final dans aria-label.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'SYS_READY // 042', fr: 'SYS_PRET // 042' },
      beforeCss: { fontFamily: 'var(--font-mono, monospace)', opacity: '0.55', letterSpacing: '0.08em' },
      afterCss: { fontFamily: 'var(--font-mono, monospace)', opacity: '1', letterSpacing: '0.01em' },
      labelBefore: { en: 'Scrambling glyphs (fixed width)', fr: 'Décodage en cours (chasse fixe)' },
      labelAfter: { en: 'Resolved target string', fr: 'Chaîne finale verrouillée' },
    },
  },
  {
    id: 'counter-roll-odometer',
    domain: 'motion-ui',
    subCategory: { en: 'Text motion', fr: 'Typographie animée' },
    term: 'Counter Roll / Odometer',
    localTerm: { fr: 'Compteur à rouleaux (odomètre)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Each changed digit column rolls vertically through 0-9 inside a clipped slot with tabular numerals so live metrics or prices update without horizontal jitter.',
      fr: 'Chaque colonne de chiffre ayant changé roule verticalement de 0 à 9 dans une fenêtre masquée en chiffres tabulaires, sans tremblement horizontal.',
    },
    whyItMatters: {
      en: 'It tells the agent to enable font-variant-numeric: tabular-nums and roll only changed digit places instead of flashing blurry random numbers.',
      fr: 'Ce mot impose font-variant-numeric: tabular-nums et ne fait rouler que les unités modifiées, évitant que toute la ligne danse à chaque mise à jour.',
    },
    symptoms: {
      en: ['pricing toggle number rolls smoothly', 'live dashboard metric shifts left and right', 'odometer slot wheel digits', 'animated KPI number counter', 'tabular-nums animated score'],
      fr: ['prix mensuel annuel qui roule comme un compteur', 'les chiffres font trembler le texte à côté', 'rouleau de chiffres vertical', 'compteur de score ou KPI animé', 'alignement fixe des chiffres animés'],
    },
    vaguePrompt: {
      en: 'When switching from monthly to annual pricing, make the price digits roll smoothly like a car counter.',
      fr: 'Quand on passe du tarif mensuel à annuel, fais rouler les chiffres du prix comme un compteur kilométrique.',
    },
    promptTemplate: {
      en: 'Render the price with a counter roll odometer: set font-variant-numeric: tabular-nums, wrap each digit in a 1em-tall overflow-hidden column of 0-9, and translateY only changed columns in 380ms cubic-bezier(0.2, 0.9, 0.3, 1).',
      fr: 'Affiche le prix avec un counter roll odomètre : active font-variant-numeric: tabular-nums, place chaque chiffre dans une colonne masquée de 1em contenant 0 à 9, et anime en translateY uniquement les colonnes modifiées en 380ms cubic-bezier(0.2, 0.9, 0.3, 1).',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: '$1,490.00 -> $1,190.00', fr: '1 490,00 € -> 1 190,00 €' },
      beforeCss: { fontVariantNumeric: 'proportional-nums', letterSpacing: '0.01em' },
      afterCss: { fontVariantNumeric: 'tabular-nums', fontWeight: '600' },
      labelBefore: { en: 'Proportional digits (width shifts)', fr: 'Chiffres proportionnels (largeur instable)' },
      labelAfter: { en: 'tabular-nums (zero horizontal jitter)', fr: 'tabular-nums (zéro saut horizontal)' },
    },
  },
  {
    id: 'cursor-follower',
    domain: 'motion-ui',
    subCategory: { en: 'Pointer interactions', fr: 'Interactions pointeur' },
    term: 'Cursor Follower',
    localTerm: { fr: 'Suiveur de curseur amorti' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A decorative halo, contextual pill ("View", "Play") or ring trails the pointer via smoothed translate3d without blocking native clicks or showing on touch devices.',
      fr: 'Un anneau discret ou un badge contextuel (« Voir », « Lire ») suit la souris avec un léger lissage en translate3d sans jamais gêner le clic ni apparaître sur mobile.',
    },
    whyItMatters: {
      en: 'It guarantees pointer-events: none, skips React state re-renders on every mousemove, and hides completely on coarse touch screens.',
      fr: 'Ce mot impose pointer-events: none, interdit un setState React à chaque mouvement de souris et désactive l’élément sur écran tactile.',
    },
    symptoms: {
      en: ['custom cursor lags way behind mouse', 'floating View pill follows mouse over gallery', 'custom cursor blocks clicking links', 'cursor ring stays stuck on mobile tap', 'mousemove causes React re-render lag'],
      fr: ['curseur personnalisé qui rame derrière la souris', 'pastille Voir qui suit le pointeur sur une galerie', 'impossible de cliquer à cause du rond suiveur', 'faux curseur coincé sur téléphone tactile', 'lag React à chaque mouvement de souris'],
    },
    vaguePrompt: {
      en: 'Show a smooth floating "Play Reel" pill that follows the mouse over our video showcase.',
      fr: 'Affiche une pastille flottante « Lire la vidéo » qui suit la souris en douceur sur notre aperçu.',
    },
    promptTemplate: {
      en: 'Add a contextual cursor follower inside the showcase only on @media (pointer: fine): set pointer-events: none, update transform: translate3d(x, y, 0) directly via ref + requestAnimationFrame lerp (factor 0.22) with zero React re-renders.',
      fr: 'Ajoute un cursor follower contextuel sur la vitrine uniquement sous @media (pointer: fine) : force pointer-events: none, mets à jour transform: translate3d(x, y, 0) directement via ref + lerp en requestAnimationFrame (facteur 0,22) sans aucun re-render React.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.16, 1, 0.3, 1],
      durationMs: 420,
    },
  },
  {
    id: 'spotlight-hover-effect',
    domain: 'motion-ui',
    subCategory: { en: 'Pointer interactions', fr: 'Interactions pointeur' },
    term: 'Spotlight Hover Effect',
    localTerm: { fr: 'Halo directionnel au survol (spotlight)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A soft radial gradient tracks pointer coordinates (--mouse-x, --mouse-y) across dark bento cards to illuminate subtle borders and surface sheen nearby.',
      fr: 'Un dégradé radial doux suit les coordonnées du pointeur (--mouse-x, --mouse-y) sur une grille de cartes pour éclairer finement leurs bordures et leur surface.',
    },
    whyItMatters: {
      en: 'It updates two lightweight CSS custom properties via pointermove rather than attaching heavy shaders or re-rendering card trees.',
      fr: 'Ce mot met simplement à jour deux variables CSS (--mouse-x, --mouse-y) sans recalculer React ni alourdir la page.',
    },
    symptoms: {
      en: ['Linear or Stripe glowing card border follow mouse', 'flashlight glow across bento grid', 'radial gradient follows cursor on dark card', 'illuminated border near pointer', 'hover glow tracking'],
      fr: ['bordure lumineuse qui suit la souris façon Linear', 'effet lampe torche doux sur une grille bento', 'halo radial sous le curseur sur carte sombre', 'éclairage subtil des bordures proches', 'lueur réactive au pointeur'],
    },
    vaguePrompt: {
      en: 'Give our dark feature cards that subtle glowing border light that follows the mouse around.',
      fr: 'Donne à nos cartes sombres cette lueur discrète sur la bordure qui suit la position de la souris.',
    },
    promptTemplate: {
      en: 'Add a spotlight hover effect to the bento grid on @media (pointer: fine): write --x and --y CSS variables on container pointermove, and render a 360px radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,0.09), transparent 70%) fading in over 200ms.',
      fr: 'Ajoute un spotlight hover effect sur la grille bento sous @media (pointer: fine) : mets à jour les variables CSS --x et --y au pointermove du conteneur, et affiche un radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,0.09), transparent 70%) de 360px avec fondu de 200ms.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.6, 0, 1, 1],
      afterBezier: [0.25, 0.9, 0.35, 1],
      durationMs: 300,
    },
  },
  {
    id: 'card-tilt-3d',
    domain: 'motion-ui',
    subCategory: { en: 'Pointer interactions', fr: 'Interactions pointeur' },
    term: 'Card Tilt 3D',
    localTerm: { fr: 'Inclinaison 3D de carte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tilting a showcase card subtly in 3D perspective (rotateX, rotateY) according to pointer offset from center, then easing level on exit.',
      fr: 'Incliner légèrement une carte en perspective 3D (rotateX, rotateY) selon la position de la souris par rapport à son centre, puis la remettre à plat en sortant.',
    },
    whyItMatters: {
      en: 'It caps maximum tilt strictly (4deg to 8deg) with realistic perspective(900px) so text stays crisp and readable instead of warping wildly.',
      fr: 'Ce mot limite strictement l’angle (4 à 8 degrés) avec perspective(900px) pour garder un texte parfaitement net au lieu d’une déformation exagérée.',
    },
    symptoms: {
      en: ['collectible holographic card tilt', '3D perspective hover card', 'card tilts way too far and looks distorted', 'Apple TV poster hover tilt', 'rotateX rotateY mouse hover'],
      fr: ['effet carte collector inclinable à la souris', 'inclinaison 3D au survol d’une carte', 'la carte penche beaucoup trop et déforme le texte', 'survol en relief façon Apple TV', 'retour à plat fluide quand la souris quitte'],
    },
    vaguePrompt: {
      en: 'Make the preview card tilt slightly in 3D as you move your mouse across it.',
      fr: 'Fais légèrement pencher la carte d’aperçu en 3D quand on déplace la souris dessus.',
    },
    promptTemplate: {
      en: 'Apply a restrained 3D card tilt on fine pointers: set perspective(900px), clamp rotateX and rotateY within +/-6deg based on normalized pointer offset from center, and ease back to 0deg over 320ms cubic-bezier(0.22, 1, 0.36, 1) on pointerleave.',
      fr: 'Applique un card tilt 3D mesuré sur pointeur précis : définis perspective(900px), borne rotateX et rotateY à +/-6deg selon l’écart normalisé au centre, et reviens à 0deg en 320ms cubic-bezier(0.22, 1, 0.36, 1) sur pointerleave.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      itemCount: 3,
      beforeStyle: { transform: 'none', gap: '6px' },
      afterStyle: { transform: 'perspective(500px) rotateX(8deg) rotateY(-8deg)', gap: '10px' },
    },
  },
  {
    id: 'accordion-height-transition',
    domain: 'motion-ui',
    subCategory: { en: 'Layout transitions', fr: 'Transitions de mise en page' },
    term: 'Accordion Height Transition (0fr -> 1fr)',
    localTerm: { fr: 'Transition de hauteur auto (grille 0fr -> 1fr)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Smoothly expanding a collapsible panel to its natural content height without hardcoded max-height hacks by transitioning grid-template-rows from 0fr to 1fr.',
      fr: 'Ouvrir un panneau repliable de façon fluide jusqu’à sa vraie hauteur naturelle sans bricolage de max-height arbitraire, grâce à grid-template-rows: 0fr vers 1fr.',
    },
    whyItMatters: {
      en: 'It cures the classic max-height: 9999px bug that causes a dead delay on close and clips long paragraphs unexpectedly.',
      fr: 'Ce mot élimine le vieux piège du max-height: 2000px qui provoque un retard mort à la fermeture ou coupe un texte long.',
    },
    symptoms: {
      en: ['CSS height auto does not animate', 'max-height 1000px causes awkward delay when closing FAQ', 'smoothly expand collapsible FAQ answer', 'grid-template-rows 0fr 1fr trick', 'interpolate-size allow-keywords'],
      fr: ['transition CSS vers height auto impossible', 'retard bizarre quand je referme mon accordéon FAQ', 'ouvrir un bloc repliable de hauteur variable en douceur', 'astuce CSS grid 0fr vers 1fr', 'texte coupé par un max-height trop petit'],
    },
    vaguePrompt: {
      en: 'Make the FAQ accordion open and close smoothly no matter how short or long the answer text is.',
      fr: 'Fais s’ouvrir et se fermer l’accordéon FAQ de façon fluide quelle que soit la longueur de la réponse.',
    },
    promptTemplate: {
      en: 'Animate the accordion height cleanly without max-height hacks: wrap content in a grid container transitioning grid-template-rows: 0fr -> 1fr over 240ms cubic-bezier(0.22, 1, 0.36, 1) with an inner wrapper set to overflow: hidden; min-height: 0.',
      fr: 'Anime la hauteur de l’accordéon sans bricolage max-height : place un conteneur CSS Grid qui passe de grid-template-rows: 0fr à 1fr en 240ms cubic-bezier(0.22, 1, 0.36, 1) avec un enfant direct en overflow: hidden; min-height: 0.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      itemCount: 3,
      beforeStyle: { gap: '0px', maxHeight: '42px', overflow: 'hidden', opacity: '0.5' },
      afterStyle: { gap: '8px', maxHeight: '140px', opacity: '1' },
    },
  },
  {
    id: 'route-transition',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Route Transition',
    localTerm: { fr: 'Transition entre pages (navigation)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A fast, restrained transition (<220ms) between app views that communicates hierarchy (lateral slide for drill-down, crossfade for sibling tabs) while resetting focus and scroll.',
      fr: 'Une transition courte (<220ms) entre deux écrans qui indique la hiérarchie (glissement latéral vers un sous-écran, fondu entre onglets frères) tout en gérant focus et défilement.',
    },
    whyItMatters: {
      en: 'It keeps daily navigation crisp instead of forcing users to sit through a slow 700ms exit-then-enter curtain on every click.',
      fr: 'Ce mot garde la navigation nerveuse au quotidien au lieu d’infliger un rideau théâtral de 700ms à chaque changement de page.',
    },
    symptoms: {
      en: ['page navigation feels jarring or way too slow', 'SPA page transition React Router', 'drill down slide vs tab crossfade', 'scroll position jumps mid route exit', 'AnimatePresence wait too slow'],
      fr: ['changement de page trop sec ou beaucoup trop lent', 'transition fluide entre deux routes SPA', 'glissement vers sous-page sur mobile', 'le scroll remonte avant la fin du fondu de sortie', 'navigation rapide sans latence artificielle'],
    },
    vaguePrompt: {
      en: 'Add a clean, fast transition when navigating between pages in our web app.',
      fr: 'Ajoute une transition propre et rapide quand on change de page dans notre application.',
    },
    promptTemplate: {
      en: 'Keep route transitions brisk: crossfade incoming views over 180ms cubic-bezier(0.22, 1, 0.36, 1) (with a subtle 8px translateY rise on first mount), preserve scroll until outgoing snapshot completes, and move keyboard focus to the new H1.',
      fr: 'Garde des route transitions nerveuses : fondu entrant de 180ms cubic-bezier(0.22, 1, 0.36, 1) avec légère montée translateY de 8px, préserve la position de scroll pendant la sortie et place le focus clavier sur le nouveau H1.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.7, 0, 0.9, 0.4],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 220,
    },
  },
  {
    id: 'modal-backdrop-fade',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Modal Backdrop Fade',
    localTerm: { fr: 'Fondu coordonné de l’arrière-plan modal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Choreographing the dimmed scrim (opacity only) separately from the dialog surface (subtle scale 0.96 -> 1 + rise), with a faster exit than entrance.',
      fr: 'Chorégraphier séparément le voile sombre d’arrière-plan (opacité seule) et la boîte de dialogue (léger scale 0,96 -> 1), avec une fermeture plus rapide que l’ouverture.',
    },
    whyItMatters: {
      en: 'It prevents scaling the entire full-screen backdrop by mistake and avoids animating expensive backdrop-filter blur radius every frame.',
      fr: 'Ce mot évite l’erreur classique qui zoome tout le voile noir plein écran ou ré-anime un blur coûteux image par image.',
    },
    symptoms: {
      en: ['modal dark overlay scales weirdly with dialog', 'closing modal feels sluggish', 'animate HTML dialog element open and close', 'backdrop blur lags when opening modal', 'crisp command palette entrance'],
      fr: ['le fond noir zoome bizarrement avec la modale', 'la fermeture de la fenêtre paraît molle', 'animer l’ouverture et la fermeture d’un <dialog>', 'le flou de fond fait ramer l’ouverture', 'ouverture nette façon palette Cmd+K'],
    },
    vaguePrompt: {
      en: 'Make our dialog and its dark background open and close smoothly like Linear’s command menu.',
      fr: 'Fais s’ouvrir et se fermer notre fenêtre modale et son fond sombre proprement comme le menu Cmd+K de Linear.',
    },
    promptTemplate: {
      en: 'Separate modal backdrop fade from dialog motion: fade the scrim opacity 0 -> 1 in 180ms ease-out while the dialog scales 0.96 -> 1 in 200ms cubic-bezier(0.22, 1, 0.36, 1); on close, exit both cleanly in 130ms ease-in.',
      fr: 'Sépare le modal backdrop fade de la boîte : fonds uniquement l’opacité du voile de 0 à 1 en 180ms ease-out pendant que la boîte passe de scale 0,96 à 1 en 200ms cubic-bezier(0.22, 1, 0.36, 1) ; à la fermeture, sors le tout en 130ms ease-in.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      itemCount: 2,
      beforeStyle: { opacity: '0.25', transform: 'scale(0.92)' },
      afterStyle: { opacity: '1', transform: 'scale(1)' },
    },
  },
  {
    id: 'confetti-celebration-burst',
    domain: 'motion-ui',
    subCategory: { en: 'Feedback and loaders', fr: 'Retours et chargements' },
    term: 'Confetti / Celebration Burst',
    localTerm: { fr: 'Explosion festive (confettis)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A brief, non-blocking particle burst anchored to the completed button or milestone badge, subject to air drag and gravity, auto-disposing within two seconds.',
      fr: 'Une brève gerbe festive ancrée sur le bouton validé ou un jalon clé, soumise à la gravité et au freinage de l’air, qui disparaît d’elle-même en moins de deux secondes.',
    },
    whyItMatters: {
      en: 'It reserves celebration bursts for genuine milestones, enforces pointer-events: none so clicks stay usable, and skips particles under reduced motion.',
      fr: 'Ce mot réserve l’effet aux vraies étapes franchies, force pointer-events: none pour ne jamais bloquer l’écran, et coupe les particules en mouvement réduit.',
    },
    symptoms: {
      en: ['celebrate checkout or first publish milestone', 'confetti blocks clicking buttons underneath', 'canvas confetti origin from button', 'particles stay running forever in background', 'tasteful micro celebration'],
      fr: ['fêter la première publication ou un paiement réussi', 'les confettis empêchent de cliquer sur la page', 'faire partir les confettis depuis le bouton', 'le canvas continue de tourner en tâche de fond', 'célébration discrète et élégante'],
    },
    vaguePrompt: {
      en: 'Shoot a quick burst of confetti from the Publish button the first time a user ships their project.',
      fr: 'Lance une petite gerbe de confettis depuis le bouton Publier la toute première fois que l’utilisateur met en ligne.',
    },
    promptTemplate: {
      en: 'Trigger a one-shot celebration burst anchored to the Publish button bounds: 36 brand-palette particles on a pointer-events: none overlay with initial upward pop, air drag and gravity, cancelling the RAF loop after 1600ms and skipping under prefers-reduced-motion.',
      fr: 'Déclenche un celebration burst unique depuis les coordonnées du bouton Publier : 36 particules aux couleurs de la marque sur un calque pointer-events: none avec élan initial, résistance de l’air et gravité, arrêt complet de la boucle RAF après 1600ms et désactivation sous prefers-reduced-motion.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.06, 0.98, 0.25, 1],
      durationMs: 900,
    },
  },
  {
    id: 'progress-indeterminate-vs-determinate',
    domain: 'motion-ui',
    subCategory: { en: 'Feedback and loaders', fr: 'Retours et chargements' },
    term: 'Progress: Indeterminate vs Determinate',
    localTerm: { fr: 'Progression indéterminée vs déterminée' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Using a looping bar/spinner when duration is unknown (indeterminate) versus a smooth 0%-100% scaleX fill when real byte or step progress exists (determinate).',
      fr: 'Utiliser un mouvement cyclique quand la durée est inconnue (indeterminate), et une barre graduée de 0 % à 100 % dès qu’un vrai avancement est mesurable (determinate).',
    },
    whyItMatters: {
      en: 'It stops fake progress bars that sprint to 90% and stall awkwardly for 20 seconds when the backend has not reported real progress.',
      fr: 'Ce mot évite les fausses barres menteuses qui filent à 90 % puis restent bloquées vingt secondes faute de vraie mesure.',
    },
    symptoms: {
      en: ['progress bar gets stuck at 90% forever', 'when to use spinner vs percentage bar', 'upload progress bar jumps in chunks', 'ARIA progressbar value indeterminate', 'smooth determinate progress fill'],
      fr: ['la barre de progression bloque à 90 % pendant des plombes', 'quand mettre un spinner ou une barre en pourcentage', 'barre d’envoi de fichier qui avance par saccades', 'attributs ARIA barre de progression', 'remplissage fluide en scaleX'],
    },
    vaguePrompt: {
      en: 'Show a good loading bar for file uploads and AI generation so users know the app has not frozen.',
      fr: 'Affiche une bonne barre de chargement pour l’envoi de fichier et la génération IA afin de montrer que rien n’est planté.',
    },
    promptTemplate: {
      en: 'Use a determinate progressbar (aria-valuenow 0..100, animated via transform: scaleX() with transform-origin: left) for byte-tracked uploads, and switch to an indeterminate gliding bar (no aria-valuenow) with elapsed-stage text during unpredictable AI waits.',
      fr: 'Utilise une barre déterminée (aria-valuenow de 0 à 100, animée via transform: scaleX() avec transform-origin: left) pour l’envoi mesuré en octets, et une barre indéterminée (sans aria-valuenow) accompagnée du nom de l’étape en cours pendant l’attente IA.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fake a 0% to 95% timer bar on every API request.',
        fr: 'Simule un faux timer de 0 % à 95 % sur toutes les requêtes API.',
      },
      precise: {
        en: 'Render determinate scaleX(progress) only for measurable byte/step streams; use an honest indeterminate bar + live stage label when total duration is unknown.',
        fr: 'Affiche un scaleX(progress) déterminé uniquement quand les octets ou étapes sont connus ; utilise un indicateur indéterminé honnête + étape textuelle sinon.',
      },
      outcome: {
        en: 'Builds user trust by never stalling indefinitely at a fake 95% wall.',
        fr: 'Préserve la confiance de l’utilisateur en supprimant le blocage frustrant à 95 %.',
      },
    },
  },
  {
    id: 'pulse-heartbeat-indicator',
    domain: 'motion-ui',
    subCategory: { en: 'Feedback and loaders', fr: 'Retours et chargements' },
    term: 'Pulse / Heartbeat Indicator',
    localTerm: { fr: 'Indicateur pulsant (statut en direct)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A small status dot stays solid and sharp while a concentric outer ring expands and fades softly every 2 to 3 seconds to signify a live stream or active recording.',
      fr: 'Un petit point d’état reste net et fixe tandis qu’un anneau concentrique s’élargit et s’efface doucement toutes les 2 à 3 secondes pour signaler un flux en direct.',
    },
    whyItMatters: {
      en: 'It restricts pulsing to one genuinely live indicator per view instead of blinking ten badges like a noisy Christmas tree.',
      fr: 'Ce mot garde le point central stable (ultraléger en GPU) et réserve la pulsation à un seul vrai statut temps réel plutôt qu’un sapin de Noël.',
    },
    symptoms: {
      en: ['live recording or connected green dot', 'Tailwind animate-ping status badge', 'blinking dot looks cheap and distracting', 'subtle radar ring around live dot', 'active webhook listener indicator'],
      fr: ['point vert en direct ou enregistrement actif', 'pastille live avec halo qui s’efface', 'point qui clignote de façon agressive', 'anneau discret autour d’un point de statut', 'signaler une connexion temps réel'],
    },
    vaguePrompt: {
      en: 'Put a subtle live pulsing green dot next to the Connected status label.',
      fr: 'Mets un petit point vert pulsant discret à côté du statut Connecté en direct.',
    },
    promptTemplate: {
      en: 'Render a calm live pulse indicator: keep an 8px solid emerald core dot static, and animate a ::before ring from scale(1), opacity(0.55) to scale(2.3), opacity(0) over a 2.4s cycle (1.4s ease-out expand + 1s rest), paused under prefers-reduced-motion.',
      fr: 'Crée un pulse indicator apaisé : garde un point central émeraude de 8px fixe et net, et anime un anneau ::before de scale(1), opacity(0.55) vers scale(2.3), opacity(0) sur un cycle de 2,4 s (1,4 s d’expansion ease-out + 1 s de pause), figé sous prefers-reduced-motion.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0, 0, 0.2, 1],
      durationMs: 1400,
    },
  },
  {
    id: 'morphing-icon',
    domain: 'motion-ui',
    subCategory: { en: 'Vector motion', fr: 'Animation vectorielle' },
    term: 'Morphing Icon (Hamburger to X)',
    localTerm: { fr: 'Icône à transformation (menu vers croix)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two or three crisp vector bars translate to a shared center first and then rotate into a symmetric X (and reverse cleanly on close), showing two states of one control.',
      fr: 'Deux ou trois barres vectorielles rejoignent d’abord le centre avant de pivoter en croix symétrique (et l’inverse à la fermeture), illustrant deux états d’un même bouton.',
    },
    whyItMatters: {
      en: 'Sequencing translate-to-center before rotate prevents crooked off-center X icons, and updating aria-expanded keeps assistive tech in sync.',
      fr: 'Ce mot sépare translation au centre puis rotation de 45 degrés pour éviter une croix tordue, tout en mettant à jour aria-expanded.',
    },
    symptoms: {
      en: ['hamburger menu bars turn into crooked X', 'plus icon rotates into close icon', 'chevron smoothly flips into checkmark', 'two-phase translate then rotate menu icon', 'mobile nav toggle animation'],
      fr: ['barres du menu burger qui forment une croix décalée', 'icône plus qui pivote en bouton fermer', 'transition propre en deux temps menu vers croix', 'animer le bouton de menu mobile', 'synchroniser aria-expanded avec l’icône'],
    },
    vaguePrompt: {
      en: 'Animate the mobile menu hamburger button cleanly into a centered X icon when opened.',
      fr: 'Anime proprement le bouton burger du menu mobile en une croix bien centrée à l’ouverture.',
    },
    promptTemplate: {
      en: 'Build a 2-stage morphing menu icon (200ms total) with aria-expanded: on open, collapse top/bottom bars to translateY(0) first (90ms) while fading middle bar, then rotate +/-45deg (110ms cubic-bezier(0.22, 1, 0.36, 1)); reverse the sequence on close.',
      fr: 'Crée une morphing icon en 2 temps (200ms au total) avec aria-expanded : à l’ouverture, ramène d’abord les barres haute et basse à translateY(0) (90ms) en fondant la barre centrale, puis pivote à +/-45deg (110ms cubic-bezier(0.22, 1, 0.36, 1)) ; inverse l’ordre à la fermeture.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.5, 0, 0.5, 1],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 260,
    },
  },
  {
    id: 'sticky-scroll-progress',
    domain: 'motion-ui',
    subCategory: { en: 'Scroll motion', fr: 'Animation au défilement' },
    term: 'Sticky Scroll Progress',
    localTerm: { fr: 'Barre de lecture épinglée au défilement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A thin 2px bar or compact chapter ring pinned to the sticky header scales from 0 to 1 proportionally to how much of the article body has been read.',
      fr: 'Un fin filet de 2px ou un anneau discret épinglé en haut d’écran progresse de 0 à 1 proportionnellement à la portion de l’article réellement lue.',
    },
    whyItMatters: {
      en: 'It measures the article element itself (excluding giant footers and comments) and animates via transform: scaleX() rather than width: %.',
      fr: 'Ce mot mesure uniquement le corps de l’article (sans le pied de page géant) et anime transform: scaleX() plutôt que width en pourcentage.',
    },
    symptoms: {
      en: ['reading progress bar at top of blog post', 'scroll indicator finishes way too late because of huge footer', 'CSS scroll-timeline progress bar', 'animating width on scroll lags', 'sticky TOC progress ring'],
      fr: ['barre de progression de lecture en haut d’article', 'la barre n’arrive jamais à 100 % à cause du gros footer', 'jauge de lecture en CSS scroll()', 'animer width au scroll provoque des saccades', 'indicateur d’avancement dans le sommaire'],
    },
    vaguePrompt: {
      en: 'Add a thin reading progress line along the top of our documentation articles.',
      fr: 'Ajoute une fine ligne de progression de lecture tout en haut de nos articles de documentation.',
    },
    promptTemplate: {
      en: 'Pin a 2px sticky scroll progress bar to the article header: scope progress strictly to the <article> bounds, animate transform: scaleX(0 -> 1) with transform-origin: 0 50% via CSS animation-timeline: scroll() (or a passive RAF fallback).',
      fr: 'Épingle une sticky scroll progress bar de 2px sous l’en-tête : borne le calcul strictement à la balise <article>, et anime transform: scaleX(0 -> 1) avec transform-origin: 0 50% via CSS animation-timeline: scroll() (ou un repli RAF passif).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0, 0, 1, 1],
      durationMs: 1000,
    },
  },
  {
    id: 'marquee-infinite-loop',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Marquee Infinite Loop',
    localTerm: { fr: 'Bandeau défilant continu sans raccord' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two identical side-by-side tracks translate continuously by -100% of one track width (including exact gap matching) so logos or tickers loop with zero seam jump.',
      fr: 'Deux pistes identiques placées côte à côte glissent en continu de -100 % de la largeur d’une piste (espacement inclus) pour boucler sans le moindre saut visible.',
    },
    whyItMatters: {
      en: 'It fixes the jarring 16px jump at loop reset caused by forgetting trailing gap matching, marks the cloned track aria-hidden, and pauses under reduced motion.',
      fr: 'Ce mot corrige le saut disgracieux au bouclage causé par un gap oublié, masque la copie avec aria-hidden="true" et fige le bandeau en mouvement réduit.',
    },
    symptoms: {
      en: ['logo ticker jumps noticeably when looping back', 'seamless infinite horizontal scroll', 'pause marquee smoothly on hover', 'screen reader reads duplicated marquee items twice', 'continuous partner logo strip'],
      fr: ['le bandeau de logos fait un petit saut à chaque tour', 'défilement horizontal infini sans coupure', 'mettre le bandeau en pause au survol', 'le lecteur d’écran lit tous les logos en double', 'ruban continu de partenaires'],
    },
    vaguePrompt: {
      en: 'Create a smooth endless scrolling strip of customer logos that never jumps at the seam.',
      fr: 'Crée un bandeau de logos clients qui défile à l’infini sans jamais sauter au raccord.',
    },
    promptTemplate: {
      en: 'Build a seamless marquee infinite loop: render two identical flex tracks with matching gap and padding-right equal to gap, mark the second track aria-hidden="true", animate translate3d(0,0,0) -> translate3d(-100%,0,0) linearly, pause on hover/focus, and wrap cleanly under prefers-reduced-motion.',
      fr: 'Construis un marquee infinite loop sans raccord : place deux pistes flex identiques avec padding-right égal au gap, marque la seconde aria-hidden="true", anime translate3d(0,0,0) -> translate3d(-100%,0,0) en linéaire, mets en pause au survol/focus et affiche une grille statique sous prefers-reduced-motion.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0, 0, 1, 1],
      durationMs: 1500,
    },
  },
  {
    id: 'svg-path-drawing',
    domain: 'motion-ui',
    subCategory: { en: 'Vector motion', fr: 'Animation vectorielle' },
    term: 'Path Drawing (SVG stroke-dashoffset)',
    localTerm: { fr: 'Tracé progressif SVG (stroke-dashoffset)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Normalizing an SVG stroke with pathLength="1" and animating stroke-dashoffset from 1 to 0 so checkmarks, signatures or connector wires draw themselves live.',
      fr: 'Normaliser un contour SVG avec pathLength="1" puis animer stroke-dashoffset de 1 à 0 pour qu’une coche, une signature ou un fil se dessine sous nos yeux.',
    },
    whyItMatters: {
      en: 'Setting pathLength="1" in SVG markup avoids fragile JavaScript getTotalLength() calls that break on resize or SSR.',
      fr: 'Ce mot utilise l’attribut natif pathLength="1" pour éviter des appels JavaScript getTotalLength() fragiles au redimensionnement ou en SSR.',
    },
    symptoms: {
      en: ['animated checkmark draws itself on success', 'handwritten SVG signature draw animation', 'connecting diagram lines animate along path', 'stroke-dasharray getTotalLength SSR bug', 'self-drawing vector line'],
      fr: ['coche de validation qui se dessine toute seule', 'effet écriture de signature en SVG', 'animer le tracé d’une ligne entre deux blocs', 'éviter getTotalLength en React SSR', 'dessin progressif d’un contour vectoriel'],
    },
    vaguePrompt: {
      en: 'Make the green checkmark icon draw its stroke smoothly from start to finish when payment succeeds.',
      fr: 'Fais en sorte que la coche verte se dessine d’un trait fluide du début à la fin quand le paiement réussit.',
    },
    promptTemplate: {
      en: 'Animate the SVG checkmark via path drawing: add pathLength="1" on the <path>, set stroke-dasharray: 1 and stroke-linecap: round, and transition stroke-dashoffset from 1 to 0 over 320ms cubic-bezier(0.22, 1, 0.36, 1).',
      fr: 'Anime la coche SVG par path drawing : ajoute pathLength="1" sur la balise <path>, définis stroke-dasharray: 1 et stroke-linecap: round, puis anime stroke-dashoffset de 1 à 0 en 320ms cubic-bezier(0.22, 1, 0.36, 1).',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 420,
    },
  },
  {
    id: 'damping-and-stiffness',
    domain: 'motion-ui',
    subCategory: { en: 'Physics and curves', fr: 'Physique et courbes' },
    term: 'Damping & Stiffness',
    localTerm: { fr: 'Amortissement et raideur du ressort' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The two core spring tuning knobs: stiffness controls how fast the spring pulls toward target, while damping controls friction to stop endless oscillation (critical vs under-damped).',
      fr: 'Les deux réglages clés d’un ressort : la raideur (stiffness) fixe la vivacité du rappel vers la cible, tandis que l’amortissement (damping) freine les oscillations.',
    },
    whyItMatters: {
      en: 'It lets you dial out wobbly jelly springs (by raising damping near critical damping 2 * sqrt(k * m)) without losing instant initial responsiveness.',
      fr: 'Ce mot permet de supprimer l’effet gélatine qui vibre trop longtemps (en approchant l’amortissement critique) tout en gardant un départ ultra réactif.',
    },
    symptoms: {
      en: ['Framer Motion spring wobbles way too many times', 'how to make spring snappy without bouncing', 'critically damped vs underdamped UI spring', 'spring feels slow and mushy', 'tune stiffness and damping values'],
      fr: ['mon ressort Framer Motion oscille beaucoup trop longtemps', 'rendre un ressort vif sans aucun rebond parasite', 'amortissement critique vs sous-amorti', 'animation ressort molle et traînante', 'quels chiffres mettre pour stiffness et damping'],
    },
    vaguePrompt: {
      en: 'My spring animation bounces back and forth like jelly 4 times, make it quick and crisp with zero wobble.',
      fr: 'Mon animation ressort rebondit 4 fois comme de la gélatine, rends-la vive et nette sans oscillation à la fin.',
    },
    promptTemplate: {
      en: 'Tune damping & stiffness to near-critical damping for crisp UI controls: use { stiffness: 500, damping: 42, mass: 1 } for zero-wobble drawers/modals, and { stiffness: 420, damping: 24, mass: 0.8 } only for small playful toggles.',
      fr: 'Règle damping & stiffness près de l’amortissement critique pour des contrôles nets : utilise { stiffness: 500, damping: 42, mass: 1 } sans rebond pour les tiroirs et modales, et { stiffness: 420, damping: 24, mass: 0.8 } seulement sur un petit interrupteur.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.3, 1.6, 0.5, 0.85],
      afterBezier: [0.16, 1, 0.3, 1],
      durationMs: 440,
    },
  },
  {
    id: 'duration-choreography',
    domain: 'motion-ui',
    subCategory: { en: 'Choreography', fr: 'Chorégraphie' },
    term: 'Duration Choreography (150ms-300ms)',
    localTerm: { fr: 'Échelle de durées UI (150ms à 300ms)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Scaling UI animation durations systematically by travel distance and surface area—100-150ms for micro-toggles, 180-240ms for popovers, 250-320ms for large drawers—with exits ~25% faster than entrances.',
      fr: 'Échelonner les durées selon la taille et la distance parcourue (100-150ms pour un bouton, 180-240ms pour un menu, 250-320ms pour un grand tiroir), avec des sorties ~25 % plus rapides que les entrées.',
    },
    whyItMatters: {
      en: 'It stops agents from slapping a sluggish default 500ms or 1000ms transition onto every hover, tooltip and dropdown across the app.',
      fr: 'Ce mot empêche l’agent de coller par défaut une transition molle de 500ms ou 1s sur tous les boutons, infobulles et menus de l’application.',
    },
    symptoms: {
      en: ['whole app feels sluggish because of 500ms transitions', 'tooltips and dropdowns take too long to close', 'design system motion duration tokens', 'how fast should UI transitions be', 'exits should be faster than entrances'],
      fr: ['toute l’interface paraît lente à cause de transitions de 500ms', 'les menus mettent trop de temps à se fermer', 'tokens de durée pour un design system', 'quelle durée choisir pour une transition UI', 'fermeture plus rapide que l’ouverture'],
    },
    vaguePrompt: {
      en: 'Standardize all the animation speeds across our app so buttons, menus and drawers feel crisp and cohesive.',
      fr: 'Harmonise toutes les vitesses d’animation de l’application pour que boutons, menus et tiroirs soient vifs et cohérents.',
    },
    promptTemplate: {
      en: 'Enforce duration choreography tokens: --dur-micro: 120ms (hovers/toggles), --dur-popover: 190ms (menus/modals), --dur-sheet: 270ms (large drawers), and multiply durations by 0.75 on exit transitions so dismissals never block the user.',
      fr: 'Applique des tokens de duration choreography : --dur-micro: 120ms (survols et boutons), --dur-popover: 190ms (menus et modales), --dur-sheet: 270ms (grands tiroirs), et multiplie par 0,75 les durées de fermeture pour ne jamais retenir l’utilisateur.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0.2, 0, 0, 1],
      durationMs: 220,
    },
  },
]
