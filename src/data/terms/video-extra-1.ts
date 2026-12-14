import type { TermEntry } from '../../types/dictionary.ts'

export const VIDEO_EXTRA_1_TERMS: TermEntry[] = [
  {
    id: 'push-in-slow-dolly-in',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Push-In / Slow Dolly In',
    localTerm: { fr: 'Travelling avant lent' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera moves slowly toward the subject, raising attention and tension.',
      fr: 'La caméra avance lentement vers le sujet, ce qui fait monter l’attention et la tension.',
    },
    whyItMatters: {
      en: 'It asks a video model for a physical move, not a digital zoom.',
      fr: 'Ce mot demande à un modèle vidéo un vrai déplacement, pas un zoom numérique.',
    },
    symptoms: {
      en: ['shot feels static', 'slowly get closer', 'build tension on the face', 'emphasize this sentence'],
      fr: ['plan trop figé', 'se rapprocher doucement', 'faire monter la tension sur le visage', 'appuyer cette phrase'],
    },
    vaguePrompt: {
      en: 'Zoom in slowly on them.',
      fr: 'Zoome doucement sur la personne.',
    },
    promptTemplate: {
      en: 'Slow dolly in toward the face over 6s, steady, eye level, background parallax visible, no zoom.',
      fr: 'Travelling avant lent vers le visage sur 6 s, stable, à hauteur des yeux, parallaxe visible en arrière-plan, sans zoom.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.4,0,0.2,1], durationMs: 2400 },
  },
  {
    id: 'pull-out-reveal',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Pull-Out Reveal',
    localTerm: { fr: 'Travelling arrière de révélation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera moves backward to uncover the surroundings and change the meaning of the shot.',
      fr: 'La caméra recule pour découvrir le décor et changer le sens du plan.',
    },
    whyItMatters: {
      en: 'It names the reveal order: detail first, context second.',
      fr: 'Ce mot fixe l’ordre de la révélation : le détail d’abord, le contexte ensuite.',
    },
    symptoms: {
      en: ['reveal where they are', 'end on the big picture', 'start close then show all', 'surprise about the setting'],
      fr: ['révéler où il se trouve', 'finir sur l’ensemble', 'partir du détail puis tout montrer', 'surprise sur le décor'],
    },
    vaguePrompt: {
      en: 'Show the whole place at the end.',
      fr: 'Montre tout le lieu à la fin.',
    },
    promptTemplate: {
      en: 'Start on a close-up of the hands, then pull out steadily over 5s to reveal a huge empty warehouse around the character.',
      fr: 'Commence sur un gros plan des mains, puis recule régulièrement sur 5 s pour révéler un immense entrepôt vide autour du personnage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show the whole place at the end.', fr: 'Montre tout le lieu à la fin.' },
      precise: { en: 'Close on the hands, continuous pull-back over 5s to a wide reveal.', fr: 'Gros plan sur les mains, recul continu sur 5 s jusqu’au plan large.' },
      outcome: { en: 'The viewer discovers the context at the last moment.', fr: 'Le spectateur découvre le contexte au dernier moment.' },
    },
  },
  {
    id: 'orbit-arc-shot',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Orbit / 360 Arc Shot',
    localTerm: { fr: 'Plan orbital / arc à 360°' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera circles around the subject while keeping it centered.',
      fr: 'La caméra tourne autour du sujet en le gardant au centre.',
    },
    whyItMatters: {
      en: 'It gives a heroic or product-showcase feel that generators can execute when named.',
      fr: 'Ce mot donne une allure héroïque ou de vitrine produit, que les générateurs savent exécuter.',
    },
    symptoms: {
      en: ['turn around the product', 'heroic moment', 'show all sides', 'camera circles them'],
      fr: ['tourner autour du produit', 'moment héroïque', 'montrer toutes les faces', 'la caméra fait le tour'],
    },
    vaguePrompt: {
      en: 'Make the camera go around the object.',
      fr: 'Fais tourner la caméra autour de l’objet.',
    },
    promptTemplate: {
      en: '180-degree orbit around the watch over 4s, constant radius and speed, subject locked at center, studio backlight.',
      fr: 'Arc de 180 degrés autour de la montre sur 4 s, rayon et vitesse constants, sujet verrouillé au centre, contre-jour de studio.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.42,0,1,1], afterBezier: [0,0,1,1], durationMs: 3000 },
  },
  {
    id: 'pedestal-up-down',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Pedestal Up / Down',
    localTerm: { fr: 'Travelling vertical (pedestal)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The whole camera moves straight up or down without tilting.',
      fr: 'La caméra entière monte ou descend à la verticale sans s’incliner.',
    },
    whyItMatters: {
      en: 'It avoids confusing a vertical move with a tilt, which only pivots.',
      fr: 'Ce mot évite de confondre un déplacement vertical avec un tilt, qui ne fait que pivoter.',
    },
    symptoms: {
      en: ['camera rises over the desk', 'move up not look up', 'reveal from below the table', 'follow them standing up'],
      fr: ['la caméra s’élève au-dessus du bureau', 'monter sans lever les yeux', 'révéler depuis sous la table', 'suivre quelqu’un qui se lève'],
    },
    vaguePrompt: {
      en: 'Move the camera up.',
      fr: 'Monte la caméra.',
    },
    promptTemplate: {
      en: 'Pedestal up from table height to eye level over 3s, lens stays horizontal, no tilt.',
      fr: 'Pedestal montant de la hauteur de la table à celle des yeux en 3 s, objectif toujours à l’horizontale, sans tilt.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { alignItems: 'flex-end' },
      afterStyle: { alignItems: 'flex-start' },
    },
  },
  {
    id: 'tilt-up-down',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Tilt Up / Down',
    localTerm: { fr: 'Panoramique vertical (tilt)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A fixed camera pivots up or down, like nodding the head.',
      fr: 'Une caméra fixe pivote vers le haut ou le bas, comme un hochement de tête.',
    },
    whyItMatters: {
      en: 'It reveals height or a detail in order without moving the camera position.',
      fr: 'Ce mot révèle la hauteur ou un détail dans l’ordre sans déplacer la caméra.',
    },
    symptoms: {
      en: ['look up at the building', 'reveal from shoes to face', 'show how tall it is', 'scan down the document'],
      fr: ['lever les yeux sur l’immeuble', 'révéler des chaussures au visage', 'montrer la hauteur', 'parcourir le document de haut en bas'],
    },
    vaguePrompt: {
      en: 'Look up at the tower.',
      fr: 'Regarde la tour vers le haut.',
    },
    promptTemplate: {
      en: 'Slow tilt up from the street to the top of the tower over 5s, tripod fixed, ending with sky above the spire.',
      fr: 'Tilt lent de la rue jusqu’au sommet de la tour sur 5 s, caméra fixe sur trépied, en terminant avec du ciel au-dessus de la flèche.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { alignItems: 'flex-end' },
      afterStyle: { alignItems: 'flex-start' },
    },
  },
  {
    id: 'pan-left-right',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Pan Left / Right',
    localTerm: { fr: 'Panoramique horizontal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A fixed camera pivots sideways to follow action or sweep across a scene.',
      fr: 'Une caméra fixe pivote sur le côté pour suivre une action ou balayer une scène.',
    },
    whyItMatters: {
      en: 'It states direction and speed, which video models otherwise guess.',
      fr: 'Ce mot précise la direction et la vitesse, que les modèles vidéo devinent sinon.',
    },
    symptoms: {
      en: ['sweep across the landscape', 'follow them walking by', 'show the whole row', 'turn toward the door'],
      fr: ['balayer le paysage', 'suivre quelqu’un qui passe', 'montrer toute la rangée', 'tourner vers la porte'],
    },
    vaguePrompt: {
      en: 'Show the whole room.',
      fr: 'Montre toute la pièce.',
    },
    promptTemplate: {
      en: 'Slow pan from left to right across the workshop over 6s on a fixed tripod, ending on the craftsman.',
      fr: 'Panoramique lent de gauche à droite dans l’atelier sur 6 s, trépied fixe, qui se termine sur l’artisan.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'flex-start' },
      afterStyle: { justifyContent: 'flex-end' },
    },
  },
  {
    id: 'handheld-shaky-cam',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Handheld Shaky Cam',
    localTerm: { fr: 'Caméra à l’épaule' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A camera held by hand, with small natural shakes that feel immediate and real.',
      fr: 'Une caméra tenue à la main, avec de petits tremblements naturels qui donnent une impression d’immédiateté.',
    },
    whyItMatters: {
      en: 'It asks for documentary realism and a set amount of shake.',
      fr: 'Ce mot demande un réalisme documentaire et un niveau de tremblement précis.',
    },
    symptoms: {
      en: ['looks too perfect', 'found footage feeling', 'chaos of the moment', 'documentary realism'],
      fr: ['image trop parfaite', 'ambiance images retrouvées', 'chaos du moment', 'réalisme documentaire'],
    },
    vaguePrompt: {
      en: 'Make it feel real.',
      fr: 'Donne une impression de réel.',
    },
    promptTemplate: {
      en: 'Handheld camera with subtle natural shake, following behind the runner, slight focus breathing, no gimbal smoothing.',
      fr: 'Caméra à l’épaule avec de légers tremblements naturels, qui suit le coureur, petites respirations de mise au point, sans stabilisation.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.25,0.1,0.25,1], afterBezier: [0.3,1.8,0.6,-0.6], durationMs: 1200 },
  },
  {
    id: 'gimbal-steadicam',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Gimbal / Steadicam Smooth',
    localTerm: { fr: 'Plan fluide au stabilisateur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A moving camera held on a stabilizer, gliding without bumps.',
      fr: 'Une caméra mobile sur stabilisateur, qui glisse sans à-coups.',
    },
    whyItMatters: {
      en: 'It prevents the jittery motion generators often add to walking shots.',
      fr: 'Ce mot évite les saccades que les générateurs ajoutent souvent aux plans en marche.',
    },
    symptoms: {
      en: ['video is jittery', 'glide through the hallway', 'smooth real estate tour', 'follow without bumps'],
      fr: ['vidéo saccadée', 'glisser dans le couloir', 'visite immobilière fluide', 'suivre sans secousses'],
    },
    vaguePrompt: {
      en: 'Make the camera move smoothly.',
      fr: 'Fais bouger la caméra en douceur.',
    },
    promptTemplate: {
      en: 'Smooth gimbal shot gliding through the apartment at walking pace, horizon level, no shake.',
      fr: 'Plan fluide au stabilisateur qui traverse l’appartement au pas, horizon droit, sans secousse.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.3,1.8,0.6,-0.6], afterBezier: [0.45,0,0.55,1], durationMs: 2400 },
  },
  {
    id: 'drone-aerial-reveal',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Drone Aerial Reveal',
    localTerm: { fr: 'Révélation aérienne au drone' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A flying camera rises or clears an obstacle to unveil a wide landscape.',
      fr: 'Une caméra volante s’élève ou franchit un obstacle pour dévoiler un vaste paysage.',
    },
    whyItMatters: {
      en: 'It names altitude, path and what gets uncovered.',
      fr: 'Ce mot fixe l’altitude, la trajectoire et ce qui se découvre.',
    },
    symptoms: {
      en: ['epic opening of the video', 'show the city from the sky', 'reveal behind the hill', 'travel vlog intro'],
      fr: ['ouverture épique de la vidéo', 'montrer la ville vue du ciel', 'révéler derrière la colline', 'intro de vlog voyage'],
    },
    vaguePrompt: {
      en: 'Show the city from above.',
      fr: 'Montre la ville d’en haut.',
    },
    promptTemplate: {
      en: 'Drone rises from behind a forest ridge at golden hour, revealing a lake village, slow forward flight, 8s.',
      fr: 'Le drone s’élève derrière une crête boisée à l’heure dorée et révèle un village au bord d’un lac, vol avant lent, 8 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show the city from above.', fr: 'Montre la ville d’en haut.' },
      precise: { en: 'Rise from behind the ridge, forward flight, village revealed at second 4.', fr: 'Montée derrière la crête, vol avant, village révélé à la quatrième seconde.' },
      outcome: { en: 'A cinematic sense of scale opens the video.', fr: 'La vidéo s’ouvre sur une vraie sensation d’échelle.' },
    },
  },
  {
    id: 'birds-eye-top-down',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Bird’s-Eye / Top-Down',
    localTerm: { fr: 'Vue zénithale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A view from directly above, flattening the scene like a map.',
      fr: 'Une vue prise à la verticale, qui aplatit la scène comme une carte.',
    },
    whyItMatters: {
      en: 'It is the clearest angle for desk tutorials, recipes and layouts.',
      fr: 'Ce mot désigne l’angle le plus lisible pour les tutoriels sur table, recettes et agencements.',
    },
    symptoms: {
      en: ['filmed from above', 'recipe video angle', 'show the desk layout', 'god view of the crowd'],
      fr: ['filmé d’en haut', 'angle de vidéo recette', 'montrer l’agencement du bureau', 'vue de la foule depuis le ciel'],
    },
    vaguePrompt: {
      en: 'Film it from above.',
      fr: 'Filme ça d’en haut.',
    },
    promptTemplate: {
      en: 'Strict top-down shot, camera perpendicular to the wooden table, hands arranging objects in a grid, soft even light.',
      fr: 'Plan zénithal strict, caméra perpendiculaire à la table en bois, des mains rangent les objets en grille, lumière douce et uniforme.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(2, 1fr)', transform: 'perspective(400px) rotateX(35deg)' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', transform: 'none' },
      itemCount: 6,
    },
  },
  {
    id: 'worms-eye-low-angle',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Worm’s-Eye Low Angle',
    localTerm: { fr: 'Contre-plongée au ras du sol' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A view from ground level looking up, making subjects look giant.',
      fr: 'Une vue depuis le sol tournée vers le haut, qui fait paraître le sujet gigantesque.',
    },
    whyItMatters: {
      en: 'It conveys power or scale with a single framing instruction.',
      fr: 'Ce mot exprime la puissance ou la grandeur avec une seule consigne de cadrage.',
    },
    symptoms: {
      en: ['make them look powerful', 'seen from the floor', 'towering skyscrapers', 'hero entrance'],
      fr: ['rendre un personnage puissant', 'vu depuis le sol', 'gratte-ciel écrasants', 'entrée du héros'],
    },
    vaguePrompt: {
      en: 'Make the character look huge.',
      fr: 'Fais paraître le personnage immense.',
    },
    promptTemplate: {
      en: 'Worm’s-eye view from ground level, 18mm lens, the character stepping over the camera against the sky.',
      fr: 'Contre-plongée au ras du sol, objectif 18 mm, le personnage enjambe la caméra sur fond de ciel.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { alignItems: 'center', transform: 'none' },
      afterStyle: { alignItems: 'flex-start', transform: 'perspective(300px) rotateX(-25deg)' },
    },
  },
  {
    id: 'high-angle-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'High Angle Shot',
    localTerm: { fr: 'Plongée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera looks down on the subject, making them seem smaller or vulnerable.',
      fr: 'La caméra regarde le sujet d’en haut, ce qui le fait paraître petit ou vulnérable.',
    },
    whyItMatters: {
      en: 'It sets a power relation that a neutral angle does not show.',
      fr: 'Ce mot installe un rapport de force qu’un angle neutre ne montre pas.',
    },
    symptoms: {
      en: ['character feels defeated', 'looking down on them', 'show loneliness', 'make the problem feel big'],
      fr: ['personnage abattu', 'le regarder de haut', 'montrer la solitude', 'rendre le problème écrasant'],
    },
    vaguePrompt: {
      en: 'Make the person look small.',
      fr: 'Fais paraître la personne petite.',
    },
    promptTemplate: {
      en: 'High angle shot from 2 meters above, the founder alone at the desk, lots of empty floor around.',
      fr: 'Plongée depuis 2 mètres de haut, le fondateur seul à son bureau, beaucoup de sol vide autour.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { alignItems: 'center' },
      afterStyle: { alignItems: 'flex-end' },
    },
  },
  {
    id: 'medium-close-up-mcu',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Medium Close-Up (MCU)',
    localTerm: { fr: 'Plan rapproché poitrine' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A framing from mid-chest to just above the head, the standard talking-head shot.',
      fr: 'Un cadrage du milieu du torse jusqu’au-dessus de la tête, le plan standard face caméra.',
    },
    whyItMatters: {
      en: 'It gives the right distance for speaking to camera, close but not invasive.',
      fr: 'Ce mot donne la bonne distance pour parler face caméra, proche sans être envahissant.',
    },
    symptoms: {
      en: ['talking head framing', 'face too small on screen', 'interview shot', 'presenter too far'],
      fr: ['cadrage face caméra', 'visage trop petit à l’écran', 'plan d’interview', 'présentateur trop loin'],
    },
    vaguePrompt: {
      en: 'Film me talking, not too far.',
      fr: 'Filme-moi en train de parler, pas trop loin.',
    },
    promptTemplate: {
      en: 'Medium close-up, chest to top of head, eyes on the upper third, 50mm lens, soft background.',
      fr: 'Plan rapproché poitrine, yeux sur le tiers supérieur, objectif 50 mm, arrière-plan doux.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'flex-start', alignItems: 'flex-end', transform: 'scale(0.6)' },
      afterStyle: { justifyContent: 'center', alignItems: 'flex-start', transform: 'scale(1.2)' },
    },
  },
  {
    id: 'cowboy-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Cowboy Shot',
    localTerm: { fr: 'Plan américain' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A framing from mid-thigh up, originally to keep a cowboy’s holster in view.',
      fr: 'Un cadrage à partir de mi-cuisse, pensé à l’origine pour garder le holster du cow-boy dans le champ.',
    },
    whyItMatters: {
      en: 'It shows posture and hand action while the face stays readable.',
      fr: 'Ce mot montre la posture et les gestes des mains tout en gardant le visage lisible.',
    },
    symptoms: {
      en: ['show the hands and the stance', 'between full and medium', 'standoff framing', 'outfit and attitude'],
      fr: ['montrer les mains et la posture', 'entre plan moyen et plan en pied', 'cadrage de duel', 'tenue et attitude'],
    },
    vaguePrompt: {
      en: 'Show them from the legs up.',
      fr: 'Montre la personne à partir des jambes.',
    },
    promptTemplate: {
      en: 'Cowboy shot from mid-thigh, two rivals facing each other, hands visible near their belts, 35mm.',
      fr: 'Plan américain à mi-cuisse, deux rivaux face à face, mains visibles près de la ceinture, 35 mm.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show them from the legs up.', fr: 'Montre la personne à partir des jambes.' },
      precise: { en: 'Frame from mid-thigh, keep both hands inside the frame.', fr: 'Cadrer à mi-cuisse en gardant les deux mains dans l’image.' },
      outcome: { en: 'Body language reads clearly without losing the face.', fr: 'Le langage du corps se lit sans perdre le visage.' },
    },
  },
  {
    id: 'wide-master-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Wide / Master Shot',
    localTerm: { fr: 'Plan large / plan maître' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shot showing the whole scene and everyone in it, the reference for later closer shots.',
      fr: 'Un plan qui montre toute la scène et ses personnages, référence pour les plans plus serrés.',
    },
    whyItMatters: {
      en: 'It tells an agent to establish geography before cutting closer.',
      fr: 'Ce mot indique à l’agent de poser la géographie avant de se rapprocher.',
    },
    symptoms: {
      en: ['viewer is lost in space', 'only close shots', 'show everyone together', 'where is each person'],
      fr: ['le spectateur ne se repère pas', 'que des plans serrés', 'montrer tout le monde ensemble', 'où est chaque personne'],
    },
    vaguePrompt: {
      en: 'Show the whole scene first.',
      fr: 'Montre d’abord toute la scène.',
    },
    promptTemplate: {
      en: 'Open on a wide master shot of the classroom with all characters visible, then cut to closer shots on the same axis.',
      fr: 'Ouvre sur un plan large de la classe avec tous les personnages visibles, puis passe à des plans serrés dans le même axe.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { transform: 'scale(1.6)' },
      afterStyle: { transform: 'scale(0.8)' },
    },
  },
  {
    id: 'insert-detail-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Insert Shot / Detail Shot',
    localTerm: { fr: 'Insert / plan de détail' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A tight shot of an object or gesture that carries information.',
      fr: 'Un plan serré sur un objet ou un geste porteur d’information.',
    },
    whyItMatters: {
      en: 'It makes the important clue visible and hides an edit at the same time.',
      fr: 'Ce mot rend visible l’indice important et masque une coupe au passage.',
    },
    symptoms: {
      en: ['viewer missed the message on the phone', 'show the key', 'hide a jump cut', 'highlight the button'],
      fr: ['le spectateur n’a pas vu le message', 'montrer la clé', 'masquer un jump cut', 'mettre le bouton en valeur'],
    },
    vaguePrompt: {
      en: 'Show the thing on the phone.',
      fr: 'Montre le truc sur le téléphone.',
    },
    promptTemplate: {
      en: 'Insert shot: macro close-up of the phone screen lighting up with the message, held 1.5s.',
      fr: 'Insert : très gros plan sur l’écran du téléphone qui s’allume avec le message, tenu 1,5 s.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { transform: 'scale(0.6)' },
      afterStyle: { transform: 'scale(1.8)' },
    },
  },
  {
    id: 'reaction-shot',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Reaction Shot',
    localTerm: { fr: 'Plan de réaction' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shot of someone reacting to what was just said or shown.',
      fr: 'Un plan sur quelqu’un qui réagit à ce qui vient d’être dit ou montré.',
    },
    whyItMatters: {
      en: 'It tells the viewer how to feel without adding a line of dialogue.',
      fr: 'Ce mot indique au spectateur quoi ressentir sans ajouter de réplique.',
    },
    symptoms: {
      en: ['joke falls flat', 'show their face after the news', 'interview feels one sided', 'add emotional beat'],
      fr: ['la blague tombe à plat', 'montrer son visage après la nouvelle', 'interview à sens unique', 'ajouter un temps d’émotion'],
    },
    vaguePrompt: {
      en: 'Show how they react.',
      fr: 'Montre sa réaction.',
    },
    promptTemplate: {
      en: 'After the announcement, cut to a 1.5s close-up of the listener: eyebrows raise, a short silence, then continue.',
      fr: 'Après l’annonce, coupe sur un gros plan de 1,5 s de l’auditeur : sourcils levés, court silence, puis reprends.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show how they react.', fr: 'Montre sa réaction.' },
      precise: { en: 'Hold 1.5s on the listener right after the key line.', fr: 'Tenir 1,5 s sur l’auditeur juste après la réplique clé.' },
      outcome: { en: 'The information lands emotionally.', fr: 'L’information touche vraiment.' },
    },
  },
  {
    id: 'reverse-angle',
    domain: 'video',
    subCategory: { en: 'Continuity', fr: 'Continuité' },
    term: 'Reverse Angle',
    localTerm: { fr: 'Contrechamp' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shot from the opposite side, showing what or whom the previous shot was facing.',
      fr: 'Un plan pris du côté opposé, qui montre ce ou celui que regardait le plan précédent.',
    },
    whyItMatters: {
      en: 'It asks to keep positions and light consistent across two generated shots.',
      fr: 'Ce mot demande de garder positions et lumière cohérentes entre deux plans générés.',
    },
    symptoms: {
      en: ['show what they are looking at', 'conversation between two people', 'other side of the room', 'characters swap places by mistake'],
      fr: ['montrer ce qu’il regarde', 'conversation à deux', 'l’autre côté de la pièce', 'les personnages changent de place par erreur'],
    },
    vaguePrompt: {
      en: 'Now show the other person.',
      fr: 'Montre maintenant l’autre personne.',
    },
    promptTemplate: {
      en: 'Reverse angle of the previous shot: same lighting, camera stays on the same side of the action line, she now frame left looking right.',
      fr: 'Contrechamp du plan précédent : même lumière, caméra du même côté de la ligne d’action, elle désormais à gauche du cadre regardant à droite.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'flex-start' },
      afterStyle: { justifyContent: 'flex-end' },
    },
  },
  {
    id: 'match-on-action',
    domain: 'video',
    subCategory: { en: 'Continuity', fr: 'Continuité' },
    term: 'Match on Action',
    localTerm: { fr: 'Raccord dans le mouvement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cutting in the middle of a movement so it continues in the next shot.',
      fr: 'Couper au milieu d’un geste pour qu’il se poursuive dans le plan suivant.',
    },
    whyItMatters: {
      en: 'It hides the cut because the eye follows the movement.',
      fr: 'Ce mot rend la coupe invisible, car l’œil suit le mouvement.',
    },
    symptoms: {
      en: ['cut feels visible', 'door opening between two angles', 'gesture repeats twice', 'make editing seamless'],
      fr: ['la coupe se voit', 'porte qui s’ouvre entre deux angles', 'le geste se répète', 'montage sans couture'],
    },
    vaguePrompt: {
      en: 'Make the cut smoother when they sit down.',
      fr: 'Adoucis la coupe quand il s’assoit.',
    },
    promptTemplate: {
      en: 'Match on action: cut from the wide to the close-up halfway through the sit-down, no repeated or missing frames of the movement.',
      fr: 'Raccord dans le mouvement : passe du plan large au gros plan à mi-chemin de l’assise, sans image du geste répétée ni manquante.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the cut smoother when they sit down.', fr: 'Adoucis la coupe quand il s’assoit.' },
      precise: { en: 'Cut at mid-gesture and resume at the same point of the movement.', fr: 'Couper à mi-geste et reprendre au même point du mouvement.' },
      outcome: { en: 'The action flows and nobody notices the edit.', fr: 'Le geste coule et personne ne remarque la coupe.' },
    },
  },
  {
    id: 'invisible-cut',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Invisible Cut',
    localTerm: { fr: 'Coupe invisible' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A cut hidden behind darkness, a passing object or fast motion to fake one long take.',
      fr: 'Une coupe cachée derrière le noir, un objet qui passe ou un mouvement rapide pour simuler un plan unique.',
    },
    whyItMatters: {
      en: 'It lets you chain short AI clips into what feels like one shot.',
      fr: 'Ce mot permet d’enchaîner de courts clips IA en donnant l’impression d’un seul plan.',
    },
    symptoms: {
      en: ['fake one take', 'join two AI clips', 'hide the transition', 'continuous shot feeling'],
      fr: ['faux plan-séquence', 'raccorder deux clips IA', 'cacher la transition', 'impression de plan continu'],
    },
    vaguePrompt: {
      en: 'Join these two videos without seeing it.',
      fr: 'Colle ces deux vidéos sans que ça se voie.',
    },
    promptTemplate: {
      en: 'Hide the cut as a dark pillar crosses the frame: clip A ends fully black on the pillar, clip B starts on it with the same speed and direction.',
      fr: 'Cache la coupe au passage d’un pilier sombre : le clip A finit noir sur le pilier, le clip B repart dessus avec la même vitesse et la même direction.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Join these two videos without seeing it.', fr: 'Colle ces deux vidéos sans que ça se voie.' },
      precise: { en: 'Wipe past a foreground object and cut while it fills the frame.', fr: 'Passer devant un objet au premier plan et couper quand il remplit l’image.' },
      outcome: { en: 'Two clips read as a single continuous take.', fr: 'Deux clips paraissent un seul plan continu.' },
    },
  },
  {
    id: 'whip-zoom',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Whip Zoom / Crash Zoom',
    localTerm: { fr: 'Zoom brutal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A very fast zoom toward or away from a subject for comic or dramatic punch.',
      fr: 'Un zoom très rapide vers ou depuis le sujet, pour un effet comique ou dramatique.',
    },
    whyItMatters: {
      en: 'It times the punch to a word instead of zooming gently.',
      fr: 'Ce mot cale l’impact sur un mot au lieu d’un zoom mou.',
    },
    symptoms: {
      en: ['punch in on the funny word', 'sudden zoom reaction', 'youtube energy', 'seventies kung fu style'],
      fr: ['zoomer sur le mot drôle', 'réaction avec zoom soudain', 'énergie YouTube', 'style kung-fu des années 70'],
    },
    vaguePrompt: {
      en: 'Zoom fast when I say it.',
      fr: 'Zoome vite quand je le dis.',
    },
    promptTemplate: {
      en: 'Crash zoom from medium shot to eyes in 6 frames on the word “never”, with a short whoosh, hold 1s.',
      fr: 'Zoom brutal du plan moyen aux yeux en 6 images sur le mot « jamais », avec un court whoosh, maintenu 1 s.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.42,0,0.58,1], afterBezier: [0.9,0,0.1,1], durationMs: 500 },
  },
  {
    id: 'morph-cut',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Morph Cut',
    localTerm: { fr: 'Raccord par morphing' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A transition that blends two similar talking-head takes by warping one face into the other.',
      fr: 'Une transition qui fond deux prises face caméra proches en déformant un visage vers l’autre.',
    },
    whyItMatters: {
      en: 'It removes hesitations without a visible jump.',
      fr: 'Ce mot retire les hésitations sans saut visible.',
    },
    symptoms: {
      en: ['jump cuts after removing ums', 'interview edit looks jumpy', 'hide the trimmed pause', 'head snaps between cuts'],
      fr: ['sauts après avoir retiré les « euh »', 'interview saccadée', 'masquer la pause coupée', 'la tête saute entre les coupes'],
    },
    vaguePrompt: {
      en: 'Hide the cuts where I hesitated.',
      fr: 'Cache les coupes où j’hésitais.',
    },
    promptTemplate: {
      en: 'Apply a 6-frame morph cut on each trimmed hesitation; if the head moved too much, use a B-roll cover instead.',
      fr: 'Applique un morph cut de 6 images sur chaque hésitation coupée ; si la tête a trop bougé, couvre avec un plan de coupe.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,0,0], afterBezier: [0.45,0,0.55,1], durationMs: 600 },
  },
  {
    id: 'iris-wipe',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Iris Wipe',
    localTerm: { fr: 'Fermeture à l’iris' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A circle that closes or opens around a point, a vintage cartoon transition.',
      fr: 'Un cercle qui se ferme ou s’ouvre autour d’un point, transition des vieux dessins animés.',
    },
    whyItMatters: {
      en: 'It ends a gag or a chapter with a retro wink aimed at one detail.',
      fr: 'Ce mot conclut un gag ou un chapitre avec un clin d’œil rétro centré sur un détail.',
    },
    symptoms: {
      en: ['cartoon style ending', 'circle closing on the face', 'silent movie feel', 'playful chapter change'],
      fr: ['fin façon dessin animé', 'cercle qui se ferme sur le visage', 'ambiance film muet', 'changement de chapitre ludique'],
    },
    vaguePrompt: {
      en: 'End with a circle closing.',
      fr: 'Termine avec un cercle qui se ferme.',
    },
    promptTemplate: {
      en: 'Iris out over 0.8s, black circle closing on the character’s wink, hold the dot 4 frames, then black.',
      fr: 'Fermeture à l’iris en 0,8 s, cercle noir qui se referme sur le clin d’œil, point tenu 4 images, puis noir.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.7,0,0.3,1], durationMs: 800 },
  },
  {
    id: 'luma-fade',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Luma Fade',
    localTerm: { fr: 'Fondu par luminance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A transition where the next image appears first through the brightest or darkest areas.',
      fr: 'Une transition où l’image suivante apparaît d’abord par les zones les plus claires ou les plus sombres.',
    },
    whyItMatters: {
      en: 'It gives an organic dissolve that follows the picture instead of a flat mix.',
      fr: 'Ce mot donne un fondu organique qui suit l’image au lieu d’un mélange uniforme.',
    },
    symptoms: {
      en: ['dreamy transition through light', 'dissolve looks flat', 'sky bleeds into next shot', 'memory transition'],
      fr: ['transition rêveuse par la lumière', 'fondu trop plat', 'le ciel se fond dans le plan suivant', 'transition de souvenir'],
    },
    vaguePrompt: {
      en: 'Make a nicer fade.',
      fr: 'Fais un plus beau fondu.',
    },
    promptTemplate: {
      en: '20-frame luma fade: the next shot appears first in the bright sky areas, then in the shadows, soft edges.',
      fr: 'Fondu par luminance de 20 images : le plan suivant apparaît d’abord dans le ciel clair, puis dans les ombres, bords adoucis.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.6,0,0.8,0.4], durationMs: 1200 },
  },
  {
    id: 'dip-to-black',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Dip to Black',
    localTerm: { fr: 'Fondu au noir intermédiaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The image fades to black, then the next one fades in from black.',
      fr: 'L’image s’éteint au noir, puis la suivante remonte depuis le noir.',
    },
    whyItMatters: {
      en: 'It marks a real break in time or topic, stronger than a dissolve.',
      fr: 'Ce mot marque une vraie rupture de temps ou de sujet, plus forte qu’un fondu enchaîné.',
    },
    symptoms: {
      en: ['new chapter in documentary', 'time has passed', 'let the moment sink in', 'topic change is abrupt'],
      fr: ['nouveau chapitre de documentaire', 'du temps a passé', 'laisser le moment infuser', 'changement de sujet brutal'],
    },
    vaguePrompt: {
      en: 'Separate the two parts.',
      fr: 'Sépare les deux parties.',
    },
    promptTemplate: {
      en: 'Dip to black between chapters: 12 frames out, 8 frames of black, 12 frames in, let the music breathe.',
      fr: 'Passage au noir entre les chapitres : 12 images de sortie, 8 images de noir, 12 d’entrée, en laissant respirer la musique.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#000000', '#1f2937', '#f9fafb'],
      bgBefore: '#e5e7eb', fgBefore: '#111827', bgAfter: '#000000', fgAfter: '#f9fafb',
      sample: { en: 'Chapter 2', fr: 'Chapitre 2' },
    },
  },
  {
    id: 'flash-frame-white-flash',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Flash Frame / White Flash',
    localTerm: { fr: 'Image flash blanche' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A few white frames that snap between two shots like a camera flash.',
      fr: 'Quelques images blanches qui claquent entre deux plans comme un flash d’appareil photo.',
    },
    whyItMatters: {
      en: 'It adds an accent on a beat or a memory trigger.',
      fr: 'Ce mot ajoute un accent sur un temps fort ou un déclic de mémoire.',
    },
    symptoms: {
      en: ['photo moment transition', 'hit the beat hard', 'flashback trigger', 'energetic montage'],
      fr: ['transition façon photo', 'marquer le temps fort', 'déclencheur de flashback', 'montage énergique'],
    },
    vaguePrompt: {
      en: 'Add a flash between shots.',
      fr: 'Ajoute un flash entre les plans.',
    },
    promptTemplate: {
      en: '3-frame white flash on the camera shutter sound, then cut to the frozen photo; no more than 3 flashes per second.',
      fr: 'Flash blanc de 3 images sur le bruit d’obturateur, puis coupe sur la photo figée ; pas plus de 3 flashs par seconde.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#ffffff', '#fef9c3', '#111827'],
      bgBefore: '#111827', fgBefore: '#e5e7eb', bgAfter: '#ffffff', fgAfter: '#111827',
      sample: { en: 'Click!', fr: 'Clic !' },
    },
  },
  {
    id: 'strobe-cut',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Strobe Cut',
    localTerm: { fr: 'Montage stroboscopique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A burst of very short alternating images for chaos or energy.',
      fr: 'Une rafale d’images très courtes en alternance, pour le chaos ou l’énergie.',
    },
    whyItMatters: {
      en: 'It names the effect and reminds you to limit flashing for viewer safety.',
      fr: 'Ce mot nomme l’effet et rappelle de limiter les clignotements pour la sécurité des spectateurs.',
    },
    symptoms: {
      en: ['panic attack feeling', 'music drop visuals', 'rapid flickering images', 'overload montage'],
      fr: ['sensation de panique', 'images sur le drop', 'images qui clignotent vite', 'montage de saturation'],
    },
    vaguePrompt: {
      en: 'Make crazy fast images.',
      fr: 'Fais des images très rapides et folles.',
    },
    promptTemplate: {
      en: 'Strobe cut of 6 images, 4 frames each, on the drop, matched brightness to stay under 3 flashes per second.',
      fr: 'Montage stroboscopique de 6 images de 4 images chacune sur le drop, luminosité égalisée pour rester sous 3 flashs par seconde.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.42,0,0.58,1], afterBezier: [1,0,0,1], durationMs: 400 },
  },
  {
    id: 'split-edit',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Split Edit',
    localTerm: { fr: 'Coupe décalée image et son' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An edit where picture and sound change at different moments.',
      fr: 'Un raccord où l’image et le son ne changent pas au même instant.',
    },
    whyItMatters: {
      en: 'It is the family name behind J-cuts and L-cuts, useful to ask for natural dialogue.',
      fr: 'Ce mot désigne la famille des J-cuts et L-cuts, utile pour demander des dialogues naturels.',
    },
    symptoms: {
      en: ['dialogue edit feels robotic', 'every cut lands on sound', 'conversation flows badly', 'offset audio and video'],
      fr: ['dialogue monté comme un robot', 'chaque coupe tombe avec le son', 'conversation hachée', 'décaler son et image'],
    },
    vaguePrompt: {
      en: 'Make the dialogue editing natural.',
      fr: 'Rends le montage des dialogues naturel.',
    },
    promptTemplate: {
      en: 'Use split edits across the interview: offset audio and picture cuts by 8 to 20 frames, never cut both together mid-exchange.',
      fr: 'Utilise des coupes décalées dans l’interview : 8 à 20 images d’écart entre son et image, jamais les deux ensemble au milieu d’un échange.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the dialogue editing natural.', fr: 'Rends le montage des dialogues naturel.' },
      precise: { en: 'Offset each sound cut from its picture cut by 8 to 20 frames.', fr: 'Décaler chaque coupe son de 8 à 20 images par rapport à l’image.' },
      outcome: { en: 'The conversation flows like real listening.', fr: 'La conversation coule comme une vraie écoute.' },
    },
  },
  {
    id: 'audio-bridge',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Audio Bridge',
    localTerm: { fr: 'Pont sonore' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sound that continues across a cut and links two places or moments.',
      fr: 'Un son qui se prolonge à travers une coupe et relie deux lieux ou deux moments.',
    },
    whyItMatters: {
      en: 'It smooths a jump in time or place with sound instead of an effect.',
      fr: 'Ce mot adoucit un saut de temps ou de lieu par le son plutôt que par un effet.',
    },
    symptoms: {
      en: ['scene change feels harsh', 'link past and present', 'voice continues over next location', 'transition without effects'],
      fr: ['changement de scène brutal', 'relier passé et présent', 'la voix continue sur le lieu suivant', 'transition sans effet'],
    },
    vaguePrompt: {
      en: 'Connect these two scenes.',
      fr: 'Relie ces deux scènes.',
    },
    promptTemplate: {
      en: 'Let the train noise from scene A continue 2s into scene B, then fade it under the office ambience.',
      fr: 'Laisse le bruit du train de la scène A se prolonger 2 s sur la scène B, puis fonds-le sous l’ambiance du bureau.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Connect these two scenes.', fr: 'Relie ces deux scènes.' },
      precise: { en: 'Carry the sound of one scene 2s over the next and fade it.', fr: 'Prolonger le son d’une scène de 2 s sur la suivante puis le fondre.' },
      outcome: { en: 'Two places feel connected.', fr: 'Les deux lieux paraissent liés.' },
    },
  },
  {
    id: 'pre-lap-post-lap',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Pre-Lap / Post-Lap',
    localTerm: { fr: 'Son anticipé / son prolongé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pre-lap: dialogue of the next scene starts early. Post-lap: the previous line spills onto the next picture.',
      fr: 'Pre-lap : le dialogue de la scène suivante commence en avance. Post-lap : la réplique précédente déborde sur l’image suivante.',
    },
    whyItMatters: {
      en: 'It specifies which side of the cut the sound crosses.',
      fr: 'Ce mot précise de quel côté de la coupe le son déborde.',
    },
    symptoms: {
      en: ['hook the next scene early', 'answer heard before seeing', 'line continues over new image', 'script says prelap'],
      fr: ['accrocher la scène suivante en avance', 'réponse entendue avant l’image', 'la phrase continue sur la nouvelle image', 'le script indique prelap'],
    },
    vaguePrompt: {
      en: 'Start the next voice a bit early.',
      fr: 'Lance la voix suivante un peu en avance.',
    },
    promptTemplate: {
      en: 'Pre-lap the judge’s question 1.5s before cutting to the courtroom, while we still see the empty street.',
      fr: 'Fais entendre la question du juge 1,5 s avant de passer au tribunal, pendant qu’on voit encore la rue vide.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Start the next voice a bit early.', fr: 'Lance la voix suivante un peu en avance.' },
      precise: { en: 'Next scene’s line starts 1.5s before its picture.', fr: 'La réplique suivante démarre 1,5 s avant son image.' },
      outcome: { en: 'Curiosity pulls the viewer into the next scene.', fr: 'La curiosité entraîne le spectateur vers la scène suivante.' },
    },
  },
  {
    id: 'pattern-interrupt',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Pattern Interrupt',
    localTerm: { fr: 'Rupture de motif' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sudden change in image, sound or rhythm that wakes up a drifting viewer.',
      fr: 'Un changement soudain d’image, de son ou de rythme qui réveille un spectateur qui décroche.',
    },
    whyItMatters: {
      en: 'It asks for planned surprises where retention usually drops.',
      fr: 'Ce mot demande des surprises placées là où la rétention chute d’habitude.',
    },
    symptoms: {
      en: ['viewers leave mid video', 'same shot for too long', 'retention graph dips', 'monotone talking head'],
      fr: ['les spectateurs partent au milieu', 'même plan trop longtemps', 'la courbe de rétention plonge', 'face caméra monotone'],
    },
    vaguePrompt: {
      en: 'Make my video less boring.',
      fr: 'Rends ma vidéo moins ennuyeuse.',
    },
    promptTemplate: {
      en: 'Every 20 to 30s add one pattern interrupt: zoom change, full-screen graphic, silence or a location switch, tied to the point being made.',
      fr: 'Toutes les 20 à 30 s, ajoute une rupture : changement de cadrage, graphique plein écran, silence ou changement de lieu, lié au propos.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my video less boring.', fr: 'Rends ma vidéo moins ennuyeuse.' },
      precise: { en: 'One meaningful change every 20 to 30s, never random.', fr: 'Un changement utile toutes les 20 à 30 s, jamais au hasard.' },
      outcome: { en: 'Attention resets before viewers drift.', fr: 'L’attention se relance avant le décrochage.' },
    },
  },
  {
    id: 'visual-open-loop',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Visual Loop / Open Loop',
    localTerm: { fr: 'Boucle ouverte visuelle' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Showing something unresolved that the viewer must keep watching to understand.',
      fr: 'Montrer un élément non résolu que le spectateur doit continuer à regarder pour comprendre.',
    },
    whyItMatters: {
      en: 'It plants a question early and schedules its answer.',
      fr: 'Ce mot plante une question tôt et programme sa réponse.',
    },
    symptoms: {
      en: ['viewers do not stay to the end', 'tease the final result', 'blurred object to reveal later', 'make them wonder'],
      fr: ['les gens ne restent pas jusqu’à la fin', 'teaser le résultat final', 'objet flouté révélé plus tard', 'susciter la question'],
    },
    vaguePrompt: {
      en: 'Make people stay until the end.',
      fr: 'Fais rester les gens jusqu’à la fin.',
    },
    promptTemplate: {
      en: 'At 0:05 show a 1s glimpse of the broken machine with no explanation, then pay it off at 4:00 with the full shot.',
      fr: 'À 0:05, montre 1 s la machine cassée sans explication, puis donne la réponse à 4:00 avec le plan complet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make people stay until the end.', fr: 'Fais rester les gens jusqu’à la fin.' },
      precise: { en: 'Tease the outcome in one second, answer it later with the same framing.', fr: 'Entrevoir le résultat en une seconde, répondre plus tard avec le même cadrage.' },
      outcome: { en: 'The viewer stays to close the question.', fr: 'Le spectateur reste pour refermer la question.' },
    },
  },
  {
    id: 'retention-hook-visual',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Retention Hook Visual',
    localTerm: { fr: 'Accroche visuelle de rétention' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A striking image in the first seconds that makes the promise of the video visible.',
      fr: 'Une image forte dans les premières secondes qui rend visible la promesse de la vidéo.',
    },
    whyItMatters: {
      en: 'It asks to show the stakes rather than announce them.',
      fr: 'Ce mot demande de montrer l’enjeu plutôt que de l’annoncer.',
    },
    symptoms: {
      en: ['people swipe away', 'intro is just a logo', 'thumbnail promise not shown', 'weak first frame'],
      fr: ['les gens zappent', 'l’intro n’est qu’un logo', 'la promesse de la miniature n’apparaît pas', 'première image faible'],
    },
    vaguePrompt: {
      en: 'Make the beginning catchy.',
      fr: 'Rends le début accrocheur.',
    },
    promptTemplate: {
      en: 'Frame one shows the finished 3D-printed house with a person walking out, then cut back to empty ground within 3s, no logo intro.',
      fr: 'La première image montre la maison imprimée en 3D terminée d’où sort une personne, puis retour au terrain vide en moins de 3 s, sans intro logo.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#111827', '#facc15', '#ef4444'],
      bgBefore: '#374151', fgBefore: '#9ca3af', bgAfter: '#111827', fgAfter: '#facc15',
      sample: { en: 'Built in 24 hours', fr: 'Construit en 24 heures' },
    },
  },
  {
    id: 'b-roll-overlay',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'B-Roll Overlay',
    localTerm: { fr: 'Plans de coupe superposés' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Illustrative footage placed over the speaking track while the voice continues.',
      fr: 'Des images d’illustration posées sur la piste parlée pendant que la voix continue.',
    },
    whyItMatters: {
      en: 'It states which sentence gets which image and for how long.',
      fr: 'Ce mot précise quelle phrase reçoit quelle image et pendant combien de temps.',
    },
    symptoms: {
      en: ['only my face for minutes', 'hide cuts in my speech', 'illustrate what I explain', 'add footage over voice'],
      fr: ['que mon visage pendant des minutes', 'cacher les coupes de parole', 'illustrer mon explication', 'ajouter des images sur la voix'],
    },
    vaguePrompt: {
      en: 'Put images over my talking.',
      fr: 'Mets des images par-dessus quand je parle.',
    },
    promptTemplate: {
      en: 'Overlay B-roll on lines 2, 4 and 7, 3s each, starting on the noun it illustrates, keeping my voice on the main track.',
      fr: 'Superpose des plans de coupe sur les phrases 2, 4 et 7, 3 s chacun, qui démarrent sur le nom illustré, avec ma voix sur la piste principale.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      beforeStyle: { zIndex: '0' },
      afterStyle: { zIndex: '3' },
    },
  },
  {
    id: 'kinetic-text-callout',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Text-on-Screen Kinetic Callout',
    localTerm: { fr: 'Texte animé de mise en exergue' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A word or number that pops onto the screen with motion to stress it.',
      fr: 'Un mot ou un chiffre qui surgit à l’écran avec un mouvement pour le souligner.',
    },
    whyItMatters: {
      en: 'It picks one key fact to animate instead of captioning everything.',
      fr: 'Ce mot choisit une information clé à animer au lieu de tout écrire.',
    },
    symptoms: {
      en: ['viewers forget the number', 'emphasize the price', 'watched with sound off', 'key word should pop'],
      fr: ['le chiffre s’oublie', 'mettre le prix en avant', 'regardé sans le son', 'le mot clé doit ressortir'],
    },
    vaguePrompt: {
      en: 'Put the number big on screen.',
      fr: 'Affiche le chiffre en grand.',
    },
    promptTemplate: {
      en: 'When I say “3 million”, pop the figure center screen: scale 80 to 100 percent with overshoot in 0.3s, hold 1.5s.',
      fr: 'Quand je dis « 3 millions », fais surgir le chiffre au centre : de 80 à 100 pour cent avec léger dépassement en 0,3 s, tenu 1,5 s.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.34,1.56,0.64,1], durationMs: 500 },
  },
  {
    id: 'kinetic-word-by-word-subtitles',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Kinetic Subtitles / Word-by-Word',
    localTerm: { fr: 'Sous-titres animés mot à mot' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Captions that appear or highlight one word at a time in sync with speech.',
      fr: 'Des sous-titres qui apparaissent ou se colorent mot par mot, synchronisés avec la voix.',
    },
    whyItMatters: {
      en: 'It asks for word-level timestamps, essential for short vertical videos.',
      fr: 'Ce mot demande un horodatage mot à mot, essentiel pour les vidéos verticales courtes.',
    },
    symptoms: {
      en: ['reels without captions', 'tiktok style subtitles', 'highlight current word', 'long text blocks unreadable'],
      fr: ['reels sans sous-titres', 'sous-titres façon TikTok', 'surligner le mot prononcé', 'gros blocs de texte illisibles'],
    },
    vaguePrompt: {
      en: 'Add cool subtitles.',
      fr: 'Ajoute des sous-titres stylés.',
    },
    promptTemplate: {
      en: 'Word-by-word subtitles from word timestamps, 3 words max on screen, active word in yellow, inside vertical safe area.',
      fr: 'Sous-titres mot à mot à partir des horodatages, 3 mots maximum à l’écran, mot actif en jaune, dans la zone sûre verticale.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#000000', '#ffffff', '#facc15'],
      bgBefore: '#1f2937', fgBefore: '#9ca3af', bgAfter: '#000000', fgAfter: '#facc15',
      sample: { en: 'This changes everything', fr: 'Ça change tout' },
    },
  },
  {
    id: 'map-zoom-route-animation',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Animation graphique' },
    term: 'Map Zoom / Route Animation',
    localTerm: { fr: 'Zoom sur carte et tracé d’itinéraire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An animated map that zooms to a place or draws a path as the story advances.',
      fr: 'Une carte animée qui zoome sur un lieu ou trace un parcours au fil du récit.',
    },
    whyItMatters: {
      en: 'It gives geography in documentaries without stock footage.',
      fr: 'Ce mot donne la géographie dans un documentaire sans images de banque.',
    },
    symptoms: {
      en: ['viewers do not know where it is', 'show the journey', 'trade route explanation', 'globe to city zoom'],
      fr: ['on ne sait pas où ça se passe', 'montrer le voyage', 'expliquer une route commerciale', 'du globe à la ville'],
    },
    vaguePrompt: {
      en: 'Show where this happens on a map.',
      fr: 'Montre sur une carte où ça se passe.',
    },
    promptTemplate: {
      en: 'Zoom from the globe to Rotterdam in 3s with ease in-out, then draw a dashed route to Shanghai over 4s, labels appearing on arrival.',
      fr: 'Zoome du globe à Rotterdam en 3 s avec accélération puis freinage, puis trace un itinéraire en pointillés vers Shanghai sur 4 s, les noms apparaissant à l’arrivée.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.65,0,0.35,1], durationMs: 3000 },
  },
  {
    id: 'ken-burns-parallax',
    domain: 'video',
    subCategory: { en: 'Still image motion', fr: 'Animation d’images fixes' },
    term: 'Documentary Ken Burns Parallax',
    localTerm: { fr: 'Ken Burns avec parallaxe documentaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A slow pan and zoom on an archive photo where foreground and background move at different speeds.',
      fr: 'Un lent travelling zoom sur une photo d’archive où premier plan et fond bougent à des vitesses différentes.',
    },
    whyItMatters: {
      en: 'It brings old pictures to life beyond a flat zoom.',
      fr: 'Ce mot donne vie aux images anciennes au-delà d’un simple zoom.',
    },
    symptoms: {
      en: ['archive photos feel dead', 'documentary with only stills', 'zoom looks cheap', 'bring history alive'],
      fr: ['photos d’archives sans vie', 'documentaire fait d’images fixes', 'le zoom fait cheap', 'faire revivre l’histoire'],
    },
    vaguePrompt: {
      en: 'Animate this old photo.',
      fr: 'Anime cette vieille photo.',
    },
    promptTemplate: {
      en: 'Cut the soldier out of the archive photo, fill the hole behind, push in 6 percent on the background and 12 percent on the soldier over 7s.',
      fr: 'Détoure le soldat de la photo d’archive, comble le trou derrière lui, avance de 6 pour cent sur le fond et de 12 pour cent sur le soldat en 7 s.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.4,0,0.6,1], durationMs: 4000 },
  },
  {
    id: 'two-and-half-d-photo-parallax',
    domain: 'video',
    subCategory: { en: 'Still image motion', fr: 'Animation d’images fixes' },
    term: '2.5D Photo Parallax',
    localTerm: { fr: 'Parallaxe photo 2,5D' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A still image split into depth layers, moved by a virtual camera to fake 3D.',
      fr: 'Une image fixe découpée en plans de profondeur, parcourue par une caméra virtuelle pour simuler la 3D.',
    },
    whyItMatters: {
      en: 'It asks for separate layers and inpainted gaps, not a single zoom.',
      fr: 'Ce mot demande des calques séparés et des trous reconstruits, pas un simple zoom.',
    },
    symptoms: {
      en: ['still looks flat', '3d effect from one photo', 'layers slide at different speeds', 'edges tear when moving'],
      fr: ['image plate', 'effet 3D à partir d’une photo', 'des calques qui glissent à vitesses différentes', 'les contours se déchirent'],
    },
    vaguePrompt: {
      en: 'Make my photo look 3D.',
      fr: 'Donne du relief à ma photo.',
    },
    promptTemplate: {
      en: 'Split the photo into 3 depth layers from a depth map, inpaint behind the subject, move the virtual camera sideways by 4 percent over 5s.',
      fr: 'Découpe la photo en 3 plans avec une carte de profondeur, reconstruis derrière le sujet, déplace la caméra virtuelle de 4 pour cent sur le côté en 5 s.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      beforeStyle: { transform: 'translate(0px, 0px)' },
      afterStyle: { transform: 'translate(18px, -8px) scale(1.12)', boxShadow: '0 16px 32px rgba(0,0,0,0.45)' },
    },
  },
  {
    id: 'mask-reveal-transition',
    domain: 'video',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Mask Reveal Transition',
    localTerm: { fr: 'Transition par masque' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A moving shape or object edge uncovers the next shot inside it.',
      fr: 'Une forme ou le bord d’un objet en mouvement découvre le plan suivant à l’intérieur.',
    },
    whyItMatters: {
      en: 'It ties the transition to something on screen, so it feels intentional.',
      fr: 'Ce mot relie la transition à un élément de l’image, ce qui la rend voulue.',
    },
    symptoms: {
      en: ['door wipes to next scene', 'text window into video', 'custom shape transition', 'generic wipe looks cheap'],
      fr: ['une porte balaie vers la scène suivante', 'vidéo vue à travers un titre', 'transition en forme sur mesure', 'le volet standard fait cheap'],
    },
    vaguePrompt: {
      en: 'Do a cool transition with the passing car.',
      fr: 'Fais une transition stylée avec la voiture qui passe.',
    },
    promptTemplate: {
      en: 'Mask the trailing edge of the passing car frame by frame so it uncovers shot B, 2px feather, matched motion blur.',
      fr: 'Masque image par image le bord arrière de la voiture pour découvrir le plan B, adoucissement de 2 px, flou de mouvement assorti.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.7,0,0.2,1], durationMs: 900 },
  },
  {
    id: 'green-screen-chroma-key',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Green Screen / Chroma Key',
    localTerm: { fr: 'Fond vert / incrustation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Removing a uniform colored background to replace it with another image.',
      fr: 'Retirer un fond de couleur uni pour le remplacer par une autre image.',
    },
    whyItMatters: {
      en: 'It covers key color, spill and lighting match, which cause most fake results.',
      fr: 'Ce mot couvre la couleur clé, les reflets verts et la lumière, causes de la plupart des incrustations ratées.',
    },
    symptoms: {
      en: ['green edges around my hair', 'replace my background', 'key looks fake', 'green reflection on skin'],
      fr: ['liseré vert autour des cheveux', 'remplacer mon décor', 'incrustation qui fait faux', 'reflet vert sur la peau'],
    },
    vaguePrompt: {
      en: 'Change the background behind me.',
      fr: 'Change le décor derrière moi.',
    },
    promptTemplate: {
      en: 'Key out the green, suppress spill on hair and shoulders, soften edges 1px and match the background light direction and color.',
      fr: 'Détoure le vert, supprime les reflets sur les cheveux et les épaules, adoucis les bords de 1 px et accorde la direction et la couleur de la lumière du décor.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#00b140', '#0f172a', '#f59e0b'],
      bgBefore: '#00b140', fgBefore: '#ffffff', bgAfter: '#0f172a', fgAfter: '#fbbf24',
      sample: { en: 'Live from the studio', fr: 'En direct du studio' },
    },
  },
  {
    id: 'rotoscoping',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Rotoscoping',
    localTerm: { fr: 'Rotoscopie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cutting a subject out frame by frame, without a green screen.',
      fr: 'Détourer un sujet image par image, sans fond vert.',
    },
    whyItMatters: {
      en: 'It lets text or graphics pass behind a person.',
      fr: 'Ce mot permet de faire passer du texte ou des graphismes derrière une personne.',
    },
    symptoms: {
      en: ['title behind the person', 'no green screen available', 'isolate the dancer', 'color only one subject'],
      fr: ['titre derrière la personne', 'pas de fond vert', 'isoler le danseur', 'colorer un seul sujet'],
    },
    vaguePrompt: {
      en: 'Put the text behind me.',
      fr: 'Mets le texte derrière moi.',
    },
    promptTemplate: {
      en: 'Rotoscope me with an AI matte, fix hair and hands manually, place the title on a layer between me and the background.',
      fr: 'Détoure-moi avec un masque IA, corrige cheveux et mains à la main, place le titre sur un calque entre moi et le décor.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      beforeStyle: { zIndex: '5' },
      afterStyle: { zIndex: '0' },
    },
  },
  {
    id: 'motion-tracking-callout-pin',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Animation graphique' },
    term: 'Motion Tracking / Callout Pin',
    localTerm: { fr: 'Suivi de mouvement / étiquette accrochée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A label or effect that follows a moving point in the footage.',
      fr: 'Une étiquette ou un effet qui suit un point en mouvement dans l’image.',
    },
    whyItMatters: {
      en: 'It keeps annotations glued to the object instead of floating.',
      fr: 'Ce mot garde les annotations collées à l’objet au lieu de flotter.',
    },
    symptoms: {
      en: ['arrow drifts off the object', 'label a moving car', 'blur a face that moves', 'pin text in the scene'],
      fr: ['la flèche quitte l’objet', 'étiqueter une voiture en mouvement', 'flouter un visage qui bouge', 'ancrer un texte dans la scène'],
    },
    vaguePrompt: {
      en: 'Make the arrow follow it.',
      fr: 'Fais suivre la flèche.',
    },
    promptTemplate: {
      en: 'Track the drone’s position and pin a label with a thin leader line, offset 80px up and right, fading if tracking is lost.',
      fr: 'Suis la position du drone et accroche une étiquette reliée par un trait fin, décalée de 80 px en haut à droite, qui s’efface si le suivi est perdu.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'flex-start', alignItems: 'flex-start' },
      afterStyle: { justifyContent: 'center', alignItems: 'center' },
    },
  },
  {
    id: 'warp-stabilizer',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Stabilization / Warp Stabilizer',
    localTerm: { fr: 'Stabilisation d’image' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Software correction that smooths a shaky shot by repositioning and slightly cropping each frame.',
      fr: 'Une correction logicielle qui lisse un plan tremblant en replaçant et recadrant légèrement chaque image.',
    },
    whyItMatters: {
      en: 'It sets how smooth to go and warns about the jelly warping effect.',
      fr: 'Ce mot règle le degré de lissage et prévient de l’effet de gélatine.',
    },
    symptoms: {
      en: ['footage too shaky', 'phone video wobbles', 'edges warp like jelly', 'handheld made usable'],
      fr: ['images trop tremblantes', 'vidéo de téléphone qui bouge', 'bords qui ondulent comme de la gélatine', 'rendre un plan à main levée utilisable'],
    },
    vaguePrompt: {
      en: 'Fix my shaky video.',
      fr: 'Corrige ma vidéo qui tremble.',
    },
    promptTemplate: {
      en: 'Stabilize at 15 percent smoothness, allow 5 percent crop; if the image warps, switch to position and rotation only.',
      fr: 'Stabilise à 15 pour cent de lissage, recadrage de 5 pour cent ; si l’image ondule, passe en position et rotation seulement.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0.3,1.8,0.6,-0.6], afterBezier: [0.45,0,0.55,1], durationMs: 1800 },
  },
  {
    id: 'frame-rate-24-30-60',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Frame Rate (24 vs 30 vs 60fps)',
    localTerm: { fr: 'Cadence d’images (24, 30 ou 60 i/s)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The number of images per second: 24 looks cinematic, 30 standard video, 60 very fluid.',
      fr: 'Le nombre d’images par seconde : 24 fait cinéma, 30 vidéo classique, 60 très fluide.',
    },
    whyItMatters: {
      en: 'It avoids mixed cadences that stutter after export.',
      fr: 'Ce mot évite les mélanges de cadences qui saccadent à l’export.',
    },
    symptoms: {
      en: ['video looks like a soap opera', 'motion stutters', 'which fps to export', 'game capture not smooth'],
      fr: ['on dirait une série télé à petit budget', 'mouvements saccadés', 'quelle cadence exporter', 'capture de jeu pas fluide'],
    },
    vaguePrompt: {
      en: 'Make it look more like a movie.',
      fr: 'Donne un rendu plus cinéma.',
    },
    promptTemplate: {
      en: 'Set the whole project to 24 fps, conform all clips to it, keep 60 fps sources only for slow motion at 40 percent.',
      fr: 'Passe tout le projet à 24 i/s, conforme tous les clips, et garde les sources à 60 i/s uniquement pour un ralenti à 40 pour cent.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it look more like a movie.', fr: 'Donne un rendu plus cinéma.' },
      precise: { en: 'One project frame rate of 24 fps, high-rate clips reserved for slow motion.', fr: 'Une seule cadence de 24 i/s, les clips rapides réservés au ralenti.' },
      outcome: { en: 'Consistent filmic motion without stutter.', fr: 'Un mouvement cinéma régulier sans saccade.' },
    },
  },
  {
    id: 'shutter-angle-180-rule',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Shutter Angle (180-Degree Rule)',
    localTerm: { fr: 'Angle d’obturation (règle des 180°)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Setting shutter speed to about twice the frame rate to get natural motion blur.',
      fr: 'Régler la vitesse d’obturation à environ le double de la cadence pour un flou de mouvement naturel.',
    },
    whyItMatters: {
      en: 'It explains choppy or smeary motion, separately from the 180-degree axis rule.',
      fr: 'Ce mot explique un mouvement haché ou baveux, à ne pas confondre avec la règle de l’axe à 180 degrés.',
    },
    symptoms: {
      en: ['motion looks choppy and sharp', 'everything smears', 'fast action feels unnatural', 'which shutter speed'],
      fr: ['mouvement haché et trop net', 'tout bave', 'action rapide peu naturelle', 'quelle vitesse d’obturation'],
    },
    vaguePrompt: {
      en: 'Make the movement look natural.',
      fr: 'Rends le mouvement naturel.',
    },
    promptTemplate: {
      en: 'Film at 24 fps with a 180-degree shutter (1/48s), using an ND filter in bright light; in renders, enable 180-degree motion blur.',
      fr: 'Filme à 24 i/s avec un obturateur à 180 degrés (1/48 s), filtre ND en plein soleil ; au rendu, active un flou de mouvement à 180 degrés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the movement look natural.', fr: 'Rends le mouvement naturel.' },
      precise: { en: '24 fps with 1/48s shutter, ND filter outdoors.', fr: '24 i/s avec 1/48 s, filtre ND en extérieur.' },
      outcome: { en: 'Motion blur matches what viewers expect from cinema.', fr: 'Le flou de mouvement correspond au rendu cinéma attendu.' },
    },
  },
  {
    id: 'log-vs-rec709',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Log vs Rec.709',
    localTerm: { fr: 'Log ou Rec.709' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Log is a flat capture profile that keeps highlight and shadow detail; Rec.709 is the normal display look.',
      fr: 'Le log est un profil plat qui conserve les détails des ombres et hautes lumières ; le Rec.709 est le rendu d’affichage normal.',
    },
    whyItMatters: {
      en: 'It tells the agent to convert footage before grading it.',
      fr: 'Ce mot indique à l’agent de convertir les images avant l’étalonnage.',
    },
    symptoms: {
      en: ['footage looks grey and washed out', 'apply the camera LUT', 'colors are dull from the camera', 'mixing phone and cinema clips'],
      fr: ['images grises et délavées', 'appliquer la LUT de la caméra', 'couleurs ternes en sortie de caméra', 'mélanger téléphone et caméra cinéma'],
    },
    vaguePrompt: {
      en: 'My video looks grey, fix it.',
      fr: 'Ma vidéo est grise, corrige.',
    },
    promptTemplate: {
      en: 'Convert the log clips to Rec.709 with the camera maker’s LUT first, then adjust exposure before it and style after.',
      fr: 'Convertis d’abord les clips log en Rec.709 avec la LUT du fabricant, puis règle l’exposition avant elle et le style après.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#6b7280', '#2563eb', '#f97316'],
      bgBefore: '#9a9a9a', fgBefore: '#5f5f5f', bgAfter: '#101418', fgAfter: '#f5f1e8',
      sample: { en: 'Same shot, converted', fr: 'Même plan, converti' },
    },
  },
  {
    id: 'teal-and-orange-split-toning',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Teal & Orange Split Toning',
    localTerm: { fr: 'Virage partiel bleu sarcelle et orange' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cooling shadows toward teal and warming highlights and skin toward orange.',
      fr: 'Refroidir les ombres vers le bleu sarcelle et réchauffer les hautes lumières et la peau vers l’orange.',
    },
    whyItMatters: {
      en: 'It names the blockbuster palette precisely, with a strength you can limit.',
      fr: 'Ce mot nomme précisément la palette des blockbusters, avec une intensité à doser.',
    },
    symptoms: {
      en: ['hollywood color look', 'skin does not stand out', 'cinematic blue shadows', 'colors feel random'],
      fr: ['look couleur hollywoodien', 'la peau ne ressort pas', 'ombres bleutées cinéma', 'couleurs sans cohérence'],
    },
    vaguePrompt: {
      en: 'Give it movie colors.',
      fr: 'Donne des couleurs de film.',
    },
    promptTemplate: {
      en: 'Split tone: teal in shadows, soft orange in highlights, 25 percent strength, keep skin natural.',
      fr: 'Virage partiel : sarcelle dans les ombres, orange doux dans les hautes lumières, intensité 25 pour cent, peau préservée.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0f766e', '#134e4a', '#fb923c'],
      bgBefore: '#4b5563', fgBefore: '#d1d5db', bgAfter: '#0f3d3e', fgAfter: '#fdba74',
      sample: { en: 'Night chase', fr: 'Poursuite de nuit' },
    },
  },
  {
    id: 's-curve-contrast',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'S-Curve Contrast',
    localTerm: { fr: 'Contraste en courbe en S' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A tone curve that darkens shadows and brightens highlights while protecting the extremes.',
      fr: 'Une courbe tonale qui assombrit les ombres et éclaircit les hautes lumières en protégeant les extrêmes.',
    },
    whyItMatters: {
      en: 'It adds punch in a controlled way instead of pushing a contrast slider.',
      fr: 'Ce mot donne du relief de façon maîtrisée, sans forcer le curseur de contraste.',
    },
    symptoms: {
      en: ['image looks flat', 'add depth without crushing', 'milky blacks', 'contrast slider looks harsh'],
      fr: ['image plate', 'ajouter du relief sans boucher les noirs', 'noirs laiteux', 'le curseur de contraste est brutal'],
    },
    vaguePrompt: {
      en: 'Add more contrast.',
      fr: 'Mets plus de contraste.',
    },
    promptTemplate: {
      en: 'Apply a gentle S-curve: lower the quarter tones by 8 percent, raise the three-quarter tones by 8 percent, keep blacks above 2 IRE.',
      fr: 'Applique une courbe en S douce : quarts tons abaissés de 8 pour cent, trois quarts relevés de 8 pour cent, noirs au-dessus de 2 IRE.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#111827', '#6b7280', '#f3f4f6'],
      bgBefore: '#5b5f66', fgBefore: '#b7bac0', bgAfter: '#14161a', fgAfter: '#f4f4f5',
      sample: { en: 'Depth and punch', fr: 'Relief et présence' },
    },
  },
  {
    id: 'lift-gamma-gain',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Lift / Gamma / Gain',
    localTerm: { fr: 'Ombres, médiums, hautes lumières (lift, gamma, gain)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Three grading controls that act mainly on shadows (lift), midtones (gamma) and highlights (gain).',
      fr: 'Trois réglages d’étalonnage qui agissent surtout sur les ombres (lift), les médiums (gamma) et les hautes lumières (gain).',
    },
    whyItMatters: {
      en: 'It targets one tonal zone instead of changing the whole picture.',
      fr: 'Ce mot vise une seule zone de luminosité au lieu de modifier toute l’image.',
    },
    symptoms: {
      en: ['shadows too blue', 'faces too dark but sky fine', 'fix only the highlights', 'color wheels in resolve'],
      fr: ['ombres trop bleues', 'visages sombres mais ciel correct', 'corriger seulement les hautes lumières', 'roues colorimétriques de Resolve'],
    },
    vaguePrompt: {
      en: 'Faces are too dark.',
      fr: 'Les visages sont trop sombres.',
    },
    promptTemplate: {
      en: 'Raise gamma slightly to brighten faces, keep lift neutral and lower gain by 5 percent to protect the sky.',
      fr: 'Remonte légèrement le gamma pour éclaircir les visages, garde le lift neutre et baisse le gain de 5 pour cent pour protéger le ciel.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0b0b0c', '#8a6f5c', '#e8eef5'],
      bgBefore: '#17181b', fgBefore: '#6f6a66', bgAfter: '#1b1c20', fgAfter: '#c9a892',
      sample: { en: 'Face in shade', fr: 'Visage à l’ombre' },
    },
  },
]
