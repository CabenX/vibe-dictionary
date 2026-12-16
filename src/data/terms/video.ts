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
    media: {
      kind: 'link', creator: 'Unity', url: 'https://docs.unity3d.com/2021.1/Documentation/Manual/BestPracticeMakingBelievableVisuals8.html',
      caption: {
        en: 'See the streak left by a running character in Unity’s 180° shutter example.',
        fr: 'Observe la traînée d’un personnage en pleine course dans l’exemple Unity à 180° d’obturation.',
      },
    },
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
  {
    id: 'dolly-zoom-vertigo',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Dolly Zoom (Vertigo Effect)',
    localTerm: { fr: 'Travelling compensé (effet Vertigo)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera moves toward or away from the subject while zooming the opposite way: the subject keeps its size and the background warps.',
      fr: 'La caméra avance ou recule pendant que le zoom fait l’inverse : le sujet garde sa taille et le décor se déforme.',
    },
    whyItMatters: {
      en: 'It names a precise optical effect that expresses sudden unease or realization.',
      fr: 'Ce mot nomme un effet optique précis qui exprime un malaise ou une prise de conscience soudaine.',
    },
    symptoms: {
      en: ['background stretches behind face', 'vertigo feeling', 'world warps around character', 'shock realization', 'Hitchcock effect'],
      fr: ['le fond s’étire derrière le visage', 'sensation de vertige', 'le décor se déforme autour du personnage', 'moment de choc', 'effet Hitchcock'],
    },
    vaguePrompt: { en: 'Make the shot feel dizzy.', fr: 'Fais un plan qui donne le vertige.' },
    promptTemplate: {
      en: 'Dolly zoom on the character over 3s: camera dollies in while the lens zooms out, face stays the same size, background stretches away.',
      fr: 'Fais un travelling compensé sur le personnage en 3 s : la caméra avance pendant que l’objectif dézoome, le visage garde sa taille, le fond s’éloigne.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the shot feel dizzy.', fr: 'Fais un plan qui donne le vertige.' },
      precise: {
        en: 'Dolly zoom on the character over 3s: camera dollies in while the lens zooms out, face stays the same size, background stretches away.',
        fr: 'Fais un travelling compensé sur le personnage en 3 s : la caméra avance pendant que l’objectif dézoome, le visage garde sa taille, le fond s’éloigne.',
      },
      outcome: {
        en: 'The warp is described by two opposite moves and a stable subject.',
        fr: 'La déformation est décrite par deux mouvements opposés et un sujet stable.',
      },
    },
  },
  {
    id: 'tracking-shot',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Tracking Shot',
    localTerm: { fr: 'Plan en travelling (suivi)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera physically moves along with a subject, following it as it walks, runs or drives.',
      fr: 'La caméra se déplace réellement avec le sujet et le suit quand il marche, court ou roule.',
    },
    whyItMatters: {
      en: 'It asks for the camera itself to move, not for a zoom.',
      fr: 'Ce mot demande que la caméra bouge elle-même, sans zoom.',
    },
    symptoms: {
      en: ['camera follows the person', 'walking beside someone', 'car chase view', 'long continuous follow', 'immersive movement'],
      fr: ['la caméra suit la personne', 'marcher à côté de quelqu’un', 'vue de poursuite', 'suivi en continu', 'mouvement immersif'],
    },
    vaguePrompt: { en: 'Follow the person with the camera.', fr: 'Suis la personne avec la caméra.' },
    promptTemplate: {
      en: 'Lateral tracking shot at walking speed, subject kept in the left third, smooth gimbal motion, background sliding in parallax.',
      fr: 'Travelling latéral à vitesse de marche, sujet maintenu dans le tiers gauche, mouvement stabilisé, fond qui défile en parallaxe.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.6, 0, 0.9, 0.4],
      afterBezier: [0.3, 0.1, 0.7, 0.9],
      durationMs: 2400,
    },
  },
  {
    id: 'crane-jib-shot',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Crane / Jib Shot',
    localTerm: { fr: 'Plan à la grue' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera rises, drops or sweeps on a long arm, often to reveal the scale of a place.',
      fr: 'La caméra monte, descend ou balaie au bout d’un long bras, souvent pour révéler l’ampleur d’un lieu.',
    },
    whyItMatters: {
      en: 'It states a vertical move and what it should reveal.',
      fr: 'Ce mot précise un mouvement vertical et ce qu’il doit révéler.',
    },
    symptoms: {
      en: ['rise above the crowd', 'reveal the city from above', 'end shot going up', 'sweeping opening', 'camera lifts off'],
      fr: ['s’élever au-dessus de la foule', 'révéler la ville d’en haut', 'plan de fin qui monte', 'ouverture ample', 'la caméra décolle'],
    },
    vaguePrompt: { en: 'Show the whole place from higher up.', fr: 'Montre tout le lieu de plus haut.' },
    promptTemplate: {
      en: 'Crane shot starting at shoulder height behind the hero, rising 8 m over 5s while tilting down to reveal the whole square.',
      fr: 'Plan à la grue qui part à hauteur d’épaule derrière le héros, monte de 8 m en 5 s en plongeant pour révéler toute la place.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.45, 0, 0.2, 1],
      durationMs: 2400,
    },
  },
  {
    id: 'pov-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'POV Shot',
    localTerm: { fr: 'Plan subjectif (POV)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera shows exactly what a character sees, as if the viewer were them.',
      fr: 'La caméra montre exactement ce que voit un personnage, comme si le spectateur était à sa place.',
    },
    whyItMatters: {
      en: 'It fixes the point of view and often shows the hands.',
      fr: 'Ce mot fixe le point de vue et montre souvent les mains.',
    },
    symptoms: {
      en: ['as if I were there', 'first person view', 'see through their eyes', 'unboxing from my view', 'immersive tutorial'],
      fr: ['comme si j’y étais', 'vue à la première personne', 'voir par ses yeux', 'déballage vu par moi', 'tutoriel immersif'],
    },
    vaguePrompt: { en: 'Show it from my point of view.', fr: 'Montre ça de mon point de vue.' },
    promptTemplate: {
      en: 'POV shot at eye level: two hands open the box on a wooden desk, slight natural head movement, no face visible.',
      fr: 'Plan subjectif à hauteur des yeux : deux mains ouvrent la boîte sur un bureau en bois, léger mouvement de tête naturel, aucun visage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show it from my point of view.', fr: 'Montre ça de mon point de vue.' },
      precise: {
        en: 'POV shot at eye level: two hands open the box on a wooden desk, slight natural head movement, no face visible.',
        fr: 'Plan subjectif à hauteur des yeux : deux mains ouvrent la boîte sur un bureau en bois, léger mouvement de tête naturel, aucun visage.',
      },
      outcome: {
        en: 'The viewer’s position and visible elements are explicit.',
        fr: 'La position du spectateur et ce qu’il voit sont explicites.',
      },
    },
  },
  {
    id: 'two-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Two-Shot',
    localTerm: { fr: 'Plan à deux' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A frame holding two people together, showing their relationship in a single image.',
      fr: 'Un cadre qui réunit deux personnes et montre leur relation en une seule image.',
    },
    whyItMatters: {
      en: 'It keeps both people visible instead of cutting between them.',
      fr: 'Ce mot garde les deux personnes visibles au lieu d’alterner entre elles.',
    },
    symptoms: {
      en: ['both people in frame', 'podcast hosts side by side', 'couple shot', 'interview with two guests', 'show their relationship'],
      fr: ['les deux dans le cadre', 'deux animateurs côte à côte', 'plan de couple', 'interview à deux invités', 'montrer leur lien'],
    },
    vaguePrompt: { en: 'Show both people.', fr: 'Montre les deux personnes.' },
    promptTemplate: {
      en: 'Medium two-shot, both seated at the same eye height, one on each vertical third, with a small gap between them.',
      fr: 'Plan moyen à deux, assis à la même hauteur de regard, chacun sur une ligne de tiers, avec un petit espace entre eux.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'flex-start', alignItems: 'flex-end' },
      afterStyle: { justifyContent: 'space-evenly', alignItems: 'center' },
      itemCount: 2,
    },
  },
  {
    id: 'shallow-depth-of-field',
    domain: 'video',
    subCategory: { en: 'Focus and lens', fr: 'Mise au point et optique' },
    term: 'Shallow Depth of Field',
    localTerm: { fr: 'Faible profondeur de champ' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Only a thin slice of the image is sharp, so the subject stands out against a soft, blurred background.',
      fr: 'Seule une fine tranche de l’image est nette : le sujet se détache sur un fond doux et flou.',
    },
    whyItMatters: {
      en: 'It asks for separation through optics, not through a blur filter on everything.',
      fr: 'Ce mot demande un détachement optique, pas un filtre flou posé sur tout.',
    },
    symptoms: {
      en: ['blurry background', 'portrait mode look', 'background distracts', 'bokeh lights', 'cinematic face'],
      fr: ['arrière-plan flou', 'effet mode portrait', 'le fond distrait', 'lumières en bokeh', 'visage façon cinéma'],
    },
    vaguePrompt: { en: 'Make the background blurry.', fr: 'Floute le fond.' },
    promptTemplate: {
      en: '85mm lens at f/1.8, focus on the near eye, background melting into soft round bokeh, hair edges kept clean.',
      fr: 'Objectif 85 mm à f/1.8, netteté sur l’œil le plus proche, fond fondu en bokeh rond et doux, contour des cheveux propre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the background blurry.', fr: 'Floute le fond.' },
      precise: {
        en: '85mm lens at f/1.8, focus on the near eye, background melting into soft round bokeh, hair edges kept clean.',
        fr: 'Objectif 85 mm à f/1.8, netteté sur l’œil le plus proche, fond fondu en bokeh rond et doux, contour des cheveux propre.',
      },
      outcome: {
        en: 'Lens, aperture and focus point define the blur.',
        fr: 'Objectif, ouverture et point de netteté définissent le flou.',
      },
    },
  },
  {
    id: 'deep-focus',
    domain: 'video',
    subCategory: { en: 'Focus and lens', fr: 'Mise au point et optique' },
    term: 'Deep Focus',
    localTerm: { fr: 'Grande profondeur de champ' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Foreground, middle ground and background are all sharp at once.',
      fr: 'Premier plan, plan moyen et arrière-plan sont nets en même temps.',
    },
    whyItMatters: {
      en: 'It lets several actions be read in one image.',
      fr: 'Ce mot permet de lire plusieurs actions dans la même image.',
    },
    symptoms: {
      en: ['everything must be sharp', 'background is blurry by mistake', 'several things happening', 'landscape clarity', 'architecture shot'],
      fr: ['tout doit être net', 'le fond est flou par erreur', 'plusieurs actions à la fois', 'paysage détaillé', 'plan d’architecture'],
    },
    vaguePrompt: { en: 'Keep everything clear.', fr: 'Garde tout net.' },
    promptTemplate: {
      en: 'Deep focus with a 24mm lens at f/8: the letter in the foreground, the man at the table and the child outside all sharp.',
      fr: 'Grande profondeur de champ avec un 24 mm à f/8 : la lettre au premier plan, l’homme à table et l’enfant dehors, tous nets.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep everything clear.', fr: 'Garde tout net.' },
      precise: {
        en: 'Deep focus with a 24mm lens at f/8: the letter in the foreground, the man at the table and the child outside all sharp.',
        fr: 'Grande profondeur de champ avec un 24 mm à f/8 : la lettre au premier plan, l’homme à table et l’enfant dehors, tous nets.',
      },
      outcome: {
        en: 'Each depth layer that must stay readable is named.',
        fr: 'Chaque plan qui doit rester lisible est nommé.',
      },
    },
  },
  {
    id: 'dutch-angle',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Dutch Angle (Canted)',
    localTerm: { fr: 'Plan débullé (angle hollandais)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera is deliberately tilted so the horizon is slanted, creating unease or energy.',
      fr: 'La caméra est volontairement penchée : l’horizon est incliné, ce qui crée un malaise ou de l’énergie.',
    },
    whyItMatters: {
      en: 'It makes the tilt intentional and gives it an angle.',
      fr: 'Ce mot rend l’inclinaison voulue et lui donne un angle.',
    },
    symptoms: {
      en: ['tilted camera', 'something feels wrong', 'villain shot', 'crooked horizon on purpose', 'off balance'],
      fr: ['caméra penchée', 'quelque chose cloche', 'plan du méchant', 'horizon de travers exprès', 'sensation de déséquilibre'],
    },
    vaguePrompt: { en: 'Make the shot feel uneasy.', fr: 'Rends le plan inquiétant.' },
    promptTemplate: {
      en: 'Dutch angle of 15 degrees to the right, low camera position, on the antagonist, held for 3s.',
      fr: 'Angle débullé de 15 degrés vers la droite, caméra basse, sur l’antagoniste, tenu 3 s.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { transform: 'rotate(0deg)' },
      afterStyle: { transform: 'rotate(-12deg)' },
      itemCount: 4,
    },
  },
  {
    id: 'b-roll',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'B-Roll',
    localTerm: { fr: 'Plans d’illustration (B-roll)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Supporting footage laid over the main speech to show what is being talked about or to hide cuts.',
      fr: 'Des images d’appoint posées sur le propos principal pour montrer ce dont on parle ou masquer les coupes.',
    },
    whyItMatters: {
      en: 'It asks for illustrations while the main voice keeps going.',
      fr: 'Ce mot demande des illustrations pendant que la voix principale continue.',
    },
    symptoms: {
      en: ['talking head is boring', 'show what I describe', 'hide the jump cuts', 'add footage over voice', 'youtube video feels static'],
      fr: ['face caméra ennuyeux', 'montrer ce que je décris', 'cacher les coupes', 'mettre des images sur la voix', 'vidéo youtube figée'],
    },
    vaguePrompt: { en: 'Add some images while I talk.', fr: 'Mets des images pendant que je parle.' },
    promptTemplate: {
      en: 'Insert 2 to 4s B-roll clips matching each sentence (hands typing, app screen, city street), voice uninterrupted.',
      fr: 'Insère des plans d’illustration de 2 à 4 s liés à chaque phrase (mains sur un clavier, écran de l’appli, rue), sans couper la voix.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add some images while I talk.', fr: 'Mets des images pendant que je parle.' },
      precise: {
        en: 'Insert 2 to 4s B-roll clips matching each sentence (hands typing, app screen, city street), voice uninterrupted.',
        fr: 'Insère des plans d’illustration de 2 à 4 s liés à chaque phrase (mains sur un clavier, écran de l’appli, rue), sans couper la voix.',
      },
      outcome: {
        en: 'Duration and subject of the cutaways are tied to the script.',
        fr: 'La durée et le sujet des illustrations suivent le script.',
      },
    },
  },
  {
    id: 'a-roll',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'A-Roll',
    localTerm: { fr: 'Images principales (A-roll)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The primary footage that carries the story, usually the interview or the person speaking to camera.',
      fr: 'Les images principales qui portent le récit, souvent l’interview ou la personne face caméra.',
    },
    whyItMatters: {
      en: 'It identifies the backbone that B-roll must never replace for long.',
      fr: 'Ce mot désigne la colonne vertébrale que les illustrations ne doivent pas remplacer trop longtemps.',
    },
    symptoms: {
      en: ['main talking footage', 'which clip is the base', 'edit around my speech', 'interview track', 'structure the video'],
      fr: ['la prise principale', 'quel clip sert de base', 'monter autour de ma parole', 'piste d’interview', 'structurer la vidéo'],
    },
    vaguePrompt: {
      en: 'Edit my video using the important part.',
      fr: 'Monte ma vidéo avec la partie importante.',
    },
    promptTemplate: {
      en: 'Build the edit on the A-roll first: cut the interview to a tight 90s story, then return to the speaker’s face at each key claim.',
      fr: 'Construis d’abord le montage sur l’A-roll : réduis l’interview à un récit serré de 90 s, puis reviens au visage à chaque affirmation clé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Edit my video using the important part.',
        fr: 'Monte ma vidéo avec la partie importante.',
      },
      precise: {
        en: 'Build the edit on the A-roll first: cut the interview to a tight 90s story, then return to the speaker’s face at each key claim.',
        fr: 'Construis d’abord le montage sur l’A-roll : réduis l’interview à un récit serré de 90 s, puis reviens au visage à chaque affirmation clé.',
      },
      outcome: {
        en: 'The spoken story is settled before decoration.',
        fr: 'Le récit parlé est fixé avant l’habillage.',
      },
    },
  },
  {
    id: 'hard-cut',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'Hard Cut',
    localTerm: { fr: 'Coupe franche' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An instant switch from one shot to another, with no transition effect.',
      fr: 'Un passage instantané d’un plan à un autre, sans aucun effet.',
    },
    whyItMatters: {
      en: 'It rules out fades and animated transitions.',
      fr: 'Ce mot exclut les fondus et les transitions animées.',
    },
    symptoms: {
      en: ['no fancy transitions', 'simple clean cut', 'transitions look cheap', 'change instantly', 'cut on the beat'],
      fr: ['pas de transitions compliquées', 'coupe simple et nette', 'transitions qui font amateur', 'changer d’un coup', 'couper sur le temps'],
    },
    vaguePrompt: { en: 'Do not use weird transitions.', fr: 'Pas de transitions bizarres.' },
    promptTemplate: {
      en: 'Use only hard cuts, placed on the movement or on the music beat, with no dissolve, wipe or zoom.',
      fr: 'N’utilise que des coupes franches, placées sur le geste ou sur le temps fort, sans fondu, volet ni zoom.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [1, 0, 1, 0],
      durationMs: 900,
    },
  },
  {
    id: 'cross-dissolve',
    domain: 'video',
    subCategory: { en: 'Editing transitions', fr: 'Raccords de montage' },
    term: 'Cross Dissolve',
    localTerm: { fr: 'Fondu enchaîné' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One image gradually fades into the next, the two overlapping for a moment.',
      fr: 'Une image se fond progressivement dans la suivante, les deux se superposant un instant.',
    },
    whyItMatters: {
      en: 'It suggests passing time or a gentle link, with a chosen duration.',
      fr: 'Ce mot évoque le temps qui passe ou un lien doux, avec une durée choisie.',
    },
    symptoms: {
      en: ['soft transition', 'images melt into each other', 'memory effect', 'time passes', 'wedding slideshow'],
      fr: ['transition douce', 'les images se mélangent', 'effet souvenir', 'le temps passe', 'diaporama de mariage'],
    },
    vaguePrompt: {
      en: 'Make a soft change between pictures.',
      fr: 'Fais un changement doux entre les images.',
    },
    promptTemplate: {
      en: 'Cross dissolve of 20 frames between the morning and evening shots of the same window, matched framing.',
      fr: 'Fondu enchaîné de 20 images entre la même fenêtre le matin et le soir, avec un cadrage identique.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [1, 0, 1, 0],
      afterBezier: [0.42, 0, 0.58, 1],
      durationMs: 1600,
    },
  },
  {
    id: 'cutaway',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Cutaway',
    localTerm: { fr: 'Plan de coupe' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A brief shot of something else (hands, a clock, a reaction) before returning to the main action.',
      fr: 'Un plan bref sur autre chose (mains, horloge, réaction) avant de revenir à l’action principale.',
    },
    whyItMatters: {
      en: 'It hides a splice or adds information without leaving the scene.',
      fr: 'Ce mot masque un raccord ou ajoute une information sans quitter la scène.',
    },
    symptoms: {
      en: ['hide an edit in the interview', 'show a reaction', 'close look at hands', 'cover a mistake', 'detail insert'],
      fr: ['cacher une coupe dans l’interview', 'montrer une réaction', 'gros plan sur les mains', 'couvrir un raté', 'insérer un détail'],
    },
    vaguePrompt: { en: 'Hide the cut in the interview.', fr: 'Cache la coupe dans l’interview.' },
    promptTemplate: {
      en: 'At 00:42, add a 2s cutaway of the guest’s hands on the notebook to cover the removed sentence, then return to the same angle.',
      fr: 'À 00:42, ajoute un plan de coupe de 2 s sur les mains de l’invité posées sur son carnet pour couvrir la phrase retirée, puis reviens au même axe.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Hide the cut in the interview.', fr: 'Cache la coupe dans l’interview.' },
      precise: {
        en: 'At 00:42, add a 2s cutaway of the guest’s hands on the notebook to cover the removed sentence, then return to the same angle.',
        fr: 'À 00:42, ajoute un plan de coupe de 2 s sur les mains de l’invité posées sur son carnet pour couvrir la phrase retirée, puis reviens au même axe.',
      },
      outcome: {
        en: 'The insert has a time, a subject and a purpose.',
        fr: 'L’insert a un horodatage, un sujet et un rôle.',
      },
    },
  },
  {
    id: 'montage-sequence',
    domain: 'video',
    subCategory: { en: 'Editing language', fr: 'Langage du montage' },
    term: 'Montage',
    localTerm: { fr: 'Séquence montage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A series of short shots set to music that compresses time or shows progress.',
      fr: 'Une suite de plans courts sur une musique qui condense le temps ou montre une progression.',
    },
    whyItMatters: {
      en: 'It asks for many brief moments rather than one continuous scene.',
      fr: 'Ce mot demande plusieurs instants brefs plutôt qu’une scène continue.',
    },
    symptoms: {
      en: ['training sequence', 'months in 30 seconds', 'before and after journey', 'travel recap', 'show progress fast'],
      fr: ['séquence d’entraînement', 'des mois en 30 secondes', 'parcours avant après', 'résumé de voyage', 'montrer les progrès vite'],
    },
    vaguePrompt: { en: 'Show that they worked for a long time.', fr: 'Montre que ça a pris longtemps.' },
    promptTemplate: {
      en: 'Create a 20s montage of 10 shots, 2s each, showing day to night progress on the project, cut on the beat, same framing for the desk.',
      fr: 'Crée une séquence montage de 20 s en 10 plans de 2 s montrant l’avancée du projet du jour à la nuit, coupés en rythme, avec le même cadrage sur le bureau.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show that they worked for a long time.', fr: 'Montre que ça a pris longtemps.' },
      precise: {
        en: 'Create a 20s montage of 10 shots, 2s each, showing day to night progress on the project, cut on the beat, same framing for the desk.',
        fr: 'Crée une séquence montage de 20 s en 10 plans de 2 s montrant l’avancée du projet du jour à la nuit, coupés en rythme, avec le même cadrage sur le bureau.',
      },
      outcome: {
        en: 'Number, length and progression of shots are set.',
        fr: 'Le nombre, la durée et la progression des plans sont fixés.',
      },
    },
  },
  {
    id: 'establishing-shot',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Establishing Shot',
    localTerm: { fr: 'Plan d’ensemble d’exposition' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A wide opening shot that shows where the scene takes place before moving closer.',
      fr: 'Un plan large d’ouverture qui montre où se passe la scène avant de se rapprocher.',
    },
    whyItMatters: {
      en: 'It orients the viewer in place and time of day.',
      fr: 'Ce mot situe le spectateur dans le lieu et le moment de la journée.',
    },
    symptoms: {
      en: ['where are we', 'scene starts too close', 'show the building first', 'opening view of the city', 'new location'],
      fr: ['on ne sait pas où on est', 'la scène commence trop près', 'montrer d’abord le bâtiment', 'vue d’ouverture de la ville', 'nouveau lieu'],
    },
    vaguePrompt: { en: 'Start by showing the place.', fr: 'Commence en montrant le lieu.' },
    promptTemplate: {
      en: 'Open with a 3s establishing shot: wide view of the café front at dusk, street visible, then cut to the table inside.',
      fr: 'Ouvre avec un plan d’exposition de 3 s : la façade du café au crépuscule, rue visible, puis coupe vers la table à l’intérieur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Start by showing the place.', fr: 'Commence en montrant le lieu.' },
      precise: {
        en: 'Open with a 3s establishing shot: wide view of the café front at dusk, street visible, then cut to the table inside.',
        fr: 'Ouvre avec un plan d’exposition de 3 s : la façade du café au crépuscule, rue visible, puis coupe vers la table à l’intérieur.',
      },
      outcome: {
        en: 'Place, time and duration frame the scene.',
        fr: 'Lieu, moment et durée posent la scène.',
      },
    },
  },
  {
    id: 'close-up-extreme',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Close-Up / Extreme Close-Up',
    localTerm: { fr: 'Gros plan et très gros plan' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A close-up fills the frame with a face or object; an extreme close-up isolates one detail such as an eye.',
      fr: 'Le gros plan remplit le cadre avec un visage ou un objet ; le très gros plan isole un détail, comme un œil.',
    },
    whyItMatters: {
      en: 'It sets how near the viewer gets to the emotion or detail.',
      fr: 'Ce mot fixe la distance du spectateur avec l’émotion ou le détail.',
    },
    symptoms: {
      en: ['show the emotion', 'too far away', 'see the texture', 'zoom on the eye', 'product detail'],
      fr: ['montrer l’émotion', 'on est trop loin', 'voir la texture', 'zoomer sur l’œil', 'détail du produit'],
    },
    vaguePrompt: { en: 'Get closer to the face.', fr: 'Rapproche-toi du visage.' },
    promptTemplate: {
      en: 'Close-up from chin to forehead for the reply, then an extreme close-up on the eye for 1s as the realization hits.',
      fr: 'Gros plan du menton au front pour la réplique, puis très gros plan sur l’œil pendant 1 s au moment de la prise de conscience.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { transform: 'scale(0.6)' },
      afterStyle: { transform: 'scale(1.6)' },
      itemCount: 9,
    },
  },
  {
    id: 'over-the-shoulder-ots',
    domain: 'video',
    subCategory: { en: 'Framing and formats', fr: 'Cadrage et formats' },
    term: 'Over-the-Shoulder (OTS)',
    localTerm: { fr: 'Amorce (par-dessus l’épaule)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera looks past one person’s shoulder, kept in the foreground, toward the other person or a screen.',
      fr: 'La caméra regarde par-dessus l’épaule d’une personne, gardée au premier plan, vers l’autre personne ou un écran.',
    },
    whyItMatters: {
      en: 'It places the viewer inside an exchange with a clear sense of who faces whom.',
      fr: 'Ce mot place le spectateur dans l’échange en montrant qui fait face à qui.',
    },
    symptoms: {
      en: ['conversation from behind', 'see the screen over their shoulder', 'dialogue framing', 'shoulder in the corner', 'confrontation shot'],
      fr: ['conversation vue de dos', 'voir l’écran par-dessus l’épaule', 'cadrage de dialogue', 'épaule dans le coin', 'face-à-face'],
    },
    vaguePrompt: {
      en: 'Film them talking from behind one of them.',
      fr: 'Filme leur discussion depuis l’arrière de l’un.',
    },
    promptTemplate: {
      en: 'Over-the-shoulder shot: blurred left shoulder in the foreground, the other person sharp on the right third, eye level.',
      fr: 'Plan en amorce : épaule gauche floue au premier plan, l’autre personne nette sur le tiers droit, à hauteur des yeux.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'center', alignItems: 'center' },
      afterStyle: { justifyContent: 'space-between', alignItems: 'flex-end' },
      itemCount: 2,
    },
  },
  {
    id: 'color-temperature',
    domain: 'video',
    subCategory: { en: 'Color', fr: 'Couleur' },
    term: 'Color Temperature (Warm vs Cool)',
    localTerm: { fr: 'Température de couleur (chaud ou froid)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How orange or blue the light looks, measured in kelvins: low values are warm, high values are cool.',
      fr: 'La teinte plus orangée ou plus bleutée de la lumière, mesurée en kelvins : les valeurs basses sont chaudes, les hautes froides.',
    },
    whyItMatters: {
      en: 'It sets mood and white balance with a number.',
      fr: 'Ce mot règle l’ambiance et la balance des blancs avec un chiffre.',
    },
    symptoms: {
      en: ['image looks too blue', 'orange indoor light', 'cozy feeling', 'cold hospital mood', 'skin looks odd'],
      fr: ['image trop bleue', 'lumière intérieure orange', 'ambiance cosy', 'ambiance froide d’hôpital', 'peau de couleur bizarre'],
    },
    vaguePrompt: { en: 'Make the image feel warmer.', fr: 'Rends l’image plus chaleureuse.' },
    promptTemplate: {
      en: 'Set the indoor scene to a warm 3200 K key light with a cool 6500 K window in the background, skin tones kept natural.',
      fr: 'Éclaire la scène intérieure avec une lumière principale chaude à 3200 K et une fenêtre froide à 6500 K au fond, en gardant des tons de peau naturels.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#ffb46b', '#ffd6a8', '#cfe0ff', '#9dbdff'],
      bgBefore: '#27344f',
      fgBefore: '#cfe0ff',
      bgAfter: '#4a2f1d',
      fgAfter: '#ffd6a8',
      sample: { en: 'Evening at home', fr: 'Une soirée à la maison' },
    },
  },
  {
    id: 'vignette',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Vignette',
    localTerm: { fr: 'Vignettage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A gradual darkening of the edges and corners that draws the eye to the center.',
      fr: 'Un assombrissement progressif des bords et des coins qui ramène le regard au centre.',
    },
    whyItMatters: {
      en: 'It guides attention discreetly, with an adjustable strength.',
      fr: 'Ce mot guide l’attention discrètement, avec une intensité réglable.',
    },
    symptoms: {
      en: ['dark corners', 'eye wanders to the edges', 'focus on the center', 'old lens look', 'photo feels flat'],
      fr: ['coins sombres', 'le regard part vers les bords', 'concentrer sur le centre', 'effet vieil objectif', 'image trop plate'],
    },
    vaguePrompt: { en: 'Make people look at the middle.', fr: 'Fais regarder au centre.' },
    promptTemplate: {
      en: 'Add a soft vignette, about -0.6 stop in the corners with a wide feather, never visible as a ring.',
      fr: 'Ajoute un vignettage doux, environ -0,6 diaphragme dans les coins avec un large dégradé, sans anneau visible.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#000000', '#1f2937', '#64748b', '#f1f5f9'],
      bgBefore: '#94a3b8',
      fgBefore: '#0f172a',
      bgAfter: 'radial-gradient(circle, #94a3b8 35%, #111827 110%)',
      fgAfter: '#0f172a',
      sample: { en: 'Center stays bright', fr: 'Le centre reste clair' },
    },
  },
  {
    id: 'film-grain',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Film Grain',
    localTerm: { fr: 'Grain argentique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A fine, moving random texture like on film stock, which breaks an overly clean digital look.',
      fr: 'Une fine texture aléatoire et mouvante, comme sur la pellicule, qui casse un rendu numérique trop lisse.',
    },
    whyItMatters: {
      en: 'It asks for texture that changes each frame, with a chosen size.',
      fr: 'Ce mot demande une texture qui change à chaque image, avec une taille choisie.',
    },
    symptoms: {
      en: ['looks too digital', 'AI video too smooth', 'vintage film look', 'analog texture', 'plastic skin'],
      fr: ['rendu trop numérique', 'vidéo IA trop lisse', 'look pellicule', 'texture argentique', 'peau plastique'],
    },
    vaguePrompt: { en: 'Make it look less digital.', fr: 'Rends ça moins numérique.' },
    promptTemplate: {
      en: 'Add subtle 35mm film grain, fine size, animated every frame, stronger in the midtones and nearly absent in pure white.',
      fr: 'Ajoute un grain 35 mm discret, fin, animé à chaque image, plus marqué dans les tons moyens et presque absent des blancs purs.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it look less digital.', fr: 'Rends ça moins numérique.' },
      precise: {
        en: 'Add subtle 35mm film grain, fine size, animated every frame, stronger in the midtones and nearly absent in pure white.',
        fr: 'Ajoute un grain 35 mm discret, fin, animé à chaque image, plus marqué dans les tons moyens et presque absent des blancs purs.',
      },
      outcome: {
        en: 'Size, motion and location keep the grain believable.',
        fr: 'La taille, le mouvement et la répartition rendent le grain crédible.',
      },
    },
  },
  {
    id: 'halation',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Halation',
    localTerm: { fr: 'Halo argentique (halation)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A reddish glow around very bright areas, caused on film by light bouncing back through the layers.',
      fr: 'Un halo rougeâtre autour des zones très lumineuses, produit sur pellicule par la lumière qui rebondit dans les couches.',
    },
    whyItMatters: {
      en: 'It names a warm edge glow, different from a general bloom.',
      fr: 'Ce mot nomme un liseré chaud, différent d’un halo général.',
    },
    symptoms: {
      en: ['red glow around lights', 'neon bleeding', 'dreamy highlights', 'CineStill look', 'lamps feel flat'],
      fr: ['lueur rouge autour des lumières', 'néons qui débordent', 'hautes lumières rêveuses', 'look CineStill', 'lampes trop plates'],
    },
    vaguePrompt: { en: 'Make the lights glow nicely.', fr: 'Fais briller joliment les lumières.' },
    promptTemplate: {
      en: 'Add gentle halation: a thin red-orange glow only around highlights above 90% brightness, such as neon signs at night.',
      fr: 'Ajoute une halation légère : un fin halo rouge orangé seulement autour des zones au-dessus de 90 % de luminosité, comme les néons la nuit.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#ff5a36', '#ff9a62', '#fff4e0', '#0b0b12'],
      bgBefore: '#0b0b12',
      fgBefore: '#fff4e0',
      bgAfter: '#0b0b12',
      fgAfter: '#ffb199',
      sample: { en: 'NEON NIGHT', fr: 'NUIT AU NÉON' },
    },
  },
  {
    id: 'chromatic-aberration',
    domain: 'video',
    subCategory: { en: 'Image texture', fr: 'Rendu de l’image' },
    term: 'Chromatic Aberration',
    localTerm: { fr: 'Aberration chromatique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Colored fringes, often red and blue, along high-contrast edges, like an imperfect lens.',
      fr: 'Des franges colorées, souvent rouges et bleues, le long des contours contrastés, comme avec un objectif imparfait.',
    },
    whyItMatters: {
      en: 'It adds or removes a lens flaw on purpose.',
      fr: 'Ce mot sert à ajouter ou à supprimer volontairement un défaut d’objectif.',
    },
    symptoms: {
      en: ['red blue edges', 'glitch look', 'color fringing on the sides', 'retro lens', 'VHS style'],
      fr: ['bords rouges et bleus', 'effet glitch', 'franges de couleur sur les côtés', 'objectif rétro', 'style VHS'],
    },
    vaguePrompt: { en: 'Add a glitchy color effect.', fr: 'Ajoute un effet de couleur buggé.' },
    promptTemplate: {
      en: 'Add 2px of red and cyan chromatic aberration at the frame edges only, rising to 6px for 3 frames on the impact.',
      fr: 'Ajoute 2px d’aberration chromatique rouge et cyan sur les bords seulement, qui monte à 6px pendant 3 images au moment de l’impact.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#ff0040', '#00e5ff', '#ffffff', '#111111'],
      bgBefore: '#111111',
      fgBefore: '#ffffff',
      bgAfter: '#111111',
      fgAfter: '#00e5ff',
      sample: { en: 'IMPACT', fr: 'IMPACT' },
    },
  },
  {
    id: 'first-last-frame-prompting',
    domain: 'video',
    subCategory: { en: 'AI video prompting', fr: 'Prompts pour vidéo IA' },
    term: 'First and Last Frame Prompting',
    localTerm: { fr: 'Première et dernière image imposées' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Giving a video model the starting and ending images so it generates the movement between them.',
      fr: 'On fournit à un modèle vidéo l’image de départ et l’image d’arrivée, et il génère le mouvement entre les deux.',
    },
    whyItMatters: {
      en: 'It controls where the shot ends, which text alone rarely does.',
      fr: 'Ce mot contrôle la fin du plan, ce que le texte seul permet rarement.',
    },
    symptoms: {
      en: ['AI video ends randomly', 'morph between two images', 'control the final pose', 'loop a generated clip', 'transition between two shots'],
      fr: ['la vidéo IA finit n’importe comment', 'passer d’une image à l’autre', 'contrôler la pose finale', 'faire boucler un clip généré', 'transition entre deux plans'],
    },
    vaguePrompt: { en: 'Animate from this picture to that one.', fr: 'Anime de cette image vers l’autre.' },
    promptTemplate: {
      en: 'Use image A as the first frame and image B as the last frame: 8s slow camera push-in, same character and lighting, no cut.',
      fr: 'Utilise l’image A comme première image et l’image B comme dernière : avancée lente de la caméra sur 8 s, même personnage, même lumière, sans coupe.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Animate from this picture to that one.', fr: 'Anime de cette image vers l’autre.' },
      precise: {
        en: 'Use image A as the first frame and image B as the last frame: 8s slow camera push-in, same character and lighting, no cut.',
        fr: 'Utilise l’image A comme première image et l’image B comme dernière : avancée lente de la caméra sur 8 s, même personnage, même lumière, sans coupe.',
      },
      outcome: {
        en: 'Both endpoints and the path between them are fixed.',
        fr: 'Le début, la fin et le trajet sont fixés.',
      },
    },
  },
  {
    id: 'motion-transfer',
    domain: 'video',
    subCategory: { en: 'AI video prompting', fr: 'Prompts pour vidéo IA' },
    term: 'Motion Transfer',
    localTerm: { fr: 'Transfert de mouvement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Applying the movement and expressions from a reference video to another character or image.',
      fr: 'On applique les gestes et expressions d’une vidéo de référence à un autre personnage ou à une image.',
    },
    whyItMatters: {
      en: 'It separates the performance (the video) from the appearance (the image).',
      fr: 'Ce mot sépare le jeu (la vidéo) de l’apparence (l’image).',
    },
    symptoms: {
      en: ['make my character copy my dance', 'animate a mascot with my face', 'same gesture on another person', 'AI acting', 'puppet from webcam'],
      fr: ['que mon personnage copie ma danse', 'animer une mascotte avec mon visage', 'même geste sur une autre personne', 'jeu d’acteur par IA', 'marionnette pilotée par webcam'],
    },
    vaguePrompt: { en: 'Make the character move like me.', fr: 'Fais bouger le personnage comme moi.' },
    promptTemplate: {
      en: 'Transfer the motion and facial expressions of my reference clip to the robot illustration, keeping its design and background unchanged.',
      fr: 'Transfère les gestes et expressions de mon clip de référence sur l’illustration du robot, sans modifier son dessin ni le fond.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the character move like me.', fr: 'Fais bouger le personnage comme moi.' },
      precise: {
        en: 'Transfer the motion and facial expressions of my reference clip to the robot illustration, keeping its design and background unchanged.',
        fr: 'Transfère les gestes et expressions de mon clip de référence sur l’illustration du robot, sans modifier son dessin ni le fond.',
      },
      outcome: {
        en: 'The source of movement and what must not change are both stated.',
        fr: 'La source du mouvement et ce qui ne doit pas changer sont précisés.',
      },
    },
  },
  {
    id: 'timestamp-prompting',
    domain: 'video',
    subCategory: { en: 'AI video prompting', fr: 'Prompts pour vidéo IA' },
    term: 'Timestamp Prompting',
    localTerm: { fr: 'Prompt horodaté' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Writing a video prompt as timed segments, each describing what happens between two moments.',
      fr: 'On écrit un prompt vidéo en segments minutés, chacun décrivant ce qui se passe entre deux instants.',
    },
    whyItMatters: {
      en: 'It orders several actions inside a single generation.',
      fr: 'Ce mot ordonne plusieurs actions dans une seule génération.',
    },
    symptoms: {
      en: ['AI mixes up the order', 'everything happens at once', 'several shots in one clip', 'control the timing', 'Veo multi shot'],
      fr: ['l’IA mélange l’ordre', 'tout arrive en même temps', 'plusieurs plans dans un clip', 'maîtriser le minutage', 'multi-plans avec Veo'],
    },
    vaguePrompt: {
      en: 'First they enter, then they sit, make it all work.',
      fr: 'Elle entre, puis s’assoit, débrouille-toi.',
    },
    promptTemplate: {
      en: '[00:00-00:02] wide shot, she enters. [00:02-00:05] medium shot, she sits. [00:05-00:08] close-up, she smiles. Same outfit throughout.',
      fr: '[00:00-00:02] plan large, la femme entre. [00:02-00:05] plan moyen, elle s’assoit. [00:05-00:08] gros plan, elle sourit. Même tenue tout du long.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'First they enter, then they sit, make it all work.',
        fr: 'Elle entre, puis s’assoit, débrouille-toi.',
      },
      precise: {
        en: '[00:00-00:02] wide shot, she enters. [00:02-00:05] medium shot, she sits. [00:05-00:08] close-up, she smiles. Same outfit throughout.',
        fr: '[00:00-00:02] plan large, la femme entre. [00:02-00:05] plan moyen, elle s’assoit. [00:05-00:08] gros plan, elle sourit. Même tenue tout du long.',
      },
      outcome: {
        en: 'Each action gets its own time window and shot.',
        fr: 'Chaque action reçoit sa fenêtre de temps et son plan.',
      },
    },
  },
  {
    id: 'storyboard',
    domain: 'video',
    subCategory: { en: 'Pre-production', fr: 'Préparation' },
    term: 'Storyboard',
    localTerm: { fr: 'Scénarimage (storyboard)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sequence of drawn or generated frames that plans each shot before filming or generating.',
      fr: 'Une suite de vignettes dessinées ou générées qui prévoit chaque plan avant de filmer ou de générer.',
    },
    whyItMatters: {
      en: 'It asks for a visual plan to validate before spending on the video.',
      fr: 'Ce mot demande un plan visuel à valider avant de dépenser sur la vidéo.',
    },
    symptoms: {
      en: ['plan the video first', 'list the shots', 'avoid wasting generations', 'show me the idea as images', 'comic style plan'],
      fr: ['préparer la vidéo d’abord', 'lister les plans', 'éviter de gâcher des générations', 'montrer l’idée en images', 'plan façon bande dessinée'],
    },
    vaguePrompt: { en: 'Make a video about my app.', fr: 'Fais une vidéo sur mon appli.' },
    promptTemplate: {
      en: 'First make a 6-panel storyboard: frame, shot size, camera move, on-screen text and duration for each panel. Wait for approval before rendering.',
      fr: 'Fais d’abord un storyboard de 6 vignettes : image, échelle de plan, mouvement de caméra, texte à l’écran et durée pour chacune. Attends ma validation avant le rendu.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(1, 1fr)' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)' },
      itemCount: 6,
    },
  },
  {
    id: 'animatic',
    domain: 'video',
    subCategory: { en: 'Pre-production', fr: 'Préparation' },
    term: 'Animatic',
    localTerm: { fr: 'Animatique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Storyboard frames played in order with timing and rough sound, to test pacing before production.',
      fr: 'Les vignettes du storyboard jouées dans l’ordre avec leurs durées et un son provisoire, pour tester le rythme avant de produire.',
    },
    whyItMatters: {
      en: 'It checks the timing cheaply.',
      fr: 'Ce mot permet de vérifier le minutage à moindre coût.',
    },
    symptoms: {
      en: ['does the timing work', 'rough preview of the video', 'test with voiceover', 'draft before animation', 'cheap first version'],
      fr: ['est-ce que le rythme fonctionne', 'aperçu brut de la vidéo', 'essayer avec la voix off', 'brouillon avant animation', 'première version pas chère'],
    },
    vaguePrompt: { en: 'Show me roughly how it will look.', fr: 'Montre-moi en gros ce que ça donnera.' },
    promptTemplate: {
      en: 'Turn the storyboard into a 30s animatic: still frames held for their planned duration, temporary voiceover, no effects.',
      fr: 'Transforme le storyboard en animatique de 30 s : images fixes tenues pendant leur durée prévue, voix off provisoire, sans effets.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0, 0, 1, 1],
      durationMs: 2400,
    },
  },
  {
    id: 'title-safe-action-safe',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Title Safe / Action Safe',
    localTerm: { fr: 'Marges de sécurité (titre et action)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Inner margins of the frame: important action stays within about 93% and text within about 90%, so nothing gets cropped.',
      fr: 'Des marges intérieures du cadre : l’action importante tient dans environ 93 % et le texte dans environ 90 %, pour que rien ne soit coupé.',
    },
    whyItMatters: {
      en: 'It protects text from screen edges and app buttons.',
      fr: 'Ce mot protège le texte des bords de l’écran et des boutons des applications.',
    },
    symptoms: {
      en: ['text cut off on TV', 'captions hidden by TikTok buttons', 'logo too close to the edge', 'subtitles get cropped', 'safe zone for reels'],
      fr: ['texte coupé à la télé', 'sous-titres cachés par les boutons TikTok', 'logo trop près du bord', 'sous-titres rognés', 'zone sûre pour les reels'],
    },
    vaguePrompt: { en: 'Do not let the text get cut.', fr: 'Que le texte ne soit pas coupé.' },
    promptTemplate: {
      en: 'Keep all text inside the title safe area (5% margin on each side) and, for 9:16, also leave the bottom 20% and right edge free of app UI.',
      fr: 'Garde tout le texte dans la zone de titre (5 % de marge de chaque côté) et, en 9:16, laisse aussi libres les 20 % du bas et le bord droit pour l’interface de l’appli.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { padding: '0px' },
      afterStyle: { padding: '18px' },
      itemCount: 3,
    },
  },
  {
    id: 'split-screen',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Split Screen',
    localTerm: { fr: 'Écran partagé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The frame is divided into two or more areas showing different images at the same time.',
      fr: 'Le cadre est divisé en plusieurs zones qui montrent des images différentes en même temps.',
    },
    whyItMatters: {
      en: 'It asks for a simultaneous comparison instead of alternating shots.',
      fr: 'Ce mot demande une comparaison simultanée au lieu d’alterner les plans.',
    },
    symptoms: {
      en: ['compare before and after', 'show both at once', 'reaction video layout', 'phone call both sides', 'duet format'],
      fr: ['comparer avant et après', 'montrer les deux ensemble', 'format vidéo de réaction', 'appel vu des deux côtés', 'format duo'],
    },
    vaguePrompt: { en: 'Show the old one and the new one.', fr: 'Montre l’ancien et le nouveau.' },
    promptTemplate: {
      en: 'Vertical 50/50 split screen: old design on the left, new on the right, same crop and timing, thin white divider and labels.',
      fr: 'Écran partagé vertical 50/50 : ancien design à gauche, nouveau à droite, même cadrage et même minutage, fin séparateur blanc et étiquettes.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(1, 1fr)' },
      afterStyle: { gridTemplateColumns: 'repeat(2, 1fr)' },
      itemCount: 2,
    },
  },
  {
    id: 'picture-in-picture',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Picture-in-Picture (PiP)',
    localTerm: { fr: 'Image dans l’image (PiP)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A small video window laid over the main image, often a face in a corner over a screen recording.',
      fr: 'Une petite fenêtre vidéo posée sur l’image principale, souvent un visage dans un coin sur une capture d’écran.',
    },
    whyItMatters: {
      en: 'It states which video is main, where the inset goes and its size.',
      fr: 'Ce mot précise quelle vidéo est principale, où va la vignette et sa taille.',
    },
    symptoms: {
      en: ['face cam in the corner', 'tutorial with my webcam', 'small video over the big one', 'gaming facecam', 'keep speaker visible'],
      fr: ['ma tête dans un coin', 'tutoriel avec webcam', 'petite vidéo sur la grande', 'facecam de jeu', 'garder la personne visible'],
    },
    vaguePrompt: { en: 'Put my face on the screen recording.', fr: 'Mets ma tête sur la capture d’écran.' },
    promptTemplate: {
      en: 'Add a circular picture-in-picture webcam, 22% of the width, bottom right with a 32px margin, moved aside when it hides a button.',
      fr: 'Ajoute la webcam en incrustation ronde, 22 % de la largeur, en bas à droite avec 32px de marge, déplacée si elle masque un bouton.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      beforeStyle: { justifyContent: 'center', alignItems: 'center' },
      afterStyle: { justifyContent: 'flex-end', alignItems: 'flex-end' },
      itemCount: 1,
    },
  },
  {
    id: 'freeze-frame',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Freeze Frame',
    localTerm: { fr: 'Arrêt sur image' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One frame is held still while the video pauses, often to introduce someone or stress a moment.',
      fr: 'Une image reste figée, souvent pour présenter quelqu’un ou souligner un instant.',
    },
    whyItMatters: {
      en: 'It asks for a deliberate stop with an exact moment and length.',
      fr: 'Ce mot demande un arrêt voulu, à un instant précis et pour une durée donnée.',
    },
    symptoms: {
      en: ['pause on the face', 'record scratch moment', 'introduce the character', 'stop and add text', 'highlight the fail'],
      fr: ['figer sur le visage', 'le fameux « oui, c’est moi »', 'présenter le personnage', 'arrêter et ajouter du texte', 'souligner le raté'],
    },
    vaguePrompt: { en: 'Stop the video on the funny moment.', fr: 'Arrête la vidéo sur le moment drôle.' },
    promptTemplate: {
      en: 'Freeze frame at the peak of the jump for 1.5s, add a name label and a record scratch, then resume at normal speed.',
      fr: 'Fige l’image au sommet du saut pendant 1,5 s, ajoute une étiquette avec le nom et un bruit de disque rayé, puis reprends à vitesse normale.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0, 0.9, 0.1, 1],
      durationMs: 1800,
    },
  },
  {
    id: 'time-lapse',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Time-Lapse',
    localTerm: { fr: 'Accéléré (time-lapse)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Frames captured at long intervals and played normally, so hours pass in seconds.',
      fr: 'Des images prises à longs intervalles puis lues normalement : des heures défilent en quelques secondes.',
    },
    whyItMatters: {
      en: 'It specifies a fixed viewpoint and how much time gets compressed.',
      fr: 'Ce mot précise un point de vue fixe et la quantité de temps condensée.',
    },
    symptoms: {
      en: ['clouds moving fast', 'sunset in seconds', 'construction progress', 'city traffic speeding', 'long process made short'],
      fr: ['nuages qui filent', 'coucher de soleil en quelques secondes', 'avancement d’un chantier', 'trafic en accéléré', 'long processus raccourci'],
    },
    vaguePrompt: { en: 'Speed up the sunset.', fr: 'Accélère le coucher de soleil.' },
    promptTemplate: {
      en: 'Locked-off time-lapse of the skyline from 6 pm to 9 pm in 8s, clouds streaking, city lights turning on.',
      fr: 'Time-lapse à caméra fixe de la ville de 18 h à 21 h en 8 s, nuages qui filent, lumières qui s’allument.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0, 0, 1, 1],
      durationMs: 700,
    },
  },
  {
    id: 'hyperlapse',
    domain: 'video',
    subCategory: { en: 'Camera movement', fr: 'Mouvements de caméra' },
    term: 'Hyperlapse',
    localTerm: { fr: 'Time-lapse en mouvement (hyperlapse)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A time-lapse in which the camera also travels a long distance, shot step by step.',
      fr: 'Un time-lapse où la caméra parcourt aussi une longue distance, prise après prise.',
    },
    whyItMatters: {
      en: 'It combines compressed time with a real path through space.',
      fr: 'Ce mot combine temps condensé et véritable trajet dans l’espace.',
    },
    symptoms: {
      en: ['fly through the city fast', 'walking tour in seconds', 'moving time-lapse', 'travel to the monument', 'smooth speed walk'],
      fr: ['traverser la ville à toute vitesse', 'visite à pied en quelques secondes', 'time-lapse qui avance', 'approche d’un monument', 'marche accélérée et fluide'],
    },
    vaguePrompt: {
      en: 'Make a fast walk to the monument.',
      fr: 'Fais une marche rapide vers le monument.',
    },
    promptTemplate: {
      en: 'Hyperlapse of 10s approaching the cathedral from 500 m, horizon locked, the spire kept centered, smooth stabilization.',
      fr: 'Hyperlapse de 10 s en approchant de la cathédrale depuis 500 m, horizon fixe, flèche maintenue au centre, stabilisation fluide.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.6, 0, 0.9, 0.4],
      afterBezier: [0.2, 0.6, 0.8, 0.4],
      durationMs: 900,
    },
  },
  {
    id: 'slow-motion-high-frame-rate',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Slow Motion (High Frame Rate)',
    localTerm: { fr: 'Ralenti (cadence élevée)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Footage shot at a high frame rate and played at normal speed, so movement is slow and still smooth.',
      fr: 'Des images tournées à cadence élevée puis lues à vitesse normale : le mouvement est lent et reste fluide.',
    },
    whyItMatters: {
      en: 'It asks for true frames rather than a choppy slowdown.',
      fr: 'Ce mot demande de vraies images, pas un ralenti saccadé.',
    },
    symptoms: {
      en: ['slow motion is choppy', 'water splash detail', 'epic sports moment', 'hair flip slowly', 'emphasize the impact'],
      fr: ['ralenti saccadé', 'détail d’une éclaboussure', 'moment sportif épique', 'cheveux qui volent lentement', 'souligner l’impact'],
    },
    vaguePrompt: { en: 'Slow down the splash.', fr: 'Ralentis l’éclaboussure.' },
    promptTemplate: {
      en: 'Shoot or generate at 120 fps and play at 24 fps (5x slower) on the splash only, with crisp droplets.',
      fr: 'Tourne ou génère à 120 i/s et lis à 24 i/s (5 fois plus lent) sur l’éclaboussure seulement, avec des gouttes nettes.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.1, 0.8, 0.2, 1],
      durationMs: 3000,
    },
  },
  {
    id: '180-degree-rule',
    domain: 'video',
    subCategory: { en: 'Continuity', fr: 'Continuité' },
    term: '180-Degree Rule',
    localTerm: { fr: 'Règle des 180 degrés' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Keep the camera on one side of an imaginary line between two subjects, so they stay on the same side of the screen.',
      fr: 'La caméra reste du même côté d’une ligne imaginaire entre deux sujets, pour qu’ils gardent leur côté à l’écran.',
    },
    whyItMatters: {
      en: 'It keeps screen direction consistent from shot to shot.',
      fr: 'Ce mot garde un sens cohérent d’un plan à l’autre.',
    },
    symptoms: {
      en: ['characters swap sides', 'confusing conversation', 'car seems to turn back', 'left and right flip', 'AI shots do not connect'],
      fr: ['les personnages changent de côté', 'dialogue confus', 'la voiture semble faire demi-tour', 'gauche et droite inversées', 'les plans IA ne raccordent pas'],
    },
    vaguePrompt: {
      en: 'Keep the conversation easy to follow.',
      fr: 'Que la conversation reste facile à suivre.',
    },
    promptTemplate: {
      en: 'Respect the 180-degree rule: she stays screen left looking right, he stays screen right looking left, in every shot.',
      fr: 'Respecte la règle des 180 degrés : la femme reste à gauche et regarde à droite, l’homme reste à droite et regarde à gauche, dans chaque plan.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { flexDirection: 'row-reverse' },
      afterStyle: { flexDirection: 'row' },
      itemCount: 2,
    },
  },
  {
    id: 'eyeline-match',
    domain: 'video',
    subCategory: { en: 'Continuity', fr: 'Continuité' },
    term: 'Eyeline Match',
    localTerm: { fr: 'Raccord regard' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A character looks off screen, then the next shot shows what they see from a matching angle and height.',
      fr: 'Un personnage regarde hors champ, puis le plan suivant montre ce qu’il voit, avec un angle et une hauteur cohérents.',
    },
    whyItMatters: {
      en: 'It links two shots through the gaze.',
      fr: 'Ce mot relie deux plans par le regard.',
    },
    symptoms: {
      en: ['what are they looking at', 'gaze points the wrong way', 'connect look and object', 'reaction feels disconnected', 'reveal through their eyes'],
      fr: ['que regarde le personnage', 'le regard part du mauvais côté', 'relier le regard et l’objet', 'réaction déconnectée', 'révéler par le regard'],
    },
    vaguePrompt: { en: 'Show what they are looking at.', fr: 'Montre ce que la personne regarde.' },
    promptTemplate: {
      en: 'Close-up of him looking down to the right, then cut to the letter seen from above and left, matching his height and direction of gaze.',
      fr: 'Gros plan sur l’homme qui regarde en bas à droite, puis coupe sur la lettre vue d’en haut à gauche, à la hauteur et dans la direction de son regard.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show what they are looking at.', fr: 'Montre ce que la personne regarde.' },
      precise: {
        en: 'Close-up of him looking down to the right, then cut to the letter seen from above and left, matching his height and direction of gaze.',
        fr: 'Gros plan sur l’homme qui regarde en bas à droite, puis coupe sur la lettre vue d’en haut à gauche, à la hauteur et dans la direction de son regard.',
      },
      outcome: {
        en: 'Direction and height of the gaze drive the next shot.',
        fr: 'La direction et la hauteur du regard dictent le plan suivant.',
      },
    },
  },
  {
    id: 'shot-reverse-shot',
    domain: 'video',
    subCategory: { en: 'Continuity', fr: 'Continuité' },
    term: 'Shot-Reverse-Shot',
    localTerm: { fr: 'Champ-contrechamp' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Alternating between two people facing each other, usually one shot per speaker.',
      fr: 'Une alternance entre deux personnes face à face, généralement un plan par interlocuteur.',
    },
    whyItMatters: {
      en: 'It gives the standard grammar of a dialogue.',
      fr: 'Ce mot donne la grammaire classique d’un dialogue.',
    },
    symptoms: {
      en: ['edit a dialogue', 'switch between speakers', 'interview back and forth', 'two characters argue', 'conversation looks static'],
      fr: ['monter un dialogue', 'alterner entre les personnes', 'questions et réponses d’interview', 'dispute à deux', 'conversation figée'],
    },
    vaguePrompt: { en: 'Film the two of them talking.', fr: 'Filme leur discussion à deux.' },
    promptTemplate: {
      en: 'Edit as shot-reverse-shot with matching shot size and lens, cut to the listener for reactions, and keep the 180-degree line.',
      fr: 'Monte en champ-contrechamp avec la même échelle de plan et la même focale, coupe sur la personne qui écoute pour les réactions et garde la ligne des 180 degrés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Film the two of them talking.', fr: 'Filme leur discussion à deux.' },
      precise: {
        en: 'Edit as shot-reverse-shot with matching shot size and lens, cut to the listener for reactions, and keep the 180-degree line.',
        fr: 'Monte en champ-contrechamp avec la même échelle de plan et la même focale, coupe sur la personne qui écoute pour les réactions et garde la ligne des 180 degrés.',
      },
      outcome: {
        en: 'The alternation and matching framing are specified.',
        fr: 'L’alternance et la symétrie des cadres sont précisées.',
      },
    },
  },
  {
    id: 'pacing-rhythm',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Pacing / Rhythm',
    localTerm: { fr: 'Rythme du montage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How fast shots and information follow one another, and how that speed varies.',
      fr: 'La vitesse à laquelle les plans et les informations s’enchaînent, et la façon dont elle varie.',
    },
    whyItMatters: {
      en: 'It turns "boring" into shot lengths that can be adjusted.',
      fr: 'Ce mot transforme « ennuyeux » en durées de plans qu’on peut régler.',
    },
    symptoms: {
      en: ['video drags', 'people scroll away', 'too rushed', 'no breathing room', 'energy drops in the middle'],
      fr: ['la vidéo traîne', 'les gens décrochent', 'trop précipité', 'aucun temps de respiration', 'l’énergie retombe au milieu'],
    },
    vaguePrompt: { en: 'Make the video less boring.', fr: 'Rends la vidéo moins ennuyeuse.' },
    promptTemplate: {
      en: 'Vary the pacing: shots of 1 to 2s for the first 10s, 3 to 4s during the explanation, then one held 5s shot before the call to action.',
      fr: 'Varie le rythme : plans de 1 à 2 s sur les 10 premières secondes, 3 à 4 s pendant l’explication, puis un plan tenu 5 s avant l’appel à l’action.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.7, 0, 0.3, 1],
      durationMs: 1400,
    },
  },
  {
    id: 'hook-first-3-seconds',
    domain: 'video',
    subCategory: { en: 'Pacing', fr: 'Rythme' },
    term: 'Hook (First 3 Seconds)',
    localTerm: { fr: 'Accroche (3 premières secondes)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The opening image and line that make a viewer stop scrolling.',
      fr: 'L’image et la phrase d’ouverture qui arrêtent le défilement.',
    },
    whyItMatters: {
      en: 'It puts the promise first, before any logo or greeting.',
      fr: 'Ce mot place la promesse en premier, avant tout logo ou salutation.',
    },
    symptoms: {
      en: ['people leave immediately', 'weak intro', 'low retention', 'stop the scroll', 'video starts too slowly'],
      fr: ['les gens partent tout de suite', 'intro faible', 'faible rétention', 'arrêter le scroll', 'la vidéo démarre trop lentement'],
    },
    vaguePrompt: { en: 'Make a good intro.', fr: 'Fais une bonne intro.' },
    promptTemplate: {
      en: 'Open on the finished result with the text "I built this in 10 minutes" from frame one, movement in the first second, no logo intro.',
      fr: 'Ouvre sur le résultat fini avec le texte « J’ai créé ça en 10 minutes » dès la première image, du mouvement dans la première seconde, sans logo d’intro.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make a good intro.', fr: 'Fais une bonne intro.' },
      precise: {
        en: 'Open on the finished result with the text "I built this in 10 minutes" from frame one, movement in the first second, no logo intro.',
        fr: 'Ouvre sur le résultat fini avec le texte « J’ai créé ça en 10 minutes » dès la première image, du mouvement dans la première seconde, sans logo d’intro.',
      },
      outcome: {
        en: 'The first frame carries a concrete promise.',
        fr: 'La première image porte une promesse concrète.',
      },
    },
  },
  {
    id: 'callout-highlight-overlay',
    domain: 'video',
    subCategory: { en: 'Titles and overlays', fr: 'Titres et habillage' },
    term: 'Callout / Highlight Overlay',
    localTerm: { fr: 'Annotation et mise en évidence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An arrow, circle, box or label added on top of the video to point at one element.',
      fr: 'Une flèche, un cercle, un cadre ou une étiquette ajoutés sur la vidéo pour désigner un élément.',
    },
    whyItMatters: {
      en: 'It tells viewers exactly where to look and when.',
      fr: 'Ce mot indique au spectateur où regarder et à quel moment.',
    },
    symptoms: {
      en: ['viewers miss the button', 'circle the important part', 'tutorial is hard to follow', 'point at the menu', 'small detail on screen'],
      fr: ['on ne voit pas le bouton', 'entourer l’élément important', 'tutoriel difficile à suivre', 'montrer le menu', 'petit détail à l’écran'],
    },
    vaguePrompt: { en: 'Show where to click.', fr: 'Montre où cliquer.' },
    promptTemplate: {
      en: 'At 00:12, draw a rounded highlight around the Export button, dim the rest by 40%, add a two-word label, remove it after 2s.',
      fr: 'À 00:12, trace un cadre arrondi autour du bouton Exporter, assombris le reste de 40 %, ajoute une étiquette de deux mots et retire le tout après 2 s.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      beforeStyle: { zIndex: '0' },
      afterStyle: { zIndex: '10', outline: '3px solid #f43f5e' },
      itemCount: 3,
    },
  },
]
