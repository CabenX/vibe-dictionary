import type { TermEntry } from '../../types/dictionary.ts'

export const VIDEO_TERMS: TermEntry[] = [
  {
    id: 'j-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'J-Cut',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The sound of the next shot starts while the previous shot is still on screen.',
      fr: 'Le son du plan suivant commence alors que le plan précédent est encore à l’image.',
    },
    whyItMatters: {
      en: 'It gives the agent the exact order of the sound and picture cuts: sound first.',
      fr: 'Ce mot donne à l’agent l’ordre exact des coupes : le son d’abord, l’image ensuite.',
    },
    symptoms: {
      en: ['hear the next scene first', 'audio before picture', 'abrupt scene change', 'smoother transition', 'youtube editing'],
      fr: ['entendre la scène suivante avant de la voir', 'son avant image', 'transition trop brutale', 'enchaînement plus fluide', 'montage youtube'],
    },
    promptTemplate: {
      en: 'Use a J-cut: start the next scene’s audio 0.5s before switching the picture.',
      fr: 'Fais un J-cut : lance le son de la scène suivante 0,5 s avant de changer d’image.',
    },
    demoId: 'j-cut',
  },
  {
    id: 'l-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'L-Cut',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The picture moves to the next shot while the sound of the previous one keeps playing.',
      fr: 'L’image passe au plan suivant alors que le son du plan précédent continue.',
    },
    whyItMatters: {
      en: 'It keeps a sentence going while the viewer sees a reaction or an illustration.',
      fr: 'Ce mot fait continuer une phrase pendant qu’on voit une réaction ou une illustration.',
    },
    symptoms: {
      en: ['keep voice over the next shot', 'show reaction while someone talks', 'interview with b-roll', 'picture changes but speech continues', 'youtube video'],
      fr: ['garder la voix sur le plan suivant', 'montrer la réaction pendant qu’on parle', 'interview avec plans d’illustration', 'l’image change mais la phrase continue', 'vidéo youtube'],
    },
    promptTemplate: {
      en: 'Use an L-cut: switch to the B-roll footage 1s before the speaker finishes, and keep their voice running underneath.',
      fr: 'Fais un L-cut : passe aux images d’illustration 1 s avant la fin de la phrase et garde la voix par-dessous.',
    },
    demoId: 'l-cut',
  },
  {
    id: 'jump-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'Jump Cut',
    localTerm: { fr: 'Coupe sautée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A cut inside the same shot and angle that makes the subject jump slightly, removing pauses or mistakes.',
      fr: 'Une coupe dans un même plan et un même angle, où le sujet « saute » légèrement : on retire les pauses et les ratés.',
    },
    whyItMatters: {
      en: 'It asks for tight pacing that openly trims dead time from a talking head.',
      fr: 'Ce mot demande un rythme serré qui retire franchement les temps morts d’une prise face caméra.',
    },
    symptoms: {
      en: ['remove ums and pauses', 'video is too slow', 'youtuber fast editing', 'talking head is boring', 'cut the silences'],
      fr: ['enlever les euh et les pauses', 'vidéo trop lente', 'montage rythmé de youtubeur', 'face caméra ennuyeux', 'couper les blancs'],
    },
    promptTemplate: {
      en: 'Edit the talking head with jump cuts: remove every silence longer than 400ms and punch in by 10% on every other cut.',
      fr: 'Monte la prise face caméra en jump cuts : supprime tous les silences de plus de 400ms et zoome de 10 % une coupe sur deux.',
    },
    demoId: 'jump-cut',
  },
  {
    id: 'smash-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'Smash Cut',
    localTerm: { fr: 'Coupe choc' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An abrupt cut between two very different moments, such as total calm to loud chaos, to surprise or get a laugh.',
      fr: 'Une coupe brutale entre deux moments très opposés (calme total puis vacarme), pour surprendre ou faire rire.',
    },
    whyItMatters: {
      en: 'It asks for deliberate contrast in picture and sound, with no transition softening it.',
      fr: 'Ce mot demande un contraste voulu à l’image et au son, sans aucune transition pour l’adoucir.',
    },
    symptoms: {
      en: ['comedy cut', 'sudden change for surprise', 'calm then chaos', 'punchline editing', 'wake up from a dream'],
      fr: ['coupe comique', 'changement soudain pour surprendre', 'calme puis chaos', 'chute d’une blague au montage', 'réveil en sursaut'],
    },
    promptTemplate: {
      en: 'Smash cut from the quiet line "nothing can go wrong" straight to the loud error scene, with no fade and a hard audio jump.',
      fr: 'Fais un smash cut de la phrase calme « rien ne peut mal tourner » directement à la scène d’erreur bruyante, sans fondu et avec un saut sonore net.',
    },
    demoId: 'smash-cut',
  },
  {
    id: 'whip-pan',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Whip Pan',
    localTerm: { fr: 'Panoramique filé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera swings sideways so fast that the image smears, often hiding a cut to the next shot.',
      fr: 'La caméra pivote si vite sur le côté que l’image se brouille, ce qui masque souvent la coupe vers le plan suivant.',
    },
    whyItMatters: {
      en: 'It describes an energetic transition with a direction, blur and very short duration.',
      fr: 'Ce mot décrit une transition énergique avec un sens, un flou et une durée très courte.',
    },
    symptoms: {
      en: ['swoosh transition', 'fast camera swipe', 'blurry slide between shots', 'energetic TikTok transition', 'travel video'],
      fr: ['transition swoosh', 'caméra qui balaie très vite', 'glissement flou entre deux plans', 'transition dynamique TikTok', 'vidéo de voyage'],
    },
    promptTemplate: {
      en: 'Add a left-to-right whip pan transition lasting 8 frames at 30 fps, with horizontal motion blur, the cut hidden at the midpoint and a whoosh sound.',
      fr: 'Ajoute une transition en whip pan de gauche à droite sur 8 images à 30 i/s, avec flou de mouvement horizontal, la coupe cachée au milieu et un son de souffle.',
    },
    demoId: 'whip-pan',
  },
  {
    id: 'ken-burns',
    domain: 'video',
    subCategory: { en: 'Still image motion', fr: 'Animation d’images fixes' },
    term: 'Ken Burns Effect',
    localTerm: { fr: 'Effet Ken Burns' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A slow zoom and pan across a still photo that makes it feel alive.',
      fr: 'Un zoom et un déplacement lents sur une photo fixe, qui lui donnent vie.',
    },
    whyItMatters: {
      en: 'It asks for slow movement on stills, with a start and end framing.',
      fr: 'Ce mot demande un mouvement lent sur des images fixes, avec un cadrage de départ et un d’arrivée.',
    },
    symptoms: {
      en: ['animate a photo', 'slow zoom on a picture', 'slideshow feels static', 'documentary photo motion', 'youtube documentary'],
      fr: ['animer une photo', 'zoom lent sur une image', 'diaporama figé', 'photo de documentaire qui bouge', 'documentaire youtube'],
    },
    promptTemplate: {
      en: 'Apply a Ken Burns effect to each photo: zoom from 100% to 112% over 5s, drifting toward the subject’s face with ease-in-out.',
      fr: 'Applique un effet Ken Burns à chaque photo : zoom de 100 % à 112 % sur 5 s, en glissant vers le visage du sujet avec une courbe ease-in-out.',
    },
    demoId: 'ken-burns',
  },
  {
    id: 'easing-curves',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Animation graphique' },
    term: 'Easing Curves',
    localTerm: { fr: 'Courbes d’accélération' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The way a movement speeds up and slows down, instead of moving at a constant robotic speed.',
      fr: 'La façon dont un mouvement accélère et ralentit, au lieu d’avancer à vitesse constante comme un robot.',
    },
    whyItMatters: {
      en: 'It lets you name the feel of a motion with an exact curve.',
      fr: 'Ce mot permet de définir la sensation d’un mouvement avec une courbe précise.',
    },
    symptoms: {
      en: ['animation feels robotic', 'movement is stiff', 'text stops too suddenly', 'make it smooth', 'motion design'],
      fr: ['animation molle ou robotique', 'mouvement raide', 'texte qui s’arrête d’un coup', 'rendre l’animation fluide', 'motion design'],
    },
    promptTemplate: {
      en: 'Replace linear motion with an ease-out curve, cubic-bezier(0.16, 1, 0.3, 1), over 600ms for entrances, and ease-in over 300ms for exits.',
      fr: 'Remplace le mouvement linéaire par une courbe ease-out, cubic-bezier(0.16, 1, 0.3, 1), sur 600ms pour les entrées, et ease-in sur 300ms pour les sorties.',
    },
    demoId: 'easing-curves',
    references: [{
      label: { en: 'CSS easing functions', fr: 'Les fonctions d’accélération CSS' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function',
      source: 'MDN',
    }],
  },
  {
    id: 'match-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'Match Cut',
    localTerm: { fr: 'Raccord par analogie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A cut linking two shots through a similar shape, position or movement, so one seems to turn into the other.',
      fr: 'Une coupe qui relie deux plans par une forme, une position ou un geste similaire : l’un semble se transformer en l’autre.',
    },
    whyItMatters: {
      en: 'It asks for two shots aligned on a shared element rather than a decorative transition.',
      fr: 'Ce mot demande deux plans alignés sur un élément commun, plutôt qu’une transition décorative.',
    },
    symptoms: {
      en: ['one object turns into another', 'clever transition', 'same shape in next shot', 'before and after transition', 'film editing'],
      fr: ['un objet devient un autre', 'transition astucieuse', 'même forme au plan suivant', 'transition avant après', 'montage de film'],
    },
    promptTemplate: {
      en: 'Create a match cut from the round coffee cup seen from above to the globe, with the same size and screen position on the cut frame.',
      fr: 'Crée un match cut de la tasse de café vue du dessus vers le globe terrestre, avec la même taille et la même position à l’image au moment de la coupe.',
    },
    demoId: 'match-cut',
  },
  {
    id: 'aspect-ratio-letterbox',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Aspect Ratio and Letterbox',
    localTerm: { fr: 'Format d’image et bandes noires' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The aspect ratio is the shape of the frame (16:9, 9:16). Letterboxing adds black bars to fit a different shape without cropping.',
      fr: 'Le format d’image est la forme du cadre (16:9, 9:16). Le letterbox ajoute des bandes noires pour y loger une autre forme sans rogner.',
    },
    whyItMatters: {
      en: 'It states the output shape and whether to crop or to keep the whole picture with bars.',
      fr: 'Ce mot indique la forme de sortie et s’il faut rogner ou garder toute l’image avec des bandes.',
    },
    symptoms: {
      en: ['black bars on the video', 'vertical video for TikTok', 'cinema look', 'heads cut off', 'youtube shorts'],
      fr: ['bandes noires sur la vidéo', 'vidéo verticale pour TikTok', 'look cinéma', 'têtes coupées', 'youtube shorts'],
    },
    promptTemplate: {
      en: 'Export in 9:16 at 1080x1920, reframing on the speaker; for a cinema look on the 16:9 version, add 2.39:1 letterbox bars.',
      fr: 'Exporte en 9:16 à 1080x1920 en recadrant sur la personne qui parle ; pour la version 16:9 façon cinéma, ajoute des bandes letterbox au format 2.39:1.',
    },
    demoId: 'aspect-ratio-letterbox',
    references: [{
      label: { en: 'CSS aspect-ratio', fr: 'La propriété CSS aspect-ratio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio',
      source: 'MDN',
    }],
  },
  {
    id: 'rule-of-thirds',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Rule of Thirds',
    localTerm: { fr: 'Règle des tiers' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Split the frame into a 3x3 grid and place the subject on a line or an intersection instead of dead center.',
      fr: 'On découpe l’image en une grille de 3x3 et on place le sujet sur une ligne ou une intersection plutôt qu’en plein centre.',
    },
    whyItMatters: {
      en: 'It gives a clear composition rule for reframing and placing text.',
      fr: 'Ce mot donne une règle de composition claire pour recadrer et placer le texte.',
    },
    symptoms: {
      en: ['framing looks amateur', 'subject always in the middle', 'where to place the face', 'better composition', 'youtube thumbnail'],
      fr: ['cadrage amateur', 'sujet toujours au milieu', 'où placer le visage', 'meilleure composition', 'miniature youtube'],
    },
    promptTemplate: {
      en: 'Reframe the shot using the rule of thirds: eyes on the upper third line, the speaker on the left vertical line, and text in the empty right side.',
      fr: 'Recadre le plan selon la règle des tiers : les yeux sur la ligne du tiers supérieur, la personne sur la ligne verticale de gauche, le texte dans l’espace libre à droite.',
    },
    demoId: 'rule-of-thirds',
  },
  {
    id: 'color-grading-lut',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Color Grading (LUT)',
    localTerm: { fr: 'Étalonnage (avec LUT)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Adjusting colors to give footage a mood. A LUT is a preset table that converts colors into a given look in one step.',
      fr: 'On ajuste les couleurs pour donner une ambiance. Une LUT est une table préréglée qui convertit les couleurs vers un rendu donné en une étape.',
    },
    whyItMatters: {
      en: 'It separates the creative look from the basic correction of exposure and white balance.',
      fr: 'Ce mot distingue l’ambiance voulue de la simple correction de l’exposition et des blancs.',
    },
    symptoms: {
      en: ['colors look flat', 'cinematic teal and orange', 'shots do not match', 'add a movie mood', 'video filter'],
      fr: ['couleurs ternes', 'rendu cinéma bleu et orange', 'plans de couleurs différentes', 'ambiance de film', 'filtre vidéo'],
    },
    promptTemplate: {
      en: 'First correct exposure and white balance so the shots match, then apply a warm cinematic LUT at 60% strength while keeping skin tones natural.',
      fr: 'Corrige d’abord l’exposition et la balance des blancs pour raccorder les plans, puis applique une LUT cinéma chaude à 60 % en gardant des tons de peau naturels.',
    },
    demoId: 'color-grading-lut',
    references: [{
      label: { en: 'FFmpeg filters (lut3d)', fr: 'Filtres FFmpeg, dont lut3d (en anglais)' },
      url: 'https://ffmpeg.org/ffmpeg-filters.html',
      source: 'FFmpeg',
    }],
  },
  {
    id: 'rack-focus',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Rack Focus',
    localTerm: { fr: 'Bascule de point' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'During one shot, sharpness shifts from a subject in front to one behind, or the other way round, to move the viewer’s eye.',
      fr: 'Dans un même plan, la netteté passe d’un sujet au premier plan à un autre derrière, ou l’inverse, pour déplacer le regard.',
    },
    whyItMatters: {
      en: 'It guides attention without cutting and says what starts and ends in focus.',
      fr: 'Ce mot guide l’attention sans couper et précise ce qui est net au début puis à la fin.',
    },
    symptoms: {
      en: ['focus changes from front to back', 'background becomes sharp', 'blur the foreground then reveal', 'cinematic focus', 'product video'],
      fr: ['la mise au point passe de devant à derrière', 'l’arrière-plan devient net', 'flouter devant puis révéler', 'mise au point cinéma', 'vidéo produit'],
    },
    promptTemplate: {
      en: 'Rack focus from the phone in the foreground to the face behind it over 800ms, blurring whatever is out of focus.',
      fr: 'Fais une bascule de point du téléphone au premier plan vers le visage derrière en 800ms, en floutant ce qui n’est pas visé.',
    },
    demoId: 'rack-focus',
  },
  {
    id: 'motion-blur',
    domain: 'video',
    subCategory: { en: 'Motion design', fr: 'Animation graphique' },
    term: 'Motion Blur',
    localTerm: { fr: 'Flou de mouvement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A streak along the direction of movement, like a real camera records, that makes fast motion look fluid.',
      fr: 'Une traînée dans le sens du mouvement, comme sur une vraie caméra, qui rend les déplacements rapides fluides.',
    },
    whyItMatters: {
      en: 'It fixes choppy-looking fast animations without raising the frame rate.',
      fr: 'Ce mot corrige les animations rapides saccadées sans augmenter la cadence d’images.',
    },
    symptoms: {
      en: ['fast movement looks choppy', 'strobing animation', 'speed streaks', 'animation looks fake', 'motion design'],
      fr: ['mouvement rapide saccadé', 'animation qui clignote', 'traînées de vitesse', 'animation qui fait faux', 'motion design'],
    },
    promptTemplate: {
      en: 'Add motion blur to fast-moving elements, equivalent to a 180 degree shutter at 30 fps, and keep still text perfectly sharp.',
      fr: 'Ajoute du motion blur aux éléments rapides, équivalent à un obturateur à 180 degrés à 30 i/s, et garde le texte immobile parfaitement net.',
    },
    demoId: 'motion-blur',
  },
  {
    id: 'lower-third',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Lower Third',
    localTerm: { fr: 'Bandeau de nom (synthé)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A text banner in the bottom part of the screen that gives a speaker’s name, role or a key fact.',
      fr: 'Un bandeau de texte en bas de l’écran qui donne le nom d’une personne, son rôle ou une information clé.',
    },
    whyItMatters: {
      en: 'It names a standard overlay with its position, content and timing.',
      fr: 'Ce mot désigne un habillage standard avec sa position, son contenu et sa durée.',
    },
    symptoms: {
      en: ['name banner under the speaker', 'who is talking', 'TV style caption', 'text at the bottom', 'interview video'],
      fr: ['bandeau avec le nom', 'qui est en train de parler', 'légende façon télé', 'texte en bas de l’écran', 'vidéo d’interview'],
    },
    promptTemplate: {
      en: 'Add a lower third with name and role, sliding in over 300ms at the speaker’s first appearance, on screen for 4s, inside the title safe area.',
      fr: 'Ajoute un lower third avec le nom et le rôle, qui glisse en 300ms à la première apparition, reste 4 s et respecte les marges de sécurité.',
    },
    demoId: 'lower-third',
  },
  {
    id: 'speed-ramp',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Speed Ramp',
    localTerm: { fr: 'Variation de vitesse progressive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Playback speed changes smoothly inside one shot, for example fast, then slow motion at the key instant, then fast again.',
      fr: 'La vitesse de lecture change progressivement dans un même plan : rapide, puis ralenti à l’instant fort, puis rapide à nouveau.',
    },
    whyItMatters: {
      en: 'It specifies gradual speed changes and the exact moment to slow down.',
      fr: 'Ce mot précise des changements de vitesse progressifs et l’instant exact où ralentir.',
    },
    symptoms: {
      en: ['fast then slow motion', 'slow down on the jump', 'sports edit effect', 'highlight the action', 'gaming montage'],
      fr: ['accéléré puis ralenti', 'ralentir au moment du saut', 'effet montage sportif', 'mettre en valeur l’action', 'montage de jeu vidéo'],
    },
    promptTemplate: {
      en: 'Speed ramp the skate clip: 200% on the approach, ease to 25% at the peak of the jump, then back to 100%, with 200ms transitions.',
      fr: 'Fais un speed ramp sur le plan de skate : 200 % à l’élan, descente douce à 25 % au sommet du saut, puis retour à 100 %, avec des transitions de 200ms.',
    },
    demoId: 'speed-ramp',
  },
]
