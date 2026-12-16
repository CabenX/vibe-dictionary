import type { TermEntry } from '../../types/dictionary.ts'

export const GAMEDEV_TERMS: TermEntry[] = [
  {
    id: 'coyote-time',
    describedAs: {
      en: [
        'jump off the edge too late', 'missed by a pixel', 'let me jump after running off', 'feet barely left the platform',
        'ledge jump ignored', 'give me a split second of grace', 'forgiving edges like Celeste', 'fall instead of jumping',
      ],
      fr: [
        'saut trop tard au bord', 'raté à un pixel près', 'sauter après avoir quitté le sol', 'pieds à peine hors de la plateforme',
        'le saut au rebord passe pas', 'laisser une fraction de seconde', 'bord indulgent comme dans Celeste', 'je tombe au lieu de sauter',
      ],
    },
    media: {
      kind: 'x', creator: 'Maddy Thorson (@MaddyThorson)', url: 'https://x.com/MaddyThorson/status/1238338574220546049',
      caption: {
        en: 'In Celeste, Madeline still jumps after stepping off the ledge.',
        fr: 'Dans Celeste, Madeline saute alors qu’elle a déjà quitté le rebord.',
      },
    },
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
    describedAs: {
      en: [
        'freeze briefly on contact', 'hits feel weightless', 'pause when I punch', 'stop time for one frame',
        'attacks have no punch', 'make the blow feel heavy', 'a tiny hitch on impact', 'hits like in Street Fighter',
      ],
      fr: [
        'petit arrêt quand je tape', 'coups sans impact', 'pause quand je frappe', 'figer une image au contact',
        'les attaques manquent de pêche', 'donner du poids aux frappes', 'bloquer un instant au choc', 'coups comme dans Street Fighter',
      ],
    },
    media: {
      kind: 'youtube', creator: 'GamedevPL', videoId: 'H84ZL7a3A_0', start: 10,
      caption: {
        en: 'Compare hits with and without a short freeze at contact.',
        fr: 'Compare les coups avec et sans micro-pause au moment de l’impact.',
      },
    },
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
    describedAs: {
      en: [
        'shake the view on impact', 'camera jolts with explosions', 'world trembles when I land', 'make the screen rumble',
        'too much shaking in combat', 'brief camera kick', 'earthquake effect', 'boss stomps rock the view',
      ],
      fr: [
        'secouer la vue au choc', 'caméra qui tremble lors des explosions', 'le monde vibre à l’atterrissage', 'faire bouger tout l’écran',
        'ça secoue trop en combat', 'petit sursaut de caméra', 'effet tremblement de terre', 'le boss fait vibrer la vue',
      ],
    },
    media: {
      kind: 'youtube', creator: 'GamedevPL', videoId: 'H84ZL7a3A_0', start: 36,
      caption: {
        en: 'Compare how a hit feels when the camera jolts on impact.',
        fr: 'Compare la sensation d’un coup quand la caméra tressaute à l’impact.',
      },
    },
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
    describedAs: {
      en: [
        'press jump before touching down', 'early button presses vanish', 'save my next move', 'chain jumps without mashing',
        'queue the next attack', 'pressed too soon again', 'remember my tap in midair', 'jump as soon as I land',
      ],
      fr: [
        'appuyer avant de toucher le sol', 'les touches en avance passent pas', 'garder ma prochaine action', 'enchaîner les sauts sans marteler',
        'préparer la prochaine attaque', 'encore appuyé trop tôt', 'retenir mon appui en vol', 'sauter dès que j’atterris',
      ],
    },
    media: {
      kind: 'youtube', creator: 'GamedevPL', videoId: 'H84ZL7a3A_0', start: 95,
      caption: {
        en: 'Watch the early jump press fire as soon as the character lands.',
        fr: 'Un appui avant l’atterrissage déclenche le saut dès que le personnage touche le sol.',
      },
    },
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
    describedAs: {
      en: [
        'floaty jumps', 'short tap for a hop', 'hold longer to go higher', 'jump looks unnatural',
        'jumping on the moon', 'can\'t control how high I go', 'let go to fall sooner', 'hop like Mario',
      ],
      fr: [
        'ça flotte quand je saute', 'petit saut si je touche à peine', 'maintenir pour aller plus haut', 'le saut semble artificiel',
        'on dirait la lune', 'impossible de doser la hauteur', 'relâcher pour retomber vite', 'sauter comme Mario',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'g5LxUDVW-u4', start: 0,
      caption: { en: 'Compare the height of a tap and a held jump.', fr: 'Compare la hauteur du saut selon la durée de la pression.' },
    },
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
    describedAs: {
      en: [
        'flatten on landing', 'stretch during takeoff', 'bounce like jelly', 'rubbery character',
        'ball changes shape', 'cartoon jump', 'squish before jumping', 'make the blob elastic',
      ],
      fr: [
        's’aplatir à la réception', 's’étirer au décollage', 'rebondir comme de la gelée', 'personnage en caoutchouc',
        'balle qui se déforme', 'saut de dessin animé', 'se tasser avant le saut', 'rendre la boule élastique',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Alan Becker', videoId: 'uDqjIdI4bF4', start: 10,
      caption: {
        en: 'A bouncing ball stretches on the way down and squashes on contact.',
        fr: 'Une balle s’étire en tombant et s’écrase au contact du sol.',
      },
    },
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
    describedAs: {
      en: [
        'camera shakes while following', 'view snaps to player', 'camera too stiff', 'smooth out tracking',
        'jerky camera on turns', 'gentle follow like a spring', 'camera catches up slowly', 'jittery scrolling',
      ],
      fr: [
        'caméra qui tremble en suivant', 'vue collée au perso', 'caméra trop raide', 'adoucir le suivi',
        'caméra saccadée dans les virages', 'suivi souple comme un ressort', 'caméra qui rattrape doucement', 'défilement nerveux',
      ],
    },
    media: {
      kind: 'youtube', creator: 'iHeartGameDev', videoId: 'XT6mUlpO4fA', start: 645,
      caption: {
        en: 'Watch the follow camera ease toward the character as damping changes.',
        fr: 'Observe comment la caméra rattrape le personnage selon le réglage de l’amortissement.',
      },
    },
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
    media: {
      kind: 'youtube', creator: 'Devsland Soft', videoId: '26XV4NNlQKk', start: 1,
      caption: { en: 'Watch the warning on the ground before the attack lands.', fr: 'Repère le signal au sol avant l’impact.' },
    },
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
    describedAs: {
      en: [
        'push enemies away on hit', 'send them flying', 'punch throws me backwards', 'enemy stays put when struck',
        'bounce off the monster', 'reel back from damage', 'shove the target away', 'launch like Smash Bros',
      ],
      fr: [
        'repousser les ennemis au contact', 'les envoyer valser', 'le coup me projette en arrière', 'ennemi planté sur place quand je frappe',
        'rebondir sur le monstre', 'reculer quand je prends des dégâts', 'éjecter la cible', 'envol comme dans Smash Bros',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'ksLKc9oACQA', start: 0,
      caption: { en: 'Watch how far the target slides after contact.', fr: 'Observe jusqu’où la cible glisse après le choc.' },
    },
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
    media: {
      kind: 'youtube', creator: 'Ephant', videoId: '_5mZM4eBmM0', start: 0,
      caption: { en: 'Follow the roll as the attack passes through the character.', fr: 'Suis la roulade au moment où le coup traverse le personnage.' },
    },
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
    media: {
      kind: 'youtube', creator: 'Inside Gaming', videoId: 'Nv5KrS3cN9c', start: 8,
      caption: { en: 'Compare the reach of a move with the area that can take a hit.', fr: 'Compare la portée du coup à la zone qui peut être touchée.' },
    },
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
    media: {
      kind: 'youtube', creator: 'MakerTech', videoId: 'jhz7nV7emPM', start: 0,
      caption: { en: 'Follow the distant scenery as the foreground scrolls past.', fr: 'Suis le décor lointain pendant que le premier plan défile.' },
    },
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
    media: {
      kind: 'youtube', creator: 'Gabriel Aguiar Prod.', videoId: 'adgeiUNlajY', start: 6,
      caption: { en: 'Watch the sparks spread from a single point and fade.', fr: 'Regarde les étincelles jaillir d’un même point puis disparaître.' },
    },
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
    media: {
      kind: 'youtube', creator: 'AlexDev', videoId: 'kAKPOVBAFtI', start: 25,
      caption: { en: 'Watch the gap between the moving point and its target shrink.', fr: 'Observe la distance qui se réduit entre le point mobile et sa cible.' },
    },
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
    describedAs: {
      en: [
        'steer while jumping', 'change direction midair', 'can\'t correct a jump', 'drift sideways in the air',
        'locked into my leap', 'move left while falling', 'turn around before landing', 'floaty movement',
      ],
      fr: [
        'diriger le saut en vol', 'changer de direction en plein air', 'impossible de corriger mon saut', 'dérive sur le côté en l’air',
        'trajectoire du saut bloquée', 'aller à gauche en tombant', 'faire demi-tour avant de retomber', 'déplacements flottants',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Chris\' Tutorials', videoId: 'qcRRYeGMZ68', start: 1870,
      caption: { en: 'Compare sideways speed in the air and on the ground.', fr: 'Compare la vitesse latérale en plein saut et au sol.' },
    },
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
  {
    id: 'game-bible',
    media: {
      kind: 'youtube', creator: 'Game Dev Beginner', videoId: 'bro4rwYVo0I', start: 222,
      caption: { en: 'Look at how the document groups the rules of the game.', fr: 'Regarde comment le document regroupe les règles du jeu.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Game Bible',
    localTerm: { fr: 'Bible de jeu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A single reference document stating the pillars, rules, tone, controls and scope of the game so features stay coherent.',
      fr: 'Un document unique qui fixe les piliers, les règles, le ton, les commandes et le périmètre du jeu pour garder un ensemble cohérent.',
    },
    whyItMatters: {
      en: 'It gives the coding agent a stable source of truth before generating mechanics, levels or UI.',
      fr: 'Ce mot donne à l’agent une source de vérité stable avant de générer des mécaniques, des niveaux ou de l’interface.',
    },
    symptoms: {
      en: ['AI forgets my game rules', 'features contradict each other', 'keep game design consistent', 'design doc for my game', 'scope creep'],
      fr: ['l’IA oublie les règles de mon jeu', 'les mécaniques se contredisent', 'garder un jeu cohérent', 'document de conception du jeu', 'projet qui part dans tous les sens'],
    },
    vaguePrompt: {
      en: 'Write down everything about my game idea so we do not lose track.',
      fr: 'Note tout sur mon idée de jeu pour qu’on ne s’y perde pas.',
    },
    promptTemplate: {
      en: 'Create a concise Game Bible in docs/game-bible.md covering 3 core pillars, the core loop, player controls, numeric movement constants, art/UI rules and explicit non-goals.',
      fr: 'Crée une Game Bible concise dans docs/game-bible.md avec 3 piliers, la boucle principale, les commandes, les constantes chiffrées de déplacement, les règles visuelles et les hors-périmètre explicites.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Remember how my roguelike works when adding new items.',
        fr: 'Souviens-toi du fonctionnement de mon roguelike quand tu ajoutes des objets.',
      },
      precise: {
        en: 'Read docs/game-bible.md first and enforce its 3 design pillars, turn economy and stat caps before proposing or coding new items.',
        fr: 'Lis d’abord docs/game-bible.md et respecte ses 3 piliers, l’économie de tours et les plafonds de stats avant de proposer ou coder un objet.',
      },
      outcome: {
        en: 'Anchors every generated mechanic to explicit rules and numeric caps instead of improvising.',
        fr: 'Ancre chaque mécanique générée dans des règles explicites et des plafonds chiffrés au lieu d’improviser.',
      },
    },
  },
  {
    id: 'debug-menu',
    media: {
      kind: 'youtube', creator: 'Unfiltered Junk', videoId: 'h2VFSS2tamo', start: 18,
      caption: { en: 'See which game settings the developer can change mid-session.', fr: 'Repère les réglages accessibles en pleine partie.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Tooling and QA', fr: 'Outils et test' },
    term: 'Debug Menu (F5)',
    localTerm: { fr: 'Menu de débogage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A hidden developer overlay toggled with a shortcut key to spawn items, skip levels, show hitboxes or tweak variables live.',
      fr: 'Un panneau caché réservé au développeur, ouvert via un raccourci pour faire apparaître des objets, changer de niveau, voir les hitboxes ou régler des variables en direct.',
    },
    whyItMatters: {
      en: 'It lets you test a late-game boss or tune jump gravity in seconds without replaying from the start.',
      fr: 'Ce mot permet de tester un boss de fin ou d’ajuster la gravité en quelques secondes sans tout rejouer.',
    },
    symptoms: {
      en: ['tired of replaying to test a boss', 'change jump speed live', 'cheat menu for testing', 'show hitboxes in game', 'dev overlay'],
      fr: ['marre de tout rejouer pour tester', 'changer la vitesse en direct', 'menu triche pour tester', 'afficher les hitboxes en jeu', 'panneau développeur'],
    },
    vaguePrompt: {
      en: 'Give me a secret panel so I can test parts of the game faster.',
      fr: 'Fais-moi un panneau secret pour tester des passages du jeu plus vite.',
    },
    promptTemplate: {
      en: 'Add a Debug Menu toggled with F5 in dev builds only: god mode, hitbox overlay, FPS/frame-time readout, level warp dropdown, and live sliders for gravity and move speed.',
      fr: 'Ajoute un Debug Menu activable avec F5 uniquement en mode dev : invincibilité, affichage des hitboxes, compteur FPS/temps d’image, choix direct du niveau et curseurs en direct pour la gravité et la vitesse.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      itemCount: 3,
      beforeStyle: { zIndex: '1', opacity: '0.35' },
      afterStyle: { zIndex: '10', outline: '2px solid var(--highlight)' },
    },
  },
  {
    id: 'nine-patch',
    media: {
      kind: 'youtube', creator: 'Max O\'Didily', videoId: 'iPv5bK1fmU8', start: 66,
      caption: { en: 'Watch the corners as the panel stretches.', fr: 'Observe les coins quand le panneau s’étire.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Nine-Patch (9-Slice)',
    localTerm: { fr: 'Découpe en 9 zones' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Splitting a UI frame into nine regions so its four corners keep their crisp pixel shape while the edges and center resize.',
      fr: 'Découper un cadre d’interface en neuf zones pour que ses quatre coins gardent leur forme nette pendant que les bords et le centre s’étirent.',
    },
    whyItMatters: {
      en: 'It stops pixel-art or ornate dialog boxes from looking blurry and stretched when resized.',
      fr: 'Ce mot évite que les boîtes de dialogue ou cadres en pixel art paraissent flous et déformés quand leur taille change.',
    },
    symptoms: {
      en: ['UI border looks stretched', 'pixel art button corners are distorted', 'dialog box blurry when wide', 'resizable RPG frame', 'UI scaling'],
      fr: ['bordure d’interface déformée', 'coins du bouton pixel art étirés', 'boîte de dialogue floue en grand', 'cadre RPG redimensionnable', 'interface étirée'],
    },
    vaguePrompt: {
      en: 'Make the dialog box bigger without ruining the corners of the border image.',
      fr: 'Agrandis la boîte de dialogue sans abîmer les coins de l’image de bordure.',
    },
    promptTemplate: {
      en: 'Render the dialog frame as a 9-slice (border-image-slice: 12 fill with nearest-neighbor scaling) so the 12px corners stay 1:1 at any width or height.',
      fr: 'Affiche le cadre de dialogue en 9-slice (border-image-slice: 12 fill en rendu pixelisé nearest-neighbor) pour que les coins de 12px restent nets quelle que soit la taille.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 9,
      beforeStyle: { gridTemplateColumns: '1fr 1fr 1fr', gap: '2px' },
      afterStyle: { gridTemplateColumns: '26px 1fr 26px', gap: '4px' },
    },
  },
  {
    id: 'game-juice',
    describedAs: {
      en: [
        'my game feels lifeless', 'make collecting coins satisfying', 'actions need more oomph', 'no feedback when playing',
        'add more punch to gameplay', 'gameplay feels bland', 'make every tap rewarding', 'more sparkle on pickups',
      ],
      fr: [
        'jeu sans vie', 'ramasser les pièces doit faire plaisir', 'actions sans pêche', 'aucun retour quand je joue',
        'donner du punch au jeu', 'jeu fade', 'chaque appui doit être satisfaisant', 'étincelles quand je ramasse',
      ],
    },
    media: {
      kind: 'youtube', creator: 'grapefrukt', videoId: 'Fy0aCDmgnxg', start: 795,
      caption: { en: 'Count the effects that fire when the ball hits a block.', fr: 'Compte les effets qui se déclenchent quand la balle touche une brique.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Juice (Game Feel)',
    localTerm: { fr: 'Jutosité (ressenti de jeu)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Layered audiovisual feedback on small actions: punchy easing, flashes, particles, sound pitch variation and subtle recoil.',
      fr: 'Une couche de retours visuels et sonores sur chaque action : courbes nerveuses, flashs, particules, variation de hauteur sonore et léger recul.',
    },
    whyItMatters: {
      en: 'It tells the agent to add responsive feedback layers without altering core gameplay rules or hitboxes.',
      fr: 'Ce mot demande d’ajouter des retours nerveux et gratifiants sans modifier les règles du jeu ni les hitboxes.',
    },
    symptoms: {
      en: ['game works but feels lifeless', 'actions feel flat and boring', 'make shooting more satisfying', 'arcade punchiness', 'needs more polish'],
      fr: ['le jeu marche mais manque de vie', 'actions plates et molles', 'rendre les tirs plus satisfaisants', 'nervosité arcade', 'manque de punch'],
    },
    vaguePrompt: {
      en: 'Make the game feel way more fun and punchy when I shoot and hit blocks.',
      fr: 'Rends le jeu plus fun et percutant quand je tire et détruis des blocs.',
    },
    promptTemplate: {
      en: 'Add juice to brick hits: 40ms white flash, scale pop to 1.18 with overshoot easing, 10 debris particles, and +/-8% random pitch variation on the impact sound.',
      fr: 'Ajoute du juice à l’impact sur les briques : flash blanc de 40ms, rebond d’échelle à 1,18 avec courbe overshoot, 10 particules de débris et variation aléatoire de +/-8 % sur la hauteur du son.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.34, 1.56, 0.64, 1],
      durationMs: 520,
    },
  },
  {
    id: 'core-loop',
    media: {
      kind: 'youtube', creator: 'Apox Fox', videoId: 'wTbSrOexWZU', start: 95,
      caption: { en: 'Identify the action that brings the player back to the start of the loop.', fr: 'Repère l’action qui relance le cycle de jeu.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Core Loop',
    localTerm: { fr: 'Boucle de gameplay principale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The repeating 10-to-60-second cycle of actions the player performs constantly, such as aim, shoot, dodge and collect.',
      fr: 'Le cycle d’actions de 10 à 60 secondes que le joueur répète sans cesse, par exemple viser, tirer, esquiver et ramasser.',
    },
    whyItMatters: {
      en: 'It tells the agent to make the minute-to-minute action fun and complete before building menus, shops or lore.',
      fr: 'Ce mot demande de réussir et boucler l’action seconde par seconde avant de coder les menus, la boutique ou l’histoire.',
    },
    symptoms: {
      en: ['do not know what to prototype first', 'too many menus no gameplay', 'minute to minute gameplay', 'basic playable prototype', 'game loop'],
      fr: ['je ne sais pas quoi prototyper en premier', 'trop de menus pas de jeu', 'gameplay seconde par seconde', 'prototype jouable minimal', 'boucle de jeu'],
    },
    vaguePrompt: {
      en: 'Build the main part of my dungeon game first without all the extra stuff.',
      fr: 'Construis d’abord la partie principale de mon jeu de donjon sans tout le reste.',
    },
    promptTemplate: {
      en: 'Prototype only the core loop in one room: enter, fight 3 enemies, dodge telegraphed attacks, collect gold drops, and trigger the next wave. Skip menus and inventory for now.',
      fr: 'Prototype uniquement la core loop dans une seule salle : entrer, combattre 3 ennemis, esquiver leurs attaques annoncées, ramasser l’or et lancer la vague suivante. Ignore menus et inventaire pour l’instant.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Start coding my survivor game with characters, shop, achievements and levels.',
        fr: 'Commence à coder mon jeu survivor avec personnages, boutique, succès et niveaux.',
      },
      precise: {
        en: 'Implement only the 30-second core loop first: auto-fire weapon, enemy wave spawning, XP gem magnet pickup, and instant level-up choice.',
        fr: 'Implémente d’abord uniquement la core loop de 30 secondes : tir automatique, vagues d’ennemis, aimant à gemmes d’XP et choix immédiat au gain de niveau.',
      },
      outcome: {
        en: 'Produces a tight, testable playable loop right away instead of half-built menus.',
        fr: 'Produit tout de suite une boucle jouable et testable au lieu de menus à moitié finis.',
      },
    },
  },
  {
    id: 'meta-loop',
    media: {
      kind: 'youtube', creator: 'Game Design Library', videoId: 'pSadzRjjQmI', start: 193,
      caption: { en: 'Look for the upgrades that carry over to the next run.', fr: 'Repère les améliorations conservées pour la partie suivante.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Meta Loop',
    localTerm: { fr: 'Méta-boucle de progression' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The long-term progression cycle between runs or matches: spending currencies, unlocking upgrades and planning the next attempt.',
      fr: 'Le cycle de progression à long terme entre deux parties : dépenser ses ressources, débloquer des améliorations et préparer l’essai suivant.',
    },
    whyItMatters: {
      en: 'It separates persistent account upgrades saved between sessions from temporary in-run power-ups.',
      fr: 'Ce mot sépare les améliorations permanentes sauvegardées entre les parties des bonus temporaires d’une session.',
    },
    symptoms: {
      en: ['no reason to replay after dying', 'upgrades between runs', 'roguelite hub progression', 'permanent unlocks', 'long term retention'],
      fr: ['aucune raison de rejouer après la mort', 'améliorations entre les parties', 'progression permanente roguelite', 'déblocages durables', 'envie de relancer une partie'],
    },
    vaguePrompt: {
      en: 'Let players keep some stuff when they die so they can buy upgrades before playing again.',
      fr: 'Laisse les joueurs garder des trucs quand ils meurent pour acheter des bonus avant de rejouer.',
    },
    promptTemplate: {
      en: 'Add a meta loop between runs: convert 25% of run score into persistent Shards saved in localStorage, spent in a hub tree for permanent unlocks before starting a fresh run.',
      fr: 'Ajoute une meta loop entre les parties : convertis 25 % du score en Éclats permanents sauvegardés dans localStorage, à dépenser dans un arbre du hub avant de relancer une partie.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add upgrades to the game.',
        fr: 'Ajoute des améliorations au jeu.',
      },
      precise: {
        en: 'Keep temporary in-run perks separate from the persistent meta loop: reset perks on death, but persist Meta Coins and unlocked starter classes.',
        fr: 'Sépare les bonus temporaires de partie et la meta loop persistante : réinitialise les bonus à la mort, mais conserve les pièces méta et les classes débloquées.',
      },
      outcome: {
        en: 'Prevents state mixing between ephemeral run stats and saved long-term unlocks.',
        fr: 'Évite de mélanger les stats temporaires d’une manche avec la sauvegarde à long terme.',
      },
    },
  },
  {
    id: 'finite-state-machine',
    media: {
      kind: 'youtube', creator: 'Bitlytic', videoId: 'ow_Lum-Agbs', start: 358,
      caption: { en: 'Watch what triggers the switch from one enemy state to another.', fr: 'Repère ce qui fait passer l’ennemi d’un état à l’autre.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Finite State Machine (FSM)',
    localTerm: { fr: 'Machine à états finis' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A character can only be in one named state at a time (Idle, Run, Jump, Attack), with explicit rules for switching states.',
      fr: 'Un personnage ne peut être que dans un seul état nommé à la fois (Repos, Course, Saut, Attaque), avec des règles précises de transition.',
    },
    whyItMatters: {
      en: 'It eliminates tangled boolean flags like isJumping && !isAttacking && !isDead that cause impossible animations.',
      fr: 'Ce mot élimine les dizaines de booléens emmêlés qui causent des bugs où le personnage attaque tout en étant mort.',
    },
    symptoms: {
      en: ['player can attack while dead', 'spaghetti booleans isJumping isDashing', 'animations overlap and glitch', 'enemy AI states', 'clean character controller'],
      fr: ['le joueur peut attaquer en étant mort', 'booléens spaghetti partout', 'animations qui se chevauchent', 'états de l’IA ennemie', 'contrôleur de personnage propre'],
    },
    vaguePrompt: {
      en: 'Fix all the bugs where the player dashes, jumps and attacks at the exact same time.',
      fr: 'Corrige tous les bugs où le joueur dash, saute et attaque en même temps.',
    },
    promptTemplate: {
      en: 'Refactor the player controller into an explicit Finite State Machine with states Idle, Move, Jump, Fall, Dash, Attack and Hurt, each having enter(), update(dt) and exit() hooks.',
      fr: 'Refactorise le contrôleur du joueur en Finite State Machine explicite avec les états Idle, Move, Jump, Fall, Dash, Attack et Hurt, chacun doté de méthodes enter(), update(dt) et exit().',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Stop the enemy from shooting while it is stunned or patrolling.',
        fr: 'Empêche l’ennemi de tirer pendant qu’il est étourdi ou en patrouille.',
      },
      precise: {
        en: 'Model the enemy with an FSM (Patrol -> Alert -> Attack -> Stunned) where Stunned interrupts Attack on enter() and transitions back to Alert after 1.2s.',
        fr: 'Modélise l’ennemi avec une FSM (Patrol -> Alert -> Attack -> Stunned) où Stunned interrompt Attack dès enter() et renvoie vers Alert après 1,2 s.',
      },
      outcome: {
        en: 'Replaces fragile nested if-statements with deterministic, mutually exclusive states.',
        fr: 'Remplace des conditions imbriquées fragiles par des états exclusifs et prévisibles.',
      },
    },
  },
  {
    id: 'procedural-generation',
    media: {
      kind: 'youtube', creator: 'Programming Chaos', videoId: 'Pj4owFPH1Hw', start: 128,
      caption: { en: 'Follow the subdivision of the map into rooms.', fr: 'Suis le découpage de la carte en salles.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Procedural Generation',
    localTerm: { fr: 'Génération procédurale' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Creating levels, maps or loot layouts algorithmically from rules and a seed instead of placing everything by hand.',
      fr: 'Créer des niveaux, des cartes ou des salles par algorithme à partir de règles et d’une graine (seed), plutôt qu’à la main.',
    },
    whyItMatters: {
      en: 'It lets you ask for seeded randomness with solvability constraints so every generated map is playable and reproducible.',
      fr: 'Ce mot permet d’exiger une graine reproductible et des contraintes de validité pour qu’aucun niveau généré ne soit bloqué.',
    },
    symptoms: {
      en: ['new dungeon every run', 'random map sometimes impossible to beat', 'infinite world generation', 'shareable map seed', 'roguelike rooms'],
      fr: ['nouveau donjon à chaque partie', 'carte aléatoire parfois impossible à finir', 'monde généré à l’infini', 'code de carte partageable', 'salles de roguelike'],
    },
    vaguePrompt: {
      en: 'Make a new random dungeon map every time the game starts.',
      fr: 'Crée une nouvelle carte de donjon aléatoire à chaque lancement du jeu.',
    },
    promptTemplate: {
      en: 'Generate dungeons procedurally from a seedable PRNG: place 8 to 12 non-overlapping rooms connected by corridors, guarantee a valid path from spawn to boss, and display the seed string.',
      fr: 'Génère le donjon de façon procédurale avec un PRNG à seed : place 8 à 12 salles sans chevauchement reliées par des couloirs, garantis un chemin valide jusqu’au boss et affiche la seed.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Randomly put walls and enemies on the grid.',
        fr: 'Mets des murs et des ennemis au hasard sur la grille.',
      },
      precise: {
        en: 'Use seeded procedural generation (cellular automata + flood-fill connectivity check) so caves look organic and isolated pockets are removed.',
        fr: 'Utilise une génération procédurale à seed (automate cellulaire + vérification de connexité par flood-fill) pour obtenir des grottes naturelles sans zones inaccessibles.',
      },
      outcome: {
        en: 'Guarantees playable, shareable maps instead of chaotic unsolvable layouts.',
        fr: 'Garantit des cartes jouables et reproductibles au lieu d’un chaos parfois bloquant.',
      },
    },
  },
  {
    id: 'pathfinding-astar',
    media: {
      kind: 'youtube', creator: 'ones and zeros', videoId: 'CgW0HPHqFE8', start: 2,
      caption: { en: 'Watch the search spread around obstacles before the route appears.', fr: 'Observe la recherche contourner les obstacles avant que le trajet apparaisse.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Pathfinding (A*)',
    localTerm: { fr: 'Recherche de chemin (A*)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'An algorithm that finds the shortest walkable route around walls and obstacles on a grid or graph.',
      fr: 'Un algorithme qui calcule le chemin praticable le plus court pour contourner les murs et les obstacles sur une grille ou un graphe.',
    },
    whyItMatters: {
      en: 'It stops enemies from walking straight into walls when chasing the player around corners.',
      fr: 'Ce mot évite que les ennemis foncent bêtement contre un mur quand le joueur passe derrière un coin.',
    },
    symptoms: {
      en: ['enemies get stuck on walls', 'zombies walk into obstacles', 'click to move around furniture', 'smart enemy chase', 'grid navigation'],
      fr: ['les ennemis restent coincés contre les murs', 'les monstres foncent dans les obstacles', 'cliquer pour contourner un meuble', 'poursuite intelligente', 'navigation sur grille'],
    },
    vaguePrompt: {
      en: 'Make the enemies smart enough to walk around walls to reach me.',
      fr: 'Rends les ennemis assez intelligents pour contourner les murs jusqu’à moi.',
    },
    promptTemplate: {
      en: 'Implement A* pathfinding on the 16x16 tile grid using Manhattan heuristic, avoiding wall tiles, prevented from cutting solid diagonal corners, and recalculating at most every 250ms.',
      fr: 'Implémente un pathfinding A* sur la grille de tuiles 16x16 avec heuristique de Manhattan, évitement des murs, interdiction de couper les coins pleins en diagonale et recalcul toutes les 250ms maximum.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Move enemy toward player X and Y.',
        fr: 'Déplace l’ennemi vers le X et le Y du joueur.',
      },
      precise: {
        en: 'Follow waypoints computed by A* pathfinding around blocked tiles, falling back to direct steering only when line-of-sight is clear.',
        fr: 'Suis les points de passage calculés par A* autour des tuiles bloquées, avec déplacement direct uniquement si la ligne de vue est dégagée.',
      },
      outcome: {
        en: 'Enemies navigate rooms and corridors smoothly without snagging on corners.',
        fr: 'Les ennemis traversent salles et couloirs proprement sans se bloquer dans les angles.',
      },
    },
  },
  {
    id: 'spatial-audio',
    media: {
      kind: 'youtube', creator: 'SwishSwoosh', videoId: 'Ua0caV61t8Y', start: 3,
      caption: { en: 'Use headphones and listen for changes as the sound source moves relative to the camera.', fr: 'Au casque, écoute les variations quand la distance entre la caméra et la source change.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game audio', fr: 'Audio de jeu' },
    term: 'Spatial Audio',
    localTerm: { fr: 'Audio spatialisé' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Positioning sound effects in 2D or 3D space so volume drops with distance and pans left or right relative to the listener.',
      fr: 'Positionner les bruitages dans l’espace 2D ou 3D pour que le volume baisse avec la distance et bascule à gauche ou à droite selon la position.',
    },
    whyItMatters: {
      en: 'It gives the player directional awareness of off-screen hazards instead of blasting every sound equally loud.',
      fr: 'Ce mot permet au joueur de localiser un danger hors écran à l’oreille au lieu d’entendre toute la carte au même volume.',
    },
    symptoms: {
      en: ['can hear enemies from across the entire map', 'no stereo direction for footsteps', 'sounds all play at full volume', 'positional sound effects', 'offscreen enemy cue'],
      fr: ['j’entends les ennemis à l’autre bout de la carte', 'aucune direction gauche droite pour les pas', 'tous les sons jouent à fond', 'son selon la distance', 'indice sonore hors écran'],
    },
    vaguePrompt: {
      en: 'Make explosions quieter when they happen far away and come from the side where they happened.',
      fr: 'Rends les explosions moins fortes quand elles sont loin et fais-les venir du bon côté.',
    },
    promptTemplate: {
      en: 'Route world SFX through spatial audio relative to the camera center: linear distance falloff from 100% under 150px to 0% beyond 900px, and stereo pan mapped across viewport width.',
      fr: 'Passe les bruitages du monde en spatial audio par rapport au centre caméra : atténuation linéaire de 100 % sous 150px à 0 % au-delà de 900px, et panoramique stéréo calé sur la largeur d’écran.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Play turret_shoot.wav whenever any turret fires.',
        fr: 'Joue turret_shoot.wav dès qu’une tourelle tire.',
      },
      precise: {
        en: 'Play turret_shoot.wav with 2D spatial audio (maxRadius: 800px, stereo pan from dx / 500) and skip playback completely when outside audible range.',
        fr: 'Joue turret_shoot.wav en spatial audio 2D (rayon max : 800px, panoramique stéréo selon dx / 500) et ignore la lecture hors de portée audible.',
      },
      outcome: {
        en: 'Clears audio clutter and turns stereo panning into readable gameplay feedback.',
        fr: 'Évite la cacophonie et transforme le son stéréo en repère de jeu lisible.',
      },
    },
  },
  {
    id: 'ragdoll-physics',
    describedAs: {
      en: [
        'bodies fall like planks', 'same death pose every time', 'limbs go limp', 'tumble down stairs',
        'flop like a doll', 'dead enemies look stiff', 'body bounces off walls', 'unnatural character physics',
      ],
      fr: [
        'corps qui tombent comme des planches', 'toujours la même pose de mort', 'membres tout mous', 'dégringoler les escaliers',
        'tomber comme une poupée', 'ennemis morts trop raides', 'corps qui rebondit contre les murs', 'physique du personnage artificielle',
      ],
    },
    media: {
      kind: 'youtube', creator: 'DiigitalApex', videoId: 'zqhwHgXErbk', start: 10,
      caption: { en: 'Watch the skater’s limbs react separately to the fall.', fr: 'Observe comment chaque membre du skateur réagit à la chute.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Physics', fr: 'Physique' },
    term: 'Ragdoll Physics',
    localTerm: { fr: 'Physique ragdoll (poupée de chiffon)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Replacing canned character animations with jointed physical limbs that tumble, bounce and drape over stairs or ledges on knockout.',
      fr: 'Remplacer l’animation précalculée d’un personnage par des membres articulés soumis à la physique qui tombent et rebondissent sur le décor.',
    },
    whyItMatters: {
      en: 'It lets you specify joint angle limits and damping so knocked-out bodies react dynamically without twisting unnaturally.',
      fr: 'Ce mot permet de fixer des limites d’angles articulaires et un amortissement pour des chutes dynamiques sans torsions absurdes.',
    },
    symptoms: {
      en: ['same boring death animation every time', 'body floats over ledge when killed', 'floppy physics knockout', 'limbs react to explosion', 'funny physics fall'],
      fr: ['toujours la même animation de mort rigide', 'corps qui flotte dans le vide au bord', 'chute physique réaliste ou comique', 'projection par une explosion', 'membres articulés'],
    },
    vaguePrompt: {
      en: 'When an enemy dies, make their body flop down the stairs using physics.',
      fr: 'Quand un ennemi meurt, fais tomber son corps dans les escaliers avec la physique.',
    },
    promptTemplate: {
      en: 'On enemy knockout, disable the animator and activate ragdoll physics: 6 rigid segments with hinge angle limits, inherit the killing blow impulse, and freeze bodies to sleep after 2.5s.',
      fr: 'Au KO d’un ennemi, coupe l’animateur et active une physique ragdoll : 6 segments rigides avec limites d’angle sur les charnières, impulsion du coup final et mise en veille physique après 2,5 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Turn on physics joints on character limbs when dead.',
        fr: 'Active des joints physiques sur les membres à la mort.',
      },
      precise: {
        en: 'Switch from kinematic capsule to angular-constrained ragdoll on KO, transfer current velocity + hit impulse, and put bodies to sleep once velocity < 5 px/s.',
        fr: 'Bascule de la capsule cinématique au ragdoll à angles limités au KO, transfère la vitesse + l’impulsion du coup, puis fige les corps dès que la vitesse passe sous 5 px/s.',
      },
      outcome: {
        en: 'Prevents wild limb spinning and protects frame rate once bodies settle.',
        fr: 'Empêche les membres de tournoyer follement et préserve les performances une fois au sol.',
      },
    },
  },
  {
    id: 'object-pooling',
    media: {
      kind: 'youtube', creator: 'Unity', videoId: 'U08ScgT3RVM', start: 49,
      caption: { en: 'Track which objects return to the pool for reuse.', fr: 'Repère les objets qui retournent dans la réserve pour resservir.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Object Pooling',
    localTerm: { fr: 'Pool d’objets (recyclage)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Pre-allocating a fixed stash of bullets, particles or enemies and recycling inactive ones instead of creating and destroying them every frame.',
      fr: 'Pré-créer une réserve fixe de balles, particules ou ennemis et recycler ceux qui deviennent inactifs au lieu d’allouer et détruire en continu.',
    },
    whyItMatters: {
      en: 'It eliminates garbage-collection stutters during bullet-hell waves or rapid particle bursts.',
      fr: 'Ce mot élimine les micro-saccades liées au ramasse-miettes mémoire lors des tirs rapides ou des vagues massives.',
    },
    symptoms: {
      en: ['game stutters when firing fast', 'lag spikes with lots of bullets', 'garbage collection freeze', 'bullet hell optimization', 'too many particles lag'],
      fr: ['le jeu saccade quand je tire vite', 'pics de lag avec beaucoup de projectiles', 'micro-gel en plein combat', 'optimiser un bullet hell', 'trop de particules ralentissent'],
    },
    vaguePrompt: {
      en: 'Stop the game from lagging every few seconds when lots of bullets and sparks spawn.',
      fr: 'Empêche le jeu de saccader toutes les quelques secondes quand il y a plein de balles.',
    },
    promptTemplate: {
      en: 'Use object pooling for projectiles and hit sparks: pre-allocate 300 bullets and 500 particles at startup, reset and reuse inactive instances via acquire()/release(), with zero runtime new allocations.',
      fr: 'Utilise l’object pooling pour les projectiles et étincelles : pré-alloue 300 balles et 500 particules au démarrage, réinitialise et recycle via acquire()/release(), sans aucune allocation pendant le jeu.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 8,
      beforeStyle: { gridTemplateColumns: 'repeat(8, 1fr)', opacity: '0.45', gap: '3px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' },
    },
  },
  {
    id: 'delta-time',
    describedAs: {
      en: [
        'game runs faster at high fps', 'movement tied to refresh rate', 'twice as fast at 120 fps', 'slow motion on old phones',
        'speed depends on computer', 'same speed on every screen', 'movement per second', 'timer runs fast',
      ],
      fr: [
        'jeu accéléré quand les fps montent', 'mouvement lié à la fréquence', 'deux fois plus vite à 120 fps', 'ralenti sur vieux téléphone',
        'vitesse selon le pc', 'même vitesse sur tous les écrans', 'déplacement par seconde', 'chrono trop rapide',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Dilaura Dev', videoId: 'utbb1a2FmWA', start: 98,
      caption: { en: 'Compare motion at different frame rates over the same elapsed time.', fr: 'Compare le mouvement sur une même durée à différentes fréquences d’affichage.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Engine loop', fr: 'Boucle moteur' },
    term: 'Delta Time',
    localTerm: { fr: 'Temps delta (dt)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The elapsed time in seconds since the previous frame, used to scale movement speeds so gameplay runs identically at 60Hz or 144Hz.',
      fr: 'Le temps écoulé en secondes depuis l’image précédente, utilisé pour multiplier les vitesses afin que le jeu tourne à la même allure à 60 Hz ou 144 Hz.',
    },
    whyItMatters: {
      en: 'It prevents characters from running twice as fast on a 120Hz monitor or teleporting after an alt-tab.',
      fr: 'Ce mot évite que le personnage coure deux fois plus vite sur un écran 120 Hz ou traverse un mur après un retour sur l’onglet.',
    },
    symptoms: {
      en: ['game runs twice as fast on 144hz monitor', 'player teleports after switching browser tabs', 'speed changes with FPS', 'slow motion when frame rate drops', 'frame rate dependent movement'],
      fr: ['le jeu va deux fois plus vite sur un écran 144 Hz', 'téléportation en revenant sur l’onglet', 'la vitesse change selon les FPS', 'ralenti quand le jeu rame', 'vitesse liée aux images par seconde'],
    },
    vaguePrompt: {
      en: 'My friend has a fast monitor and my game runs way too fast on their screen, fix it.',
      fr: 'Mon ami a un écran rapide et mon jeu tourne beaucoup trop vite chez lui, corrige ça.',
    },
    promptTemplate: {
      en: 'Express all velocities in pixels per second multiplied by delta time (dt in seconds), and clamp dt to a maximum of 0.05s so tabbing back never causes huge position jumps.',
      fr: 'Exprime toutes les vitesses en pixels par seconde multipliées par le delta time (dt en secondes), et plafonne dt à 0,05 s maximum pour éviter tout bond géant au retour sur l’onglet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Move the player with player.x += 5 every requestAnimationFrame.',
        fr: 'Avance le joueur avec player.x += 5 à chaque requestAnimationFrame.',
      },
      precise: {
        en: 'Compute dt = Math.min((now - last) / 1000, 0.05) and update player.x += 300 * dt so speed stays 300 px/s at any refresh rate.',
        fr: 'Calcule dt = Math.min((now - last) / 1000, 0.05) et mets à jour player.x += 300 * dt pour garder 300 px/s quelle que soit la fréquence d’écran.',
      },
      outcome: {
        en: 'Identical gameplay speed across 30Hz laptops, 60Hz screens and 240Hz gaming monitors.',
        fr: 'Une vitesse de jeu identique sur portable à 30 Hz, écran 60 Hz ou moniteur 240 Hz.',
      },
    },
  },
  {
    id: 'fixed-timestep',
    describedAs: {
      en: [
        'physics changes with fps', 'jumpy collisions', 'simulation runs unevenly', 'objects shake at rest',
        'constant physics updates', 'same fall on every machine', 'physics gets weird when game slows', 'unstable landings',
      ],
      fr: [
        'physique différente selon les fps', 'collisions saccadées', 'simulation irrégulière', 'objets qui tremblent au repos',
        'calcul physique régulier', 'même chute sur chaque machine', 'physique bizarre quand le jeu ralentit', 'atterrissages instables',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Iggy Zuk', videoId: 'V8Lv4onSbIQ', start: 1,
      caption: { en: 'Follow the red dot as rendering fills the gaps between physics updates.', fr: 'Suis le point rouge entre deux mises à jour de la simulation physique.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Engine loop', fr: 'Boucle moteur' },
    term: 'Fixed Timestep',
    localTerm: { fr: 'Pas de temps fixe' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Advancing physics and collisions in constant time slices (such as 1/60s) via an accumulator, decoupled from variable rendering frames.',
      fr: 'Faire avancer la physique et les collisions par tranches de temps constantes (comme 1/60 s) via un accumulateur, séparément de l’affichage.',
    },
    whyItMatters: {
      en: 'It makes jump heights deterministic and stops fast objects from tunneling through thin walls during a lag spike.',
      fr: 'Ce mot rend la hauteur des sauts 100 % reproductible et empêche une balle rapide de traverser un mur lors d’une baisse de FPS.',
    },
    symptoms: {
      en: ['jump height changes slightly every time', 'bullets pass through thin walls on lag', 'physics simulation explodes', 'replay desyncs', 'inconsistent gravity'],
      fr: ['la hauteur de saut varie légèrement', 'les balles traversent les murs quand ça rame', 'la physique explose', 'replays désynchronisés', 'gravité irrégulière'],
    },
    vaguePrompt: {
      en: 'Make sure physics and jumps always reach the exact same height even if FPS fluctuates.',
      fr: 'Fais en sorte que la physique et les sauts atteignent toujours exactement la même hauteur même si les FPS bougent.',
    },
    promptTemplate: {
      en: 'Run physics in a fixed timestep loop at 60Hz (STEP = 1/60s) using a time accumulator capped at 0.25s, and interpolate render positions using accumulator / STEP for smooth display.',
      fr: 'Exécute la physique en fixed timestep à 60 Hz (STEP = 1/60 s) avec un accumulateur plafonné à 0,25 s, et interpole les positions d’affichage avec accumulator / STEP pour un rendu fluide.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Update gravity and collisions directly inside the render callback.',
        fr: 'Mets à jour la gravité et les collisions directement dans la boucle de rendu.',
      },
      precise: {
        en: 'Step physics in fixed 16.667ms increments via an accumulator and interpolate sprite transforms between previous and current physics states.',
        fr: 'Avance la physique par pas fixes de 16,667ms via un accumulateur et interpole l’affichage des sprites entre l’état précédent et l’état courant.',
      },
      outcome: {
        en: 'Delivers deterministic collisions and identical jump arcs on every machine.',
        fr: 'Assure des collisions déterministes et des courbes de saut identiques sur chaque machine.',
      },
    },
  },
  {
    id: 'fog-of-war',
    media: {
      kind: 'youtube', creator: 'Game Dev Guide', videoId: 'wxVgIH0j8Wg', start: 1174,
      caption: { en: 'Watch which hexagons become visible as the map is explored.', fr: 'Regarde quelles cases hexagonales se dévoilent pendant l’exploration.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Fog of War',
    localTerm: { fr: 'Brouillard de guerre' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Hiding unexplored map areas in darkness and dimming visited rooms outside current sight range to hide enemy movements.',
      fr: 'Plonger dans le noir les zones inexplorées et assombrir les salles déjà visitées hors du champ de vision actuel pour cacher les ennemis.',
    },
    whyItMatters: {
      en: 'It distinguishes three visibility states (unexplored, explored memory, currently visible) instead of a simple black circle.',
      fr: 'Ce mot distingue trois états précis (inconnu, décor mémorisé, vision active) au lieu d’un simple masque rond.',
    },
    symptoms: {
      en: ['player can see the whole dungeon immediately', 'hide enemies outside vision range', 'RTS map darkness', 'remember explored rooms but hide monsters', 'vision cone'],
      fr: ['on voit tout le donjon dès le début', 'cacher les ennemis hors de vue', 'zones sombres façon RTS', 'garder le plan exploré mais cacher les monstres', 'champ de vision'],
    },
    vaguePrompt: {
      en: 'Make the map dark until I walk there, and hide enemies if I leave the room.',
      fr: 'Rends la carte sombre tant que je n’y suis pas allé, et cache les ennemis quand je quitte la salle.',
    },
    promptTemplate: {
      en: 'Implement 3-state Fog of War: 100% black for unseen tiles, 55% dimmed terrain-only for previously explored tiles, and full brightness with enemies rendered inside an 8-tile line-of-sight radius.',
      fr: 'Implémente un Fog of War à 3 états : noir complet sur les tuiles jamais vues, décor assombri à 55 % sans ennemis sur les tuiles déjà explorées, et visibilité complète dans un rayon de vue de 8 tuiles.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 6,
      beforeStyle: { opacity: '0.25', filter: 'blur(3px)' },
      afterStyle: { opacity: '1', filter: 'none' },
    },
  },
  {
    id: 'frame-budget',
    describedAs: {
      en: [
        'game stutters in crowds', 'frames arrive unevenly', 'game lags with many objects', 'choppy despite high fps',
        'keep a steady frame rate', 'occasional frame drops', 'gameplay skips frames', 'smooth even in busy scenes',
      ],
      fr: [
        'jeu saccadé dans la foule', 'images irrégulières', 'ça rame avec plein de trucs', 'pas fluide malgré les fps',
        'garder une cadence stable', 'chutes de fps par moments', 'jeu qui saute des images', 'fluide même quand la scène est chargée',
      ],
    },
    media: {
      kind: 'youtube', creator: 'DevForge Unity', videoId: 'RraxKOV7wTw', start: 3,
      caption: { en: 'Compare the time spent on a frame with the target on the graph.', fr: 'Compare le temps de calcul d’une image à la cible du graphique.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Frame Budget (16.6ms)',
    localTerm: { fr: 'Budget temps par image (16,6ms)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The strict maximum milliseconds available to run input, AI, physics and rendering for a single frame (16.67ms for 60 FPS, 8.33ms for 120 FPS).',
      fr: 'Le nombre maximal de millisecondes disponibles pour traiter entrées, IA, physique et rendu sur une seule image (16,67ms à 60 FPS, 8,33ms à 120 FPS).',
    },
    whyItMatters: {
      en: 'It gives the agent a hard millisecond ceiling to profile against and spread heavy work across multiple frames.',
      fr: 'Ce mot fixe à l’agent un plafond chiffré en millisecondes pour profiler et étaler les calculs lourds sur plusieurs images.',
    },
    symptoms: {
      en: ['FPS drops below 60 during combat', 'frame hitch when enemies calculate paths', 'keep web game smooth', 'how fast does my game loop need to be', 'stutter every second'],
      fr: ['les FPS tombent sous 60 en combat', 'accroc quand tous les ennemis calculent leur chemin', 'garder un jeu web fluide', 'temps de calcul trop long par image', 'saccade régulière'],
    },
    vaguePrompt: {
      en: 'Optimize my game loop so it never drops frames when lots of things happen.',
      fr: 'Optimise ma boucle de jeu pour qu’elle ne perde jamais d’images quand il se passe plein de choses.',
    },
    promptTemplate: {
      en: 'Keep total work inside a 16.6ms frame budget: profile update() vs render(), cap A* pathfinding requests to a queue of 4 agents per frame, and cull off-screen draw calls.',
      fr: 'Maintiens la boucle sous un frame budget de 16,6ms : mesure séparément update() et render(), limite la file de requêtes A* à 4 ennemis par image et ignore le dessin des entités hors écran.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Make the AI and rendering faster.',
        fr: 'Rends l’IA et l’affichage plus rapides.',
      },
      precise: {
        en: 'Budget 4ms max for AI/physics and 8ms for Canvas rendering so every frame finishes well under the 16.6ms 60fps ceiling.',
        fr: 'Alloue au maximum 4ms à l’IA/physique et 8ms au rendu Canvas pour boucler chaque image largement sous le plafond de 16,6ms à 60 FPS.',
      },
      outcome: {
        en: 'Turns vague optimization into measurable per-subsystem millisecond limits.',
        fr: 'Transforme une demande floue en limites mesurables en millisecondes par sous-système.',
      },
    },
  },
  {
    id: 'collision-layers-masks',
    media: {
      kind: 'youtube', creator: 'Branno', videoId: '9k8cMzv0ZNo', start: 12,
      caption: { en: 'Check which layer each object belongs to and which ones it detects.', fr: 'Repère la couche de chaque objet et celles qu’il détecte.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Collisions', fr: 'Collisions' },
    term: 'Collision Layers / Masks',
    localTerm: { fr: 'Couches et masques de collision' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Bitflags defining what category an object belongs to (its layer) and which categories it is allowed to collide with (its mask).',
      fr: 'Des indicateurs binaires qui définissent à quelle catégorie appartient un objet (layer) et quelles catégories il peut toucher (mask).',
    },
    whyItMatters: {
      en: 'It cleanly prevents player bullets from hitting the player or enemy projectiles from colliding with other enemies.',
      fr: 'Ce mot évite proprement que le joueur se touche avec ses propres tirs ou que les ennemis bloquent leurs propres projectiles.',
    },
    symptoms: {
      en: ['player shoots themselves with their own bullet', 'enemies block enemy bullets', 'let player walk through coins but hit walls', 'ghost mode through certain walls', 'selective collision'],
      fr: ['le joueur se blesse avec ses propres balles', 'les ennemis bloquent les tirs ennemis', 'traverser les alliés mais pas les murs', 'filtrer qui touche quoi', 'collision sélective'],
    },
    vaguePrompt: {
      en: 'Stop my bullets from hitting me and stop enemies from shooting each other.',
      fr: 'Empêche mes balles de me toucher et empêche les ennemis de se tirer dessus entre eux.',
    },
    promptTemplate: {
      en: 'Define collision layers as bitflags (WORLD=1, PLAYER=2, ENEMY=4, PLAYER_PROJ=8, ENEMY_PROJ=16, PICKUP=32) and assign explicit collision masks so projectiles only hit opposing actors and WORLD.',
      fr: 'Définis des collision layers en bitflags (WORLD=1, PLAYER=2, ENEMY=4, PLAYER_PROJ=8, ENEMY_PROJ=16, PICKUP=32) et des masks explicites pour que chaque projectile ne touche que le camp adverse et WORLD.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      itemCount: 3,
      beforeStyle: { opacity: '0.4', zIndex: '1' },
      afterStyle: { zIndex: '6', transform: 'translateY(-4px)' },
    },
  },
  {
    id: 'navmesh',
    media: {
      kind: 'youtube', creator: 'Code Monkey', videoId: 'atCOd4o7tG4', start: 8,
      caption: { en: 'Look for the blue surface that marks where the agent can walk.', fr: 'Repère la surface bleue où le personnage peut marcher.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'NavMesh',
    localTerm: { fr: 'Maillage de navigation' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A network of convex walkable polygons baked over freeform 2D or 3D floors so AI agents steer smoothly without snapping to a square grid.',
      fr: 'Un réseau de polygones praticables calculé sur le sol d’un niveau 2D libre ou 3D pour que les ennemis se déplacent avec fluidité sans grille carrée.',
    },
    whyItMatters: {
      en: 'It gives natural diagonal and curved movement in 3D or non-grid worlds at a fraction of fine-grid A* cost.',
      fr: 'Ce mot offre des trajectoires fluides en 3D ou hors grille, bien plus légères qu’une grille A* minuscule.',
    },
    symptoms: {
      en: ['3D enemies walk in robotic zigzags', 'NPC walks off ledges or through ramps', 'freeform movement around obstacles', 'Three.js enemy navigation', 'smooth path around rocks'],
      fr: ['ennemis 3D qui marchent en zigzag robotique', 'PNJ qui tombe des rebords ou bloque sur les rampes', 'navigation fluide sans grille', 'déplacement IA dans Three.js', 'contourner des rochers naturellement'],
    },
    vaguePrompt: {
      en: 'Let NPCs walk naturally across bridges, ramps and rooms in my 3D level.',
      fr: 'Permets aux PNJ de marcher naturellement sur les ponts, les rampes et les salles de mon niveau 3D.',
    },
    promptTemplate: {
      en: 'Generate a NavMesh over surfaces with slope < 40 degrees and agent radius padding of 0.45m, then steer agents along funnel-smoothed polygon portals.',
      fr: 'Génère un NavMesh sur les surfaces de pente inférieure à 40 degrés avec une marge de rayon d’agent de 0,45 m, puis guide les ennemis via un lissage en entonnoir (funnel) entre polygones.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use a tiny 10cm square grid for 3D enemy pathfinding.',
        fr: 'Utilise une toute petite grille de 10 cm pour déplacer les ennemis 3D.',
      },
      precise: {
        en: 'Bake a polygon NavMesh padded by agent radius and smooth paths with the string-pulling funnel algorithm.',
        fr: 'Génère un NavMesh polygonal élargi du rayon de l’agent et lisse les trajectoires avec l’algorithme d’entonnoir (string-pulling).',
      },
      outcome: {
        en: 'Cuts memory and CPU drastically while eliminating robotic 8-way grid zigzags.',
        fr: 'Réduit fortement le coût CPU et supprime les déplacements robotiques en escalier.',
      },
    },
  },
  {
    id: 'difficulty-curve',
    media: {
      kind: 'youtube', creator: 'Madbook', videoId: 'GCQiktmq9T0', start: 39,
      caption: { en: 'Trace the peaks and dips in the challenge curve.', fr: 'Suis les pics et les creux de la courbe de difficulté.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Difficulty Curve / Flow Channel',
    localTerm: { fr: 'Courbe de difficulté (canal de flow)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pacing challenge upward in waves—alternating intense peaks with brief breathers—so players stay between boredom and frustration.',
      fr: 'Faire monter le défi par vagues, en alternant pics de tension et courtes respirations, pour maintenir le joueur entre l’ennui et la frustration.',
    },
    whyItMatters: {
      en: 'It replaces naive linear enemy scaling (which quickly becomes an impossible wall) with paced waves and relief moments.',
      fr: 'Ce mot remplace une hausse linéaire brutale (qui devient vite un mur infranchissable) par un rythme maîtrisé avec temps de répit.',
    },
    symptoms: {
      en: ['game starts too slow then gets impossible', 'wave 5 is an unfair difficulty spike', 'players get exhausted without breaks', 'pacing enemy waves', 'keep game challenging'],
      fr: ['le début est ennuyeux puis ça devient impossible', 'pic de difficulté brutal à la vague 5', 'joueur épuisé sans pause', 'rythmer les vagues d’ennemis', 'équilibrer la difficulté'],
    },
    vaguePrompt: {
      en: 'Make the game get harder as you play without becoming unfair all of a sudden.',
      fr: 'Rends le jeu de plus en plus dur sans qu’il devienne injuste d’un seul coup.',
    },
    promptTemplate: {
      en: 'Shape the difficulty curve in 3-wave cycles: ramp threat budget +18% on waves 1-2, peak with an elite on wave 3, then drop budget by 20% with a heal pickup on wave 4 before climbing higher.',
      fr: 'Structure la courbe de difficulté par cycles de 3 vagues : hausse du budget de menace de +18 % sur les vagues 1 et 2, pic avec un élite en vague 3, puis répit à -20 % avec soin en vague 4 avant de remonter.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.9, 0, 0.95, 1],
      afterBezier: [0.4, 0.15, 0.6, 0.85],
      durationMs: 1400,
    },
  },
  {
    id: 'rubber-banding',
    media: {
      kind: 'youtube', creator: 'solar15', videoId: '05F-8Q5N1ck', start: 8,
      caption: { en: 'Watch the gap between the leader and the chasing karts.', fr: 'Surveille l’écart entre le premier et les karts qui le suivent.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Rubber Banding',
    localTerm: { fr: 'Effet élastique (rattrapage)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Subtly boosting trailing competitors or easing pressure on a struggling player so races and chases stay tense until the finish.',
      fr: 'Aider légèrement les poursuivants distancés ou relâcher la pression sur un joueur en difficulté pour que la course reste tendue jusqu’au bout.',
    },
    whyItMatters: {
      en: 'It lets you bound catch-up multipliers strictly so races stay exciting without feeling blatantly rigged.',
      fr: 'Ce mot permet de plafonner finement l’aide au rattrapage pour garder du suspense sans que le joueur se sente volé.',
    },
    symptoms: {
      en: ['one crash ruins the whole race', 'AI racers fall way behind and disappear', 'AI cheats on the final lap', 'keep chase tense', 'kart game balance'],
      fr: ['une seule erreur ruine toute la course', 'les adversaires IA sont largués trop loin', 'l’IA triche dans le dernier tour', 'garder une poursuite tendue', 'équilibrage jeu de course'],
    },
    vaguePrompt: {
      en: 'Keep the AI cars close to the player so the race does not become boring.',
      fr: 'Garde les voitures IA proches du joueur pour que la course ne devienne pas ennuyeuse.',
    },
    promptTemplate: {
      en: 'Apply subtle rubber banding to AI racers: cap top-speed bonus at +7% when more than 120m behind and -4% when more than 80m ahead, and disable any boost during the final 300m.',
      fr: 'Applique un rubber banding subtil aux pilotes IA : plafonne le bonus de vitesse à +7 % au-delà de 120 m de retard et -4 % au-delà de 80 m d’avance, et coupe tout bonus dans les 300 derniers mètres.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.65, 0, 0.2, 1],
      durationMs: 1100,
    },
  },
  {
    id: 'risk-reward-loop',
    media: {
      kind: 'youtube', creator: 'Rodgers LeFlore', videoId: 'OdkLyVl1T2I', start: 21,
      caption: { en: 'Watch the health bar when the player strikes back after taking damage.', fr: 'Observe la vie récupérée quand le joueur riposte juste après un coup.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Risk-Reward Loop',
    localTerm: { fr: 'Boucle risque-récompense' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tempting the player to take optional danger—like fighting close, holding a charge longer, or pushing one room deeper—for exponentially better payoffs.',
      fr: 'Inciter le joueur à prendre un risque volontaire, comme jouer au corps à corps ou pousser une salle de plus, en échange d’un gain nettement supérieur.',
    },
    whyItMatters: {
      en: 'It discourages passive camping by tying the best resources or score multipliers directly to bold play.',
      fr: 'Ce mot décourage le jeu passif ou trop prudent en liant les meilleures récompenses à une prise de risque choisie.',
    },
    symptoms: {
      en: ['players just camp in the corner safely', 'no incentive to play aggressively', 'greed mechanic like Dark Souls or Ultrakill', 'cash out or push further', 'combat is too passive'],
      fr: ['les joueurs campent dans un coin sans bouger', 'aucune raison de jouer agressif', 'mécanique de prise de risque', 'encaisser son butin ou continuer', 'combat trop passif'],
    },
    vaguePrompt: {
      en: 'Give players a reason to stop hiding in the corner and actually take risks.',
      fr: 'Donne aux joueurs une bonne raison d’arrêter de se cacher dans un coin et de prendre des risques.',
    },
    promptTemplate: {
      en: 'Add a risk-reward loop: coins vanish after 3.5s so players must leave cover, grazing enemy bullets within 18px charges super meter 3x faster, and banking loot ends the streak multiplier.',
      fr: 'Ajoute une boucle risque-récompense : les pièces disparaissent après 3,5 s pour forcer à sortir à découvert, frôler un projectile à moins de 18px charge la jauge 3x plus vite, et encaisser remet le multiplicateur à zéro.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Drop healing potions randomly across the arena.',
        fr: 'Fais tomber des potions de soin au hasard dans l’arène.',
      },
      precise: {
        en: 'Tie healing to a risk-reward mechanic: melee hits within 2s after taking damage recover 60% of lost HP (rally health), rewarding aggressive counterplay.',
        fr: 'Lie le soin à une mécanique risque-récompense : frapper au corps à corps dans les 2 s suivant un dégât rend 60 % des PV perdus, pour récompenser la contre-attaque.',
      },
      outcome: {
        en: 'Turns timid kiting into exciting, deliberate player decisions under pressure.',
        fr: 'Transforme la fuite prudente en décisions tendues et assumées sous pression.',
      },
    },
  },
  {
    id: 'cooldown-telegraph',
    media: {
      kind: 'youtube', creator: 'Hosein GameLab', videoId: 'Y0noXnh78q4', start: 379,
      caption: { en: 'Follow the circular fill on the ability icon.', fr: 'Suis le remplissage circulaire de l’icône de compétence.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Cooldown Telegraph',
    localTerm: { fr: 'Signal de fin de recharge' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A diegetic flash, sound tick or radial sweep near the character showing when a dash or skill is ready again without looking down at the corner HUD.',
      fr: 'Un flash, un clic sonore ou un arc près du personnage qui signale qu’un dash ou un pouvoir est rechargé sans quitter l’action des yeux.',
    },
    whyItMatters: {
      en: 'It keeps the player’s eyes on enemy attacks instead of glancing at tiny bottom-bar timers.',
      fr: 'Ce mot garde le regard du joueur fixé sur l’action plutôt que sur une petite icône tout en bas de l’écran.',
    },
    symptoms: {
      en: ['I die while looking at my cooldown bar', 'hard to tell when dash is ready', 'ability ready flash on character', 'sound cue when skill recharges', 'HUD tunnel vision'],
      fr: ['je meurs en regardant ma barre de recharge', 'difficile de savoir quand le dash revient', 'flash sur le perso quand le sort est prêt', 'petit son de fin de cooldown', 'yeux rivés sur le bas de l’écran'],
    },
    vaguePrompt: {
      en: 'Make it obvious when my dash is ready again so I do not have to stare at the bottom corner.',
      fr: 'Rends visible le moment où mon dash est prêt sans que j’aie à fixer le coin de l’écran.',
    },
    promptTemplate: {
      en: 'Add a cooldown telegraph for the dash: show a subtle 24px radial arc below the player feet while recharging, and trigger a brief cyan rim-flash plus a soft chime the instant it hits 100%.',
      fr: 'Ajoute un cooldown telegraph pour le dash : affiche un discret arc circulaire de 24px sous les pieds pendant la recharge, puis un bref flash cyan sur le contour et un son léger dès qu’il atteint 100 %.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Put a countdown number on the bottom-left dash icon.',
        fr: 'Mets un chiffre de compte à rebours sur l’icône du dash en bas à gauche.',
      },
      precise: {
        en: 'Keep the HUD icon AND add an on-character cooldown telegraph (brief silhouette glint + distinct soft tick) on recharge completion.',
        fr: 'Garde l’icône du HUD ET ajoute un cooldown telegraph directement sur le personnage (reflet bref sur la silhouette + clic sonore doux) à la fin de la recharge.',
      },
      outcome: {
        en: 'Players react immediately in peripheral vision while keeping eyes on threats.',
        fr: 'Le joueur perçoit la disponibilité en vision périphérique sans lâcher les menaces des yeux.',
      },
    },
  },
  {
    id: 'hit-confirm',
    media: {
      kind: 'youtube', creator: 'Chris_F', videoId: 'HIlFiomABSs', start: 8,
      caption: { en: 'Compare the impact cues on a hit and a block.', fr: 'Compare les signaux d’impact selon que le coup passe ou est bloqué.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Hit Confirm',
    localTerm: { fr: 'Confirmation de touche' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Unmistakable instant audiovisual cues—distinct spark, crisp sound and cancel window—telling the player an attack connected rather than whiffed or got blocked.',
      fr: 'Des signaux visuels et sonores immédiats et distincts (étincelle, son net, fenêtre d’enchaînement) qui confirment qu’un coup a touché au lieu d’être paré ou dans le vide.',
    },
    whyItMatters: {
      en: 'It lets players visually verify contact within ~250ms before committing to a risky follow-up finisher.',
      fr: 'Ce mot permet au joueur de vérifier en ~250ms que son coup est passé avant d’engager une attaque finale risquée.',
    },
    symptoms: {
      en: ['cannot tell if my shot hit or was blocked', 'blocked hits look the same as damage hits', 'crosshair hitmarker', 'combo follow-up feels blind', 'clear combat feedback'],
      fr: ['impossible de voir si mon coup est passé ou bloqué', 'coup paré identique à un coup réussi', 'marqueur de touche sur le viseur', 'enchaînement de combo à l’aveugle', 'lisibilité des impacts'],
    },
    vaguePrompt: {
      en: 'Make it super clear whether my attack actually damaged the enemy or hit their shield.',
      fr: 'Rends très clair si mon attaque a vraiment blessé l’ennemi ou tapé dans son bouclier.',
    },
    promptTemplate: {
      en: 'Differentiate hit confirms clearly: clean hits trigger an orange slash spark, meaty crunch SFX, 50ms hitstop and a 220ms combo-followup window; blocked hits emit blue sparks, metallic clang and zero combo cancel.',
      fr: 'Différencie nettement le hit confirm : un coup valide déclenche une étincelle orange, un son sourd d’impact, 50ms de hitstop et 220ms de fenêtre de combo ; un coup bloqué produit des étincelles bleues, un son métallique et aucun enchaînement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Play a hit sound whenever the sword touches an enemy.',
        fr: 'Joue un son d’impact dès que l’épée touche un ennemi.',
      },
      precise: {
        en: 'Split hit confirm states into Whiff, Blocked (blue spark + metallic ping) and Clean Hit (amber flash + crunch + 220ms special-cancel window).',
        fr: 'Sépare les retours en Coup dans le vide, Bloqué (étincelle bleue + tintement) et Hit Confirm franc (flash ambre + impact lourd + fenêtre d’annulation de 220ms).',
      },
      outcome: {
        en: 'Makes combat readable at a glance and rewards reactive combo decisions.',
        fr: 'Rend le combat lisible instantanément et récompense les décisions réactives.',
      },
    },
  },
  {
    id: 'animation-canceling',
    media: {
      kind: 'youtube', creator: 'Jazzy\'s Games', videoId: '7ulA0W4lbJE', start: 21,
      caption: { en: 'Watch where the next action cuts the previous animation short.', fr: 'Repère le moment où l’action suivante interrompt l’animation en cours.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Animation Canceling',
    localTerm: { fr: 'Annulation d’animation' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Allowing high-priority actions like dodge or parry to interrupt the recovery tail of an attack animation instead of locking the player until the last frame.',
      fr: 'Autoriser une action prioritaire comme une esquive ou une parade à interrompre la fin de récupération d’une attaque sans attendre la toute dernière image.',
    },
    whyItMatters: {
      en: 'It makes combat feel snappy and responsive while preserving startup commitment so players cannot spam infinitely.',
      fr: 'Ce mot rend les combats nerveux et réactifs tout en gardant l’engagement du début d’attaque pour éviter le spam infini.',
    },
    symptoms: {
      en: ['controls feel sluggish during combat', 'cannot dodge while sword swing finishes', 'character stuck in long recovery animation', 'responsive hack and slash', 'interrupt attack with roll'],
      fr: ['commandes lourdes en combat', 'impossible d’esquiver à la fin d’un coup d’épée', 'personnage bloqué jusqu’à la fin de l’animation', 'combat nerveux hack and slash', 'couper une attaque par une roulade'],
    },
    vaguePrompt: {
      en: 'Let me dodge right away instead of waiting for my character to put the sword away.',
      fr: 'Laisse-moi esquiver tout de suite sans attendre que le personnage finisse de ranger son épée.',
    },
    promptTemplate: {
      en: 'Divide attacks into Startup (120ms, locked), Active (80ms, locked) and Recovery (260ms): allow animation canceling out of Recovery into Dodge on frame 1 of recovery, or into Combo Hit 2 on hit confirm.',
      fr: 'Découpe les attaques en Startup (120ms, verrouillé), Active (80ms, verrouillé) et Recovery (260ms) : autorise l’animation canceling dès le début de Recovery vers l’esquive, ou vers le coup 2 du combo après un hit confirm.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.5, 0, 0.9, 1],
      afterBezier: [0.08, 0.95, 0.2, 1],
      durationMs: 340,
    },
  },
  {
    id: 'camera-lead',
    media: {
      kind: 'youtube', creator: 'Game Maker\'s Toolkit', videoId: 'TdWFzpgnljs', start: 26,
      caption: { en: 'Notice how much space opens up ahead of the moving character.', fr: 'Observe l’espace qui se dégage devant le personnage en mouvement.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Camera', fr: 'Caméra' },
    term: 'Camera Lead (Look-Ahead)',
    localTerm: { fr: 'Avance de caméra (anticipation)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Shifting the camera target ahead of the player in their movement or aiming direction so upcoming obstacles fill more of the screen than empty space behind.',
      fr: 'Décaler la cible de la caméra en avant du joueur dans le sens de sa course ou de sa visée, pour montrer les obstacles à venir plutôt que le décor déjà franchi.',
    },
    whyItMatters: {
      en: 'It gives fast runners and twin-stick shooters enough reaction distance without zooming out and shrinking sprites.',
      fr: 'Ce mot offre du temps de réaction à haute vitesse ou en visée sans dézoomer au point de rendre les personnages minuscules.',
    },
    symptoms: {
      en: ['cannot see spikes ahead when running fast', 'camera shows too much behind me', 'blind jumps in platformer', 'aiming off screen in top down shooter', 'look ahead camera'],
      fr: ['je ne vois pas les pièges devant en courant vite', 'la caméra montre trop ce qui est derrière moi', 'sauts à l’aveugle', 'viser plus loin en vue de dessus', 'caméra qui anticipe'],
    },
    vaguePrompt: {
      en: 'Move the camera slightly in front of my character so I can see where I am running.',
      fr: 'Décale un peu la caméra devant mon personnage pour que je voie où je cours.',
    },
    promptTemplate: {
      en: 'Add camera lead: offset the camera target by up to 110px in the player’s facing/velocity direction and 30% toward the aim cursor, smoothed with exponential damping (rate 6) so turning around never snaps.',
      fr: 'Ajoute un camera lead : décale la cible caméra jusqu’à 110px dans la direction de déplacement et de 30 % vers le curseur de visée, lissé avec un amortissement exponentiel (taux 6) pour éviter tout à-coup au demi-tour.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.16, 1, 0.3, 1],
      durationMs: 680,
    },
  },
  {
    id: 'ledge-grab',
    media: {
      kind: 'youtube', creator: 'Swinkly', videoId: '1v514Q_QInc', start: 3,
      caption: { en: 'Watch the character catch the lip of the platform.', fr: 'Regarde le personnage se suspendre au rebord de la plateforme.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Ledge Grab / Mantle',
    localTerm: { fr: 'Accroche de rebord (rétablissement)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'When a jump barely misses a platform top by a few pixels, the character catches the corner or hoists themselves up instead of sliding down the wall.',
      fr: 'Quand un saut rate le sommet d’une plateforme de quelques pixels, le personnage agrippe l’arête ou se hisse dessus au lieu de glisser contre le mur.',
    },
    whyItMatters: {
      en: 'It forgives near-miss jumps at chest-to-shin height, making platforming feel generous rather than pixel-punishing.',
      fr: 'Ce mot pardonne les sauts trop courts d’un cheveu à hauteur de torse ou de tibias, rendant les plateformes fluides plutôt que punitives.',
    },
    symptoms: {
      en: ['stubbing toes on platform edge and falling', 'missed jump by two pixels', 'climb up ledge automatically', 'corner forgiveness platformer', 'parkour vault up'],
      fr: ['je me cogne les pieds au bord de la plateforme et je tombe', 'saut raté à deux pixels près', 'se hisser automatiquement sur un rebord', 'indulgence sur les coins de plateforme', 'grimper une corniche'],
    },
    vaguePrompt: {
      en: 'Stop my character from falling down when their knees hit the very top edge of a platform.',
      fr: 'Empêche mon personnage de tomber quand ses genoux tapent juste le coin supérieur d’une plateforme.',
    },
    promptTemplate: {
      en: 'Add ledge mantle forgiveness: if the player is airborne, holding toward a wall, with an open space above the corner and the ledge top within 14px of their waist-to-feet zone, smoothly hoist them onto the platform over 140ms.',
      fr: 'Ajoute un ledge mantle indulgent : si le joueur est en l’air, maintient la direction vers un mur libre au-dessus et que l’arête arrive à moins de 14px de la zone taille-pieds, hisse-le sur la plateforme en 140ms.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.22, 1.25, 0.36, 1],
      durationMs: 420,
    },
  },
  {
    id: 'boss-phase-transition',
    media: {
      kind: 'youtube', creator: 'pgp', videoId: 'yOKG4uJ3RHg', start: 53,
      caption: { en: 'Watch Malenia’s silhouette change as the second phase begins.', fr: 'Observe le changement de silhouette de Malenia au début de la deuxième phase.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Boss Phase Transition',
    localTerm: { fr: 'Transition de phase de boss' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A staged threshold (such as 50% HP) where a boss clears active hazards, plays a dramatic tell, shifts visuals and unlocks an evolved attack pattern.',
      fr: 'Un palier mis en scène (par exemple à 50 % de vie) où le boss nettoie les projectiles actifs, change d’apparence et adopte un nouveau schéma d’attaque.',
    },
    whyItMatters: {
      en: 'It prevents unfair mid-combo pattern swaps or wasted player ultimates during an untelegraphed invulnerability spike.',
      fr: 'Ce mot évite un changement d’attaque brutal en plein combo ou le gaspillage d’un coup spécial sur un boss devenu invulnérable sans prévenir.',
    },
    symptoms: {
      en: ['boss fight feels repetitive for 3 minutes', 'boss changes attack mid-swing unfairly', 'player wastes ultimate when boss turns invincible', 'second phase power up', 'dramatic boss transformation'],
      fr: ['combat de boss répétitif et trop long', 'le boss change d’attaque en plein coup', 'coup ultime gaspillé sur un boss invincible', 'passage en phase 2 du boss', 'transformation spectaculaire'],
    },
    vaguePrompt: {
      en: 'Make the boss get angry and use harder attacks when its health reaches half.',
      fr: 'Fais en sorte que le boss s’énerve et utilise des attaques plus dures à la moitié de sa vie.',
    },
    promptTemplate: {
      en: 'At 50% HP, trigger a clean Boss Phase Transition: cancel active enemy projectiles, lock boss HP at 50% with a gold shield aura during a 1.1s roar telegraph, darken the arena palette, and switch the FSM to Phase 2 patterns.',
      fr: 'À 50 % des PV, lance une Boss Phase Transition propre : efface les projectiles ennemis actifs, bloque les PV à 50 % avec une aura dorée lisible pendant 1,1 s de rugissement, assombris l’arène et bascule la FSM sur les attaques de Phase 2.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.75, 0, 0.15, 1],
      durationMs: 950,
    },
  },
  {
    id: 'loot-table',
    media: {
      kind: 'youtube', creator: 'Sasquatch B Studios', videoId: 'UeTlJyBz7h8', start: 4,
      caption: { en: 'Compare the chances assigned to the possible rewards.', fr: 'Compare les probabilités attribuées aux différentes récompenses.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Loot Table / Drop Rate',
    localTerm: { fr: 'Table de butin et taux de drop' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A weighted data table defining what items a chest or enemy can drop, their relative probabilities, and optional bad-luck protection (pity counter).',
      fr: 'Une table de données pondérée qui fixe quels objets un coffre ou un monstre peut lâcher, leurs probabilités relatives et une éventuelle sécurité anti-malchance (pity).',
    },
    whyItMatters: {
      en: 'It centralizes economy tuning in data weights instead of scattering fragile Math.random() checks across enemy scripts.',
      fr: 'Ce mot centralise l’équilibrage dans une table pondérée au lieu d’éparpiller des Math.random() arbitraires dans le code des ennemis.',
    },
    symptoms: {
      en: ['rare items drop way too often or never', 'hardcoded random drops everywhere', 'unlucky streak zero healing drops', 'weighted chest rarity', 'RPG item probabilities'],
      fr: ['objets rares qui tombent trop souvent ou jamais', 'probabilités codées en dur partout', 'série noire sans aucun objet de soin', 'rareté pondérée des coffres', 'taux de butin RPG'],
    },
    vaguePrompt: {
      en: 'Make chests drop common items most of the time and legendary swords rarely.',
      fr: 'Fais en sorte que les coffres donnent souvent du commun et rarement des épées légendaires.',
    },
    promptTemplate: {
      en: 'Drive drops from a weighted Loot Table (Common: 70, Rare: 22, Epic: 7, Legendary: 1) decoupled from item code, plus a pity counter guaranteeing at least one Rare+ every 6 chests.',
      fr: 'Pilote les récompenses via une Loot Table pondérée (Commun : 70, Rare : 22, Épique : 7, Légendaire : 1) séparée du code des objets, avec un compteur pity garantissant au moins un Rare+ tous les 6 coffres.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use if (Math.random() < 0.05) inside Goblin.ts to drop a rare ring.',
        fr: 'Mets un if (Math.random() < 0.05) dans Goblin.ts pour lâcher un anneau rare.',
      },
      precise: {
        en: 'Define declarative weighted Loot Tables in data/lootTables.ts with tier weights, level requirements and a deterministic rollLoot(tableId, rng) helper.',
        fr: 'Définis des Loot Tables pondérées déclaratives dans data/lootTables.ts avec poids de rareté, niveau requis et une fonction testable rollLoot(tableId, rng).',
      },
      outcome: {
        en: 'Keeps drop rates transparent, testable and easy to rebalance in one place.',
        fr: 'Rend l’économie lisible, testable et facile à rééquilibrer en un seul fichier.',
      },
    },
  },
  {
    id: 'save-state-checkpoint',
    media: {
      kind: 'youtube', creator: 'swydev', videoId: 'DfXPWmoHiLs', start: 0,
      caption: { en: 'Check where the character reappears after a fall.', fr: 'Repère l’endroit où le personnage réapparaît après une chute.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Save State / Checkpoint',
    localTerm: { fr: 'Sauvegarde d’état et point de passage' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Serializing clean, versioned game progress at safe milestones so players respawn or reload without corrupting doors, quests or half-dead enemies.',
      fr: 'Sérialiser une progression propre et versionnée à des points sûrs pour réapparaître ou recharger la partie sans corrompre les portes, quêtes ou ennemis.',
    },
    whyItMatters: {
      en: 'It forces a versioned JSON schema and safe respawn conditions, avoiding soft-locks from saving mid-fall over lava.',
      fr: 'Ce mot impose un schéma JSON versionné et des points sûrs, évitant de sauvegarder le joueur en pleine chute au-dessus de la lave.',
    },
    symptoms: {
      en: ['respawning inside lava death loop', 'refreshing browser loses all progress', 'old save breaks after game update', 'opened doors reset on death', 'checkpoint flag'],
      fr: ['boucle de mort infinie à la réapparition', 'tout est perdu en rafraîchissant la page', 'ancienne sauvegarde cassée après mise à jour', 'portes ouvertes qui se referment à la mort', 'point de sauvegarde'],
    },
    vaguePrompt: {
      en: 'Save the player’s game in the browser so they do not start over when they die or close the tab.',
      fr: 'Sauvegarde la partie dans le navigateur pour éviter de tout recommencer à la mort ou en fermant l’onglet.',
    },
    promptTemplate: {
      en: 'Implement versioned Save State & Checkpoints: serialize { schemaVersion: 1, checkpointId, inventory, worldFlags } to localStorage only when touching grounded checkpoint shrines, with a migration fallback on load.',
      fr: 'Implémente Save State et Checkpoints versionnés : sérialise { schemaVersion: 1, checkpointId, inventory, worldFlags } dans localStorage uniquement sur un autel au sol sûr, avec gestion de migration au chargement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'JSON.stringify the entire player object every 5 seconds into localStorage.',
        fr: 'Fais un JSON.stringify de tout l’objet joueur toutes les 5 secondes dans localStorage.',
      },
      precise: {
        en: 'Snapshot a minimal versioned SaveState DTO only at safe grounded checkpoints, never mid-air or at 0 HP, and validate it before restoring.',
        fr: 'Enregistre un objet SaveState minimal et versionné uniquement sur un checkpoint sûr au sol, jamais en l’air ni à 0 PV, et valide-le avant restauration.',
      },
      outcome: {
        en: 'Eliminates infinite death-loop saves and prevents crashes after code updates.',
        fr: 'Élimine les sauvegardes piégées en boucle de mort et les plantages après mise à jour.',
      },
    },
  },
  {
    id: 'playtest-telemetry',
    media: {
      kind: 'youtube', creator: 'Gamecan', videoId: 'hgD_EPfmRuM', start: 3,
      caption: { en: 'Look for clusters of recorded events on the level map.', fr: 'Repère les concentrations d’événements enregistrés sur le plan du niveau.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Tooling and QA', fr: 'Outils et test' },
    term: 'Playtest Telemetry',
    localTerm: { fr: 'Télémétrie de playtest' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Recording structured gameplay events—death coordinates, run duration, weapon pick rates and choke points—to balance based on real player behavior.',
      fr: 'Enregistrer des événements de jeu structurés (coordonnées de mort, durée d’essai, choix d’armes, passages bloquants) pour équilibrer selon le vrai comportement des joueurs.',
    },
    whyItMatters: {
      en: 'It reveals the exact jump or enemy killing 80% of testers even when nobody writes feedback.',
      fr: 'Ce mot révèle le saut précis ou l’ennemi qui tue 80 % des testeurs, même quand personne ne remplit de formulaire.',
    },
    symptoms: {
      en: ['do not know where players quit my game', 'death heatmap on level', 'which weapon is overpowered', 'track how far testers get', 'balance data'],
      fr: ['je ne sais pas où les joueurs abandonnent', 'carte thermique des morts sur le niveau', 'savoir quelle arme est trop forte', 'voir jusqu’où vont les testeurs', 'données d’équilibrage'],
    },
    vaguePrompt: {
      en: 'Log some stats while people test my game so I can see if it is too hard.',
      fr: 'Enregistre quelques stats pendant que les gens testent mon jeu pour voir s’il est trop dur.',
    },
    promptTemplate: {
      en: 'Add local opt-in Playtest Telemetry: log { event, levelId, x, y, cause, runTimeSec } into a ring buffer, render a toggleable death-heatmap overlay in the F5 debug menu, and allow JSON export.',
      fr: 'Ajoute une Playtest Telemetry locale : enregistre { event, levelId, x, y, cause, runTimeSec } dans un tampon circulaire, affiche une carte thermique des morts dans le menu F5 et permets l’export JSON.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Console.log whenever the player dies.',
        fr: 'Fais un console.log quand le joueur meurt.',
      },
      precise: {
        en: 'Record structured playtest telemetry (death coordinates, damage source, time-in-room, unused abilities) with a debug heatmap overlay and JSON download.',
        fr: 'Enregistre une télémétrie de playtest structurée (coordonnées de mort, source du dégât, temps par salle, capacités ignorées) avec carte thermique en debug et export JSON.',
      },
      outcome: {
        en: 'Pinpoints unfair blind jumps and dead items visually instead of guessing.',
        fr: 'Localise visuellement les pièges injustes et les objets boudés au lieu de deviner.',
      },
    },
  },
]
