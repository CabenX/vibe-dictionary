import type { TermEntry } from '../../types/dictionary.ts'

export const VIDEO_EXTRA_2_TERMS: TermEntry[] = [
  {
    id: 'cold-open',
    domain: 'video',
    subCategory: { en: 'Story structure', fr: 'Structure narrative' },
    term: 'Cold Open',
    localTerm: { fr: 'Ouverture à froid' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The video starts directly inside a scene, before any title or introduction.',
      fr: 'La vidéo commence en pleine scène, avant tout titre ou présentation.',
    },
    whyItMatters: {
      en: 'It asks to drop the greeting and begin with action.',
      fr: 'Il demande de supprimer les salutations et de commencer par l’action.',
    },
    symptoms: {
      en: ['slow intro', 'viewers leave early', 'long greeting', 'title card first'],
      fr: ['intro lente', 'départs précoces', 'long bonjour', 'générique d’entrée'],
    },
    vaguePrompt: {
      en: 'Make the beginning more exciting.',
      fr: 'Rends le début plus prenant.',
    },
    promptTemplate: {
      en: 'Cold open on the most tense 8 s of the story, no logo or greeting, title card only after the question is raised.',
      fr: 'Ouvre à froid sur les 8 s les plus tendues, sans logo ni salutation, titre seulement après avoir posé la question.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the beginning more exciting.', fr: 'Rends le début plus prenant.' },
      precise: { en: 'Start inside the key moment for 8 s, then title.', fr: 'Démarre dans le moment clé pendant 8 s, puis le titre.' },
      outcome: { en: 'The viewer has a question before knowing the topic.', fr: 'Le spectateur se pose une question avant même le titre.' },
    },
  },
  {
    id: 'teaser-montage',
    domain: 'video',
    subCategory: { en: 'Story structure', fr: 'Structure narrative' },
    term: 'Teaser Montage',
    localTerm: { fr: 'Montage d’aperçu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A rapid preview of the strongest moments to come, placed at the start.',
      fr: 'Un aperçu rapide des moments forts à venir, placé au début.',
    },
    whyItMatters: {
      en: 'It promises payoffs without giving them away.',
      fr: 'Il promet des révélations sans les dévoiler.',
    },
    symptoms: {
      en: ['audience unsure what comes', 'retention drops early', 'best moments hidden late', 'intro lacks promise'],
      fr: ['on ignore ce qui arrive', 'rétention qui chute tôt', 'meilleurs moments cachés à la fin', 'intro sans promesse'],
    },
    vaguePrompt: {
      en: 'Show a preview at the start.',
      fr: 'Montre un aperçu au début.',
    },
    promptTemplate: {
      en: 'Build a 10 s teaser of 5 shots, under 2 s each, cut mid-sentence, without showing the final answer.',
      fr: 'Monte un teaser de 10 s en 5 plans de moins de 2 s, coupés en pleine phrase, sans montrer la réponse finale.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.25,0.25,0.75,0.75], afterBezier: [0.2,0.8,0.2,1], durationMs: 1000 },
  },
  {
    id: 'chapter-bumper',
    domain: 'video',
    subCategory: { en: 'Story structure', fr: 'Structure narrative' },
    term: 'Chapter Bumper',
    localTerm: { fr: 'Intercalaire de chapitre' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A brief branded card or animation that marks the start of a new section.',
      fr: 'Un court carton ou une animation qui marque le début d’une nouvelle partie.',
    },
    whyItMatters: {
      en: 'It gives viewers a breath and a map of the video.',
      fr: 'Il offre une respiration et un repère dans la vidéo.',
    },
    symptoms: {
      en: ['long video feels endless', 'sections blur together', 'viewer gets lost', 'no breathing room'],
      fr: ['longue vidéo interminable', 'parties mélangées', 'spectateur perdu', 'aucune respiration'],
    },
    vaguePrompt: {
      en: 'Separate the parts of my video.',
      fr: 'Sépare les parties de ma vidéo.',
    },
    promptTemplate: {
      en: 'Add a 1.5 s chapter bumper with number and short title, same layout each time, soft hit sound.',
      fr: 'Ajoute un intercalaire de 1,5 s avec numéro et titre court, même mise en page à chaque fois, son d’impact doux.',
    },
    demoSpec: { kind: 'layout', mode: 'alignment', itemCount: 2, beforeStyle: { justifyContent: 'flex-start', alignItems: 'flex-end' }, afterStyle: { justifyContent: 'center', alignItems: 'center' } },
  },
  {
    id: 'visual-metaphor-cut',
    domain: 'video',
    subCategory: { en: 'Editing', fr: 'Montage' },
    term: 'Visual Metaphor Cut',
    localTerm: { fr: 'Coupe métaphorique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cutting to an image that represents an idea rather than showing it literally.',
      fr: 'Couper vers une image qui représente une idée plutôt que la montrer littéralement.',
    },
    whyItMatters: {
      en: 'It gives abstract narration something concrete to see.',
      fr: 'Elle donne une image concrète à une narration abstraite.',
    },
    symptoms: {
      en: ['abstract topic', 'stock footage is generic', 'narration has no image', 'boring explanation'],
      fr: ['sujet abstrait', 'images de banque génériques', 'narration sans image', 'explication ennuyeuse'],
    },
    vaguePrompt: {
      en: 'Show something that fits the idea.',
      fr: 'Montre quelque chose qui illustre l’idée.',
    },
    promptTemplate: {
      en: 'While the narrator says the market collapsed, cut to a slow shot of a sandcastle washing away.',
      fr: 'Quand la voix dit que le marché s’effondre, coupe sur un plan lent d’un château de sable emporté par l’eau.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show something that fits the idea.', fr: 'Montre quelque chose qui illustre l’idée.' },
      precise: { en: 'Cut to a sandcastle washing away on the word collapsed.', fr: 'Coupe sur un château de sable emporté, pile au mot effondre.' },
      outcome: { en: 'The idea is understood and remembered.', fr: 'L’idée est comprise et retenue.' },
    },
  },
  {
    id: 'talking-head-framing',
    domain: 'video',
    subCategory: { en: 'Framing', fr: 'Cadrage' },
    term: 'Talking Head Framing',
    localTerm: { fr: 'Cadrage face caméra' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The composition of a person speaking to camera: headroom, eye height and space around them.',
      fr: 'La composition d’une personne parlant à la caméra : marge au-dessus, hauteur des yeux et espace autour.',
    },
    whyItMatters: {
      en: 'Small framing errors make a video look amateur.',
      fr: 'De petites erreurs de cadrage font amateur.',
    },
    symptoms: {
      en: ['too much ceiling', 'face too low', 'looks like a video call', 'head cut off'],
      fr: ['trop de plafond', 'visage trop bas', 'air d’appel vidéo', 'tête coupée'],
    },
    vaguePrompt: {
      en: 'Frame me properly.',
      fr: 'Cadre-moi correctement.',
    },
    promptTemplate: {
      en: 'Frame chest up, eyes on the upper third line, slight headroom, subject a bit off center with space for graphics.',
      fr: 'Cadre à partir de la poitrine, yeux sur le tiers supérieur, légère marge, sujet un peu décentré pour laisser place aux graphismes.',
    },
    demoSpec: { kind: 'layout', mode: 'alignment', itemCount: 1, beforeStyle: { justifyContent: 'center', alignItems: 'flex-end' }, afterStyle: { justifyContent: 'flex-start', alignItems: 'center' } },
  },
  {
    id: 'eye-level-camera',
    domain: 'video',
    subCategory: { en: 'Framing', fr: 'Cadrage' },
    term: 'Eye-Level Camera',
    localTerm: { fr: 'Caméra à hauteur des yeux' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The lens sits at the subject\'s eye height, creating a neutral, equal relationship.',
      fr: 'L’objectif est à la hauteur des yeux du sujet, pour un rapport neutre et d’égal à égal.',
    },
    whyItMatters: {
      en: 'It prevents unwanted dominance or weakness from the angle.',
      fr: 'Elle évite une domination ou une faiblesse non voulue.',
    },
    symptoms: {
      en: ['laptop camera looks up my nose', 'presenter seems distant', 'angle feels odd', 'need trust'],
      fr: ['la webcam filme par en dessous', 'présentateur distant', 'angle bizarre', 'besoin de confiance'],
    },
    vaguePrompt: {
      en: 'Put the camera at a normal height.',
      fr: 'Mets la caméra à une hauteur normale.',
    },
    promptTemplate: {
      en: 'Eye-level medium shot, 50 mm look, subject looking straight into the lens.',
      fr: 'Plan moyen à hauteur des yeux, rendu 50 mm, regard droit dans l’objectif.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Put the camera at a normal height.', fr: 'Mets la caméra à une hauteur normale.' },
      precise: { en: 'Lens at eye height, 50 mm look, direct gaze.', fr: 'Objectif à hauteur des yeux, rendu 50 mm, regard direct.' },
      outcome: { en: 'The speaker feels honest and approachable.', fr: 'La personne paraît sincère et proche.' },
    },
  },
  {
    id: 'two-camera-angle-switch',
    domain: 'video',
    subCategory: { en: 'Editing', fr: 'Montage' },
    term: 'Two-Camera Angle Switch',
    localTerm: { fr: 'Alternance de deux angles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cutting between a front view and a side view of the same speech.',
      fr: 'Alterner une vue de face et une vue de côté pendant le même discours.',
    },
    whyItMatters: {
      en: 'It hides removed sentences and refreshes attention.',
      fr: 'Elle masque les phrases retirées et relance l’attention.',
    },
    symptoms: {
      en: ['jump cuts everywhere', 'single angle gets boring', 'need to hide edits', 'interview feels static'],
      fr: ['jump cuts partout', 'un seul angle lasse', 'cacher les coupes', 'interview figée'],
    },
    vaguePrompt: {
      en: 'Make my talking video less boring.',
      fr: 'Rends ma vidéo face caméra moins ennuyeuse.',
    },
    promptTemplate: {
      en: 'Switch from the front camera to the 45-degree camera at each new idea, matching eyeline and color.',
      fr: 'Passe de la caméra de face à celle à 45 degrés à chaque nouvelle idée, avec regard et couleurs raccords.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my talking video less boring.', fr: 'Rends ma vidéo face caméra moins ennuyeuse.' },
      precise: { en: 'Change from front to 45-degree angle on each new idea, color matched.', fr: 'Passe de face à 45 degrés à chaque idée, couleurs raccordées.' },
      outcome: { en: 'Edits disappear and the pace stays alive.', fr: 'Les coupes disparaissent et le rythme vit.' },
    },
  },
  {
    id: 'punch-in-110-crop',
    domain: 'video',
    subCategory: { en: 'Editing', fr: 'Montage' },
    term: 'Punch-In 110% Crop',
    localTerm: { fr: 'Recadrage punch-in 110 %' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An instant digital enlargement of about 10% to stress a line or hide a cut.',
      fr: 'Un agrandissement numérique instantané d’environ 10 % pour appuyer une phrase ou cacher une coupe.',
    },
    whyItMatters: {
      en: 'It creates a second angle from one camera.',
      fr: 'Il crée un second angle à partir d’une seule caméra.',
    },
    symptoms: {
      en: ['only one camera', 'jump cut is visible', 'key sentence lacks emphasis', 'static framing'],
      fr: ['une seule caméra', 'coupe visible', 'phrase clé sans relief', 'cadre figé'],
    },
    vaguePrompt: {
      en: 'Zoom a little on important parts.',
      fr: 'Zoome un peu sur les moments importants.',
    },
    promptTemplate: {
      en: 'Cut to 110% scale on key sentences, eyes kept at the same height, then back to 100% on the next idea.',
      fr: 'Passe à 110 % sur les phrases clés, yeux maintenus à la même hauteur, puis reviens à 100 % à l’idée suivante.',
    },
    demoSpec: { kind: 'layout', mode: 'alignment', itemCount: 1, beforeStyle: { transform: 'scale(1)' }, afterStyle: { transform: 'scale(1.1)' } },
  },
  {
    id: 'j-cut-breath-trim',
    domain: 'video',
    subCategory: { en: 'Editing', fr: 'Montage' },
    term: 'J-Cut Breath Trim',
    localTerm: { fr: 'Nettoyage des respirations en J-cut' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Starting the next voice before its picture while trimming loud breaths at the joint.',
      fr: 'Faire entrer la voix suivante avant son image en coupant les respirations bruyantes au raccord.',
    },
    whyItMatters: {
      en: 'It tightens speech without sounding chopped.',
      fr: 'Il resserre la parole sans la hacher.',
    },
    symptoms: {
      en: ['gasps between cuts', 'dead air before sentences', 'pacing drags', 'cuts sound choppy'],
      fr: ['inspirations entre les coupes', 'blancs avant les phrases', 'rythme qui traîne', 'coupes hachées'],
    },
    vaguePrompt: {
      en: 'Remove the pauses but keep it natural.',
      fr: 'Enlève les pauses en restant naturel.',
    },
    promptTemplate: {
      en: 'Trim breaths before each sentence and start the incoming audio 6 frames ahead of its picture.',
      fr: 'Coupe les inspirations avant chaque phrase et fais démarrer le son entrant 6 images avant son image.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove the pauses but keep it natural.', fr: 'Enlève les pauses en restant naturel.' },
      precise: { en: 'Trim loud breaths and lead the next audio by 6 frames.', fr: 'Coupe les respirations fortes et avance le son suivant de 6 images.' },
      outcome: { en: 'Speech flows tighter with no audible seam.', fr: 'La parole s’enchaîne sans couture audible.' },
    },
  },
  {
    id: 'ripple-edit',
    domain: 'video',
    subCategory: { en: 'Editing tools', fr: 'Outils de montage' },
    term: 'Ripple Edit',
    localTerm: { fr: 'Montage par propagation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Trimming a clip and shifting everything after it so no gap remains.',
      fr: 'Raccourcir un clip en décalant tout ce qui suit pour ne laisser aucun trou.',
    },
    whyItMatters: {
      en: 'It is the right tool for removing silences fast.',
      fr: 'C’est le bon outil pour retirer vite les silences.',
    },
    symptoms: {
      en: ['gaps after deleting', 'moving clips by hand', 'timeline full of holes', 'cleanup takes forever'],
      fr: ['trous après suppression', 'déplacer les clips à la main', 'timeline trouée', 'nettoyage interminable'],
    },
    vaguePrompt: {
      en: 'Delete this and close the gap.',
      fr: 'Supprime ça et referme le trou.',
    },
    promptTemplate: {
      en: 'Ripple delete all silences longer than 500 ms, keeping 150 ms padding around words.',
      fr: 'Supprime par propagation tous les silences de plus de 500 ms en gardant 150 ms autour des mots.',
    },
    demoSpec: { kind: 'layout', mode: 'spacing', itemCount: 4, beforeStyle: { gap: '24px' }, afterStyle: { gap: '0px' } },
  },
  {
    id: 'roll-edit',
    domain: 'video',
    subCategory: { en: 'Editing tools', fr: 'Outils de montage' },
    term: 'Roll Edit',
    localTerm: { fr: 'Montage par roulement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Moving the cut point between two clips without changing the total length.',
      fr: 'Déplacer le point de coupe entre deux clips sans changer la durée totale.',
    },
    whyItMatters: {
      en: 'It fixes timing without pushing the rest of the timeline.',
      fr: 'Il corrige le timing sans décaler la suite.',
    },
    symptoms: {
      en: ['cut happens too early', 'music sync must stay', 'one clip too long the other too short', 'timing off by frames'],
      fr: ['coupe trop tôt', 'synchro musicale à préserver', 'un clip trop long, l’autre trop court', 'quelques images de décalage'],
    },
    vaguePrompt: {
      en: 'Move this cut a bit later.',
      fr: 'Décale un peu cette coupe.',
    },
    promptTemplate: {
      en: 'Roll the cut between shot 3 and shot 4 by 8 frames later so it lands on the snare.',
      fr: 'Fais rouler la coupe entre les plans 3 et 4 de 8 images pour tomber sur la caisse claire.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Move this cut a bit later.', fr: 'Décale un peu cette coupe.' },
      precise: { en: 'Roll the edit point 8 frames later, total duration unchanged.', fr: 'Point de coupe décalé de 8 images, durée totale inchangée.' },
      outcome: { en: 'The cut hits the beat and nothing else moves.', fr: 'La coupe tombe sur le temps sans rien déplacer.' },
    },
  },
  {
    id: 'slip-and-slide-edit',
    domain: 'video',
    subCategory: { en: 'Editing tools', fr: 'Outils de montage' },
    term: 'Slip & Slide Edit',
    localTerm: { fr: 'Glissements Slip et Slide' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Slip changes which part of a source shows inside the same slot; slide moves the clip and adjusts its neighbors.',
      fr: 'Slip change la portion de la source visible au même emplacement ; slide déplace le clip et ajuste ses voisins.',
    },
    whyItMatters: {
      en: 'Naming the right one avoids breaking sync.',
      fr: 'Nommer le bon évite de casser la synchro.',
    },
    symptoms: {
      en: ['right duration wrong moment', 'move shot without gaps', 'action starts late in slot', 'timeline must keep length'],
      fr: ['bonne durée, mauvais moment', 'déplacer un plan sans trou', 'action tardive dans le plan', 'durée totale à garder'],
    },
    vaguePrompt: {
      en: 'Use a better moment of this clip.',
      fr: 'Prends un meilleur moment de ce clip.',
    },
    promptTemplate: {
      en: 'Slip the B-roll so the hand gesture lands mid-slot, without changing its in and out on the timeline.',
      fr: 'Fais un slip du B-roll pour que le geste tombe au milieu, sans changer son entrée ni sa sortie sur la timeline.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Use a better moment of this clip.', fr: 'Prends un meilleur moment de ce clip.' },
      precise: { en: 'Slip the source inside its slot; keep timeline in and out points.', fr: 'Slip de la source dans son emplacement ; points de la timeline inchangés.' },
      outcome: { en: 'The best action shows with no timing damage.', fr: 'La meilleure action apparaît sans abîmer le timing.' },
    },
  },
  {
    id: 'nested-sequence-pre-comp',
    domain: 'video',
    subCategory: { en: 'Editing tools', fr: 'Outils de montage' },
    term: 'Nested Sequence / Pre-Comp',
    localTerm: { fr: 'Séquence imbriquée / précomposition' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Grouping several layers into one clip that can be edited and effected as a unit.',
      fr: 'Regrouper plusieurs calques en un seul clip modifiable et traitable d’un bloc.',
    },
    whyItMatters: {
      en: 'It keeps complex timelines readable and effects consistent.',
      fr: 'Il garde la timeline lisible et les effets cohérents.',
    },
    symptoms: {
      en: ['too many layers', 'apply one effect to a group', 'reuse an animation', 'messy timeline'],
      fr: ['trop de calques', 'un effet pour un groupe', 'réutiliser une animation', 'timeline brouillonne'],
    },
    vaguePrompt: {
      en: 'Group these layers together.',
      fr: 'Regroupe ces calques.',
    },
    promptTemplate: {
      en: 'Pre-compose the title, its shadow and icon into one reusable nested sequence, then animate the parent.',
      fr: 'Précompose titre, ombre et icône en une séquence réutilisable, puis anime le parent.',
    },
    demoSpec: { kind: 'layout', mode: 'grid', itemCount: 6, beforeStyle: { gridTemplateColumns: '1fr', gap: '4px' }, afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' } },
  },
  {
    id: 'adjustment-layer',
    domain: 'video',
    subCategory: { en: 'Editing tools', fr: 'Outils de montage' },
    term: 'Adjustment Layer',
    localTerm: { fr: 'Calque d’effets' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An empty layer whose effects apply to everything below it.',
      fr: 'Un calque vide dont les effets s’appliquent à tout ce qui est en dessous.',
    },
    whyItMatters: {
      en: 'One change updates the whole section.',
      fr: 'Un seul réglage met à jour toute une partie.',
    },
    symptoms: {
      en: ['same grade on many clips', 'copying effects forever', 'global look change', 'hard to disable effects'],
      fr: ['même étalonnage sur plusieurs clips', 'copier des effets sans fin', 'changer le look global', 'effets durs à désactiver'],
    },
    vaguePrompt: {
      en: 'Apply the same look to all clips.',
      fr: 'Applique le même rendu à tous les clips.',
    },
    promptTemplate: {
      en: 'Add an adjustment layer above the intro with the warm grade and light grain, leaving source clips untouched.',
      fr: 'Ajoute un calque d’effets sur l’intro avec l’étalonnage chaud et un grain léger, sans modifier les clips.',
    },
    demoSpec: { kind: 'color', swatches: ['#3a3f47', '#8a6a4f', '#e8c39e'], bgBefore: '#3a3f47', fgBefore: '#d9dde3', bgAfter: '#5a4333', fgAfter: '#f4dcc0', sample: { en: 'Same scene, one grade', fr: 'Même scène, un seul étalonnage' } },
  },
  {
    id: 'keyframe-ease-graph',
    domain: 'video',
    subCategory: { en: 'Animation', fr: 'Animation' },
    term: 'Keyframe Ease Graph',
    localTerm: { fr: 'Courbe d’accélération des images clés' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A curve showing how a property speeds up and slows down between keyframes.',
      fr: 'Une courbe montrant comment une propriété accélère et ralentit entre deux images clés.',
    },
    whyItMatters: {
      en: 'Editing the curve removes robotic motion.',
      fr: 'Retoucher la courbe supprime le mouvement robotique.',
    },
    symptoms: {
      en: ['motion feels mechanical', 'hard stop at the end', 'text slides linearly', 'no weight'],
      fr: ['mouvement mécanique', 'arrêt sec', 'texte qui glisse linéairement', 'aucun poids'],
    },
    vaguePrompt: {
      en: 'Make the animation smoother.',
      fr: 'Rends l’animation plus fluide.',
    },
    promptTemplate: {
      en: 'Ease the title in with a strong ease-out: fast start, long soft landing over 600 ms.',
      fr: 'Fais entrer le titre avec un fort ease-out : départ rapide, atterrissage long et doux sur 600 ms.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.16,1,0.3,1], durationMs: 900 },
  },
  {
    id: 'speed-graph-vs-value-graph',
    domain: 'video',
    subCategory: { en: 'Animation', fr: 'Animation' },
    term: 'Speed Graph vs Value Graph',
    localTerm: { fr: 'Courbe de vitesse ou de valeur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The value graph plots the property itself over time; the speed graph plots how fast it changes.',
      fr: 'La courbe de valeur montre la propriété dans le temps ; la courbe de vitesse montre son rythme de changement.',
    },
    whyItMatters: {
      en: 'Choosing the right view makes easing fixes predictable.',
      fr: 'Choisir la bonne vue rend les corrections prévisibles.',
    },
    symptoms: {
      en: ['curve editor is confusing', 'overshoot hard to create', 'motion peaks oddly', 'cannot read the graph'],
      fr: ['éditeur de courbes confus', 'dépassement difficile', 'pic de vitesse étrange', 'graphe illisible'],
    },
    vaguePrompt: {
      en: 'Fix the weird movement curve.',
      fr: 'Corrige cette courbe bizarre.',
    },
    promptTemplate: {
      en: 'In the speed graph, make one clean bell peaking at 30% of the move; use the value graph only to add a small overshoot.',
      fr: 'Dans la courbe de vitesse, fais une cloche nette culminant à 30 % ; passe en courbe de valeur seulement pour un léger dépassement.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.42,0,0.58,1], afterBezier: [0.34,1.56,0.64,1], durationMs: 900 },
  },
  {
    id: 'motion-path-bezier',
    domain: 'video',
    subCategory: { en: 'Animation', fr: 'Animation' },
    term: 'Motion Path Bezier',
    localTerm: { fr: 'Trajectoire de Bézier' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The editable curved route an element follows across the frame.',
      fr: 'Le chemin courbe modifiable qu’un élément suit dans l’image.',
    },
    whyItMatters: {
      en: 'It asks for arcs instead of straight robotic lines.',
      fr: 'Il demande des arcs au lieu de lignes droites robotiques.',
    },
    symptoms: {
      en: ['object moves in straight lines', 'corners are sharp', 'path looks unnatural', 'icon should arc'],
      fr: ['déplacement en lignes droites', 'angles brusques', 'trajectoire peu naturelle', 'icône à faire courber'],
    },
    vaguePrompt: {
      en: 'Move it in a nicer way.',
      fr: 'Déplace-le plus joliment.',
    },
    promptTemplate: {
      en: 'Animate the icon along an arc with smooth bezier handles, auto-oriented to the path, 800 ms.',
      fr: 'Anime l’icône sur un arc avec poignées de Bézier lisses, orientée selon la trajectoire, en 800 ms.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.45,0,0.15,1], durationMs: 1200 },
  },
  {
    id: 'alpha-matte-track-matte',
    domain: 'video',
    subCategory: { en: 'Compositing', fr: 'Compositing' },
    term: 'Alpha Matte / Track Matte',
    localTerm: { fr: 'Cache alpha / track matte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One layer\'s transparency defines where another layer is visible.',
      fr: 'La transparence d’un calque définit où un autre est visible.',
    },
    whyItMatters: {
      en: 'It lets video appear inside a shape or letters.',
      fr: 'Il permet d’afficher une vidéo dans une forme ou des lettres.',
    },
    symptoms: {
      en: ['video inside text', 'custom shaped window', 'layer bleeds outside', 'cut out a shape'],
      fr: ['vidéo dans du texte', 'fenêtre de forme libre', 'calque qui déborde', 'découpe de forme'],
    },
    vaguePrompt: {
      en: 'Put the video inside the letters.',
      fr: 'Mets la vidéo dans les lettres.',
    },
    promptTemplate: {
      en: 'Use the title as an alpha track matte so the drone footage shows only inside the letters.',
      fr: 'Utilise le titre comme cache alpha pour que les images drone n’apparaissent que dans les lettres.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Put the video inside the letters.', fr: 'Mets la vidéo dans les lettres.' },
      precise: { en: 'Title layer as alpha matte for the drone clip.', fr: 'Calque titre en cache alpha sur le plan drone.' },
      outcome: { en: 'The footage lives inside the typography.', fr: 'L’image vit à l’intérieur de la typographie.' },
    },
  },
  {
    id: 'luma-matte-reveal',
    domain: 'video',
    subCategory: { en: 'Compositing', fr: 'Compositing' },
    term: 'Luma Matte Reveal',
    localTerm: { fr: 'Révélation par cache de luminance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A black-and-white image controls visibility: white shows, black hides, so the reveal follows its shapes.',
      fr: 'Une image noir et blanc pilote la visibilité : blanc montre, noir cache, et la révélation suit ses formes.',
    },
    whyItMatters: {
      en: 'It creates organic transitions such as ink or smoke.',
      fr: 'Il crée des transitions organiques comme de l’encre ou de la fumée.',
    },
    symptoms: {
      en: ['wipe looks cheap', 'want ink reveal', 'organic transition needed', 'hard edges'],
      fr: ['volet bas de gamme', 'révélation à l’encre', 'transition organique', 'bords durs'],
    },
    vaguePrompt: {
      en: 'Reveal the image like spreading ink.',
      fr: 'Révèle l’image comme de l’encre qui s’étend.',
    },
    promptTemplate: {
      en: 'Use an ink-spread clip as luma matte to reveal the next shot over 1.2 s.',
      fr: 'Utilise une vidéo d’encre qui s’étale comme cache de luminance pour révéler le plan suivant en 1,2 s.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.65,0,0.35,1], durationMs: 1200 },
  },
  {
    id: 'blend-mode-screen-multiply-overlay',
    domain: 'video',
    subCategory: { en: 'Compositing', fr: 'Compositing' },
    term: 'Blend Mode (Screen / Multiply / Overlay)',
    localTerm: { fr: 'Mode de fusion' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The rule mixing a layer with those below: Screen brightens, Multiply darkens, Overlay boosts contrast.',
      fr: 'La règle qui mélange un calque avec ceux du dessous : Screen éclaircit, Multiply assombrit, Overlay contraste.',
    },
    whyItMatters: {
      en: 'It removes black or white backgrounds without keying.',
      fr: 'Il élimine un fond noir ou blanc sans incrustation.',
    },
    symptoms: {
      en: ['black background on an effect', 'texture too opaque', 'paper texture needed', 'light effect looks pasted'],
      fr: ['fond noir sur un effet', 'texture opaque', 'texture papier', 'effet lumineux collé'],
    },
    vaguePrompt: {
      en: 'Blend this effect into my video.',
      fr: 'Intègre cet effet à ma vidéo.',
    },
    promptTemplate: {
      en: 'Set the sparks on Screen to drop their black background, and the paper texture on Multiply at 60%.',
      fr: 'Passe les étincelles en Screen pour retirer le noir, et la texture papier en Multiply à 60 %.',
    },
    demoSpec: { kind: 'color', swatches: ['#101418', '#7f8c9a', '#f5f0e6'], bgBefore: '#101418', fgBefore: '#7f8c9a', bgAfter: '#f5f0e6', fgAfter: '#101418', sample: { en: 'Screen lifts, Multiply darkens', fr: 'Screen éclaircit, Multiply assombrit' } },
  },
  {
    id: 'glow-halation-pass',
    domain: 'video',
    subCategory: { en: 'Light VFX', fr: 'VFX légers' },
    term: 'Glow / Halation Pass',
    localTerm: { fr: 'Passe de glow / halation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An added layer that blurs bright areas and tints their edges, like light bleeding in film.',
      fr: 'Une couche qui floute les zones claires et teinte leurs bords, comme la lumière qui déborde sur pellicule.',
    },
    whyItMatters: {
      en: 'It softens a sharp digital look in a controlled way.',
      fr: 'Elle adoucit un rendu numérique sec de façon dosée.',
    },
    symptoms: {
      en: ['footage looks too digital', 'neon feels flat', 'highlights harsh', 'want a dreamy film feel'],
      fr: ['image trop numérique', 'néons plats', 'hautes lumières dures', 'rendu pellicule rêveur'],
    },
    vaguePrompt: {
      en: 'Add a glow to the lights.',
      fr: 'Ajoute un halo aux lumières.',
    },
    promptTemplate: {
      en: 'Isolate highlights above 80%, blur them, tint warm red at the edges, screen at 25%.',
      fr: 'Isole les hautes lumières au-dessus de 80 %, floute, teinte les bords en rouge chaud, fusion Screen à 25 %.',
    },
    demoSpec: { kind: 'color', swatches: ['#141012', '#d4553a', '#ffe2c4'], bgBefore: '#141012', fgBefore: '#ffffff', bgAfter: '#1f1210', fgAfter: '#ffd9b8', sample: { en: 'Neon sign at night', fr: 'Enseigne néon de nuit' } },
  },
  {
    id: 'film-burn-overlay',
    domain: 'video',
    subCategory: { en: 'Light VFX', fr: 'VFX légers' },
    term: 'Film Burn Overlay',
    localTerm: { fr: 'Incrustation de brûlure pellicule' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An orange or white burning-film clip laid over footage, usually at a transition.',
      fr: 'Une vidéo de pellicule qui brûle, orange ou blanche, posée sur l’image, souvent à une transition.',
    },
    whyItMatters: {
      en: 'It gives an archival, analog break between sections.',
      fr: 'Elle donne une rupture analogique d’archive entre les parties.',
    },
    symptoms: {
      en: ['archive feel needed', 'plain cut between eras', 'want analog energy', 'documentary transition'],
      fr: ['ambiance d’archive', 'coupe plate entre époques', 'énergie analogique', 'transition documentaire'],
    },
    vaguePrompt: {
      en: 'Add an old film transition.',
      fr: 'Ajoute une transition vieille pellicule.',
    },
    promptTemplate: {
      en: 'Overlay a 12-frame film burn on Screen at the year change, peak exactly on the cut.',
      fr: 'Superpose une brûlure de 12 images en Screen au changement d’année, pic pile sur la coupe.',
    },
    demoSpec: { kind: 'color', swatches: ['#1a0f0a', '#e0661f', '#fff2d0'], bgBefore: '#1a0f0a', fgBefore: '#f2e6d8', bgAfter: '#e0661f', fgAfter: '#fff2d0', sample: { en: '1974 to 1975', fr: 'De 1974 à 1975' } },
  },
  {
    id: 'light-leak-transition',
    domain: 'video',
    subCategory: { en: 'Light VFX', fr: 'VFX légers' },
    term: 'Light Leak Transition',
    localTerm: { fr: 'Transition par fuite de lumière' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A soft colored flare sweeping the frame to hide a cut.',
      fr: 'Un halo coloré et doux qui balaie l’image et masque une coupe.',
    },
    whyItMatters: {
      en: 'It asks for a warm transition without a hard flash.',
      fr: 'Elle demande une transition chaude sans flash brutal.',
    },
    symptoms: {
      en: ['cuts feel harsh', 'want a summer memory mood', 'transition too technical', 'soft scene change'],
      fr: ['coupes dures', 'ambiance souvenir d’été', 'transition trop technique', 'changement de scène doux'],
    },
    vaguePrompt: {
      en: 'Make the transition warm and soft.',
      fr: 'Fais une transition chaude et douce.',
    },
    promptTemplate: {
      en: 'Sweep an amber light leak left to right over 18 frames, cut underneath at its brightest point.',
      fr: 'Balaie une fuite de lumière ambre de gauche à droite sur 18 images, coupe dessous au point le plus clair.',
    },
    demoSpec: { kind: 'color', swatches: ['#2b1d14', '#f0a040', '#ffe9bf'], bgBefore: '#2b1d14', fgBefore: '#f0a040', bgAfter: '#f0a040', fgAfter: '#2b1d14', sample: { en: 'Summer memory', fr: 'Souvenir d’été' } },
  },
  {
    id: 'paper-rip-collage-cutout',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Motion design' },
    term: 'Paper Rip / Collage Cutout',
    localTerm: { fr: 'Papier déchiré / découpage collage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Photos and texts treated as torn or cut paper layers on a board.',
      fr: 'Photos et textes traités comme des couches de papier déchiré ou découpé sur une planche.',
    },
    whyItMatters: {
      en: 'It defines a whole documentary graphic style in a few words.',
      fr: 'Il définit tout un style graphique documentaire en quelques mots.',
    },
    symptoms: {
      en: ['stills feel lifeless', 'slideshow look', 'need a handmade style', 'portraits on plain background'],
      fr: ['images fixes sans vie', 'effet diaporama', 'style artisanal', 'portraits sur fond uni'],
    },
    vaguePrompt: {
      en: 'Make my photos look more creative.',
      fr: 'Rends mes photos plus créatives.',
    },
    promptTemplate: {
      en: 'Cut out the person with a white torn-paper edge, drop shadow, place on textured paper, slide in with 2-frame jitter.',
      fr: 'Détoure la personne avec un bord de papier blanc déchiré, ombre portée, sur papier texturé, entrée avec tremblement sur 2 images.',
    },
    demoSpec: { kind: 'color', swatches: ['#e9e1d0', '#c4372f', '#22201d'], bgBefore: '#ffffff', fgBefore: '#555555', bgAfter: '#e9e1d0', fgAfter: '#22201d', sample: { en: 'Case file: the founder', fr: 'Dossier : le fondateur' } },
  },
  {
    id: 'kinetic-map-pin',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Motion design' },
    term: 'Kinetic Map Pin',
    localTerm: { fr: 'Repère de carte animé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An animated marker that drops onto a location with a label.',
      fr: 'Un repère animé qui tombe sur un lieu avec une étiquette.',
    },
    whyItMatters: {
      en: 'It anchors viewers geographically in seconds.',
      fr: 'Il situe le spectateur en quelques secondes.',
    },
    symptoms: {
      en: ['where did this happen', 'map is static', 'location named but not shown', 'place gets lost'],
      fr: ['où cela s’est-il passé', 'carte figée', 'lieu cité mais non montré', 'lieu vite oublié'],
    },
    vaguePrompt: {
      en: 'Show the city on a map.',
      fr: 'Montre la ville sur une carte.',
    },
    promptTemplate: {
      en: 'Drop a pin on Lisbon with a small bounce and a ripple ring, then slide the label out after 200 ms.',
      fr: 'Fais tomber un repère sur Lisbonne avec un petit rebond et une onde, puis sors l’étiquette 200 ms après.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.34,1.56,0.64,1], durationMs: 800 },
  },
  {
    id: 'data-chart-animation',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Motion design' },
    term: 'Data Chart Animation',
    localTerm: { fr: 'Graphique de données animé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A chart whose bars or line build progressively in step with the narration.',
      fr: 'Un graphique dont barres ou courbe se construisent au rythme de la narration.',
    },
    whyItMatters: {
      en: 'It guides the eye to one number at a time.',
      fr: 'Il guide le regard vers un chiffre à la fois.',
    },
    symptoms: {
      en: ['chart appears all at once', 'numbers overwhelm', 'viewer misses the point', 'static screenshot'],
      fr: ['graphique affiché d’un bloc', 'trop de chiffres', 'message manqué', 'capture figée'],
    },
    vaguePrompt: {
      en: 'Animate this graph.',
      fr: 'Anime ce graphique.',
    },
    promptTemplate: {
      en: 'Grow the bars one by one as each year is spoken, grey for context, one accent color on the key value.',
      fr: 'Fais monter les barres une à une à chaque année citée, gris pour le contexte, une couleur d’accent sur la valeur clé.',
    },
    demoSpec: { kind: 'layout', mode: 'flex', itemCount: 5, beforeStyle: { alignItems: 'flex-start', gap: '2px' }, afterStyle: { alignItems: 'flex-end', gap: '12px' } },
  },
  {
    id: 'timeline-scrubber-graphic',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Motion design' },
    term: 'Timeline Scrubber Graphic',
    localTerm: { fr: 'Frise chronologique animée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An on-screen timeline with a cursor that travels between dates.',
      fr: 'Une frise à l’écran avec un curseur qui voyage entre les dates.',
    },
    whyItMatters: {
      en: 'It keeps chronology clear in stories that jump in time.',
      fr: 'Elle clarifie la chronologie d’un récit qui saute dans le temps.',
    },
    symptoms: {
      en: ['dates get confusing', 'story jumps back and forth', 'viewer loses the order', 'need a history recap'],
      fr: ['dates confuses', 'allers-retours dans le temps', 'ordre perdu', 'rappel historique'],
    },
    vaguePrompt: {
      en: 'Show when this happens.',
      fr: 'Montre quand cela se passe.',
    },
    promptTemplate: {
      en: 'Animate a horizontal timeline, cursor gliding from 2009 to 2014 with year counter ticking and soft clicks.',
      fr: 'Anime une frise horizontale, curseur glissant de 2009 à 2014, compteur d’années et petits clics.',
    },
    demoSpec: { kind: 'layout', mode: 'flex', itemCount: 6, beforeStyle: { justifyContent: 'center', gap: '2px' }, afterStyle: { justifyContent: 'space-between', gap: '8px' } },
  },
  {
    id: 'picture-frame-border',
    domain: 'video',
    subCategory: { en: 'Framing', fr: 'Cadrage' },
    term: 'Picture-Frame Border',
    localTerm: { fr: 'Cadre autour de l’image' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A visible border around footage that sets it apart from the background.',
      fr: 'Une bordure visible autour d’une image qui la détache du fond.',
    },
    whyItMatters: {
      en: 'It makes mixed or low-quality archive material look intentional.',
      fr: 'Elle rend volontaires des archives hétérogènes ou de faible qualité.',
    },
    symptoms: {
      en: ['old footage too small', 'mismatched formats', 'archive looks blurry full screen', 'sources need labeling'],
      fr: ['archive trop petite', 'formats disparates', 'floue en plein écran', 'sources à identifier'],
    },
    vaguePrompt: {
      en: 'Put a nice frame around this clip.',
      fr: 'Mets un joli cadre autour de ce clip.',
    },
    promptTemplate: {
      en: 'Place the 4:3 archive at 75% on textured paper with a thin white border, soft shadow and source caption.',
      fr: 'Place l’archive 4:3 à 75 % sur papier texturé avec fine bordure blanche, ombre douce et légende de source.',
    },
    demoSpec: { kind: 'layout', mode: 'spacing', itemCount: 1, beforeStyle: { padding: '0px', border: '0px solid #ffffff' }, afterStyle: { padding: '12px', border: '6px solid #ffffff' } },
  },
  {
    id: 'split-tone-shadows-highlights',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Split-Tone Shadows/Highlights',
    localTerm: { fr: 'Virage partiel ombres et hautes lumières' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tinting shadows with one color and highlights with another.',
      fr: 'Teinter les ombres d’une couleur et les hautes lumières d’une autre.',
    },
    whyItMatters: {
      en: 'It builds a mood while keeping midtones believable.',
      fr: 'Il crée une ambiance en gardant des tons moyens crédibles.',
    },
    symptoms: {
      en: ['colors feel neutral and dull', 'want a cinematic mood', 'no contrast of temperature', 'series needs a signature'],
      fr: ['couleurs neutres et ternes', 'ambiance cinéma', 'pas de contraste chaud-froid', 'signature de série'],
    },
    vaguePrompt: {
      en: 'Give it cinematic colors.',
      fr: 'Donne des couleurs de cinéma.',
    },
    promptTemplate: {
      en: 'Push shadows toward teal blue and highlights toward soft amber, low saturation, protect skin.',
      fr: 'Pousse les ombres vers le bleu canard et les hautes lumières vers l’ambre doux, faible saturation, peau protégée.',
    },
    demoSpec: { kind: 'color', swatches: ['#12343b', '#8c8c8c', '#f2c38b'], bgBefore: '#202020', fgBefore: '#e0e0e0', bgAfter: '#12343b', fgAfter: '#f2c38b', sample: { en: 'Evening interview', fr: 'Interview du soir' } },
  },
  {
    id: 'skin-tone-line-vectorscope',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Skin Tone Line (Vectorscope)',
    localTerm: { fr: 'Ligne des tons chair (vectorscope)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A reference diagonal on the vectorscope where natural skin hues cluster.',
      fr: 'Une diagonale repère du vectorscope où se regroupent les teintes de peau naturelles.',
    },
    whyItMatters: {
      en: 'It checks faces objectively, whatever the monitor.',
      fr: 'Elle contrôle les visages objectivement, quel que soit l’écran.',
    },
    symptoms: {
      en: ['faces look green', 'skin too orange', 'monitor cannot be trusted', 'two cameras differ'],
      fr: ['visages verdâtres', 'peau trop orange', 'écran peu fiable', 'deux caméras différentes'],
    },
    vaguePrompt: {
      en: 'Fix the skin color.',
      fr: 'Corrige la couleur de peau.',
    },
    promptTemplate: {
      en: 'Mask the face, rotate hue until the trace sits on the skin tone line, keep saturation moderate.',
      fr: 'Masque le visage, tourne la teinte jusqu’à poser la trace sur la ligne chair, saturation modérée.',
    },
    demoSpec: { kind: 'color', swatches: ['#c98f72', '#a86b4c', '#6f4330'], bgBefore: '#8fa37a', fgBefore: '#1d1d1d', bgAfter: '#c98f72', fgAfter: '#1d1d1d', sample: { en: 'Natural skin', fr: 'Peau naturelle' } },
  },
  {
    id: 'waveform-monitor-exposure',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Waveform Monitor (Exposure)',
    localTerm: { fr: 'Oscilloscope de luminance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A graph of brightness across the frame, from black at the bottom to white at the top.',
      fr: 'Un graphe de la luminosité de l’image, du noir en bas au blanc en haut.',
    },
    whyItMatters: {
      en: 'It reveals crushed blacks and clipped whites that eyes miss.',
      fr: 'Il révèle noirs bouchés et blancs brûlés invisibles à l’œil.',
    },
    symptoms: {
      en: ['exposure differs between shots', 'looks dark on phones', 'washed out export', 'cannot judge brightness'],
      fr: ['exposition variable', 'sombre sur téléphone', 'export délavé', 'luminosité difficile à juger'],
    },
    vaguePrompt: {
      en: 'Make the exposure consistent.',
      fr: 'Harmonise l’exposition.',
    },
    promptTemplate: {
      en: 'Using the waveform, set blacks near 0 to 5 IRE, faces around 50 to 70, highlights under 100 on all shots.',
      fr: 'À l’oscilloscope, place les noirs vers 0 à 5 IRE, les visages vers 50 à 70, les hautes lumières sous 100 sur tous les plans.',
    },
    demoSpec: { kind: 'color', swatches: ['#000000', '#777777', '#ffffff'], bgBefore: '#0a0a0a', fgBefore: '#3a3a3a', bgAfter: '#1a1a1a', fgAfter: '#e8e8e8', sample: { en: 'Matched exposure', fr: 'Exposition raccordée' } },
  },
  {
    id: 'false-color-exposure',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'False Color Exposure',
    localTerm: { fr: 'Exposition en fausses couleurs' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A monitoring view that paints each brightness range a distinct color.',
      fr: 'Un mode de contrôle qui peint chaque plage de luminosité d’une couleur distincte.',
    },
    whyItMatters: {
      en: 'It shows at a glance whether faces are well exposed.',
      fr: 'Il montre d’un coup d’œil si les visages sont bien exposés.',
    },
    symptoms: {
      en: ['exposure guesswork', 'face too dark after shoot', 'bright room fools the eye', 'need quick check'],
      fr: ['exposition au jugé', 'visage trop sombre après tournage', 'pièce claire trompeuse', 'contrôle rapide'],
    },
    vaguePrompt: {
      en: 'Help me expose my face correctly.',
      fr: 'Aide-moi à bien exposer mon visage.',
    },
    promptTemplate: {
      en: 'Turn on false color and adjust the key light until skin falls in the mid-exposure band, no red clipping zones.',
      fr: 'Active les fausses couleurs et règle la lumière principale jusqu’à placer la peau dans la zone moyenne, sans rouge écrêté.',
    },
    demoSpec: { kind: 'color', swatches: ['#3b4cc0', '#3fae5a', '#e0453a'], bgBefore: '#555555', fgBefore: '#aaaaaa', bgAfter: '#2e7d46', fgAfter: '#ffffff', sample: { en: 'Face exposure check', fr: 'Contrôle d’exposition du visage' } },
  },
  {
    id: 'zebra-stripes-clipping',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Zebra Stripes Clipping',
    localTerm: { fr: 'Zébras d’écrêtage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Striped warnings over areas brighter than a chosen level while filming.',
      fr: 'Des rayures d’alerte sur les zones plus claires qu’un seuil choisi pendant le tournage.',
    },
    whyItMatters: {
      en: 'It catches burnt highlights before they are unrecoverable.',
      fr: 'Ils repèrent les blancs brûlés avant qu’ils soient irrécupérables.',
    },
    symptoms: {
      en: ['window is pure white', 'forehead shines out', 'sky lost detail', 'no time to check scopes'],
      fr: ['fenêtre toute blanche', 'front qui brûle', 'ciel sans détail', 'pas le temps de vérifier'],
    },
    vaguePrompt: {
      en: 'Avoid overexposed spots.',
      fr: 'Évite les zones surexposées.',
    },
    promptTemplate: {
      en: 'Set zebras at 95% and lower exposure until they vanish from the face and shirt.',
      fr: 'Règle les zébras à 95 % et baisse l’exposition jusqu’à leur disparition sur visage et chemise.',
    },
    demoSpec: { kind: 'color', swatches: ['#000000', '#ffffff', '#f2f2f2'], bgBefore: '#ffffff', fgBefore: '#eeeeee', bgAfter: '#c9c9c9', fgAfter: '#111111', sample: { en: 'Highlight detail kept', fr: 'Détail des blancs préservé' } },
  },
  {
    id: 'bitrate-cbr-vs-vbr',
    domain: 'video',
    subCategory: { en: 'Export', fr: 'Export' },
    term: 'Bitrate (CBR vs VBR)',
    localTerm: { fr: 'Débit (constant ou variable)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Data per second: constant bitrate stays fixed, variable bitrate spends more on complex scenes.',
      fr: 'Données par seconde : le débit constant reste fixe, le variable en donne plus aux scènes complexes.',
    },
    whyItMatters: {
      en: 'It controls the balance between quality and file size.',
      fr: 'Il règle l’équilibre entre qualité et poids.',
    },
    symptoms: {
      en: ['blocky dark scenes', 'file too large', 'upload takes hours', 'which export preset'],
      fr: ['blocs dans les noirs', 'fichier trop gros', 'envoi interminable', 'quel préréglage d’export'],
    },
    vaguePrompt: {
      en: 'Export with good quality but not too heavy.',
      fr: 'Exporte en bonne qualité sans que ce soit lourd.',
    },
    promptTemplate: {
      en: 'Export 1080p in H.264 VBR 2-pass, target 12 Mbps, max 18 Mbps, for YouTube.',
      fr: 'Exporte en 1080p H.264 VBR 2 passes, cible 12 Mbps, max 18 Mbps, pour YouTube.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Export with good quality but not too heavy.', fr: 'Exporte en bonne qualité sans que ce soit lourd.' },
      precise: { en: 'VBR 2-pass, 12 Mbps target, 18 Mbps max at 1080p.', fr: 'VBR 2 passes, cible 12 Mbps, max 18 Mbps en 1080p.' },
      outcome: { en: 'Complex scenes stay clean at a reasonable size.', fr: 'Les scènes complexes restent propres pour un poids raisonnable.' },
    },
  },
  {
    id: 'codec-h264-h265-prores',
    domain: 'video',
    subCategory: { en: 'Export', fr: 'Export' },
    term: 'Codec (H.264 vs H.265 vs ProRes)',
    localTerm: { fr: 'Codec (H.264, H.265 ou ProRes)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The compression method: H.264 plays everywhere, H.265 is smaller, ProRes is large but edit-friendly.',
      fr: 'La méthode de compression : H.264 lu partout, H.265 plus léger, ProRes lourd mais agréable à monter.',
    },
    whyItMatters: {
      en: 'Each stage needs a different codec.',
      fr: 'Chaque étape demande un codec différent.',
    },
    symptoms: {
      en: ['file will not play', 'timeline stutters', 'quality lost between tools', 'which format to deliver'],
      fr: ['fichier illisible', 'timeline saccadée', 'qualité perdue entre logiciels', 'quel format livrer'],
    },
    vaguePrompt: {
      en: 'Which video format should I use?',
      fr: 'Quel format vidéo utiliser ?',
    },
    promptTemplate: {
      en: 'Export a ProRes 422 master for archive and an H.264 MP4 copy for upload.',
      fr: 'Exporte un master ProRes 422 pour l’archive et une copie MP4 H.264 pour la mise en ligne.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Which video format should I use?', fr: 'Quel format vidéo utiliser ?' },
      precise: { en: 'ProRes master, H.264 upload copy, H.265 only if the target supports it.', fr: 'Master ProRes, copie H.264 à publier, H.265 seulement si la cible le gère.' },
      outcome: { en: 'Quality is preserved and the upload plays everywhere.', fr: 'La qualité est gardée et la copie se lit partout.' },
    },
  },
  {
    id: 'keyframe-interval-gop',
    domain: 'video',
    subCategory: { en: 'Export', fr: 'Export' },
    term: 'Keyframe Interval (GOP)',
    localTerm: { fr: 'Intervalle d’images clés (GOP)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How often a full picture is stored; frames between only store changes.',
      fr: 'La fréquence à laquelle une image complète est stockée ; les autres ne gardent que les changements.',
    },
    whyItMatters: {
      en: 'It affects seeking, streaming and file size.',
      fr: 'Il influe sur la navigation, le streaming et le poids.',
    },
    symptoms: {
      en: ['scrubbing is slow', 'glitches when seeking', 'stream rejects file', 'cuts not frame accurate'],
      fr: ['navigation lente', 'artefacts au saut', 'flux refusé', 'coupes imprécises'],
    },
    vaguePrompt: {
      en: 'My video lags when I skip around.',
      fr: 'Ma vidéo rame quand je saute dedans.',
    },
    promptTemplate: {
      en: 'Encode with a keyframe every 2 seconds (GOP 60 at 30 fps) for smooth seeking.',
      fr: 'Encode avec une image clé toutes les 2 secondes (GOP 60 à 30 i/s) pour une navigation fluide.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.4,0,0.2,1], durationMs: 800 },
  },
  {
    id: 'proxy-workflow',
    domain: 'video',
    subCategory: { en: 'Export', fr: 'Export' },
    term: 'Proxy Workflow',
    localTerm: { fr: 'Montage avec proxys' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Editing with light copies of heavy files, then exporting from the originals.',
      fr: 'Monter avec des copies légères des fichiers lourds, puis exporter depuis les originaux.',
    },
    whyItMatters: {
      en: 'It restores smooth playback without losing final quality.',
      fr: 'Il rend la lecture fluide sans perdre la qualité finale.',
    },
    symptoms: {
      en: ['4K playback stutters', 'laptop overheats', 'timeline freezes', 'cannot review edits'],
      fr: ['lecture 4K saccadée', 'portable qui chauffe', 'timeline figée', 'relecture impossible'],
    },
    vaguePrompt: {
      en: 'My editing software is too slow.',
      fr: 'Mon logiciel de montage rame.',
    },
    promptTemplate: {
      en: 'Generate 720p proxies for all 4K clips, edit with proxies on, export from originals.',
      fr: 'Génère des proxys 720p pour tous les clips 4K, monte avec, puis exporte depuis les originaux.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My editing software is too slow.', fr: 'Mon logiciel de montage rame.' },
      precise: { en: '720p proxies for editing, original files at export.', fr: 'Proxys 720p au montage, originaux à l’export.' },
      outcome: { en: 'The timeline plays smoothly and quality is intact.', fr: 'La timeline est fluide et la qualité intacte.' },
    },
  },
  {
    id: 'render-cache',
    domain: 'video',
    subCategory: { en: 'Export', fr: 'Export' },
    term: 'Render Cache',
    localTerm: { fr: 'Cache de rendu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pre-computed copies of heavy sections so effects play in real time.',
      fr: 'Des copies précalculées des passages lourds pour lire les effets en temps réel.',
    },
    whyItMatters: {
      en: 'It lets you judge timing on effect-heavy shots.',
      fr: 'Il permet de juger le rythme des plans chargés d’effets.',
    },
    symptoms: {
      en: ['effects stutter in preview', 'color grade lags', 'cannot feel the timing', 'disk fills up'],
      fr: ['effets saccadés à l’aperçu', 'étalonnage lent', 'rythme impossible à juger', 'disque qui se remplit'],
    },
    vaguePrompt: {
      en: 'The preview is choppy with effects.',
      fr: 'L’aperçu saccade avec les effets.',
    },
    promptTemplate: {
      en: 'Enable smart render cache for graded and animated sections, and clear old cache after delivery.',
      fr: 'Active le cache de rendu intelligent sur les passages étalonnés et animés, et vide l’ancien cache après livraison.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The preview is choppy with effects.', fr: 'L’aperçu saccade avec les effets.' },
      precise: { en: 'Cache heavy sections, purge after delivery.', fr: 'Mise en cache des passages lourds, purge après livraison.' },
      outcome: { en: 'Preview runs in real time.', fr: 'L’aperçu tourne en temps réel.' },
    },
  },
  {
    id: 'vertical-reframe-9-16',
    domain: 'video',
    subCategory: { en: 'Vertical video', fr: 'Vidéo verticale' },
    term: 'Vertical Reframe (9:16 Safe Zone)',
    localTerm: { fr: 'Recadrage vertical 9:16' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Re-composing horizontal footage for a tall frame while keeping the subject in the area apps leave free.',
      fr: 'Recomposer une image horizontale en hauteur en gardant le sujet hors des boutons des applications.',
    },
    whyItMatters: {
      en: 'A center crop alone often cuts faces and text.',
      fr: 'Un simple recadrage central coupe souvent visages et textes.',
    },
    symptoms: {
      en: ['face cut off in Shorts', 'buttons cover content', 'text outside frame', 'black bars'],
      fr: ['visage coupé en Short', 'boutons sur le contenu', 'texte hors cadre', 'bandes noires'],
    },
    vaguePrompt: {
      en: 'Make this video vertical.',
      fr: 'Passe cette vidéo en vertical.',
    },
    promptTemplate: {
      en: 'Reframe to 9:16 tracking the speaker\'s face, keep key content in the central area, away from the bottom 20% and right edge.',
      fr: 'Recadre en 9:16 en suivant le visage, contenu clé au centre, loin des 20 % du bas et du bord droit.',
    },
    demoSpec: { kind: 'layout', mode: 'flex', itemCount: 3, beforeStyle: { flexDirection: 'row' }, afterStyle: { flexDirection: 'column', alignItems: 'center' } },
  },
  {
    id: 'caption-safe-margin',
    domain: 'video',
    subCategory: { en: 'Vertical video', fr: 'Vidéo verticale' },
    term: 'Caption Safe Margin (Shorts/Reels)',
    localTerm: { fr: 'Marge sûre des sous-titres (Shorts/Reels)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The space kept around captions so app interface and crops never hide them.',
      fr: 'L’espace gardé autour des sous-titres pour que l’interface ne les masque jamais.',
    },
    whyItMatters: {
      en: 'It places text where it stays readable on every phone.',
      fr: 'Elle place le texte là où il reste lisible partout.',
    },
    symptoms: {
      en: ['captions hidden by description', 'text under like button', 'cropped on some phones', 'unreadable subtitles'],
      fr: ['sous-titres sous la description', 'texte sous le bouton j’aime', 'rogné sur certains téléphones', 'sous-titres illisibles'],
    },
    vaguePrompt: {
      en: 'Put the captions where we can see them.',
      fr: 'Place les sous-titres là où on les voit.',
    },
    promptTemplate: {
      en: 'Position captions slightly below center, 10% side margins, nothing in the bottom 20% or top 10%.',
      fr: 'Place les sous-titres un peu sous le centre, marges latérales de 10 %, rien dans les 20 % du bas ni les 10 % du haut.',
    },
    demoSpec: { kind: 'layout', mode: 'alignment', itemCount: 1, beforeStyle: { alignItems: 'flex-end', paddingBottom: '0px' }, afterStyle: { alignItems: 'center', paddingBottom: '0px' } },
  },
  {
    id: 'thumbnail-frame-freeze',
    domain: 'video',
    subCategory: { en: 'Packaging', fr: 'Packaging' },
    term: 'Thumbnail Frame Freeze',
    localTerm: { fr: 'Image figée pour miniature' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Choosing or holding one expressive frame to use as a thumbnail base.',
      fr: 'Choisir ou figer une image expressive pour servir de base à la miniature.',
    },
    whyItMatters: {
      en: 'It plans the thumbnail during the edit rather than after.',
      fr: 'Elle prépare la miniature dès le montage.',
    },
    symptoms: {
      en: ['no good thumbnail shot', 'blurry frame grabbed', 'expression is flat', 'thumbnail differs from video'],
      fr: ['aucune bonne image', 'capture floue', 'expression plate', 'miniature sans lien'],
    },
    vaguePrompt: {
      en: 'Find a good picture for the thumbnail.',
      fr: 'Trouve une bonne image pour la miniature.',
    },
    promptTemplate: {
      en: 'Export 5 sharp frames with clear emotion and empty space on one side for 3 words of text.',
      fr: 'Exporte 5 images nettes, émotion claire, espace vide d’un côté pour 3 mots.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Find a good picture for the thumbnail.', fr: 'Trouve une bonne image pour la miniature.' },
      precise: { en: 'Pull sharp expressive frames with negative space for short text.', fr: 'Extrais des images nettes et expressives avec un vide pour un texte court.' },
      outcome: { en: 'You get a thumbnail base that reads at small size.', fr: 'Tu obtiens une base de miniature lisible en petit.' },
    },
  },
  {
    id: 'visual-hook-first-frame',
    domain: 'video',
    subCategory: { en: 'Packaging', fr: 'Packaging' },
    term: 'Visual Hook First Frame',
    localTerm: { fr: 'Accroche visuelle dès la première image' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A first frame that already shows something intriguing, readable without sound.',
      fr: 'Une première image qui montre déjà quelque chose d’intrigant, lisible sans le son.',
    },
    whyItMatters: {
      en: 'It stops the scroll before the first word.',
      fr: 'Elle arrête le défilement avant le premier mot.',
    },
    symptoms: {
      en: ['black fade at start', 'logo intro', 'viewers swipe instantly', 'first frame is empty'],
      fr: ['fondu noir au début', 'logo d’intro', 'balayage immédiat', 'première image vide'],
    },
    vaguePrompt: {
      en: 'Make people stop scrolling.',
      fr: 'Fais arrêter le défilement.',
    },
    promptTemplate: {
      en: 'Start frame 1 on the surprising result in close-up with a 4-word overlay, no fade from black.',
      fr: 'Commence à l’image 1 sur le résultat surprenant en gros plan avec 4 mots à l’écran, sans fondu noir.',
    },
    demoSpec: { kind: 'color', swatches: ['#000000', '#e5b800', '#ffffff'], bgBefore: '#000000', fgBefore: '#333333', bgAfter: '#111111', fgAfter: '#e5b800', sample: { en: 'It cost 3 million', fr: 'Coût : 3 millions' } },
  },
  {
    id: 'negative-prompt-video-ai',
    domain: 'video',
    subCategory: { en: 'AI video', fr: 'Vidéo IA' },
    term: 'Negative Prompt (Video AI)',
    localTerm: { fr: 'Prompt négatif (vidéo IA)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A list of things the video model should avoid, in tools that offer this field.',
      fr: 'La liste de ce que le modèle vidéo doit éviter, dans les outils qui proposent ce champ.',
    },
    whyItMatters: {
      en: 'It targets recurring defects without cluttering the main prompt.',
      fr: 'Il cible les défauts récurrents sans alourdir le prompt principal.',
    },
    symptoms: {
      en: ['extra fingers', 'random text appears', 'camera shakes unasked', 'faces morph'],
      fr: ['doigts en trop', 'texte parasite', 'caméra qui tremble', 'visages qui se déforment'],
    },
    vaguePrompt: {
      en: 'Stop the weird stuff in my AI video.',
      fr: 'Arrête les trucs bizarres de ma vidéo IA.',
    },
    promptTemplate: {
      en: 'Negative prompt: warped hands, morphing face, on-screen text, watermark, camera shake, sudden cuts.',
      fr: 'Prompt négatif : mains déformées, visage qui fond, texte à l’écran, filigrane, tremblement, coupes soudaines.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop the weird stuff in my AI video.', fr: 'Arrête les trucs bizarres de ma vidéo IA.' },
      precise: { en: 'List specific defects in the negative prompt field, keep the main prompt positive.', fr: 'Défauts précis dans le champ négatif, prompt principal formulé en positif.' },
      outcome: { en: 'Fewer artifacts appear across generations.', fr: 'Moins d’artefacts d’une génération à l’autre.' },
    },
  },
  {
    id: 'camera-motion-control-prompt',
    domain: 'video',
    subCategory: { en: 'AI video', fr: 'Vidéo IA' },
    term: 'Camera Motion Control Prompt',
    localTerm: { fr: 'Prompt de contrôle caméra' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An instruction naming the camera move, direction, speed and what stays still.',
      fr: 'Une consigne nommant le mouvement de caméra, sa direction, sa vitesse et ce qui reste fixe.',
    },
    whyItMatters: {
      en: 'Without it, video models invent their own motion.',
      fr: 'Sans elle, les modèles vidéo inventent leur mouvement.',
    },
    symptoms: {
      en: ['camera drifts randomly', 'too much motion', 'subject and camera both move', 'shot not repeatable'],
      fr: ['caméra qui dérive', 'trop de mouvement', 'sujet et caméra bougent', 'plan non reproductible'],
    },
    vaguePrompt: {
      en: 'Make the camera move cool.',
      fr: 'Fais un mouvement de caméra stylé.',
    },
    promptTemplate: {
      en: 'Camera: slow dolly in, constant speed, 5 s, no rotation; subject stays still, only hair moves.',
      fr: 'Caméra : travelling avant lent, vitesse constante, 5 s, sans rotation ; sujet immobile, seuls les cheveux bougent.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.42,0,1,1], afterBezier: [0.25,0.1,0.25,1], durationMs: 2400 },
  },
  {
    id: 'seed-consistency-video-ai',
    domain: 'video',
    subCategory: { en: 'AI video', fr: 'Vidéo IA' },
    term: 'Seed Consistency (Video AI)',
    localTerm: { fr: 'Cohérence par seed (vidéo IA)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Reusing the same random seed, where offered, to keep generations closer while changing one thing.',
      fr: 'Réutiliser la même graine aléatoire, quand l’outil le permet, pour garder des générations proches en changeant un seul élément.',
    },
    whyItMatters: {
      en: 'It makes tests comparable; it does not guarantee identical characters.',
      fr: 'Il rend les essais comparables, sans garantir des personnages identiques.',
    },
    symptoms: {
      en: ['every run looks different', 'cannot compare prompt changes', 'lost a good result', 'style drifts'],
      fr: ['chaque essai diffère', 'comparaison impossible', 'bon résultat perdu', 'style qui dérive'],
    },
    vaguePrompt: {
      en: 'Keep the same look when I regenerate.',
      fr: 'Garde le même rendu quand je régénère.',
    },
    promptTemplate: {
      en: 'Lock the seed, keep the same reference image, change only the lighting line, and log seed and prompt.',
      fr: 'Verrouille la seed, garde la même image de référence, change seulement la ligne d’éclairage et note seed et prompt.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep the same look when I regenerate.', fr: 'Garde le même rendu quand je régénère.' },
      precise: { en: 'Fixed seed and reference image, one variable changed per run.', fr: 'Seed et image de référence fixes, une seule variable par essai.' },
      outcome: { en: 'Differences come mostly from the edit you made.', fr: 'Les écarts viennent surtout de ta modification.' },
    },
  },
]
