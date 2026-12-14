import type { TermEntry } from '../../types/dictionary.ts'

export const GAMEDEV_TERMS: TermEntry[] = [
  {
    id: 'coyote-time',
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Coyote Time',
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A short window in which the player can still jump after walking off the edge of a platform.',
      fr: 'Un court délai pendant lequel le joueur peut encore sauter après avoir quitté le bord d’une plateforme.',
    },
    whyItMatters: {
      en: 'It lets you specify exactly how much late jump input the game should forgive.',
      fr: 'Ce mot permet de préciser jusqu’à quand le jeu accepte un saut déclenché trop tard.',
    },
    symptoms: {
      en: ['jump does not register at the ledge', 'I fall instead of jumping', 'frustrating jump', 'platformer feels strict', 'game'],
      fr: ['saut raté au bord', 'je tombe au lieu de sauter', 'saut frustrant', 'jeu de plateforme trop sévère', 'jeu'],
    },
    promptTemplate: {
      en: 'Add 100ms of coyote time after the player leaves a platform, allowing exactly one jump during that window.',
      fr: 'Ajoute 100ms de coyote time quand le personnage quitte une plateforme, avec un seul saut autorisé pendant ce délai.',
    },
    demoId: 'coyote-time',
  },
  {
    id: 'hitstop',
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Hitstop',
    localTerm: { fr: 'Arrêt sur impact' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The action freezes for a few frames at the moment a hit lands, so the blow feels heavy.',
      fr: 'L’action se fige quelques images au moment où un coup touche, pour qu’il paraisse lourd.',
    },
    whyItMatters: {
      en: 'It asks for a tiny gameplay freeze on contact, which is different from lag or slow motion.',
      fr: 'Ce mot demande un minuscule gel au contact, différent d’un ralentissement ou d’un bug.',
    },
    symptoms: {
      en: ['hits feel weak', 'no impact when attacking', 'sword goes through enemies', 'freeze frame on hit', 'fighting game'],
      fr: ['coups sans puissance', 'aucun impact quand j’attaque', 'l’épée traverse les ennemis', 'arrêt sur image au coup', 'jeu de combat'],
    },
    promptTemplate: {
      en: 'Add 60ms of hitstop on each successful melee hit and 120ms on the finishing blow, while the UI and input buffer keep running.',
      fr: 'Ajoute 60ms de hitstop à chaque coup au corps à corps réussi et 120ms sur le coup final, sans geler l’interface ni la mémorisation des touches.',
    },
    demoId: 'hitstop',
  },
  {
    id: 'screen-shake',
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Screen Shake',
    localTerm: { fr: 'Tremblement d’écran' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The camera jolts briefly after an explosion, a heavy landing or a hit, then settles.',
      fr: 'La caméra tremble brièvement après une explosion, une chute lourde ou un coup, puis se stabilise.',
    },
    whyItMatters: {
      en: 'It lets you set the strength, duration and decay of the shake for each event.',
      fr: 'Ce mot permet de régler la force, la durée et l’amortissement de la secousse selon l’événement.',
    },
    symptoms: {
      en: ['explosion feels flat', 'screen should shake', 'landing has no weight', 'camera rumble', 'action game'],
      fr: ['explosion sans effet', 'faire trembler l’écran', 'atterrissage sans poids', 'caméra qui vibre', 'jeu d’action'],
    },
    promptTemplate: {
      en: 'Add screen shake on explosions: 8px maximum offset, decaying to zero over 250ms, not applied to the HUD, with an option to turn it off.',
      fr: 'Ajoute un screen shake aux explosions : décalage maximal de 8px, retour à zéro en 250ms, sans bouger l’interface de jeu, avec une option pour le désactiver.',
    },
    demoId: 'screen-shake',
  },
  {
    id: 'input-buffering',
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Input Buffering',
    localTerm: { fr: 'Mémorisation des touches' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A button pressed slightly too early is remembered and executed as soon as the action becomes possible.',
      fr: 'Une touche pressée un peu trop tôt est gardée en mémoire et exécutée dès que l’action devient possible.',
    },
    whyItMatters: {
      en: 'It tells the agent how early a press can arrive and still count.',
      fr: 'Ce mot indique à l’agent de combien une touche peut être en avance et compter quand même.',
    },
    symptoms: {
      en: ['my button press is ignored', 'jump pressed before landing does nothing', 'combos are hard to chain', 'controls feel unresponsive', 'game'],
      fr: ['ma touche est ignorée', 'saut appuyé avant d’atterrir sans effet', 'combos difficiles à enchaîner', 'commandes qui répondent mal', 'jeu'],
    },
    promptTemplate: {
      en: 'Add a 120ms input buffer for jump and attack: if pressed just before landing or before the current attack ends, execute it on the first valid frame.',
      fr: 'Ajoute un input buffer de 120ms pour le saut et l’attaque : si la touche est pressée juste avant l’atterrissage ou la fin de l’attaque, exécute l’action à la première image possible.',
    },
    demoId: 'input-buffering',
    references: [{
      label: { en: 'Godot Input class', fr: 'La classe Input de Godot (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/classes/class_input.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'variable-jump',
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Variable Jump Height',
    localTerm: { fr: 'Saut à hauteur variable' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A short tap gives a small hop, holding the button gives a higher jump.',
      fr: 'Un appui bref donne un petit saut, un appui maintenu un saut plus haut.',
    },
    whyItMatters: {
      en: 'It asks for jump height controlled by how long the button is held.',
      fr: 'Ce mot demande une hauteur de saut contrôlée par la durée d’appui.',
    },
    symptoms: {
      en: ['every jump is the same height', 'hold to jump higher', 'small hops are impossible', 'Mario style jump', 'platformer'],
      fr: ['tous les sauts ont la même hauteur', 'maintenir pour sauter plus haut', 'impossible de faire un petit saut', 'saut frustrant', 'jeu de plateforme'],
    },
    promptTemplate: {
      en: 'Make jump height variable: if the button is released while rising, multiply upward velocity by 0.4, and use 1.6x gravity when falling.',
      fr: 'Rends la hauteur du saut variable : si la touche est relâchée pendant la montée, multiplie la vitesse verticale par 0,4, et applique une gravité 1,6 fois plus forte à la descente.',
    },
    demoId: 'variable-jump',
  },
  {
    id: 'squash-and-stretch',
    domain: 'gamedev',
    subCategory: { en: 'Animation', fr: 'Animation' },
    term: 'Squash and Stretch',
    localTerm: { fr: 'Écrasement et étirement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A character flattens on landing and stretches when jumping, which makes it feel bouncy and alive.',
      fr: 'Un personnage s’aplatit à l’atterrissage et s’étire au saut, ce qui le rend élastique et vivant.',
    },
    whyItMatters: {
      en: 'It asks for deformation that keeps the volume, at precise moments of the movement.',
      fr: 'Ce mot demande une déformation à volume constant, à des moments précis du mouvement.',
    },
    symptoms: {
      en: ['character feels stiff', 'cartoon bounce', 'jump looks lifeless', 'jelly effect', 'game animation'],
      fr: ['personnage rigide', 'rebond façon dessin animé', 'saut sans vie', 'effet gélatine', 'animation de jeu'],
    },
    promptTemplate: {
      en: 'Add squash and stretch: scale (0.85, 1.15) on takeoff and (1.25, 0.75) on landing, returning to normal in 120ms, anchored at the feet without changing the hitbox.',
      fr: 'Ajoute du squash and stretch : échelle (0,85 ; 1,15) au décollage et (1,25 ; 0,75) à l’atterrissage, retour à la normale en 120ms, ancré aux pieds et sans modifier la hitbox.',
    },
    demoId: 'squash-and-stretch',
  },
  {
    id: 'camera-damping',
    domain: 'gamedev',
    subCategory: { en: 'Camera', fr: 'Caméra' },
    term: 'Camera Damping',
    localTerm: { fr: 'Caméra amortie' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The camera follows the player with a slight, smooth delay instead of being rigidly locked to them.',
      fr: 'La caméra suit le joueur avec un léger retard fluide au lieu d’être fixée rigidement sur lui.',
    },
    whyItMatters: {
      en: 'It asks for smoothed following that does not depend on the frame rate.',
      fr: 'Ce mot demande un suivi adouci qui ne dépend pas du nombre d’images par seconde.',
    },
    symptoms: {
      en: ['camera is jittery', 'camera follows too rigidly', 'motion sickness', 'smooth follow camera', 'platformer'],
      fr: ['caméra saccadée', 'caméra trop collée au joueur', 'ça donne le mal de mer', 'caméra qui suit en douceur', 'jeu de plateforme'],
    },
    promptTemplate: {
      en: 'Add camera damping: follow the player with frame-rate independent smoothing (factor 1 - exp(-8 * delta)), plus a small dead zone and look-ahead in the running direction.',
      fr: 'Ajoute un camera damping : suis le joueur avec un lissage indépendant de la cadence (facteur 1 - exp(-8 * delta)), une petite zone morte et un peu d’avance dans le sens de la course.',
    },
    demoId: 'camera-damping',
    references: [{
      label: { en: 'Godot Camera2D class', fr: 'La classe Camera2D de Godot (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/classes/class_camera2d.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'telegraphing',
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Telegraphing',
    localTerm: { fr: 'Annonce de l’attaque' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An enemy shows a readable warning, such as a wind-up pose or a flash, before attacking.',
      fr: 'Un ennemi donne un signe lisible avant d’attaquer : une pose d’élan ou un flash.',
    },
    whyItMatters: {
      en: 'It asks for a fair attack with a warning long enough to react to.',
      fr: 'Ce mot demande une attaque juste, précédée d’un avertissement assez long pour réagir.',
    },
    symptoms: {
      en: ['enemy attacks feel unfair', 'no time to dodge', 'boss hits out of nowhere', 'warning before attack', 'action game'],
      fr: ['attaques injustes', 'pas le temps d’esquiver', 'le boss frappe sans prévenir', 'signal avant l’attaque', 'jeu d’action'],
    },
    promptTemplate: {
      en: 'Telegraph the boss slam: a 600ms wind-up pose with a red ground marker showing the hit area, then the strike, then 400ms of recovery.',
      fr: 'Annonce le coup du boss : 600ms de pose d’élan avec une marque rouge au sol indiquant la zone touchée, puis la frappe, puis 400ms de récupération.',
    },
    demoId: 'telegraphing',
  },
  {
    id: 'knockback',
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Knockback',
    localTerm: { fr: 'Recul sous l’impact' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A character hit by an attack is pushed away from the source of the blow.',
      fr: 'Un personnage touché est repoussé à l’opposé de l’origine du coup.',
    },
    whyItMatters: {
      en: 'It lets you set the direction, force and duration of the push.',
      fr: 'Ce mot permet de régler la direction, la force et la durée de la poussée.',
    },
    symptoms: {
      en: ['enemies do not react to hits', 'push back when damaged', 'attack has no weight', 'bounce off spikes', 'game'],
      fr: ['ennemis qui ne réagissent pas aux coups', 'repousser quand on est touché', 'attaque sans poids', 'rebondir sur les pics', 'jeu'],
    },
    promptTemplate: {
      en: 'Add knockback on hit: push the target away from the attacker at 400 px/s with a slight upward lift, fading over 150ms, and never through walls.',
      fr: 'Ajoute un knockback à l’impact : repousse la cible à l’opposé de l’attaquant à 400 px/s avec une légère levée, en s’atténuant sur 150ms, sans jamais traverser les murs.',
    },
    demoId: 'knockback',
  },
  {
    id: 'invincibility-frames',
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Invincibility Frames (i-frames)',
    localTerm: { fr: 'Invincibilité temporaire' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A brief period after taking damage, or during a dodge, when the character cannot be hurt, often shown by blinking.',
      fr: 'Un court moment après un dégât, ou pendant une esquive, où le personnage ne peut pas être blessé, souvent signalé par un clignotement.',
    },
    whyItMatters: {
      en: 'It prevents one contact from draining all health and defines how long protection lasts.',
      fr: 'Ce mot évite qu’un seul contact vide toute la vie et fixe la durée de la protection.',
    },
    symptoms: {
      en: ['lose all health at once', 'blinking after damage', 'dodge roll does not protect', 'hit many times in a row', 'game'],
      fr: ['je perds toute ma vie d’un coup', 'clignotement après un dégât', 'la roulade ne protège pas', 'touché en boucle', 'jeu'],
    },
    promptTemplate: {
      en: 'After taking damage, give the player 1s of i-frames with the sprite blinking every 100ms; during the dodge roll, apply i-frames for the first 250ms only.',
      fr: 'Après un dégât, donne au joueur 1 s d’i-frames avec un sprite qui clignote toutes les 100ms ; pendant la roulade, applique-les seulement aux 250 premières ms.',
    },
    demoId: 'invincibility-frames',
  },
  {
    id: 'hitbox-hurtbox',
    domain: 'gamedev',
    subCategory: { en: 'Collisions', fr: 'Collisions' },
    term: 'Hitbox and Hurtbox',
    localTerm: { fr: 'Zones de frappe et de vulnérabilité' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Invisible shapes used for combat: the hitbox deals damage, the hurtbox receives it.',
      fr: 'Des formes invisibles qui gèrent le combat : la hitbox inflige les dégâts, la hurtbox les reçoit.',
    },
    whyItMatters: {
      en: 'It separates where an attack reaches from where a character can be hurt.',
      fr: 'Ces mots séparent la portée d’une attaque de l’endroit où un personnage peut être blessé.',
    },
    symptoms: {
      en: ['hit without touching', 'attack goes through the enemy', 'collisions feel unfair', 'damage zone too big', 'fighting game'],
      fr: ['touché sans contact', 'mon coup traverse l’ennemi', 'collisions injustes', 'zone de dégâts trop grande', 'jeu de combat'],
    },
    promptTemplate: {
      en: 'Separate hitboxes and hurtboxes: enable the sword hitbox only on the active frames, hit each target once per swing, shrink the player hurtbox to 80% of the sprite, and add a debug overlay.',
      fr: 'Sépare hitbox et hurtbox : active la hitbox de l’épée uniquement pendant les images de frappe, touche chaque cible une seule fois par coup, réduis la hurtbox du joueur à 80 % du sprite et ajoute un affichage de débogage.',
    },
    demoId: 'hitbox-hurtbox',
    references: [{
      label: { en: 'Godot Area2D class', fr: 'La classe Area2D de Godot (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/classes/class_area2d.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'parallax-scrolling',
    domain: 'gamedev',
    subCategory: { en: 'Visual depth', fr: 'Profondeur visuelle' },
    term: 'Parallax Scrolling',
    localTerm: { fr: 'Défilement parallaxe' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Background layers move more slowly than the foreground, creating a sense of depth.',
      fr: 'Les couches du fond défilent moins vite que le premier plan, ce qui crée une impression de profondeur.',
    },
    whyItMatters: {
      en: 'It asks for depth in 2D with a different speed for each layer.',
      fr: 'Ce mot demande de la profondeur en 2D avec une vitesse différente par couche.',
    },
    symptoms: {
      en: ['background looks flat', '2D depth effect', 'layers moving at different speeds', 'mountains behind move slowly', 'side scroller'],
      fr: ['décor plat', 'effet de profondeur en 2D', 'plans qui bougent à des vitesses différentes', 'montagnes au fond qui avancent lentement', 'jeu à défilement'],
    },
    promptTemplate: {
      en: 'Add parallax scrolling with 3 layers moving at 0.2x, 0.5x and 0.8x of camera speed, each repeating seamlessly.',
      fr: 'Ajoute un défilement parallaxe à 3 couches à 0,2x, 0,5x et 0,8x de la vitesse de la caméra, chacune répétée sans raccord visible.',
    },
    demoId: 'parallax-scrolling',
    references: [{
      label: { en: 'Godot 2D parallax tutorial', fr: 'Tutoriel Godot sur la parallaxe 2D (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/tutorials/2d/2d_parallax.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'particle-burst',
    domain: 'gamedev',
    subCategory: { en: 'Visual effects', fr: 'Effets visuels' },
    term: 'Particle Burst',
    localTerm: { fr: 'Gerbe de particules' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Many tiny pieces fly out at once and fade, for a coin pickup, an impact or an explosion.',
      fr: 'Une nuée de petits éléments jaillit d’un coup puis disparaît : pièce ramassée, impact ou explosion.',
    },
    whyItMatters: {
      en: 'It asks for a one-time emission with a count, speed and lifetime, not a continuous effect.',
      fr: 'Ce mot demande une émission unique avec un nombre, une vitesse et une durée de vie, et non un effet continu.',
    },
    symptoms: {
      en: ['collecting a coin feels boring', 'sparks on impact', 'confetti effect', 'dust when landing', 'game effects'],
      fr: ['ramasser une pièce sans effet', 'étincelles à l’impact', 'effet confettis', 'poussière à l’atterrissage', 'effets de jeu'],
    },
    promptTemplate: {
      en: 'On coin pickup, emit a particle burst of 16 particles in all directions at 200 px/s, with gravity, shrinking and fading over 400ms.',
      fr: 'Au ramassage d’une pièce, émets une gerbe de 16 particules dans toutes les directions à 200 px/s, avec gravité, qui rétrécissent et s’effacent en 400ms.',
    },
    demoId: 'particle-burst',
    references: [{
      label: { en: 'Godot 2D particle systems', fr: 'Les particules 2D dans Godot (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'lerp-smoothing',
    domain: 'gamedev',
    subCategory: { en: 'Movement', fr: 'Déplacements' },
    term: 'Lerp Smoothing',
    localTerm: { fr: 'Lissage par interpolation' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Each frame, a value moves a fraction of the way toward its target, so it glides there and slows as it arrives.',
      fr: 'À chaque image, une valeur parcourt une partie du chemin vers sa cible : elle glisse et ralentit en arrivant.',
    },
    whyItMatters: {
      en: 'It replaces instant snapping with a smooth approach whose speed you can tune.',
      fr: 'Ce mot remplace un changement instantané par une approche fluide dont on règle la vitesse.',
    },
    symptoms: {
      en: ['values snap instantly', 'health bar jumps', 'movement teleports', 'smooth cursor follow', 'game'],
      fr: ['valeurs qui changent d’un coup', 'barre de vie qui saute', 'déplacement par à-coups', 'suivre la souris en douceur', 'jeu'],
    },
    promptTemplate: {
      en: 'Use lerp smoothing for the health bar: move toward the target with factor 1 - exp(-10 * delta), so it behaves the same at 30 and 144 fps.',
      fr: 'Utilise un lissage par lerp pour la barre de vie : rapproche-la de la cible avec un facteur 1 - exp(-10 * delta), pour un rendu identique à 30 et 144 i/s.',
    },
    demoId: 'lerp-smoothing',
    references: [{
      label: { en: 'Godot interpolation guide', fr: 'Guide Godot sur l’interpolation (en anglais)' },
      url: 'https://docs.godotengine.org/en/stable/tutorials/math/interpolation.html',
      source: 'Godot Docs',
    }],
  },
  {
    id: 'air-control',
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Air Control',
    localTerm: { fr: 'Contrôle aérien' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'How much the player can steer left or right while in mid-air.',
      fr: 'La capacité du joueur à se diriger à gauche ou à droite pendant qu’il est en l’air.',
    },
    whyItMatters: {
      en: 'It sets air steering separately from ground movement, from floaty to committed jumps.',
      fr: 'Ce mot règle la maniabilité en l’air séparément du sol, du saut très libre au saut engagé.',
    },
    symptoms: {
      en: ['cannot change direction while jumping', 'jump feels stuck', 'too floaty in the air', 'hard to land on platforms', 'platformer'],
      fr: ['impossible de changer de direction en sautant', 'saut frustrant', 'trop flottant en l’air', 'difficile d’atterrir sur les plateformes', 'jeu de plateforme'],
    },
    promptTemplate: {
      en: 'Set air control to 65% of ground acceleration, preserve horizontal momentum when no key is pressed, and keep the same top speed.',
      fr: 'Règle le contrôle aérien à 65 % de l’accélération au sol, conserve l’élan horizontal quand aucune touche n’est pressée et garde la même vitesse maximale.',
    },
    demoId: 'air-control',
  },
]
