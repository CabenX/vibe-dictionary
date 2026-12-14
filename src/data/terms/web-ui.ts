import type { TermEntry } from '../../types/dictionary.ts'

export const WEB_UI_TERMS: TermEntry[] = [
  {
    id: 'glassmorphism',
    domain: 'web-ui',
    subCategory: { en: 'Visual effects', fr: 'Effets visuels' },
    term: 'Glassmorphism',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A translucent panel blurs whatever sits behind it, like frosted glass. The content on top stays sharp.',
      fr: 'Un panneau translucide floute ce qui se trouve derrière lui, comme du verre dépoli. Le contenu posé dessus reste net.',
    },
    whyItMatters: {
      en: 'It tells the agent to blur the background itself, not just lower the card’s opacity.',
      fr: 'Ce mot indique à l’agent de flouter l’arrière-plan, et pas seulement de rendre la carte transparente.',
    },
    symptoms: {
      en: ['Apple glass effect', 'frosted glass', 'blurred see-through card', 'transparent navbar', 'website'],
      fr: ['effet verre Apple', 'verre dépoli', 'carte transparente floutée', 'fond flou derrière le menu', 'site internet'],
    },
    promptTemplate: {
      en: 'Apply glassmorphism to the card: background rgba(255,255,255,0.12), backdrop-filter: blur(14px), a 1px light border, and text contrast that stays readable.',
      fr: 'Applique un effet glassmorphism à la carte : fond rgba(255,255,255,0.12), backdrop-filter: blur(14px), bordure claire de 1px et texte qui reste bien lisible.',
    },
    demoId: 'glassmorphism',
    references: [{
      label: { en: 'CSS backdrop-filter', fr: 'La propriété CSS backdrop-filter' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter',
      source: 'MDN',
    }],
  },
  {
    id: 'skeleton-loader',
    domain: 'web-ui',
    subCategory: { en: 'Loading states', fr: 'États de chargement' },
    term: 'Skeleton Loader',
    localTerm: { fr: 'Écran squelette' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Gray placeholder shapes show the layout of a page while its content is still loading.',
      fr: 'Des formes grises dessinent la mise en page pendant que le contenu charge encore.',
    },
    whyItMatters: {
      en: 'It asks for placeholders shaped like the final content instead of a generic spinner.',
      fr: 'Ce mot demande des formes qui imitent le contenu final, à la place d’une simple roue qui tourne.',
    },
    symptoms: {
      en: ['gray boxes while loading', 'blank page before content', 'spinner feels slow', 'layout jumps when loaded', 'web app'],
      fr: ['blocs gris qui chargent', 'page blanche avant le contenu', 'chargement qui paraît long', 'la page saute en chargeant', 'application web'],
    },
    promptTemplate: {
      en: 'Replace the spinner with a skeleton loader that matches the final card layout, with a soft 1.5s shimmer, and keep the same dimensions to avoid layout shift.',
      fr: 'Remplace le spinner par un skeleton loader calqué sur la carte finale, avec un reflet doux de 1,5 s, et les mêmes dimensions pour que rien ne saute à l’affichage.',
    },
    demoId: 'skeleton-loader',
    references: [{
      label: { en: 'Loading guidelines', fr: 'Recommandations sur le chargement (en anglais)' },
      url: 'https://developer.apple.com/design/human-interface-guidelines/loading',
      source: 'Apple HIG',
    }],
  },
  {
    id: 'bento-grid',
    domain: 'web-ui',
    subCategory: { en: 'Layout', fr: 'Mise en page' },
    term: 'Bento Grid',
    localTerm: { fr: 'Grille bento' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A grid of rectangular tiles in different sizes, packed like the compartments of a Japanese lunch box.',
      fr: 'Une grille de tuiles rectangulaires de tailles différentes, rangées comme les cases d’une boîte à repas japonaise.',
    },
    whyItMatters: {
      en: 'It describes an uneven but aligned layout where tile size shows what matters most.',
      fr: 'Ce mot décrit une mise en page inégale mais alignée, où la taille d’une tuile montre son importance.',
    },
    symptoms: {
      en: ['Apple feature tiles', 'boxes of different sizes', 'dashboard cards', 'landing page features', 'website'],
      fr: ['cases façon Apple', 'blocs de tailles différentes', 'cartes de tableau de bord', 'présenter des fonctionnalités', 'site internet'],
    },
    promptTemplate: {
      en: 'Lay out the features as a bento grid: 4 columns with CSS Grid, one 2x2 hero tile, smaller tiles around it, 16px gaps, collapsing to 1 column on mobile.',
      fr: 'Présente les fonctionnalités en bento grid : 4 colonnes en CSS Grid, une grande tuile 2x2, des petites autour, 16px d’espace, et une seule colonne sur mobile.',
    },
    demoId: 'bento-grid',
    references: [{
      label: { en: 'CSS Grid layout', fr: 'La mise en page CSS Grid' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout',
      source: 'MDN',
    }],
  },
  {
    id: 'micro-interaction',
    domain: 'web-ui',
    subCategory: { en: 'Motion and feedback', fr: 'Animation et retour visuel' },
    term: 'Micro-interaction',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A tiny animation that answers one action, such as a button that sinks when pressed or a heart that pops when liked.',
      fr: 'Une toute petite animation qui répond à un geste : un bouton qui s’enfonce au clic, un cœur qui gonfle quand on aime.',
    },
    whyItMatters: {
      en: 'It focuses the agent on the response to one gesture, without animating the whole page.',
      fr: 'Ce mot concentre l’agent sur la réponse à un geste précis, sans animer toute la page.',
    },
    symptoms: {
      en: ['button feels dead', 'no feedback on click', 'interface feels flat', 'like button animation', 'app'],
      fr: ['bouton qui paraît mort', 'aucune réaction au clic', 'interface molle', 'animation du bouton j’aime', 'application'],
    },
    promptTemplate: {
      en: 'Add a micro-interaction to the button: scale to 0.96 on press, return in 150ms with an ease-out curve, and disable the motion when prefers-reduced-motion is set.',
      fr: 'Ajoute une micro-interaction au bouton : réduction à 0,96 à l’appui, retour en 150ms avec une courbe ease-out, et aucune animation si prefers-reduced-motion est actif.',
    },
    demoId: 'micro-interaction',
    references: [{
      label: { en: 'Motion guidelines', fr: 'Recommandations sur l’animation (en anglais)' },
      url: 'https://developer.apple.com/design/human-interface-guidelines/motion',
      source: 'Apple HIG',
    }],
  },
  {
    id: 'sticky-header',
    domain: 'web-ui',
    subCategory: { en: 'Navigation', fr: 'Navigation' },
    term: 'Sticky Header',
    localTerm: { fr: 'En-tête collant' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The top bar scrolls with the page, then stays pinned to the top of the screen.',
      fr: 'La barre du haut défile avec la page puis reste accrochée en haut de l’écran.',
    },
    whyItMatters: {
      en: 'It specifies that navigation must stay reachable while the visitor scrolls.',
      fr: 'Ce mot précise que la navigation doit rester accessible pendant le défilement.',
    },
    symptoms: {
      en: ['menu disappears on scroll', 'navbar stays on top', 'keep the menu visible', 'fixed top bar', 'website'],
      fr: ['le menu disparaît quand je descends', 'barre qui reste en haut', 'garder le menu visible', 'barre fixe', 'site internet'],
    },
    promptTemplate: {
      en: 'Make the header sticky (position: sticky; top: 0; z-index: 50), add a subtle bottom border once the page scrolls, and set scroll-padding-top so anchors are not hidden under it.',
      fr: 'Rends l’en-tête sticky (position: sticky; top: 0; z-index: 50), ajoute une fine bordure dès que la page défile, et règle scroll-padding-top pour que les ancres ne passent pas dessous.',
    },
    demoId: 'sticky-header',
    references: [{
      label: { en: 'CSS position property', fr: 'La propriété CSS position' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
      source: 'MDN',
    }],
  },
  {
    id: 'drawer-vs-modal',
    domain: 'web-ui',
    subCategory: { en: 'Overlays', fr: 'Fenêtres superposées' },
    term: 'Drawer vs Modal',
    localTerm: { fr: 'Panneau latéral ou fenêtre modale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A drawer slides in from an edge of the screen. A modal pops up in the center and blocks the page until you answer or close it.',
      fr: 'Un drawer glisse depuis un bord de l’écran. Une modale apparaît au centre et bloque la page tant que tu n’as pas répondu ou fermé.',
    },
    whyItMatters: {
      en: 'It settles which overlay to build: a drawer for side tasks and filters, a modal for a decision that cannot wait.',
      fr: 'Ces mots tranchent quelle fenêtre construire : un drawer pour les réglages et filtres, une modale pour une décision qui ne peut pas attendre.',
    },
    symptoms: {
      en: ['popup in the middle', 'panel sliding from the side', 'bottom sheet on mobile', 'confirm before delete', 'filters panel'],
      fr: ['popup au milieu', 'panneau qui glisse sur le côté', 'volet qui monte du bas sur mobile', 'confirmer avant de supprimer', 'panneau de filtres'],
    },
    promptTemplate: {
      en: 'Open the filters in a right-side drawer (360px wide, full-width sheet on mobile) and keep a modal only for delete confirmation; both trap focus, close with Escape and return focus to the trigger.',
      fr: 'Ouvre les filtres dans un drawer à droite (360px, pleine largeur sur mobile) et réserve la modale à la confirmation de suppression ; les deux gardent le focus, se ferment avec Échap et rendent le focus au bouton d’origine.',
    },
    demoId: 'drawer-vs-modal',
    references: [{
      label: { en: 'Modal dialog pattern', fr: 'Le modèle de fenêtre modale (en anglais)' },
      url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
      source: 'W3C WAI',
    }],
  },
  {
    id: 'toast-notification',
    domain: 'web-ui',
    subCategory: { en: 'Feedback messages', fr: 'Messages de retour' },
    term: 'Toast Notification',
    localTerm: { fr: 'Notification éphémère' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A small message that appears in a corner of the screen, then goes away on its own after a few seconds.',
      fr: 'Un petit message qui surgit dans un coin de l’écran puis disparaît tout seul après quelques secondes.',
    },
    whyItMatters: {
      en: 'It asks for a confirmation that does not interrupt what the user is doing.',
      fr: 'Ce mot demande une confirmation qui n’interrompt pas ce que fait l’utilisateur.',
    },
    symptoms: {
      en: ['saved message in the corner', 'popup that disappears', 'did my click work', 'small alert bottom right', 'app'],
      fr: ['message « enregistré » dans un coin', 'petite bulle qui disparaît', 'est-ce que mon clic a marché', 'alerte en bas à droite', 'application'],
    },
    promptTemplate: {
      en: 'Show a toast notification at the bottom right after saving: 4s duration, paused on hover, with an Undo button, announced through role="status".',
      fr: 'Affiche une notification toast en bas à droite après l’enregistrement : 4 s, en pause au survol, avec un bouton Annuler, annoncée avec role="status".',
    },
    demoId: 'toast-notification',
    references: [{
      label: { en: 'Status Messages criterion', fr: 'Critère WCAG sur les messages d’état (en anglais)' },
      url: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html',
      source: 'W3C WAI',
    }],
  },
  {
    id: 'accordion-disclosure',
    domain: 'web-ui',
    subCategory: { en: 'Content organization', fr: 'Organisation du contenu' },
    term: 'Accordion / Disclosure',
    localTerm: { fr: 'Accordéon dépliable' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A title you click to unfold or hide the content below it. An accordion is a stack of these sections.',
      fr: 'Un titre sur lequel on clique pour déplier ou masquer le contenu en dessous. Un accordéon empile plusieurs sections de ce type.',
    },
    whyItMatters: {
      en: 'It lets you hide details without removing them, and say whether several sections can stay open.',
      fr: 'Ce mot permet de cacher les détails sans les supprimer, et de préciser si plusieurs sections peuvent rester ouvertes.',
    },
    symptoms: {
      en: ['FAQ that opens', 'click to expand', 'show more section', 'page too long', 'website'],
      fr: ['FAQ qui se déplie', 'cliquer pour voir la réponse', 'bloc afficher plus', 'page trop longue', 'site internet'],
    },
    promptTemplate: {
      en: 'Turn the FAQ into an accordion using native details and summary elements, one section open at a time, with a chevron that rotates in 200ms.',
      fr: 'Transforme la FAQ en accordéon avec les balises natives details et summary, une seule section ouverte à la fois, et un chevron qui pivote en 200ms.',
    },
    demoId: 'accordion-disclosure',
    references: [{
      label: { en: 'The details element', fr: 'L’élément HTML details' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details',
      source: 'MDN',
    }],
  },
  {
    id: 'breadcrumbs',
    domain: 'web-ui',
    subCategory: { en: 'Navigation', fr: 'Navigation' },
    term: 'Breadcrumbs',
    localTerm: { fr: 'Fil d’Ariane' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short trail of links, such as Home > Shop > Shoes, showing where you are and letting you go back up.',
      fr: 'Une courte suite de liens, comme Accueil > Boutique > Chaussures, qui montre où tu es et permet de remonter.',
    },
    whyItMatters: {
      en: 'It asks for a navigation path based on the site hierarchy, not on browsing history.',
      fr: 'Ce mot demande un chemin basé sur l’arborescence du site, et non sur l’historique de navigation.',
    },
    symptoms: {
      en: ['where am I on the site', 'path at the top of the page', 'go back to parent category', 'lost in pages', 'website'],
      fr: ['où suis-je sur le site', 'chemin en haut de page', 'revenir à la catégorie', 'perdu dans les pages', 'site internet'],
    },
    promptTemplate: {
      en: 'Add breadcrumbs above the page title in a nav element labelled "Breadcrumb", with links for parent pages and aria-current="page" on the current one.',
      fr: 'Ajoute un fil d’Ariane au-dessus du titre, dans un élément nav nommé « Fil d’Ariane », avec des liens vers les pages parentes et aria-current="page" sur la page actuelle.',
    },
    demoId: 'breadcrumbs',
    references: [{
      label: { en: 'Breadcrumb pattern', fr: 'Le modèle de fil d’Ariane (en anglais)' },
      url: 'https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/',
      source: 'W3C WAI',
    }],
  },
  {
    id: 'empty-state',
    domain: 'web-ui',
    subCategory: { en: 'Interface states', fr: 'États de l’interface' },
    term: 'Empty State',
    localTerm: { fr: 'État vide' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The screen shown when there is nothing to display yet, ideally explaining why and what to do next.',
      fr: 'L’écran affiché quand il n’y a encore rien à montrer, qui explique idéalement pourquoi et quoi faire ensuite.',
    },
    whyItMatters: {
      en: 'It reminds the agent to design the zero-data case instead of leaving a blank area.',
      fr: 'Ce mot rappelle à l’agent de concevoir le cas sans données au lieu de laisser un trou blanc.',
    },
    symptoms: {
      en: ['blank screen for new users', 'no results found', 'empty list looks broken', 'first time in the app', 'dashboard with no data'],
      fr: ['écran vide pour un nouvel utilisateur', 'aucun résultat trouvé', 'liste vide qui semble cassée', 'première ouverture de l’application', 'tableau de bord sans données'],
    },
    promptTemplate: {
      en: 'Design an empty state for the project list: a one-line explanation, a primary button "Create your first project", and a separate version for searches with no results.',
      fr: 'Conçois un empty state pour la liste des projets : une phrase d’explication, un bouton principal « Créer mon premier projet », et une version distincte pour une recherche sans résultat.',
    },
    demoId: 'empty-state',
  },
  {
    id: 'optimistic-ui',
    domain: 'web-ui',
    subCategory: { en: 'Perceived speed', fr: 'Réactivité ressentie' },
    term: 'Optimistic UI',
    localTerm: { fr: 'Interface optimiste' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The screen updates as soon as you act, before the server confirms, and rolls back if the request fails.',
      fr: 'L’écran se met à jour dès ton action, avant la réponse du serveur, et revient en arrière si la requête échoue.',
    },
    whyItMatters: {
      en: 'It asks for an instant response and also a rollback plan for errors.',
      fr: 'Ce mot demande une réponse instantanée, mais aussi un retour en arrière prévu en cas d’erreur.',
    },
    symptoms: {
      en: ['like button is laggy', 'waiting after every click', 'app feels slow', 'instant update', 'web app'],
      fr: ['le bouton j’aime réagit en retard', 'attente après chaque clic', 'application qui rame', 'mise à jour instantanée', 'application web'],
    },
    promptTemplate: {
      en: 'Use optimistic UI for likes: update the count and icon immediately, send the request in the background, and restore the previous state with an error toast if it fails.',
      fr: 'Utilise une optimistic UI pour les likes : mets à jour le compteur et l’icône tout de suite, envoie la requête en arrière-plan, et restaure l’état précédent avec un toast d’erreur si elle échoue.',
    },
    demoId: 'optimistic-ui',
    references: [{
      label: { en: 'useOptimistic hook', fr: 'Le hook useOptimistic (en anglais)' },
      url: 'https://react.dev/reference/react/useOptimistic',
      source: 'React',
    }],
  },
  {
    id: 'visual-hierarchy',
    domain: 'web-ui',
    subCategory: { en: 'Composition', fr: 'Composition' },
    term: 'Visual Hierarchy',
    localTerm: { fr: 'Hiérarchie visuelle' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Size, weight, color and spacing make the eye read the most important element first, then the next.',
      fr: 'La taille, la graisse, la couleur et l’espacement font lire à l’œil l’élément le plus important en premier, puis le suivant.',
    },
    whyItMatters: {
      en: 'It lets you name the one thing that must stand out instead of asking for a "nicer" page.',
      fr: 'Ce mot permet de désigner ce qui doit ressortir, au lieu de demander une page « plus jolie ».',
    },
    symptoms: {
      en: ['everything looks the same', 'do not know where to look', 'main button gets lost', 'page feels messy', 'website'],
      fr: ['tout se ressemble', 'on ne sait pas où regarder', 'bouton principal noyé', 'page brouillon', 'site internet'],
    },
    promptTemplate: {
      en: 'Fix the visual hierarchy: one 48px headline, 18px muted supporting text, a single filled primary button, and secondary actions as plain links.',
      fr: 'Corrige la hiérarchie visuelle : un seul titre en 48px, un texte secondaire en 18px plus discret, un seul bouton principal plein, et les autres actions en simples liens.',
    },
    demoId: 'visual-hierarchy',
  },
  {
    id: 'focus-ring',
    domain: 'web-ui',
    subCategory: { en: 'Accessibility', fr: 'Accessibilité' },
    term: 'Focus Ring',
    localTerm: { fr: 'Contour de focus' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The outline around the button or field currently selected, visible when you move with the Tab key.',
      fr: 'Le contour autour du bouton ou du champ sélectionné, visible quand on navigue avec la touche Tab.',
    },
    whyItMatters: {
      en: 'It stops the agent from removing outlines without providing a visible replacement.',
      fr: 'Ce mot évite que l’agent supprime les contours sans les remplacer par un repère visible.',
    },
    symptoms: {
      en: ['blue outline around button', 'keyboard navigation invisible', 'ugly border on click', 'tab key shows nothing', 'accessible website'],
      fr: ['contour bleu autour du bouton', 'navigation au clavier invisible', 'bordure moche au clic', 'la touche Tab ne montre rien', 'site accessible'],
    },
    promptTemplate: {
      en: 'Style the focus ring with :focus-visible: a 2px solid outline in a high-contrast color, outline-offset 2px, on every interactive element.',
      fr: 'Stylise le focus ring avec :focus-visible : outline de 2px dans une couleur très contrastée, outline-offset de 2px, sur tous les éléments interactifs.',
    },
    demoId: 'focus-ring',
    references: [{
      label: { en: 'Focus Visible criterion', fr: 'Critère WCAG sur le focus visible (en anglais)' },
      url: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',
      source: 'W3C WAI',
    }],
  },
  {
    id: 'whitespace-breathing',
    domain: 'web-ui',
    subCategory: { en: 'Composition', fr: 'Composition' },
    term: 'Whitespace',
    localTerm: { fr: 'Espace négatif (respiration)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The empty space around and between elements, which groups what belongs together and lets the content breathe.',
      fr: 'L’espace vide autour et entre les éléments, qui regroupe ce qui va ensemble et laisse respirer le contenu.',
    },
    whyItMatters: {
      en: 'It asks for more room and consistent spacing without changing the colors or the content.',
      fr: 'Ce mot demande plus d’air et des espacements réguliers, sans toucher aux couleurs ni au contenu.',
    },
    symptoms: {
      en: ['design feels cramped', 'needs to breathe', 'too much stuff packed together', 'make it feel premium', 'website'],
      fr: ['design trop tassé', 'ça manque d’air', 'tout est collé', 'rendu plus haut de gamme', 'site internet'],
    },
    promptTemplate: {
      en: 'Give the page more whitespace: use an 8px spacing scale, 96px between sections, 24px inside cards, and limit text lines to about 65 characters.',
      fr: 'Donne plus d’espace négatif à la page : échelle d’espacement de 8px, 96px entre les sections, 24px dans les cartes, et des lignes de texte d’environ 65 caractères.',
    },
    demoId: 'whitespace-breathing',
  },
  {
    id: 'responsive-breakpoints',
    domain: 'web-ui',
    subCategory: { en: 'Responsive design', fr: 'Adaptation aux écrans' },
    term: 'Responsive Breakpoints',
    localTerm: { fr: 'Points de rupture responsive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The screen widths at which the layout rearranges itself, for example from three columns to one on a phone.',
      fr: 'Les largeurs d’écran auxquelles la mise en page se réorganise, par exemple de trois colonnes à une seule sur téléphone.',
    },
    whyItMatters: {
      en: 'It gives the agent exact widths and the expected layout at each one.',
      fr: 'Ce mot donne à l’agent des largeurs précises et la mise en page attendue à chacune.',
    },
    symptoms: {
      en: ['broken on mobile', 'horizontal scroll on phone', 'text too small on iPhone', 'works only on desktop', 'website'],
      fr: ['cassé sur mobile', 'défilement horizontal sur téléphone', 'texte trop petit sur iPhone', 'marche seulement sur ordinateur', 'site internet'],
    },
    promptTemplate: {
      en: 'Build mobile-first with breakpoints at 640px and 1024px: 1 column below 640px, 2 columns up to 1023px, 3 columns from 1024px, with no horizontal scroll at 360px.',
      fr: 'Construis en mobile-first avec des breakpoints à 640px et 1024px : 1 colonne sous 640px, 2 colonnes jusqu’à 1023px, 3 à partir de 1024px, sans défilement horizontal à 360px.',
    },
    demoId: 'responsive-breakpoints',
    references: [{
      label: { en: 'Using media queries', fr: 'Utiliser les media queries' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries',
      source: 'MDN',
    }],
  },
]
