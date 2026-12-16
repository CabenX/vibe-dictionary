import type { TermEntry } from '../../types/dictionary.ts'

export const GAMEDEV_EXTRA_1_TERMS: TermEntry[] = [
  {
    id: 'dash-blink-cooldown',
    describedAs: {
      en: [
        'quick burst of speed', 'zip forward like Celeste', 'short teleport', 'wait before dashing again',
        'rush past enemies', 'instant sideways dodge', 'dash resets on landing', 'can\'t spam dashes',
      ],
      fr: [
        'pointe de vitesse brève', 'foncer comme dans Celeste', 'petite téléportation', 'attendre avant de refoncer',
        'dépasser les ennemis d’un coup', 'esquive éclair sur le côté', 'récupérer le dash au sol', 'empêcher les ruées en boucle',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'SQHA-fGSswg', start: 193,
      caption: { en: 'Compare the short dash with ordinary movement across the room.', fr: 'Compare la distance parcourue pendant la ruée et en déplacement normal.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Dash / Blink Cooldown',
    localTerm: { fr: 'Temps de recharge du dash' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A burst movement ability that locks horizontal momentum briefly and enforces a clear recharge timer or ground-touch reset before firing again.',
      fr: 'Une propulsion éclair qui fige brièvement la trajectoire puis impose un délai de recharge lisible ou un contact au sol avant de pouvoir repartir.',
    },
    whyItMatters: {
      en: 'Without explicit duration, speed curve and reset rules, players spam dash infinitely to fly across the entire map.',
      fr: 'Sans durée, courbe de vitesse et règle de recharge explicites, le joueur enchaîne le dash à l’infini pour survoler tout le niveau.',
    },
    symptoms: {
      en: ['player spams dash to fly forever', 'dash feels sluggish or teleports through walls', 'air dash does not reset on landing', 'Celeste Hollow Knight dash', 'cooldown indicator on character'],
      fr: ['le joueur spamme le dash pour voler à l’infini', 'le dash traverse les murs ou paraît mou', 'le dash aérien ne se recharge pas en touchant le sol', 'propulsion rapide façon Celeste', 'indicateur visuel de recharge sur le héros'],
    },
    vaguePrompt: {
      en: 'Give the player a quick dash move when pressing Shift so they cannot spam it nonstop.',
      fr: 'Donne au joueur une esquive rapide avec Maj sans qu’il puisse la spammer en boucle.',
    },
    promptTemplate: {
      en: 'Implement a Dash with cooldown: burst at 750 px/s for 140ms with gravity suspended, sweep collisions so walls block cleanly, enforce a 650ms cooldown (and require touching ground to regain an air-dash), and flash hair/outline when ready.',
      fr: 'Implémente un Dash avec recharge : propulsion à 750 px/s pendant 140ms avec gravité suspendue, test de collision continu contre les murs, recharge de 650ms (avec retour au sol requis pour récupérer un dash aérien) et bref flash visuel quand il est prêt.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.12, 0.98, 0.24, 1],
      durationMs: 280,
    },
  },
  {
    id: 'wall-jump-wall-slide',
    describedAs: {
      en: [
        'bounce between walls', 'slide down a wall', 'kick off walls', 'climb a vertical shaft',
        'stick to the wall briefly', 'jump away from a wall', 'climb like Super Meat Boy', 'slow fall against walls',
      ],
      fr: [
        'rebondir entre les murs', 'glisser le long du mur', 'prendre appui sur la paroi', 'grimper dans un puits',
        'coller au mur un instant', 'sauter de mur en mur', 'grimper comme Super Meat Boy', 'chute ralentie contre un mur',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'x-SUnhyBlI4', start: 0,
      caption: { en: 'Watch the slide slow the fall before the jump away from the wall.', fr: 'Observe la glissade ralentir la chute avant le saut qui éloigne du mur.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Wall Jump & Wall Slide',
    localTerm: { fr: 'Glissade et saut mural' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pressing against a vertical wall caps downward fall speed into a controlled slide and allows kicking off diagonally upward.',
      fr: 'Maintenir une direction contre un mur vertical freine la chute en glissade contrôlée et permet de rebondir en diagonale vers le haut.',
    },
    whyItMatters: {
      en: 'A brief horizontal input lock after kicking off prevents the player from immediately gluing back onto the same wall instead of gaining distance.',
      fr: 'Un court verrouillage directionnel après l’impulsion évite que le joueur ne reste collé au même mur en grimpant tout seul à l’infini.',
    },
    symptoms: {
      en: ['player climbs a single wall infinitely', 'character slides down wall as fast as freefall', 'wall jump goes straight up instead of away', 'Super Meat Boy wall kick', 'dust trail while sliding down wall'],
      fr: ['le joueur grimpe un seul mur à l’infini', 'le personnage tombe aussi vite contre un mur qu’en chute libre', 'le saut mural monte tout droit sans s’écarter', 'rebond de mur en mur nerveux', 'traînée de poussière en glissant le long du mur'],
    },
    vaguePrompt: {
      en: 'Let my character slide slowly down walls and jump off them like in platformer games.',
      fr: 'Permets à mon personnage de glisser doucement le long des murs et de sauter depuis eux.',
    },
    promptTemplate: {
      en: 'Add Wall Slide & Wall Jump: cap downward speed at 140 px/s when pressing into a wall while falling, allow a 110ms wall-coyote grace window, launch at (-360, -480) away from the wall on jump, and dampen return steering toward that wall for 150ms.',
      fr: 'Ajoute Wall Slide et Wall Jump : plafonne la chute à 140 px/s quand le joueur appuie contre un mur, laisse 110ms de marge après décollement, propulse à (-360, -480) à l’opposé du mur au saut et réduis le retour vers ce mur pendant 150ms.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.55, 0.05, 0.68, 0.19],
      afterBezier: [0.18, 0.9, 0.32, 1],
      durationMs: 460,
    },
  },
  {
    id: 'double-jump',
    describedAs: {
      en: [
        'jump again in midair', 'second hop before landing', 'one extra leap', 'tap twice to go higher',
        'bounce off thin air', 'two jumps in a row', 'jump once more while falling', 'reset jumps on ground',
      ],
      fr: [
        'ressauter en plein vol', 'deuxième saut avant le sol', 'un bond supplémentaire', 'appuyer deux fois pour monter',
        'rebondir dans le vide', 'deux sauts de suite', 'sauter encore en tombant', 'récupérer mes sauts au sol',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'BwtA_TVqtl4', start: 11,
      caption: { en: 'Watch the character rise again without touching the ground.', fr: 'Regarde le personnage remonter sans toucher le sol.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Double Jump',
    localTerm: { fr: 'Double saut aérien' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A second mid-air jump impulse that resets downward fall velocity before applying upward lift, refreshed upon landing or wall contact.',
      fr: 'Une seconde impulsion en plein vol qui annule d’abord la vitesse de chute avant d’appliquer la poussée verticale, rechargée à l’atterrissage.',
    },
    whyItMatters: {
      en: 'Adding upward force without zeroing downward velocity first makes a late double jump barely arrest a fast fall instead of lifting the player.',
      fr: 'Ajouter une force vers le haut sans remettre la vitesse verticale à zéro rend un double saut tardif totalement mou en pleine chute.',
    },
    symptoms: {
      en: ['second jump barely lifts player when falling fast', 'walking off ledge consumes both jumps', 'infinite air jumps bug', 'cloud ring puff under feet in midair', 'air jump counter'],
      fr: ['le second saut ne remonte presque pas quand on tombe vite', 'tomber d’un bord consomme déjà le premier saut', 'bug de sauts infinis en l’air', 'petit nuage sous les pieds au second saut', 'compteur de sauts restants'],
    },
    vaguePrompt: {
      en: 'Let the player jump one more time while they are in the air.',
      fr: 'Permets au joueur de sauter une deuxième fois quand il est déjà en l’air.',
    },
    promptTemplate: {
      en: 'Implement a crisp Double Jump: track remainingAirJumps = 1 (refreshed on ground or wall-slide), overwrite vertical velocity vy = -440 (do not add to downward vy) so late saves always reach full height, and spawn a ring puff at the feet.',
      fr: 'Implémente un Double Jump net : gère remainingAirJumps = 1 (rechargé au sol ou en glissade murale), écrase la vitesse verticale vy = -440 (sans l’additionner à la chute) pour garantir une hauteur constante et affiche un anneau de poussière sous les pieds.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.45, 0, 0.85, 0.45],
      afterBezier: [0.16, 1.18, 0.34, 1],
      durationMs: 440,
    },
  },
  {
    id: 'ground-pound-slam',
    media: {
      kind: 'youtube', creator: '1980sGamer', videoId: 'UzUtppQVMtw', start: 0,
      caption: { en: 'Notice the pause before Mario plunges straight down.', fr: 'Repère la pause avant que Mario plonge à la verticale.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Ground Pound / Dive Slam',
    localTerm: { fr: 'Charge au sol (pilonnage)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pressing down+jump in mid-air stalls the character briefly at peak anticipation, then rockets straight down into a shockwave impact.',
      fr: 'Appuyer vers le bas en l’air fige un court instant le héros pour annoncer l’impact, puis le projette verticalement au sol avec une onde de choc.',
    },
    whyItMatters: {
      en: 'The brief mid-air stall cancels horizontal drift so the player can line up breakable floor tiles or enemy heads accurately.',
      fr: 'La courte pause en l’air coupe la dérive horizontale et permet de viser avec précision une dalle fragile ou la tête d’un ennemi.',
    },
    symptoms: {
      en: ['hard to aim downward slam while moving sideways', 'dive attack feels weak on landing', 'break cracked floor blocks from above', 'Mario ground pound hang time', 'shockwave ring on impact'],
      fr: ['difficile de viser en piqué quand on avance vite', 'l’écrasement au sol manque de puissance', 'casser des blocs fissurés par le dessus', 'courte suspension en l’air avant de plonger', 'onde de choc à l’atterrissage'],
    },
    vaguePrompt: {
      en: 'Add a downward smash attack when pressing Down in the air that breaks fragile blocks.',
      fr: 'Ajoute une attaque plongeante vers le bas en l’air capable de briser les blocs fragiles.',
    },
    promptTemplate: {
      en: 'Add a Ground Pound on airborne Down + Jump: zero horizontal velocity during a 130ms mid-air spin wind-up, plunge at 1100 px/s, and on landing trigger 70ms hitstop, 6px vertical screen shake, a 64px AoE hitbox and breakable-tile checks.',
      fr: 'Ajoute un Ground Pound sur Bas + Saut en l’air : coupe la vitesse horizontale pendant 130ms de préparation en rotation, plonge à 1100 px/s, puis déclenche à l’impact 70ms de hitstop, 6px de secousse verticale et une onde de dégâts de 64px.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.68, -0.35, 0.85, 1],
      durationMs: 420,
    },
  },
  {
    id: 'parry-window',
    media: {
      kind: 'youtube', creator: 'Alexander Shushakov', videoId: 'bejKX5vw2-Y', start: 3,
      caption: { en: 'Compare the timing indicator with the moment the blades meet.', fr: 'Compare le repère de synchronisation au moment où les lames se croisent.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Parry Window',
    localTerm: { fr: 'Fenêtre de parade parfaite' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A tight active timing window (typically 120ms to 200ms) at the start of a guard input that negates incoming damage and staggers or reflects the attacker.',
      fr: 'Un créneau très court (souvent 120ms à 200ms) au début d’une garde qui annule les dégâts reçus et déséquilibre l’attaquant ou renvoie le projectile.',
    },
    whyItMatters: {
      en: 'Without a recovery lockout on whiffed parries, players mash the block button rapidly and parry every attack effortlessly.',
      fr: 'Sans délai de pénalité après une parade ratée, le joueur tapote frénétiquement le bouton de garde et pare tout sans aucun risque.',
    },
    symptoms: {
      en: ['mashing block parries everything for free', 'parry timing feels inconsistent across frame rates', 'deflect enemy projectile back at them', 'Sekiro metallic spark parry', 'risk reward timed block'],
      fr: ['spammer la garde permet de tout parer gratuitement', 'le timing de parade change selon les FPS', 'renvoyer un tir ennemi avec un bouclier au bon moment', 'étincelle sonore de parade parfaite', 'garde risquée mais très gratifiante'],
    },
    vaguePrompt: {
      en: 'Let the player deflect enemy attacks if they press block right before getting hit.',
      fr: 'Permets au joueur de dévier les attaques s’il appuie sur garde juste avant d’être touché.',
    },
    promptTemplate: {
      en: 'Implement a timed Parry Window: open a 160ms active parry state on guard press with a 350ms whiff lockout if nothing connects; on success, negate damage, trigger 90ms hitstop, emit a gold spark + metallic chime, and stun melee attackers or reflect projectiles at 1.5x speed.',
      fr: 'Implémente une Parry Window calibrée : ouvre 160ms de parade active à l’appui avec 350ms de vulnérabilité en cas d’échec ; en cas de réussite, annule les dégâts, joue 90ms de hitstop, une étincelle dorée et étourdis l’attaquant ou renvoie le projectile à 1,5x sa vitesse.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'If isBlocking is true when hit, reflect the attack.',
        fr: 'Si isBlocking vaut true au moment du coup, renvoie l’attaque.',
      },
      precise: {
        en: 'Open a 160ms parry window on initial press only, transition to regular reduced-damage block afterward, and add a 350ms re-parry cooldown on whiff.',
        fr: 'Ouvre une fenêtre de parade de 160ms uniquement à l’appui initial, bascule ensuite en garde classique réduisant les dégâts, et impose 350ms de délai après un échec.',
      },
      outcome: {
        en: 'Rewards deliberate timing and prevents button-mashing from trivializing combat.',
        fr: 'Récompense la lecture du timing adverse et empêche le matraquage de bouton de casser la difficulté.',
      },
    },
  },
  {
    id: 'perfect-dodge-bullet-time',
    media: {
      kind: 'youtube', creator: 'Dragon Smash', videoId: '9OkQxEND5pk', start: 2,
      caption: { en: 'Watch the opponent slow down as Bayonetta evades the hit.', fr: 'Observe le ralentissement de l’adversaire quand Bayonetta esquive le coup.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Perfect Dodge / Bullet Time',
    localTerm: { fr: 'Esquive parfaite (ralenti)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Dodging through an enemy hitbox during the last milliseconds before impact triggers a brief world slow-motion window while the player stays near full speed.',
      fr: 'Esquiver à travers une attaque ennemie au tout dernier instant déclenche un court ralenti du monde pendant que le joueur conserve toute sa vitesse.',
    },
    whyItMatters: {
      en: 'Scaling world delta-time independently from player delta-time avoids breaking physics or turning the player sluggish during their own reward.',
      fr: 'Séparer l’échelle de temps du monde de celle du joueur évite que le héros ne devienne lui aussi lent pendant sa propre fenêtre de contre-attaque.',
    },
    symptoms: {
      en: ['slow motion slows down the player too', 'Bayonetta Witch Time dodge reward', 'last second roll feels unrewarding', 'timeScale breaks UI animations', 'afterimage trail during slow-mo'],
      fr: ['le ralenti ralentit aussi le joueur', 'récompense façon Witch Time sur esquive juste', 'esquiver au dernier moment ne rapporte rien', 'changer timeScale bloque aussi les menus', 'traînée fantôme pendant la contre-attaque'],
    },
    vaguePrompt: {
      en: 'Slow down time for a couple seconds whenever the player dodges an attack at the very last moment.',
      fr: 'Ralentis le temps pendant deux secondes quand le joueur esquive une attaque au tout dernier moment.',
    },
    promptTemplate: {
      en: 'Add Perfect Dodge Bullet Time: place a slightly larger "graze" sensor around the hurtbox during the first 120ms of dodge; if an enemy hitbox overlaps it, set worldTimeScale = 0.25 and playerTimeScale = 0.9 for 1.6s real-time with a desaturated vignette and 3s internal cooldown.',
      fr: 'Ajoute un Perfect Dodge Bullet Time : place un capteur de frôlement autour de la hurtbox pendant les 120 premières ms d’esquive ; si une hitbox ennemie le touche, passe worldTimeScale à 0,25 et playerTimeScale à 0,9 pendant 1,6 s réelles avec vignettage et 3 s de recharge interne.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.05, 0.85, 0.9, 0.25],
      durationMs: 900,
    },
  },
  {
    id: 'aim-assist-magnetism',
    media: {
      kind: 'youtube', creator: 'Makin Games', videoId: 'WAdBfbJ7Toc', start: 2,
      caption: { en: 'Watch how fast the reticle moves as it crosses the target.', fr: 'Observe la vitesse du viseur quand il passe sur la cible.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Aim Assist / Bullet Magnetism',
    localTerm: { fr: 'Aide à la visée et magnétisme' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Subtly bending projectile trajectories within a small cone or slowing reticle rotation over enemies so twin-stick and gamepad aiming feels accurate, not frustrating.',
      fr: 'Courber légèrement les tirs dans un cône étroit ou freiner le réticule sur une cible pour rendre la visée au stick fluide sans viser à la place du joueur.',
    },
    whyItMatters: {
      en: 'Hard-snapping the camera or cursor rips control away from mouse users, whereas subtle angular bullet magnetism within 6 degrees feels invisible and fair.',
      fr: 'Coller brutalement le viseur sur l’ennemi arrache le contrôle à la souris, alors qu’un magnétisme angulaire discret de 6 degrés paraît naturel.',
    },
    symptoms: {
      en: ['shooting small enemies on controller is impossible', 'aim assist snaps violently to wrong target', 'twin-stick shooter misses by 2 degrees constantly', 'disable aim friction when using mouse', 'throwing knife curves slightly toward target'],
      fr: ['impossible de toucher les petits ennemis à la manette', 'l’aide à la visée accroche violemment la mauvaise cible', 'tirs au stick qui ratent toujours d’un cheveu', 'désactiver le freinage de viseur à la souris', 'projectile qui corrige légèrement son angle'],
    },
    vaguePrompt: {
      en: 'Help controller players hit enemies a bit easier without making it an obvious auto-aim.',
      fr: 'Aide un peu les joueurs manette à toucher les ennemis sans que ça ressemble à une visée automatique.',
    },
    promptTemplate: {
      en: 'Add subtle Aim Magnetism for gamepad input: keep raw reticle control, slow reticle angular speed by 35% while crossing an enemy hurtbox, and nudge fired projectile angles up to 6 degrees max toward the nearest visible target within range (off by default on mouse).',
      fr: 'Ajoute un Aim Magnetism subtil à la manette : conserve le contrôle libre du viseur, réduis sa vitesse de 35 % au survol d’un ennemi et corrige l’angle de tir jusqu’à 6 degrés max vers la cible visible la plus proche (désactivé à la souris).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Snap the player aim directly onto the closest enemy.',
        fr: 'Verrouille directement la visée sur l’ennemi le plus proche.',
      },
      precise: {
        en: 'Apply 6-degree cone bullet magnetism with line-of-sight check on gamepad sticks only, leaving mouse cursor aim 100% raw.',
        fr: 'Applique un magnétisme de projectile dans un cône de 6 degrés avec test de visibilité sur manette uniquement, en laissant la souris 100 % brute.',
      },
      outcome: {
        en: 'Makes gamepad shooting crisp without hijacking mouse precision or shooting into walls.',
        fr: 'Rend le tir au stick précis et gratifiant sans gêner les joueurs souris ni tirer dans les murs.',
      },
    },
  },
  {
    id: 'recoil-pattern',
    media: {
      kind: 'youtube', creator: 'KINEMATION', videoId: 'ezHmCR63EhU', start: 14,
      caption: { en: 'Follow the repeated movement of the on-screen model during a burst.', fr: 'Suis les mouvements répétés du modèle à l’écran pendant une rafale.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Recoil & Spread Pattern',
    localTerm: { fr: 'Courbe de recul et dispersion' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A deterministic or bounded kickback and cone bloom applied per shot during sustained fire that smoothly recovers toward center once firing stops.',
      fr: 'Un recul et un élargissement progressif du cône de tir lors d’une rafale, qui reviennent souplement vers le centre dès qu’on relâche la gâchette.',
    },
    whyItMatters: {
      en: 'Pure wide random bloom makes first taps miss unfairly, whereas progressive bloom keeps single taps pinpoint accurate and rewards burst control.',
      fr: 'Un tir purement aléatoire fait rater même le premier coup, tandis qu’une dispersion progressive garde le premier tir précis et récompense les courtes rafales.',
    },
    symptoms: {
      en: ['first single shot misses randomly', 'machine gun feels like a weightless laser beam', 'crosshair does not expand while spraying', 'weapon kick pushes camera up forever without recovering', 'learnable spray pattern'],
      fr: ['le tout premier tir précis part de travers au hasard', 'la mitrailleuse ressemble à un rayon laser sans aucun poids', 'le réticule ne s’écarte pas pendant une rafale', 'le recul monte la caméra au plafond sans jamais redescendre', 'recul maîtrisable en petites rafales'],
    },
    vaguePrompt: {
      en: 'Give the automatic rifle realistic kick and spread when holding down the fire button.',
      fr: 'Donne au fusil automatique du recul et de la dispersion quand on maintient le tir.',
    },
    promptTemplate: {
      en: 'Add progressive Recoil & Spread: keep shot 1 at 0 deg spread, add +1.1 deg bloom per shot up to 7 deg max while expanding crosshair ticks visually, kick weapon sprite back 4px per shot, and decay spread back to 0 over 280ms when not firing.',
      fr: 'Ajoute Recoil et Spread progressifs : garde le 1er tir à 0 degré d’écart, ajoute +1,1 degré par balle jusqu’à 7 degrés max en écartant les traits du viseur, fais reculer le sprite de l’arme de 4px et ramène la dispersion à 0 en 280ms au relâchement.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.15, 1.35, 0.4, 1],
      durationMs: 320,
    },
  },
  {
    id: 'hit-marker-hit-sound',
    media: {
      kind: 'youtube', creator: 'mr.mister', videoId: 'o5p80IIyn-I', start: 0,
      caption: { en: 'Match the brief cross on screen to the sound of the hit.', fr: 'Associe la croix qui apparaît brièvement au son de l’impact.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Hit Marker & Hit Sound',
    localTerm: { fr: 'Marqueur et son de touche' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A crisp 4-tick reticle flash paired with a punchy, short percussive tick sound confirming a ranged shot connected off-center or far away.',
      fr: 'Quatre petits traits lumineux autour du viseur doublés d’un claquement sonore bref qui confirment instantanément qu’un tir à distance a touché.',
    },
    whyItMatters: {
      en: 'Differentiating normal hit, armored plink and fatal kill-shot markers communicates combat state instantly without forcing eyes away from the crosshair.',
      fr: 'Distinguer visuellement et au son un coup normal, un tir sur armure et un coup fatal informe le joueur sans qu’il quitte son viseur des yeux.',
    },
    symptoms: {
      en: ['cannot tell if offscreen enemy took damage', 'shooting armored enemies feels identical to flesh', 'ranged combat lacks tactile confirmation', 'red X kill marker around crosshair', 'hit sound gets annoying at high fire rate'],
      fr: ['impossible de savoir si mes balles touchent au loin', 'tirer sur un bouclier donne le même retour que sur un point faible', 'les tirs manquent de confirmation immédiate', 'croix rouge sur le viseur au coup fatal', 'le son de touche sature avec une arme rapide'],
    },
    vaguePrompt: {
      en: 'Show a little X around the crosshair with a nice tick sound when my bullets hit an enemy.',
      fr: 'Affiche une petite croix autour du viseur avec un petit son sec quand mes balles touchent.',
    },
    promptTemplate: {
      en: 'Add tiered Hit Markers & Hit Sounds at the reticle: white 110ms diagonal ticks + soft percussive click for body hits, blue dull clink for armor, crimson outward-expanding ticks + crisp chime on kill, rate-limited to 1 sound per 45ms with +/-6% pitch jitter.',
      fr: 'Ajoute des Hit Markers et sons gradués autour du viseur : traits blancs de 110ms + clic mat sur coup normal, tintement sourd bleu sur armure, croix rouge expansive + son clair sur élimination, limité à 1 son par 45ms avec +/-6 % de variation de pitch.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.4, 0, 0.6, 1],
      afterBezier: [0.16, 1.3, 0.3, 1],
      durationMs: 180,
    },
  },
  {
    id: 'damage-numbers-popup',
    media: {
      kind: 'youtube', creator: 'ReForge Mode - Unity Tutorials', videoId: 'KOt85IoD__4', start: 0,
      caption: { en: 'Follow the numbers as they float away from the target.', fr: 'Suis les nombres qui s’élèvent au-dessus de la cible.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Damage Numbers Pop-Up',
    localTerm: { fr: 'Chiffres de dégâts flottants' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pooled floating combat numbers that arc outward from the impact point with initial horizontal jitter and scale hierarchy for crits versus rapid DoT ticks.',
      fr: 'Des nombres recyclés en mémoire qui jaillissent en arc depuis le point d’impact avec un léger écart horizontal pour éviter de se superposer.',
    },
    whyItMatters: {
      en: 'Spawning unpooled DOM nodes at the exact same pixel turns high-fire-rate builds into an unreadable blob and causes garbage-collection stutters.',
      fr: 'Empiler des chiffres au même pixel sans décalage ni recyclage crée un pâté illisible sur les armes rapides et fait saccader le navigateur.',
    },
    symptoms: {
      en: ['damage numbers stack into an unreadable mess', 'spawning 100 damage texts lags the game', 'critical hits look the same as poison ticks', 'floating RPG combat text', 'combine rapid beam damage into accumulating counter'],
      fr: ['les chiffres de dégâts s’empilent en un pâté illisible', 'afficher trop de textes de dégâts fait ramer le jeu', 'les coups critiques ne ressortent pas face au poison', 'chiffres flottants façon RPG', 'additionner les micro-dégâts continus en un seul compteur'],
    },
    vaguePrompt: {
      en: 'Pop up damage numbers above enemies when I hit them, and make critical hits stand out.',
      fr: 'Fais apparaître les chiffres de dégâts au-dessus des ennemis touchés, en mettant les critiques en valeur.',
    },
    promptTemplate: {
      en: 'Render pooled Damage Numbers on canvas/sprites: launch with initial velocity (random -45..45, -150) px/s and gravity 380 px/s^2 over 650ms, style crits at 1.35x gold bold with dark stroke, and coalesce same-source beam ticks within 150ms into one incrementing number.',
      fr: 'Affiche des Damage Numbers via un pool d’objets : impulsion initiale (-45..45 aléatoire, -150) px/s avec gravité 380 px/s^2 sur 650ms, critiques en doré gras 1,35x cerclés de sombre, et fusion des micro-tics continus sur 150ms en un seul compteur incrémenté.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#9ca3af', '#f59e0b', '#111827'],
      bgBefore: '#111827',
      fgBefore: '#9ca3af',
      bgAfter: '#111827',
      fgAfter: '#f59e0b',
      sample: { en: '1,420!', fr: '1 420 !' },
    },
  },
  {
    id: 'health-bar-ghost-drain',
    media: {
      kind: 'youtube', creator: 'Natty GameDev', videoId: 'CFASjEuhyf4', start: 208,
      caption: { en: 'Compare the leading edge of the blue bar with the red strip behind it.', fr: 'Compare le bord de la jauge bleue à la bande rouge qui reste derrière.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Health Bar Ghost Drain (Chip Bar)',
    localTerm: { fr: 'Jauge fantôme de dégâts récents' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A two-layer health bar where the primary fill snaps immediately to current HP while a bright trailing bar pauses briefly and drains down to meet it.',
      fr: 'Une barre de vie à deux couches : la jauge réelle descend instantanément tandis qu’une sous-couche claire marque une courte pause avant de rattraper le niveau.',
    },
    whyItMatters: {
      en: 'If the main health bar lerps slowly on its own, players misread their true remaining HP; a trailing ghost bar gives both instant truth and dramatic impact.',
      fr: 'Si la barre principale descend trop lentement, le joueur croit avoir encore de la vie ; la couche fantôme offre à la fois la valeur exacte et la lecture du choc.',
    },
    symptoms: {
      en: ['hard to see how much damage a big hit just did', 'Dark Souls yellow trailing health bar', 'fighting game red chip damage bar', 'health bar animation hides true HP', 'combo damage accumulation bar'],
      fr: ['difficile de voir combien un gros coup vient d’enlever', 'jauge jaune retardée façon Dark Souls', 'barre de dégâts récents en jeu de combat', 'une barre trop lente trompe sur les vrais PV restants', 'cumuler tout un combo sur la jauge fantôme'],
    },
    vaguePrompt: {
      en: 'Add that cool yellow trailing bar behind the health bar when someone takes damage.',
      fr: 'Ajoute cette sous-barre jaune qui descend juste après la barre de vie quand on prend des dégâts.',
    },
    promptTemplate: {
      en: 'Build a two-layer Health Bar with Ghost Drain: snap the foreground HP fill immediately to currentHP / maxHP, hold the white/amber under-bar for 400ms after the last hit (extending the hold during rapid combos), then ease it down over 320ms.',
      fr: 'Crée une barre de vie avec Ghost Drain à deux couches : cale instantanément la jauge principale sur currentHP / maxHP, maintiens la sous-barre ambrée fixe pendant 400ms après le dernier coup (cumulant les combos), puis fais-la rejoindre les PV en 320ms.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.65, 0, 0.35, 1],
      durationMs: 620,
    },
  },
  {
    id: 'stamina-bar-recovery',
    media: {
      kind: 'youtube', creator: 'Gatsby', videoId: 'ju1dfCpDoF8', start: 3,
      caption: { en: 'Watch the stamina bar when the character stops sprinting.', fr: 'Observe la jauge d’endurance quand le personnage arrête de courir.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Stamina Bar & Exhaustion Delay',
    localTerm: { fr: 'Jauge d’endurance et délai de reprise' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An action resource consumed by sprinting or dodging that pauses regeneration briefly after each use, with a longer penalty delay if completely emptied.',
      fr: 'Une réserve consommée par la course ou l’esquive qui attend un court instant avant de remonter, avec une pénalité plus longue si on la vide totalement.',
    },
    whyItMatters: {
      en: 'Allowing actions whenever at least 1 point remains (going to 0 and triggering exhaustion) feels far more responsive than silently ignoring a dodge at 14/15 stamina.',
      fr: 'Autoriser une dernière roulade tant qu’il reste au moins 1 point évite la frustration d’un bouton ignoré à 14 points sur 15.',
    },
    symptoms: {
      en: ['dodge ignored when stamina is 1 point short', 'stamina regenerates instantly while still swinging', 'no reason not to empty stamina bar every time', 'fade out stamina ring when full', 'Breath of the Wild stamina wheel'],
      fr: ['mon esquive ne part pas alors qu’il reste presque assez d’endurance', 'la barre remonte immédiatement pendant l’attaque', 'aucune différence entre gérer sa barre et la vider à fond', 'masquer l’anneau d’endurance quand il est plein', 'roue d’endurance près du personnage'],
    },
    vaguePrompt: {
      en: 'Add a stamina bar for dodging and sprinting that refills when the player stops.',
      fr: 'Ajoute une barre d’endurance pour courir et esquiver qui remonte quand le joueur s’arrête.',
    },
    promptTemplate: {
      en: 'Implement Stamina Recovery with exhaustion rules: allow dodge as long as stamina > 0, pause regen for 650ms after normal spend (or 1400ms with a red pulse if fully depleted to 0), refill at 40/s, and fade the bar out 1.2s after reaching 100%.',
      fr: 'Implémente une Stamina Bar avec règles d’épuisement : autorise l’esquive tant que stamina > 0, suspends la recharge 650ms après un coût normal (ou 1400ms en rouge si vidée à 0), recharge à 40/s et estompe la jauge 1,2 s après le retour à 100 %.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#22c55e', '#f59e0b', '#ef4444', '#1f2937'],
      bgBefore: '#1f2937',
      fgBefore: '#ef4444',
      bgAfter: '#1f2937',
      fgAfter: '#22c55e',
      sample: { en: 'Stamina · Recovering 40/s', fr: 'Endurance · Recharge 40/s' },
    },
  },
  {
    id: 'poise-stagger-meter',
    media: {
      kind: 'youtube', creator: 'Winter Valis', videoId: 'LmL3Zd5_VJo', start: 10,
      caption: { en: 'Follow the posture gauge as the blows add up.', fr: 'Suis la jauge de posture au fil des coups.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Poise / Stagger Meter',
    localTerm: { fr: 'Équilibre et jauge d’étourdissement' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A hidden or visible threshold controlling how much posture damage an armored enemy absorbs without flinching before breaking into a vulnerable stun state.',
      fr: 'Un seuil visible ou caché qui détermine combien de chocs un ennemi lourd encaisse sans broncher avant de voir sa garde brisée.',
    },
    whyItMatters: {
      en: 'Without poise, fast weak daggers stun-lock giant bosses forever; with infinite poise and no stagger meter, heavy player attacks never earn an opening.',
      fr: 'Sans poise, une petite dague rapide bloque un boss géant en boucle ; sans jauge de brise-garde, les attaques lourdes n’offrent jamais d’ouverture.',
    },
    symptoms: {
      en: ['fast weak attacks stun-lock the boss forever', 'heavy enemies ignore hits completely with zero feedback', 'posture break bar fills up under attacks', 'stagger decay when player stops pressuring', 'critical riposte window on stagger'],
      fr: ['une attaque rapide bloque le boss sans qu’il puisse jouer', 'les gros ennemis encaissent tout sans jamais vaciller', 'jauge de posture qui se remplit sous la pression', 'la jauge redescend si le joueur recule trop longtemps', 'fenêtre de coup critique une fois l’ennemi à genoux'],
    },
    vaguePrompt: {
      en: 'Stop fast weapons from stun-locking big enemies, but let sustained pressure eventually stun them.',
      fr: 'Empêche les armes rapides de bloquer les gros ennemis en boucle, mais permets de les étourdir en maintenant la pression.',
    },
    promptTemplate: {
      en: 'Add a Poise / Stagger Meter per enemy archetype: light hits deal 12 poise damage, charged heavies deal 45; decay accumulated poise damage at 15/s after 2.5s without hits, and on reaching maxPoise interrupt the enemy into a 2.2s vulnerable Staggered state taking 1.5x damage.',
      fr: 'Ajoute un Poise / Stagger Meter par type d’ennemi : coups rapides à 12 de posture, coups chargés à 45 ; fais redescendre la jauge à 15/s après 2,5 s sans impact, et au maximum interromps l’ennemi pendant 2,2 s d’étourdissement à 1,5x dégâts.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Play the hurt stun animation every time an enemy takes damage.',
        fr: 'Joue l’animation d’étourdissement à chaque fois qu’un ennemi prend un coup.',
      },
      precise: {
        en: 'Give elites hyper-armor until their Poise Meter fills, decaying after 2.5s idle so aggressive play earns a telegraphed 2.2s stagger break.',
        fr: 'Donne de l’hyper-armure aux élites tant que leur jauge de Poise n’est pas pleine, avec baisse après 2,5 s sans coup pour récompenser l’agressivité.',
      },
      outcome: {
        en: 'Prevents cheap dagger stun-locks while rewarding heavy attacks and sustained pressure.',
        fr: 'Évite les blocages abusifs aux armes rapides tout en valorisant les coups lourds.',
      },
    },
  },
  {
    id: 'aggro-radius-leash',
    media: {
      kind: 'youtube', creator: 'PitiIT', videoId: 'l8ADGZTwhmk', start: 454,
      caption: { en: 'Look for the distance check that switches the enemy from patrol to pursuit.', fr: 'Repère la distance qui fait passer l’ennemi de la patrouille à la poursuite.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Aggro Radius & Leash Distance',
    localTerm: { fr: 'Rayon d’aggro et distance de laisse' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Pairing a smaller detection radius that wakes an enemy with a larger home-anchor leash radius beyond which it gives up chase and returns.',
      fr: 'Associer un rayon de détection qui éveille l’ennemi à un rayon maximal plus large autour de son point d’origine, au-delà duquel il abandonne la poursuite.',
    },
    whyItMatters: {
      en: 'Using the exact same radius to engage and disengage causes enemies to rapidly oscillate between Chase and Idle right on the boundary circle.',
      fr: 'Utiliser exactement le même rayon pour attaquer et abandonner fait clignoter l’ennemi ridiculement entre Poursuite et Repos sur la bordure.',
    },
    symptoms: {
      en: ['enemy flickers rapidly between chase and idle at border', 'every monster on the map chases player to the exit', 'kiting boss far away from its arena', 'hysteresis engage vs disengage radius', 'alert exclamation mark on aggro'],
      fr: ['l’ennemi hésite et vibre sur place à la limite de portée', 'tous les monstres du niveau suivent le joueur jusqu’au bout', 'attirer un ennemi loin de sa zone pour le coincer', 'rayon d’abandon plus grand que le rayon de détection', 'point d’exclamation à l’entrée en combat'],
    },
    vaguePrompt: {
      en: 'Make enemies chase the player when close and go back to their spot if the player runs far away.',
      fr: 'Fais en sorte que les ennemis poursuivent le joueur s’il approche et rentrent chez eux s’il part loin.',
    },
    promptTemplate: {
      en: 'Configure Aggro & Leash hysteresis: wake from Patrol into a 300ms "!" Alert at aggroRadius = 220px (with line-of-sight), keep chasing up to disengageRadius = 360px from player OR leashRadius = 480px from homeSpawn, then return smoothly to homeSpawn.',
      fr: 'Configure Aggro et Leash avec hystérésis : passe de Patrouille à Alerte "!" (300ms) sous aggroRadius = 220px avec vue dégagée, poursuis jusqu’à disengageRadius = 360px du joueur OU leashRadius = 480px du point d’origine, puis rentre à la position initiale.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      itemCount: 3,
      beforeStyle: { gap: '2px', padding: '2px' },
      afterStyle: { gap: '14px', padding: '10px' },
    },
  },
  {
    id: 'line-of-sight-raycast',
    media: {
      kind: 'youtube', creator: 'Game Dev By Kaupenjoe', videoId: 'xDg2pxqJHq4', start: 8,
      caption: { en: 'Watch what happens to the detection line behind an obstacle.', fr: 'Observe la ligne de détection quand un obstacle s’interpose.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Line of Sight (LoS Raycast)',
    localTerm: { fr: 'Ligne de vue (raycast)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Casting a segment against opaque wall colliders between an enemy and target—plus remembering a last-known position briefly when the player ducks behind cover.',
      fr: 'Tracer un rayon contre les murs opaques entre l’ennemi et sa cible, tout en mémorisant quelques secondes la dernière position vue quand le joueur se cache.',
    },
    whyItMatters: {
      en: 'Distance-only checks let enemies spot and shoot players through solid brick walls, while zero memory makes guards forget the player the millisecond they touch a pillar.',
      fr: 'Tester uniquement la distance fait voir les ennemis à travers les murs, mais sans mémoire ils oublient le joueur dès qu’il passe derrière un poteau.',
    },
    symptoms: {
      en: ['enemies spot and shoot me through solid walls', 'guard forgets I exist instantly behind a thin pillar', 'glass window should allow vision but block bullets', 'raycast against wall layer mask', 'investigate last known player position'],
      fr: ['les ennemis me voient et me tirent dessus à travers les murs', 'le garde m’oublie à la milliseconde où je passe derrière une caisse', 'voir à travers une grille sans pouvoir la traverser', 'lancer un rayon uniquement sur le calque des murs opaques', 'aller vérifier la dernière position connue du joueur'],
    },
    vaguePrompt: {
      en: 'Stop enemies from seeing me through walls, and make them check the corner where I just hid.',
      fr: 'Empêche les ennemis de me voir à travers les murs et fais-les vérifier le coin où je viens de me cacher.',
    },
    promptTemplate: {
      en: 'Gate AI detection with a Line of Sight raycast against the VisionBlocker collision mask every 100ms (staggered across enemies); when LoS breaks during chase, store lastKnownPos and navigate there for 3s before dropping back to Patrol.',
      fr: 'Filtre la détection IA par un raycast Line of Sight sur le masque VisionBlocker toutes les 100ms (étalé entre ennemis) ; si la vue est coupée en poursuite, mémorise lastKnownPos et inspecte ce point pendant 3 s avant de reprendre la patrouille.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Attack the player whenever distance(enemy, player) < 250.',
        fr: 'Attaque le joueur dès que distance(enemy, player) < 250.',
      },
      precise: {
        en: 'Check distance < 250 first, then raycast eye-to-chest against opaque walls, caching lastKnownPosition for 3s when occluded.',
        fr: 'Vérifie d’abord distance < 250, puis lance un raycast contre les murs opaques en mémorisant lastKnownPosition pendant 3 s si la cible disparaît.',
      },
      outcome: {
        en: 'Stops wall-hacking enemies while preserving believable corner pursuits.',
        fr: 'Élimine la vision à travers les murs tout en gardant des poursuites crédibles.',
      },
    },
  },
  {
    id: 'stealth-vision-cone',
    media: {
      kind: 'youtube', creator: 'Code Monkey', videoId: 'CSeUMTaNFYk', start: 13,
      caption: { en: 'Trace the edge of the visible area around each corner.', fr: 'Suis le contour du champ de vision à chaque angle de mur.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Stealth Vision Cone & Suspicion Meter',
    localTerm: { fr: 'Cône de vision et jauge de suspicion' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A wall-clipped directional field-of-view polygon paired with a progressive suspicion gauge that fills faster at close range instead of failing stealth on 1 frame.',
      fr: 'Un cône de vue découpé par les murs associé à une jauge de suspicion progressive qui monte plus vite de près au lieu de punir en une seule image.',
    },
    whyItMatters: {
      en: 'Drawing an unclipped triangle overlapping walls lies to the player about safe hiding spots, and instant binary detection leaves zero room to duck back.',
      fr: 'Dessiner un triangle qui déborde derrière les murs trompe le joueur sur les cachettes sûres, et une détection instantanée empêche toute réaction.',
    },
    symptoms: {
      en: ['guard vision cone draws right through solid walls', 'touching edge of cone for 1 millisecond fails mission', 'Metal Gear Commandos view cone shader', 'yellow question mark filling up to red alert', 'crouching in shadow slows detection'],
      fr: ['le cône lumineux du garde traverse visuellement les murs', 'effleurer le bord du cône une milliseconde fait perdre d’un coup', 'affichage du champ de vision façon infiltration', 'point d’interrogation jaune qui se remplit avant l’alerte rouge', 'détection plus lente accroupi ou de loin'],
    },
    vaguePrompt: {
      en: 'Show vision cones in front of guards for stealth and give the player a split second to hide before getting caught.',
      fr: 'Affiche un cône de vision devant les gardes et laisse une fraction de seconde pour se recacher.',
    },
    promptTemplate: {
      en: 'Render wall-clipped Stealth Vision Cones (70 deg FOV, 260px range using raycast fan vertices) and drive a 0-to-1 Suspicion Meter: fill over 0.35s at point-blank up to 1.4s at max range (0.5x if crouched), tinting the cone amber -> crimson before triggering full Alert.',
      fr: 'Affiche des Stealth Vision Cones découpés par les murs (angle 70°, portée 260px par éventail de raycasts) et pilote une jauge de suspicion de 0 à 1 : remplissage en 0,35 s à bout portant jusqu’à 1,4 s en bout de cône (0,5x accroupi), virant de l’ambre au rouge avant l’alerte.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#38bdf8', '#facc15', '#f97316', '#ef4444'],
      bgBefore: '#0f172a',
      fgBefore: '#38bdf8',
      bgAfter: '#0f172a',
      fgAfter: '#facc15',
      sample: { en: 'Suspicion · 68% (?)', fr: 'Suspicion · 68 % (?)' },
    },
  },
  {
    id: 'patrol-waypoints',
    media: {
      kind: 'youtube', creator: 'Pix and Dev', videoId: 'xhHRsylahFc', start: 5,
      caption: { en: 'Follow the guard from one patrol point to the next.', fr: 'Suis le garde d’un point de patrouille à l’autre.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Patrol Waypoints (Loop vs Ping-Pong)',
    localTerm: { fr: 'Points de ronde (boucle ou aller-retour)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An ordered list of world points an AI visits in a closed loop or back-and-forth ping-pong route, with configurable pause duration and look direction at each stop.',
      fr: 'Une suite de points parcourus en boucle fermée ou en aller-retour par un garde, avec un temps d’arrêt et une direction du regard à chaque étape.',
    },
    whyItMatters: {
      en: 'Checking exact floating-point equality (x === target.x) causes patrolling guards to overshoot and vibrate forever around a waypoint.',
      fr: 'Tester l’égalité stricte des coordonnées (x === cible.x) fait dépasser le point d’un pixel et vibrer le garde sur place à l’infini.',
    },
    symptoms: {
      en: ['patrolling enemy jitters back and forth on waypoint', 'guard flips instantly without pausing to look around', 'platformer enemy walks off cliff edge', 'loop vs ping-pong patrol path', 'draw patrol path gizmos in debug mode'],
      fr: ['le garde tremble sur place en arrivant sur son point de ronde', 'l’ennemi fait demi-tour instantanément sans marquer de pause', 'le monstre tombe de sa plateforme en patrouillant', 'trajet en boucle fermée ou en aller-retour', 'afficher le tracé de ronde dans le menu debug'],
    },
    vaguePrompt: {
      en: 'Have the guards walk back and forth along set patrol routes and pause briefly at each end.',
      fr: 'Fais marcher les gardes le long d’un itinéraire défini avec une courte pause à chaque extrémité.',
    },
    promptTemplate: {
      en: 'Drive guard routes with Patrol Waypoints supporting "loop" and "ping-pong" modes: advance when within arrivalRadius = 6px (clamping final step to prevent overshoot), pause for waypoint.waitMs (default 900ms) facing waypoint.lookAngle, and render dashed route lines in F5 debug.',
      fr: 'Pilote les rondes via des Patrol Waypoints en mode "loop" ou "ping-pong" : valide l’étape sous arrivalRadius = 6px (en bornant le dernier pas), marque une pause de waypoint.waitMs (900ms par défaut) orientée vers waypoint.lookAngle et trace l’itinéraire en debug F5.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      itemCount: 4,
      beforeStyle: { justifyContent: 'flex-start', gap: '4px' },
      afterStyle: { justifyContent: 'space-between', alignItems: 'center' },
    },
  },
  {
    id: 'flocking-boids',
    media: {
      kind: 'youtube', creator: 'Elton Sampaio', videoId: 'a_EMWOSo_8c', start: 8,
      caption: { en: 'Pick one agent and watch it turn with its neighbors.', fr: 'Choisis un individu et regarde-le tourner avec ses voisins.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Flocking / Boids (Separation, Alignment, Cohesion)',
    localTerm: { fr: 'Nuée et séparation (Boids)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Steering rules—especially local separation force—that keep swarms of bats, zombies or drones moving fluidly together without collapsing into one overlapping sprite.',
      fr: 'Des forces locales de direction (séparation, alignement, cohésion) qui font évoluer une horde d’ennemis en groupe vivant sans qu’ils fusionnent tous au même pixel.',
    },
    whyItMatters: {
      en: 'In survivor games, 40 enemies chasing the player converge onto the exact same coordinate unless a local separation vector pushes neighbors apart.',
      fr: 'Dans un jeu de horde, 40 monstres qui foncent sur le joueur finissent superposés en un seul sprite si une force de séparation ne les écarte pas.',
    },
    symptoms: {
      en: ['50 enemies overlap into a single sprite when chasing me', 'swarm of bats moves like a robotic grid', 'Vampire Survivors crowd separation', 'school of fish or drone swarm movement', 'allies clump together and block doorways'],
      fr: ['tous les ennemis finissent empilés les uns sur les autres en un seul bloc', 'l’essaim de chauves-souris bouge de façon rigide', 'espacement naturel d’une horde façon survivor', 'mouvement fluide de banc de poissons ou de drones', 'mes unités alliées s’agglutinent au même endroit'],
    },
    vaguePrompt: {
      en: 'Stop the chasing zombie horde from stacking right on top of each other into one single blob.',
      fr: 'Empêche la horde de monstres de s’empiler exactement au même endroit en me poursuivant.',
    },
    promptTemplate: {
      en: 'Add Boids steering to swarm enemies: combine seek-player velocity with a local Separation force (radius 28px, weight 1.4, queried via spatial hash grid) plus light Alignment (0.25) and Cohesion (0.15), clamped to maxSpeed so crowds surround the player organically.',
      fr: 'Ajoute un pilotage Boids aux essaims : combine le vecteur vers le joueur avec une force locale de Séparation (rayon 28px, poids 1,4 via grille spatiale) et un léger Alignement (0,25) + Cohésion (0,15) bornés à maxSpeed pour encercler le joueur sans chevauchement.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 9,
      beforeStyle: { gridTemplateColumns: 'repeat(3, 18px)', gap: '0px', justifyContent: 'center' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' },
    },
  },
  {
    id: 'behavior-tree',
    media: {
      kind: 'youtube', creator: 'Ali Elzoheiry', videoId: '-t3PbGRazKg', start: 54,
      caption: { en: 'Follow the branches that lead to an enemy action.', fr: 'Suis les branches qui mènent à une action de l’ennemi.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Behavior Tree',
    localTerm: { fr: 'Arbre de comportement IA' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A modular hierarchy of Selector, Sequence and Leaf action nodes evaluated top-to-bottom (Success, Failure, Running) to compose complex boss or companion AI.',
      fr: 'Une hiérarchie modulaire de nœuds Sélecteur, Séquence et Action évalués de haut en bas (Succès, Échec, En cours) pour composer des IA riches sans code spaghetti.',
    },
    whyItMatters: {
      en: 'When an enemy has 12 conditional abilities, healing, summoning and kiting, a flat FSM explodes into dozens of transition edges that a Behavior Tree keeps modular.',
      fr: 'Dès qu’un boss cumule soin, invocation, fuite et 10 attaques, une machine à états explose en transitions ingérables là où un arbre reste lisible et modulaire.',
    },
    symptoms: {
      en: ['boss AI has 25 states and impossible transitions', 'reusable AI behaviors across different enemy types', 'companion AI priority heal > dodge > attack > follow', 'Selector and Sequence AI nodes', 'inspect active AI decision branch'],
      fr: ['le code du boss a 25 états entremêlés impossibles à maintenir', 'réutiliser des briques d’IA entre plusieurs ennemis', 'priorités claires d’un compagnon : survivre > soigner > attaquer > suivre', 'nœuds Selector et Sequence', 'voir quelle décision prend l’IA en direct'],
    },
    vaguePrompt: {
      en: 'Structure our boss and companion AI cleanly so priorities like healing, dodging and attacking are easy to reorder.',
      fr: 'Structure proprement l’IA du boss et des alliés pour réordonner facilement les priorités comme esquiver, se soigner ou attaquer.',
    },
    promptTemplate: {
      en: 'Implement a lightweight Behavior Tree runner (status: SUCCESS | FAILURE | RUNNING) with Selector, Sequence, CooldownDecorator and Blackboard context; build the boss tree as Selector([FleeAndHealIfLow, SummonMinionsOnCooldown, MeleeComboIfClose, RangedVolley]).',
      fr: 'Implémente un moteur léger de Behavior Tree (statuts SUCCESS | FAILURE | RUNNING) avec Selector, Sequence, CooldownDecorator et Blackboard partagé ; définis le boss via Selector([SoignerSiCritique, InvoquerSbires, ComboProche, SalveDistance]).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write a giant updateBoss() function with 18 nested if/else blocks.',
        fr: 'Écris une énorme fonction updateBoss() avec 18 blocs if/else imbriqués.',
      },
      precise: {
        en: 'Compose boss decisions as a declarative Behavior Tree reading from a typed Blackboard, logging the active leaf node in the debug overlay.',
        fr: 'Compose les décisions du boss via un Behavior Tree déclaratif lisant un Blackboard typé, en affichant la feuille active dans l’overlay debug.',
      },
      outcome: {
        en: 'Makes adding or reordering boss tactics a one-line node swap without breaking other states.',
        fr: 'Permet d’ajouter ou réordonner une tactique de boss en une ligne sans casser les autres actions.',
      },
    },
  },
  {
    id: 'utility-ai',
    media: {
      kind: 'youtube', creator: 'AI and Games', videoId: 'p3Jbp2cZg3Q', start: 189,
      caption: { en: 'Compare the scores of the available actions as conditions change.', fr: 'Compare les scores des actions possibles quand la situation évolue.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'AI and logic', fr: 'IA et logique' },
    term: 'Utility AI (Action Scoring)',
    localTerm: { fr: 'IA par score d’utilité' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Scoring candidate actions from 0.0 to 1.0 using continuous response curves (health, distance, ammo, threat) and picking the highest-scoring or top-weighted option.',
      fr: 'Noter chaque action possible entre 0 et 1 selon des courbes continues (vie restante, distance, munitions, menace) pour choisir dynamiquement la plus pertinente.',
    },
    whyItMatters: {
      en: 'Hard binary thresholds ("heal if HP < 30%") feel robotic and predictable, whereas continuous utility curves weigh low HP against finishing a 1-HP player.',
      fr: 'Un seuil fixe (« soigner sous 30 % PV ») est robotique, alors qu’un score d’utilité sait achever un joueur à 1 PV plutôt que boire une potion.',
    },
    symptoms: {
      en: ['tactical RPG enemy makes dumb robotic choices', 'AI heals itself instead of finishing off 1 HP player', 'weigh multiple factors smoothly in tactical AI', 'card game AI evaluates best move', 'commitment bonus prevents AI indecisiveness'],
      fr: ['l’IA tactique fait des choix absurdes et prévisibles', 'l’ennemi boit une potion au lieu d’achever le joueur à 1 PV', 'pondérer plusieurs critères en même temps pour une IA de stratégie', 'choisir le meilleur coup dans un jeu au tour par tour', 'éviter qu’une IA change d’avis à chaque image'],
    },
    vaguePrompt: {
      en: 'Make the tactical enemies smarter so they weigh distance, their health and the player’s health before choosing a move.',
      fr: 'Rends les ennemis tactiques plus malins en pesant la distance, leur vie et celle du joueur avant d’agir.',
    },
    promptTemplate: {
      en: 'Drive tactical enemy turns with Utility AI: score [FinishTarget, SeekCover, HealSelf, FlankAttack] in [0..1] via normalized response curves, add a +0.15 inertia bonus to the current goal to prevent thrashing, and pick among the top 2 within 0.08 score for natural variety.',
      fr: 'Pilote les ennemis tactiques par Utility AI : note [AcheverCible, ChercherCouvert, SeSoigner, Contourner] entre 0 et 1 via des courbes normalisées, ajoute un bonus d’inertie de +0,15 à l’objectif en cours et tire parmi les 2 meilleurs choix proches de 0,08.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'If enemy.hp < 30 heal(), else if dist < 50 melee(), else shoot().',
        fr: 'Si enemy.hp < 30 soigner(), sinon si dist < 50 frapper(), sinon tirer().',
      },
      precise: {
        en: 'Score candidate actions with Utility AI curves (e.g., LethalOpportunity outscores SelfHeal when player HP < 10%) and display action scores in debug.',
        fr: 'Évalue chaque action avec des courbes d’Utility AI (ex. CoupFatal dépasse SoinPersonnel si le joueur est à < 10 % PV) et affiche les scores en debug.',
      },
      outcome: {
        en: 'Produces believable tactical trade-offs instead of exploitable if-else thresholds.',
        fr: 'Produit des arbitrages tactiques crédibles au lieu de seuils rigides faciles à exploiter.',
      },
    },
  },
  {
    id: 'wave-spawner-budget',
    media: {
      kind: 'youtube', creator: 'ThatOneUnityDev', videoId: '7T-MTo8Uaio', start: 3,
      caption: { en: 'Watch how the mix of enemies changes from wave to wave.', fr: 'Observe comment la composition des groupes change à chaque vague.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Wave Spawner & Threat Budget',
    localTerm: { fr: 'Générateur de vagues par budget de menace' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Spawning enemies using a per-wave point budget and enemy threat costs, telegraphing ground spawn markers first and placing enemies outside a safe radius from the player.',
      fr: 'Générer les vagues en dépensant un budget de points selon le coût de chaque monstre, avec marqueur d’apparition au sol et distance minimale autour du joueur.',
    },
    whyItMatters: {
      en: 'Spawning enemies instantly at random (x, y) eventually drops an exploding monster straight on top of the player with zero warning.',
      fr: 'Faire apparaître un monstre instantanément à des coordonnées aléatoires finit toujours par le poser pile sur le joueur pour des dégâts injustes.',
    },
    symptoms: {
      en: ['enemy spawns directly on top of player and deals instant damage', 'arena waves feel chaotic and unbalanced', 'Hades summon circle before enemy appears', 'survivor wave director pacing', 'cap maximum simultaneous enemies on screen'],
      fr: ['un ennemi apparaît pile sur le joueur et le blesse sans prévenir', 'les vagues d’arène sont mal dosées', 'cercle lumineux au sol 1 seconde avant l’apparition du monstre', 'directeur de vagues progressif', 'plafonner le nombre maximal d’ennemis simultanés'],
    },
    vaguePrompt: {
      en: 'Spawn harder waves of enemies over time without dropping them unfairly right on the player.',
      fr: 'Fais apparaître des vagues d’ennemis de plus en plus corsées sans jamais les faire popper sur le joueur.',
    },
    promptTemplate: {
      en: 'Build a budget-driven Wave Spawner: allocate threatBudget = 12 + wave * 6 across unlocked enemy costs (Grunt=2, Shooter=4, Brute=9), pick valid walkable points >= 200px from the player, show a pulsing ground summon sigil for 850ms before activating hitboxes, and cap active enemies at 35.',
      fr: 'Crée un Wave Spawner par budget : répartis threatBudget = 12 + wave * 6 selon le coût des ennemis (Sbire=2, Tireur=4, Brute=9), choisis un sol valide à >= 200px du joueur, affiche un cercle d’invocation 850ms avant d’activer les hitboxes et plafonne à 35 ennemis actifs.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 6,
      beforeStyle: { gridTemplateColumns: 'repeat(3, 28px)', gap: '2px' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' },
    },
  },
  {
    id: 'spawn-protection',
    media: {
      kind: 'youtube', creator: 'Siyenide', videoId: '2N07uV1EFOs', start: 75,
      caption: { en: 'Look for the protective bubble around the newly spawned avatar.', fr: 'Repère la bulle protectrice autour de l’avatar qui vient d’apparaître.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat design', fr: 'Conception des combats' },
    term: 'Spawn Protection',
    localTerm: { fr: 'Protection à la réapparition' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Granting brief invulnerability, clearing nearby lingering projectiles, and canceling protection the moment the newly respawned player fires an offensive attack.',
      fr: 'Accorder quelques secondes d’invulnérabilité à la réapparition en nettoyant les projectiles proches, puis couper le bouclier dès que le joueur attaque.',
    },
    whyItMatters: {
      en: 'Without spawn protection, lingering bullets kill the player before the fade-in finishes; without attack-cancel, invincible players abuse their shield offensively.',
      fr: 'Sans protection, un tir perdu tue le joueur dès son retour ; sans annulation à l’attaque, un joueur invincible profite abusivement de son bouclier.',
    },
    symptoms: {
      en: ['killed immediately on respawn by lingering bullet', 'spawn camping in arena mode', 'invincible respawned player shoots enemies for free', 'push nearby enemies back on revive', 'translucent shield bubble after respawn'],
      fr: ['tué dès la réapparition par un projectile qui traînait', 'impossible de bouger après avoir perdu une vie', 'le joueur réapparu tire gratuitement en étant invincible', 'repousser les ennemis collés au point de retour', 'bulle translucide temporaire au retour en jeu'],
    },
    vaguePrompt: {
      en: 'Protect the player for a couple seconds right after they respawn so they do not die immediately.',
      fr: 'Protège le joueur pendant deux secondes après sa réapparition pour qu’il ne meure pas aussitôt.',
    },
    promptTemplate: {
      en: 'Add 2.0s Spawn Protection on revive/respawn: clear enemy projectiles and gently knock back enemies within 110px, render a pulsing cyan shield ring, allow movement freely, and terminate the shield early the instant the player triggers an attack.',
      fr: 'Ajoute 2,0 s de Spawn Protection à la réapparition : supprime les projectiles ennemis et repousse les monstres dans un rayon de 110px, affiche un anneau cyan pulsant, autorise le déplacement libre et coupe le bouclier dès que le joueur lance une attaque.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#06b6d4', '#38bdf8', '#e0f2fe', '#0f172a'],
      bgBefore: '#0f172a',
      fgBefore: '#94a3b8',
      bgAfter: '#083344',
      fgAfter: '#38bdf8',
      sample: { en: 'Spawn Shield · 2.0s active', fr: 'Bouclier retour · 2,0 s actif' },
    },
  },
  {
    id: 'safe-room-hub',
    media: {
      kind: 'youtube', creator: 'Cry Café', videoId: 'h8JtF4VfUQY', start: 0,
      caption: { en: 'Listen to the music that signals a break from danger in Resident Evil 7.', fr: 'Écoute la musique qui annonce un moment de répit dans Resident Evil 7.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Safe Room / Breather Hub',
    localTerm: { fr: 'Salle de répit / Hub sécurisé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A non-combat sanctuary between high-intensity zones featuring warm lighting, calmer ambient audio, upgrades/healing, and a training dummy to test new builds.',
      fr: 'Un sanctuaire sans combat placé entre deux zones intenses, doté d’un éclairage apaisant, de soins/améliorations et d’un mannequin pour tester ses armes.',
    },
    whyItMatters: {
      en: 'Non-stop combat fatigue numbs players; a distinct safe room resets tension, lets players read item descriptions peacefully, and anchors checkpoint saves.',
      fr: 'Une action ininterrompue épuise l’attention ; une salle calme relâche la tension, permet de lire ses objets sans stress et sécurise la sauvegarde.',
    },
    symptoms: {
      en: ['non-stop combat waves feel exhausting', 'enemies follow player into the shop and kill them while browsing', 'nowhere to test new weapon DPS safely', 'Hollow Knight bench Resident Evil safe room feel', 'calm music crossfade in sanctuary'],
      fr: ['l’enchaînement de combats sans pause devient épuisant', 'un monstre entre dans la boutique pendant que je lis mes objets', 'aucun endroit calme pour tester les dégâts d’une nouvelle arme', 'ambiance apaisante de salle de sauvegarde', 'fondu musical doux en entrant au sanctuaire'],
    },
    vaguePrompt: {
      en: 'Put a calm shop and rest room before the boss where no enemies can attack.',
      fr: 'Place une salle calme de repos et de boutique avant le boss où aucun ennemi ne peut attaquer.',
    },
    promptTemplate: {
      en: 'Insert a Safe Room before every boss floor: block all enemy spawning/entry, crossfade music via a warm low-pass filter, place a checkpoint shrine, merchant and DPS-meter training dummy, and clear lingering debuffs on entry.',
      fr: 'Insère une Safe Room avant chaque étage de boss : bloque toute apparition ou entrée d’ennemi, adoucis la musique en fondu filtré, place un autel de sauvegarde, un marchand et un mannequin affichant le DPS, et dissipe les altérations négatives.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#7c2d12', '#f59e0b', '#fef3c7', '#1c1917'],
      bgBefore: '#270909',
      fgBefore: '#f87171',
      bgAfter: '#1c1917',
      fgAfter: '#fbbf24',
      sample: { en: 'Sanctuary · Combat Disabled', fr: 'Sanctuaire · Zone Apaisée' },
    },
  },
  {
    id: 'shortcut-loop-metroidvania',
    media: {
      kind: 'youtube', creator: 'Giaki TheWeaponMaster', videoId: 'tFFJDzK4vYw', start: 255,
      caption: { en: 'Follow the elevator route back toward Firelink Shrine.', fr: 'Suis le trajet de l’ascenseur qui ramène au sanctuaire de Lige-feu.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'One-Way Shortcut Loop',
    localTerm: { fr: 'Raccourci à sens unique (boucle)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A gate, ladder or elevator visibly locked from the hub side ("Does not open from this side") that the player unlocks from behind after surviving a gauntlet.',
      fr: 'Une grille, échelle ou passerelle visible dès le départ mais verrouillée (« Ne s’ouvre pas de ce côté »), qu’on débloque à revers après une longue boucle.',
    },
    whyItMatters: {
      en: 'Persisting unlocked shortcuts gives tangible geographic relief before a boss retry without plastering immersion-breaking checkpoint flags every 20 meters.',
      fr: 'Sauvegarder un raccourci débloqué récompense l’exploration et évite de refaire tout le chemin vers le boss sans multiplier artificiellement les autels.',
    },
    symptoms: {
      en: ['dying to the boss forces a boring 3-minute walk back', 'level layout feels like a flat straight hallway', 'Dark Souls Hollow Knight shortcut gate moment', 'unlocked shortcut resets after dying', 'lever opens gate back to starting hub'],
      fr: ['mourir contre le boss oblige à refaire 3 minutes de couloir ennuyeux', 'les niveaux ressemblent à une ligne droite sans relief', 'satisfaction d’ouvrir une grille qui ramène au feu de camp', 'le raccourci ouvert se referme après la mort', 'levier ouvrant un passage permanent depuis l’autre côté'],
    },
    vaguePrompt: {
      en: 'Connect the end of the dungeon back to the start with a gate you can only unlock from the far side.',
      fr: 'Relie la fin du donjon à l’entrée avec une grille qu’on ne peut déverrouiller que depuis l’autre côté.',
    },
    promptTemplate: {
      en: 'Add persistent One-Way Shortcut Gates: show a barred gate near the hub checkpoint that displays "Locked from the other side" from the front, places an interactive lever on the back side after the gauntlet, and persists shortcut_{id}: true immediately in worldFlags on pull.',
      fr: 'Ajoute des One-Way Shortcut Gates persistantes : place près du hub une grille affichant « Verrouillé de l’autre côté » de face, pose un levier sur sa face arrière après l’épreuve, et sauvegarde immédiatement shortcut_{id}: true dans worldFlags dès l’ouverture.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Put another checkpoint right outside every single room.',
        fr: 'Mets un point de sauvegarde juste devant chaque salle.',
      },
      precise: {
        en: 'Loop the level topology back to the central checkpoint via a persistent one-way shortcut gate unlocked right before the boss.',
        fr: 'Reboucle l’architecture du niveau sur le checkpoint central via un raccourci permanent à sens unique ouvert juste avant le boss.',
      },
      outcome: {
        en: 'Creates memorable interconnected map mastery while keeping boss run-backs fast.',
        fr: 'Crée un monde interconnecté gratifiant tout en gardant un retour rapide vers le boss.',
      },
    },
  },
  {
    id: 'landmark-sightline',
    media: {
      kind: 'youtube', creator: 'timdoesleveldesign (TimDoesLevelDesign)', videoId: 'oHI5TyUGodw', start: 4,
      caption: { en: 'Pick a distant feature you could use to find your way.', fr: 'Choisis un élément du paysage qui pourrait te servir de repère.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Landmark & Sightline Framing',
    localTerm: { fr: 'Point de repère et ligne de mire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Framing a distinctive tall structure or glowing goal across the horizon at level entry so players orient themselves naturally without staring at UI arrows.',
      fr: 'Cadrer dès l’entrée d’une zone une silhouette distinctive (tour, phare, cristal) à l’horizon pour orienter naturellement le joueur sans flèche GPS.',
    },
    whyItMatters: {
      en: 'Uniform repeating corridors make players feel lost within 30 seconds; a unique visual anchor per district lets them navigate by memory and curiosity.',
      fr: 'Des couloirs identiques perdent le joueur en trente secondes ; un repère visuel fort par quartier permet de se repérer d’un coup d’œil.',
    },
    symptoms: {
      en: ['players constantly get lost without giant HUD quest arrows', 'every room in the level looks identical', 'frame the distant boss tower when exiting the cave', 'visual weenie game level design', 'camera pan reveals destination goal'],
      fr: ['les joueurs se perdent sans cesse sans grosse flèche jaune à l’écran', 'toutes les salles du niveau se ressemblent', 'cadrer la tour du boss au loin à la sortie du tunnel', 'point focal qui attire l’œil dans le décor', 'léger recadrage caméra révélant l’objectif'],
    },
    vaguePrompt: {
      en: 'Help players know where to head in the open level without slapping an ugly GPS arrow on the screen.',
      fr: 'Aide le joueur à savoir vers où avancer dans le niveau sans coller une grosse flèche GPS à l’écran.',
    },
    promptTemplate: {
      en: 'Use Landmark & Sightline Framing: place a distinct high-contrast focal structure per zone on the parallax skyline, clear foreground obstructions at the zone entrance to frame a 2s sightline with subtle camera look-ahead, and give each biome region a unique color accent.',
      fr: 'Utilise Landmark et Sightline Framing : place une silhouette distinctive contrastée par zone sur l’horizon parallaxe, dégage le premier plan à l’entrée pour cadrer la ligne de mire avec une légère avance caméra, et attribue une teinte repère par quartier.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      itemCount: 3,
      beforeStyle: { alignItems: 'stretch', justifyContent: 'flex-start' },
      afterStyle: { alignItems: 'center', justifyContent: 'space-between' },
    },
  },
  {
    id: 'breadcrumb-trail-guidance',
    media: {
      kind: 'youtube', creator: 'Ersin Özlem', videoId: 'tbbLlGcrM2c', start: 5,
      caption: { en: 'Notice which pools of light draw your eye down the corridor.', fr: 'Repère les zones éclairées qui attirent ton regard dans le couloir.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Level Breadcrumb Trail (Pickups & Light)',
    localTerm: { fr: 'Fil d’Ariane en level design' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Subtly guiding the player’s path and jump arcs using coin curves, warm light pools, floor cables or fleeing critters rather than intrusive text popups.',
      fr: 'Guider subtilement la trajectoire ou l’arc d’un saut grâce à une courbe de pièces, des halos de lumière ou des câbles au sol plutôt que des panneaux de texte.',
    },
    whyItMatters: {
      en: 'In 2D platformers, placing 3 coins along the exact parabola of a leap teaches jump distance and prevents blind leaps of faith into bottomless pits.',
      fr: 'En plateforme 2D, placer trois pièces le long de la parabole exacte d’un saut indique la réception et évite les sauts à l’aveugle dans le vide.',
    },
    symptoms: {
      en: ['blind leap of faith kills players unfairly', 'players walk past the main door without noticing it', 'Mario coin arc showing safe jump trajectory', 'glowing cables leading to generator', 'subtle player guidance without UI markers'],
      fr: ['saut à l’aveugle vers une plateforme hors écran qui tue injustement', 'les testeurs passent devant la bonne porte sans la voir', 'arc de pièces dessinant la trajectoire exacte d’un saut', 'câbles lumineux au sol menant aux générateurs à activer', 'guider le regard par la lumière dans un niveau sombre'],
    },
    vaguePrompt: {
      en: 'Make it clear where to jump and which door to notice without adding text instructions.',
      fr: 'Rends évident où sauter et quelle porte remarquer sans ajouter de texte explicatif.',
    },
    promptTemplate: {
      en: 'Guide navigation with in-world Breadcrumb Trails: place 3-5 pickups along exact safe jump parabolas above off-screen drops, bathe interactive doors/switches in a warm contrast spotlight, and run visible floor conduits from locked doors to their power switches.',
      fr: 'Guide l’exploration par des Breadcrumb Trails intégrés au décor : dispose 3 à 5 pièces sur la parabole exacte des sauts hors écran, éclaire portes et leviers d’un halo chaud contrasté et relie chaque porte verrouillée à ses interrupteurs par des câbles visibles au sol.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0f172a', '#1e293b', '#facc15', '#fef08a'],
      bgBefore: '#0f172a',
      fgBefore: '#334155',
      bgAfter: '#0f172a',
      fgAfter: '#facc15',
      sample: { en: '•   •   •  Safe Jump Arc', fr: '•   •   •  Arc de saut sûr' },
    },
  },
  {
    id: 'environmental-storytelling',
    media: {
      kind: 'youtube', creator: 'Indie Game Clinic', videoId: 'sSFs61IF2Rs', start: 41,
      caption: { en: 'Look for clues in the scenery that suggest what happened here.', fr: 'Cherche dans le décor les indices de ce qui s’est passé ici.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Environmental Storytelling',
    localTerm: { fr: 'Narration environnementale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Communicating world history and upcoming hazards through scene props—like scorched walls or skeletons impaled outside a spike trap—instead of walls of lore text.',
      fr: 'Raconter l’histoire d’un lieu ou avertir d’un danger par la mise en scène du décor (murs calcinés, squelette devant un piège) plutôt que par de longs textes.',
    },
    whyItMatters: {
      en: 'Players skip 5-page lore popups mid-action, whereas claw marks outside a boss door build dread and communicate attack types while keeping control in the player’s hands.',
      fr: 'Les joueurs ferment les pavés de texte en pleine action, alors que des traces de griffes géantes devant l’arène installent la tension sans couper le rythme.',
    },
    symptoms: {
      en: ['players skip all my long text dialog boxes', 'hidden trap kills player with zero visual clue on floor', 'foreshadow boss mechanic through room props', 'show do not tell game narrative', 'world feels sterile and empty of history'],
      fr: ['les joueurs zappent toutes mes boîtes de dialogue trop longues', 'un piège caché tue le joueur sans aucun indice visuel au sol', 'annoncer le pouvoir du boss par les traces laissées dans le couloir', 'raconter par le décor plutôt que par des pavés de texte', 'les salles semblent stériles et sans histoire'],
    },
    vaguePrompt: {
      en: 'Hint at traps and tell the story of the ruined lab through the room details instead of long text popups.',
      fr: 'Fais deviner les pièges et l’histoire du labo en ruine par les détails du décor plutôt que de longs textes.',
    },
    promptTemplate: {
      en: 'Apply Environmental Storytelling across rooms: place chipped floor tiles and scorched debris beneath ceiling traps to telegraph danger fairly, foreshadow the ice boss with frozen statues two rooms prior, and cap optional inspectable terminal logs to 2 punchy lines.',
      fr: 'Applique l’Environmental Storytelling aux salles : place des dalles fissurées ou des traces de brûlure sous les pièges pour avertir loyalement le joueur, annonce le boss de glace par des gardes figés deux salles avant et limite les journaux optionnels à 2 lignes percutantes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Pause the game and show a 4-paragraph modal explaining there are ceiling crushers ahead.',
        fr: 'Mets le jeu en pause avec une fenêtre de 4 paragraphes expliquant qu’il y a des presses au plafond.',
      },
      precise: {
        en: 'Place cracked floor tiles, dust drips from above, and a flattened robot prop under the first non-lethal ceiling crusher.',
        fr: 'Place des dalles fissurées, un filet de poussière tombant du plafond et une carcasse de robot aplatie sous la première presse.',
      },
      outcome: {
        en: 'Teaches danger organically without interrupting gameplay flow.',
        fr: 'Enseigne le danger naturellement sans jamais briser l’immersion ni confisquer les commandes.',
      },
    },
  },
  {
    id: 'tutorialization-without-text',
    media: {
      kind: 'youtube', creator: 'Extra History', videoId: 'ZH2wGpEZVgE', start: 68,
      caption: { en: 'Watch how the first obstacles invite Mario to jump.', fr: 'Observe comment les premiers obstacles incitent Mario à sauter.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Tutorialization Without Text (Safe Gate)',
    localTerm: { fr: 'Tutoriel par le level design (sans texte)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Teaching a mechanic in a zero-penalty pocket room that can only be exited by performing that action, showing a minimal button glyph only if the player stalls.',
      fr: 'Enseigner une mécanique dans un passage sans danger mortel dont on ne peut sortir qu’en réalisant le geste, en n’affichant une icône de touche que si le joueur bloque.',
    },
    whyItMatters: {
      en: 'Dumping 8 modal slides of controls on boot guarantees players forget all 8; gating a harmless step behind a dash makes muscle memory stick immediately.',
      fr: 'Afficher 8 écrans d’explications au lancement garantit qu’on oublie tout ; franchir soi-même un petit fossé sans danger ancre tout de suite le geste.',
    },
    symptoms: {
      en: ['players close the How To Play popup without reading', 'text tutorial interrupts game flow every 10 seconds', 'Super Mario World 1-1 invisible tutorial design', 'show key prompt only if player is stuck for 4 seconds', 'players forget they have a parry button'],
      fr: ['les joueurs ferment l’écran Comment jouer sans le lire', 'les fenêtres de tutoriel cassent le rythme toutes les 10 secondes', 'apprendre en jouant façon niveau 1-1', 'afficher l’icône de touche seulement après 4 secondes d’hésitation', 'les testeurs oublient qu’ils ont une touche de dash'],
    },
    vaguePrompt: {
      en: 'Teach the player how to jump, dash and break walls naturally in the first room instead of showing a text tutorial.',
      fr: 'Apprends au joueur à sauter, dasher et casser un mur naturellement dès la première salle sans écran de texte.',
    },
    promptTemplate: {
      en: 'Design a wordless Tutorialization sequence in Room 1: 1) a low step requiring Jump, 2) a shallow pit too wide to jump without Dash (with stairs back up, zero damage), and 3) a cracked barrier requiring Attack; fade in a subtle controller/key icon above the player only after 3.5s stuck.',
      fr: 'Conçois une séquence de Tutorialization sans texte en Salle 1 : 1) une marche basse exigeant Saut, 2) une fosse peu profonde exigeant Dash (avec escalier de remontée sans dégât), 3) une barricade fissurée exigeant Attaque ; n’affiche l’icône de touche qu’après 3,5 s de blocage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Show a "How to Play" modal listing all 9 keyboard shortcuts before the game starts.',
        fr: 'Affiche une fenêtre « Comment jouer » listant les 9 touches du clavier au lancement.',
      },
      precise: {
        en: 'Introduce one mechanic per safe obstacle gate, revealing a world-space key glyph only if the player lingers 3.5s without progressing.',
        fr: 'Introduis une seule mécanique par obstacle sans pénalité, en n’affichant l’icône de touche dans le décor qu’après 3,5 s d’hésitation.',
      },
      outcome: {
        en: 'Gets players moving in 1 second and builds lasting muscle memory.',
        fr: 'Lance l’action en une seconde et grave les commandes par la pratique.',
      },
    },
  },
  {
    id: 'onboarding-sandbox',
    media: {
      kind: 'youtube', creator: 'Project Longplay', videoId: 'KjdLjMdm5T0', start: 48,
      caption: { en: 'Look at the open space where Mario can practice before entering the castle.', fr: 'Repère l’espace où Mario peut s’exercer avant d’entrer dans le château.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Onboarding Toybox / Playground',
    localTerm: { fr: 'Terrain d’essai libre au démarrage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Dropping the player straight into an interactive courtyard with reactive props, physics toys and zero timers so they enjoy the controls before formal objectives start.',
      fr: 'Placer d’emblée le joueur dans une cour interactive remplie d’éléments réactifs (caisses, cibles, herbe) sans chronomètre pour savourer les contrôles avant la mission.',
    },
    whyItMatters: {
      en: 'Great movement sells a game in the first 15 seconds; reactive pots, grass and targets let players tune sensitivity and feel the game juice stress-free.',
      fr: 'Le plaisir manette en main se joue dans les 15 premières secondes ; casser des pots ou couper des herbes permet de ressentir le jeu sans aucune pression.',
    },
    symptoms: {
      en: ['game starts with 5 menus before touching character', 'nowhere safe to get used to movement physics', 'Mario 64 castle courtyard feel', 'interactive lobby while waiting for run start', 'breakable pots and reactive grass in starting camp'],
      fr: ['il faut traverser 5 menus avant de bouger son personnage', 'aucun espace libre pour s’habituer à l’inertie du héros', 'cour du château façon Mario 64 pour tester ses sauts', 'lobby interactif jouable avant de lancer la manche', 'pots cassables et cibles réactives au camp de départ'],
    },
    vaguePrompt: {
      en: 'Let players run around and mess with interactive objects right away in the starting area before entering the dungeon.',
      fr: 'Laisse le joueur courir et s’amuser avec des objets réactifs dès la zone de départ avant d’entrer dans le donjon.',
    },
    promptTemplate: {
      en: 'Turn the starting hub into an Onboarding Sandbox: spawn the player immediately in control (no modal menus), populate the yard with swayable grass, smashable crates, a spring pad and a DPS dummy, and trigger Run 1 physically by walking through the open dungeon archway.',
      fr: 'Transforme la zone initiale en Onboarding Sandbox : donne immédiatement le contrôle du héros sans menu bloquant, peuple la cour d’herbes réactives, de caisses destructibles, d’un tremplin et d’un mannequin, et lance la partie simplement en franchissant le portail du donjon.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 4,
      beforeStyle: { gridTemplateColumns: '1fr', gap: '2px' },
      afterStyle: { gridTemplateColumns: '1fr 1fr', gap: '12px' },
    },
  },
  {
    id: 'diegetic-ui',
    media: {
      kind: 'youtube', creator: 'goukigod', videoId: '1wN3aNQ4Gdk', start: 88,
      caption: { en: 'Find the health indicator built into Isaac’s suit.', fr: 'Repère la jauge de vie intégrée à la combinaison d’Isaac.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Diegetic UI',
    localTerm: { fr: 'Interface diégétique (intégrée au monde)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Displaying ammo, health, heat or cooldowns directly on the character, weapon or cockpit inside the game world instead of pasting corner HUD bars.',
      fr: 'Afficher munitions, santé, surchauffe ou recharge directement sur l’arme, l’armure ou le tableau de bord dans l’univers du jeu plutôt qu’en barres dans les coins.',
    },
    whyItMatters: {
      en: 'Corner HUD gauges pull eyes away from projectiles around the player; glowing notches on the character’s back or gun barrel stay right in central vision.',
      fr: 'Les jauges dans les coins forcent à quitter l’action des yeux ; un indicateur lumineux sur l’arme ou le sac du héros se lit sans détourner le regard.',
    },
    symptoms: {
      en: ['screen cluttered with 8 HUD bars in corners', 'player dies because they looked up-left to check ammo', 'Dead Space spine health bar', 'weapon barrel glows red as it overheats', 'minimal HUD immersive game'],
      fr: ['écran surchargé de barres dans tous les coins', 'je meurs en regardant mes munitions tout en haut à gauche', 'barre de vie intégrée au dos de l’armure façon Dead Space', 'canon de l’arme qui rougit en approchant de la surchauffe', 'interface minimaliste très immersive'],
    },
    vaguePrompt: {
      en: 'Remove the cluttered corner HUD bars and show ammo and overheat right on the player and weapon.',
      fr: 'Retire les barres encombrantes dans les coins et affiche munitions et surchauffe directement sur le héros et son arme.',
    },
    promptTemplate: {
      en: 'Replace corner weapon gauges with Diegetic UI: render remaining ammo as crisp pip lights along the weapon sprite, shift barrel glow + steam particles as heat approaches 100%, and indicate dash readiness via cape/visor brightness right where the player is already looking.',
      fr: 'Remplace les jauges d’arme en coin par une Diegetic UI : affiche les balles restantes en diodes nettes sur l’arme, fais rougir le canon avec vapeur à l’approche de la surchauffe et indique la disponibilité du dash par l’éclat de la cape au centre de l’action.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#38bdf8', '#f59e0b', '#ef4444', '#0f172a'],
      bgBefore: '#0f172a',
      fgBefore: '#38bdf8',
      bgAfter: '#0f172a',
      fgAfter: '#ef4444',
      sample: { en: 'Weapon Core · 92% Heat', fr: 'Noyau arme · 92 % chauffe' },
    },
  },
  {
    id: 'world-space-health-bar',
    media: {
      kind: 'youtube', creator: 'PitiIT', videoId: '6gAmI5fOELY', start: 4,
      caption: { en: 'Watch how the bars stay above their characters as they move.', fr: 'Observe comment les jauges suivent les déplacements des personnages.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'World-Space Health Bar',
    localTerm: { fr: 'Barre de vie flottante (world-space)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Compact health bars anchored above damaged enemies in world coordinates that hide when full (100%), snap to pixel grids, and clamp cleanly near viewport edges.',
      fr: 'Une mini-barre de vie ancrée au-dessus d’un ennemi blessé, masquée tant qu’il est à 100 % PV et calée sur une grille de pixels nette.',
    },
    whyItMatters: {
      en: 'Showing 40 full green bars on spawn clutters the whole screen, and scaling UI bars down with camera zoom makes thin 1px borders flicker and disappear.',
      fr: 'Afficher 40 barres vertes pleines dès l’apparition pollue tout l’écran, et réduire leur épaisseur avec le zoom caméra fait scintiller les bordures d’un pixel.',
    },
    symptoms: {
      en: ['screen covered in green health bars on undamaged enemies', 'floating enemy health bar flickers at subpixel positions', 'bar zooms tiny and unreadable when camera zooms out', 'status icons above enemy head', 'elite enemy segmented shield + health bar'],
      fr: ['l’écran est noyé sous les barres vertes d’ennemis même pas touchés', 'la petite barre au-dessus des monstres tremble en suivant leur position', 'les barres deviennent minuscules quand la caméra dézoome', 'icônes de poison ou brûlure au-dessus de la barre ennemie', 'barre segmentée bouclier + vie sur les élites'],
    },
    vaguePrompt: {
      en: 'Show clean little health bars above enemies only after they take damage.',
      fr: 'Affiche de petites barres de vie propres au-dessus des ennemis uniquement après qu’ils ont pris un coup.',
    },
    promptTemplate: {
      en: 'Render crisp World-Space Health Bars in a screen-space HUD pass via worldToScreen(enemy.topCenter): keep hidden while at 100% HP, reveal on hit and fade out after 4s idle, round coordinates to integer device pixels to stop shimmer, and add 25-HP tick notches on elites.',
      fr: 'Affiche des World-Space Health Bars nettes dans la couche HUD via worldToScreen(enemy.topCenter) : masque-les à 100 % PV, révèle-les à l’impact avec fondu après 4 s sans coup, arrondis aux pixels entiers contre le tremblement et ajoute des graduations tous les 25 PV sur les élites.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      itemCount: 2,
      beforeStyle: { gap: '1px', opacity: '0.5' },
      afterStyle: { gap: '8px', opacity: '1' },
    },
  },
  {
    id: 'minimap-fog-reveal',
    media: {
      kind: 'youtube', creator: 'Priets', videoId: 'LEfk0eLM1sk', start: 428,
      caption: { en: 'Check the gaps between explored rooms for possible secret rooms.', fr: 'Examine les espaces entre les salles explorées pour deviner où se cachent les salles secrètes.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Minimap & Room Discovery Reveal',
    localTerm: { fr: 'Mini-carte et révélation des salles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A corner schematic map tracking Unseen, Visited and Cleared rooms while highlighting unexplored open doorways so players spot missed branches at a glance.',
      fr: 'Une carte schématique qui distingue les salles inconnues, visitées et vidées tout en marquant les portes encore non franchies pour guider l’exploration.',
    },
    whyItMatters: {
      en: 'Revealing the entire dungeon layout at start kills discovery, while failing to mark unopened exits forces tedious backtracking across empty rooms.',
      fr: 'Tout révéler d’emblée tue la surprise, mais oublier d’indiquer les issues encore inexplorées oblige à retraverser tout le donjon à tâtons.',
    },
    symptoms: {
      en: ['cannot remember which room had an unexplored door', 'Binding of Isaac Hollow Knight room minimap', 'minimap renders whole level geometry twice and kills FPS', 'icons for shop chest and boss room on map', 'Hold Tab to expand full dungeon map'],
      fr: ['impossible de me souvenir dans quelle salle j’ai laissé une porte fermée', 'mini-carte par cases façon roguelike ou metroidvania', 'redessiner tout le décor dans la mini-carte fait chuter les FPS', 'icônes claires pour marchand, coffre et boss restants', 'maintenir Tab pour agrandir la carte complète'],
    },
    vaguePrompt: {
      en: 'Add a corner minimap for our dungeon that fills in rooms as you explore and shows unopened exits.',
      fr: 'Ajoute une mini-carte du donjon dans un coin qui révèle les salles explorées et les portes restantes.',
    },
    promptTemplate: {
      en: 'Build a schematic Dungeon Minimap (cached offscreen canvas updated only on room change): track room states Unseen | AdjacentOutline | Visited | Cleared, draw open doorway stubs leading to adjacent unseen rooms, display persistent Shop/Chest/Boss icons, and toggle a centered full map on Tab.',
      fr: 'Crée une Minimap schématique (canvas mis en cache recalculé uniquement au changement de salle) : gère les états Unseen | AdjacentOutline | Visited | Cleared, dessine les amorces de portes vers les salles voisines inconnues, affiche les icônes Boutique/Coffre/Boss et agrandis la carte sur Tab.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 9,
      beforeStyle: { gridTemplateColumns: 'repeat(3, 22px)', gap: '1px', opacity: '0.45' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 28px)', gap: '5px', opacity: '1' },
    },
  },
  {
    id: 'inventory-grid-slots',
    media: {
      kind: 'youtube', creator: 'helewrer3', videoId: 'hWXpL5rKy_s', start: 6,
      caption: { en: 'Follow an item as it moves between inventory slots.', fr: 'Suis un objet qui change de case dans l’inventaire.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Game UI', fr: 'Interface de jeu' },
    term: 'Inventory Grid & Stack Splitting',
    localTerm: { fr: 'Grille d’inventaire et gestion de piles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A slot-based item grid supporting drag-and-swap, automatic stack merging up to maxStack, Shift-click quick transfer, and multi-cell spatial items if needed.',
      fr: 'Une grille d’emplacements gérant le glisser-échanger, la fusion automatique des piles jusqu’à maxStack, le transfert rapide en Maj-clic et les infobulles comparatives.',
    },
    whyItMatters: {
      en: 'Naively swapping two stacks of the same potion instead of merging them up to maxStack (leaving overflow in hand) drives RPG and survival players crazy.',
      fr: 'Échanger bêtement deux piles de potions identiques au lieu de les fusionner jusqu’au plafond (en gardant le surplus) exaspère vite les joueurs.',
    },
    symptoms: {
      en: ['dragging potions onto potions swaps instead of stacking', 'losing held item if inventory closes mid-drag', 'Shift-click quick move between chest and backpack', 'Diablo Resident Evil grid inventory', 'item comparison tooltip against equipped gear'],
      fr: ['glisser des potions sur les mêmes potions les inverse au lieu de les empiler', 'l’objet tenu à la souris disparaît si je ferme le sac', 'Maj-clic pour transférer instantanément entre coffre et sac', 'inventaire en cases clair et réactif', 'comparer les stats au survol avec l’arme équipée'],
    },
    vaguePrompt: {
      en: 'Create a clean RPG inventory grid where players can drag, stack and equip items.',
      fr: 'Crée une grille d’inventaire RPG propre où l’on peut glisser, empiler et équiper ses objets.',
    },
    promptTemplate: {
      en: 'Implement a typed Inventory Grid (24 slots + typed Equipment slots): merge matching itemIds up to maxStack with remainder retention, support Shift-click quick equip/transfer and Right-click half-stack split, return dragged items safely to origin if Esc closes the UI, and show stat-delta tooltips.',
      fr: 'Implémente une Inventory Grid typée (24 cases + emplacements d’équipement filtrés) : fusionne les mêmes itemIds jusqu’à maxStack en conservant le surplus, gère Maj-clic pour équiper/transférer et Clic droit pour diviser une pile en deux, remets l’objet en place si Échap ferme le menu et affiche le comparatif de stats.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 8,
      beforeStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 34px)', gap: '6px' },
    },
  },
  {
    id: 'crafting-recipe-graph',
    media: {
      kind: 'youtube', creator: '16BitDev', videoId: 'F6IptzUERbM', start: 5,
      caption: { en: 'Compare the ingredients in the grid with the item they produce.', fr: 'Compare les ingrédients de la grille à l’objet obtenu.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Crafting Recipe Graph',
    localTerm: { fr: 'Graphe de recettes d’artisanat' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Declarative data definitions mapping input ingredients and station tags to outputs, filtering craftable items live and preventing infinite recycle exploits.',
      fr: 'Une table déclarative reliant ingrédients requis et établi au produit fini, avec filtrage en direct du fabricable et vérification contre les boucles de recyclage infinies.',
    },
    whyItMatters: {
      en: 'Validating a recipe DAG catches economy-breaking loops where dismantling an item yields more raw materials than crafting it cost.',
      fr: 'Valider le graphe des recettes empêche les failles d’économie où recycler un objet redonne plus de matériaux qu’il n’en a fallu pour le fabriquer.',
    },
    symptoms: {
      en: ['recycling crafted item gives infinite resources exploit', 'players cannot tell what 1 missing ingredient blocks crafting', 'craft x10 batch button', 'unlock recipe automatically when picking up key material', 'hardcoded crafting if-statements'],
      fr: ['recycler un objet fabriqué crée une boucle de ressources infinies', 'impossible de voir quel ingrédient manque dans la liste', 'bouton pour fabriquer par lot ou au maximum', 'débloquer une recette dès qu’on ramasse son matériau clé', 'recettes codées en dur dans des conditions illisibles'],
    },
    vaguePrompt: {
      en: 'Add a crafting system where players combine materials into gear and potions.',
      fr: 'Ajoute un système d’artisanat permettant de combiner des matériaux en équipement et potions.',
    },
    promptTemplate: {
      en: 'Define crafting as a declarative Recipe Graph ({ id, station, inputs: [{ itemId, qty }], output: { itemId, qty }, unlockOnMaterial }): sort Craftable Now to the top, highlight missing ingredient deficits in red, add Craft x1 / Craft Max atomic transactions, and run a startup check ensuring dismantle yields < craft inputs.',
      fr: 'Modélise l’artisanat en Recipe Graph déclaratif ({ id, station, inputs, output, unlockOnMaterial }) : trie en tête ce qui est fabricable immédiatement, affiche en rouge les quantités manquantes, gère Fabriquer x1 / Max de façon atomique et vérifie au démarrage qu’aucun recyclage ne rend plus que le coût initial.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write craftSword() and craftPotion() functions checking inventory arrays manually.',
        fr: 'Écris des fonctions craftSword() et craftPotion() qui fouillent l’inventaire à la main.',
      },
      precise: {
        en: 'Drive all crafting from a typed Recipe Graph table with atomic ingredient deduction, Craft-Max calculation, and cycle/exploit validation.',
        fr: 'Pilote tout l’artisanat depuis une table Recipe Graph typée avec retrait atomique des ingrédients, calcul Fabriquer-Max et détection de boucles.',
      },
      outcome: {
        en: 'Makes adding 50 recipes trivial and guarantees zero duplication or recycle exploits.',
        fr: 'Permet d’ajouter 50 recettes sans effort et garantit zéro duplication ou faille économique.',
      },
    },
  },
  {
    id: 'skill-tree-dag',
    media: {
      kind: 'youtube', creator: 'This is Badger', videoId: 'KKxWcvs6rE0', start: 73,
      caption: { en: 'Trace a path through connected passive skills.', fr: 'Suis un chemin entre les compétences passives reliées.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Skill Tree (Prerequisite DAG & Respec)',
    localTerm: { fr: 'Arbre de compétences et réinitialisation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A directed acyclic graph of passive nodes and capstone perks displaying Locked, Available and Allocated states, connected by lit SVG lines with safe refund/respec validation.',
      fr: 'Un graphe orienté sans cycle de bonus passifs et de compétences majeures (Verrouillé, Disponible, Acquis) reliés par des traits SVG avec validation propre en cas de réinitialisation.',
    },
    whyItMatters: {
      en: 'Allowing single-node refunds without checking whether downstream child perks depend on that node lets players orphan high-tier capstones for free.',
      fr: 'Autoriser le retrait d’un nœud intermédiaire sans vérifier qu’une compétence supérieure en dépend permet de garder le sommet de l’arbre gratuitement.',
    },
    symptoms: {
      en: ['refunding early skill node leaves final tier active illegally', 'panning and zooming skill tree feels clunky', 'connecting lines do not line up with skill icons', 'additive vs multiplicative stat modifiers in skill tree', 'Path of Exile RPG talent tree UI'],
      fr: ['retirer le premier point laisse la compétence finale active par erreur', 'zoomer et déplacer l’arbre de talents à la souris saccade', 'les lignes de liaison ne tombent pas au centre des icônes', 'mélange confus entre bonus +10 % additionnels et multiplicatifs', 'interface claire de talents avec réinitialisation'],
    },
    vaguePrompt: {
      en: 'Build a pannable skill tree where unlocking nodes lights up paths to stronger perks and players can respec.',
      fr: 'Construis un arbre de compétences déplaçable où débloquer un nœud ouvre la suite, avec une option pour redistribuer ses points.',
    },
    promptTemplate: {
      en: 'Implement a data-driven Skill Tree DAG: compute node states (Allocated, Available, Locked), draw SVG connector edges from node center coordinates, apply modifiers via a clean base * (1 + sumAdditive) * prodMultipliers pipeline, and validate graph connectivity before allowing single-node refunds or full Respec.',
      fr: 'Implémente un Skill Tree en graphe orienté déclaratif : calcule les états (Acquis, Disponible, Verrouillé), trace les liaisons SVG depuis le centre des nœuds, applique les bonus via base * (1 + sommeAdditifs) * produitMultiplicateurs et vérifie la connexité avant d’autoriser le retrait d’un point.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      itemCount: 4,
      beforeStyle: { flexDirection: 'row', gap: '2px', opacity: '0.45' },
      afterStyle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', opacity: '1' },
    },
  },
  {
    id: 'synergies-buildcraft',
    media: {
      kind: 'youtube', creator: 'Jawless Paul', videoId: 'HzgZepOAr8w', start: 79,
      caption: { en: 'Look for the two gods whose gifts combine in a duo boon.', fr: 'Repère les deux divinités dont les pouvoirs se combinent en un bienfait duo.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Synergies & Tag-Based Buildcraft',
    localTerm: { fr: 'Synergies par tags et profondeur de build' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Designing perks around shared event hooks and elemental/mechanic tags ([Projectile], [Chain], [Burn]) rather than isolated hardcoded pairs, with recursion caps against infinite loops.',
      fr: 'Concevoir reliques et bonus autour d’événements et de tags partagés ([Projectile], [Ricochet], [Brûlure]) plutôt que de paires codées en dur, avec un plafond anti-boucle infinie.',
    },
    whyItMatters: {
      en: 'Event-driven tag hooks create emergent 3-item combos automatically, while a proc-chain depth cap stops "on-hit triggers burn which triggers on-hit" from freezing the browser.',
      fr: 'Les événements par tags créent des combos émergents enthousiasmants, et limiter la profondeur de chaîne évite qu’une boucle de déclenchements ne fige le jeu.',
    },
    symptoms: {
      en: ['roguelike items only give boring +5% damage stats', 'two items trigger each other infinitely and crash the tab', 'Slay the Spire Balatro emergent build synergies', 'highlight matching tag badges when choosing upgrades', 'event bus onHit onKill onDash relic hooks'],
      fr: ['les objets du roguelike ne donnent que d’ennuyeux +5 % dégâts', 'deux reliques se déclenchent l’une l’autre à l’infini et plantent l’onglet', 'combos émergents façon Balatro ou Slay the Spire', 'mettre en surbrillance les tags compatibles lors du choix d’un bonus', 'bus d’événements onHit onCrit onDash pour les reliques'],
    },
    vaguePrompt: {
      en: 'Make roguelike upgrades combine in exciting ways instead of just adding boring flat stat percentages.',
      fr: 'Fais en sorte que les bonus du roguelike se combinent de façon excitante au lieu d’ajouter juste +5 % de stats.',
    },
    promptTemplate: {
      en: 'Architect upgrades for Tag-Based Buildcraft: tag abilities/effects ([Projectile], [Crit], [Burn], [Dash]) and dispatch combat events (onFire, onHit, onCrit, onKill) with a maxProcDepth = 3 guard and internal cooldowns so perks combine emergently without infinite-loop crashes, badging matching tags in draft cards.',
      fr: 'Architecture les bonus en Buildcraft par tags : étiquette capacités et effets ([Projectile], [Crit], [Brûlure], [Dash]) sur un bus d’événements (onFire, onHit, onCrit, onKill) protégé par maxProcDepth = 3 contre les boucles infinies, et affiche en surbrillance les tags déjà présents dans le build lors des choix.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add 15 upgrades: +5% damage, +10% HP, +5% speed, +8% crit...',
        fr: 'Ajoute 15 bonus : +5 % dégâts, +10 % PV, +5 % vitesse, +8 % critique...',
      },
      precise: {
        en: 'Build an event-hook perk system with composable tags ([Dash] emits [Burn] sparks; [Burn] ticks can [Crit]; [Crit] refunds 0.2s [Dash]) guarded by maxProcDepth = 3.',
        fr: 'Construis un système de reliques par événements et tags composables ([Dash] émet [Brûlure] ; [Brûlure] peut [Crit] ; [Crit] réduit la recharge [Dash]) borné par maxProcDepth = 3.',
      },
      outcome: {
        en: 'Turns every run into memorable build discovery while preventing infinite proc freezes.',
        fr: 'Transforme chaque partie en laboratoire de combos mémorables sans aucun gel par boucle infinie.',
      },
    },
  },
  {
    id: 'roguelite-meta-progression',
    media: {
      kind: 'youtube', creator: 'Legacy Gaming', videoId: 'xrk9Csra4Lw', start: 21,
      caption: { en: 'See which upgrades Zagreus can buy at the Mirror of Night between runs.', fr: 'Repère les améliorations que Zagreus peut acheter au Miroir de la nuit entre deux tentatives.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Horizontal vs Vertical Meta-Progression',
    localTerm: { fr: 'Méta-progression horizontale vs verticale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Balancing permanent unlocks between horizontal variety (new starter weapons, relics added to the pool, reroll dice) and bounded vertical power (+HP) so skill still matters.',
      fr: 'Équilibrer les déblocages permanents entre variété horizontale (nouvelles classes, reliques ajoutées au tirage, dés de relance) et puissance brute bornée.',
    },
    whyItMatters: {
      en: 'Pure vertical stat grinding makes early runs unwinnable and late runs brainless; horizontal unlocks and rerolls expand variety without trivializing bosses.',
      fr: 'Miser uniquement sur des bonus bruts rend le début impossible et la fin trop facile, alors que débloquer des options et des relances enrichit le jeu durablement.',
    },
    symptoms: {
      en: ['run 1 feels mathematically impossible to win', 'late game meta upgrades make every boss trivial', 'polluting item pool with weak unlocks ruins builds', 'unlock rerolls banish and new playstyles', 'Hades Mirror of Night upgrade balance'],
      fr: ['les premières parties semblent mathématiquement impossibles', 'après 10 heures les bonus permanents rendent le jeu trop facile', 'débloquer trop d’objets moyens dilue les bons tirages', 'débloquer des relances, des bannissements et de nouvelles armes', 'équilibrer variété et puissance entre les runs'],
    },
    vaguePrompt: {
      en: 'Design permanent roguelite unlocks that keep runs exciting for hours without making the game brain-dead easy.',
      fr: 'Conçois des déblocages permanents pour notre roguelite qui donnent envie de rejouer sans casser toute la difficulté.',
    },
    promptTemplate: {
      en: 'Balance Roguelite Meta-Progression at 70% horizontal / 30% capped vertical: cap permanent raw stat boosts at +25% total, focus unlocks on new starter loadouts, shop slots, 2 Draft Rerolls and 1 Banish token, and automatically grant 1 guaranteed appearance to newly unlocked relics.',
      fr: 'Équilibre la Meta-Progression à 70 % horizontale / 30 % verticale plafonnée : limite les hausses brutes permanentes à +25 % au total, privilégie nouvelles classes, dés de relance (Reroll), jeton de bannissement (Banish) et garantis une apparition rapide à toute nouvelle relique débloquée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Let players buy unlimited +10% permanent damage upgrades between runs.',
        fr: 'Permets d’acheter +10 % de dégâts permanents sans limite entre les parties.',
      },
      precise: {
        en: 'Cap vertical stat tiers tightly (3 ranks max) and invest meta currency into new starter kits, draft rerolls, banish slots and optional heat modifiers.',
        fr: 'Plafonne strictement les stats brutes (3 paliers max) et oriente la monnaie permanente vers de nouveaux styles de départ, relances de tirage et modificateurs de défi.',
      },
      outcome: {
        en: 'Preserves tense skill-based runs at hour 20 while constantly refreshing build variety.',
        fr: 'Préserve l’intérêt et la tension après 20 heures tout en renouvelant constamment les parties.',
      },
    },
  },
  {
    id: 'seeded-rng-streams',
    media: {
      kind: 'youtube', creator: 'Ketra Games', videoId: 'ifedjvt0frg', start: 10,
      caption: { en: 'Compare the patterns generated from the same starting value.', fr: 'Compare les motifs obtenus à partir de la même valeur de départ.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Seeded PRNG Streams',
    localTerm: { fr: 'Flux aléatoires séparés à graine (PRNG)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Replacing global Math.random() with deterministic seeded generators split into independent streams (mapRng, lootRng, vfxRng) so particle effects never alter dungeon drops.',
      fr: 'Remplacer Math.random() par un générateur déterministe découpé en flux indépendants (carte, butin, particules) pour qu’un effet visuel ne modifie jamais le tirage des coffres.',
    },
    whyItMatters: {
      en: 'If particles and loot share one single RNG counter, shooting a wall once shifts the sequence and changes every legendary item in a "Daily Challenge" seed.',
      fr: 'Si les particules et les coffres partagent le même compteur aléatoire, tirer une balle dans un mur décale la suite et change tout le défi quotidien.',
    },
    symptoms: {
      en: ['same seed gives different loot if player shoots extra bullets', 'JavaScript has no built-in seeded Math.random', 'daily challenge run fairness', 'copyable 6-letter run seed code', 'reproduce rare bug from exact run seed'],
      fr: ['la même seed donne des objets différents si on tire un coup dans le vide', 'Math.random() ne permet pas de fixer une graine en JavaScript', 'défi quotidien équitable identique pour tous les joueurs', 'code de partie de 6 lettres facile à partager', 'reproduire un bug précis grâce au code de seed'],
    },
    vaguePrompt: {
      en: 'Add shareable seed codes so two players entering the same code get the exact same dungeon and chest items.',
      fr: 'Ajoute des codes de seed partageables pour que deux joueurs aient exactement le même donjon et les mêmes coffres.',
    },
    promptTemplate: {
      en: 'Replace gameplay Math.random() with Mulberry32 Seeded PRNG Streams derived from a human-readable seed string (e.g. "EMBER-42"): fork isolated streams for worldGen, lootDrops, shopOffers and vfxCosmetics so extra combat particles never desync floor generation or chest drops.',
      fr: 'Remplace Math.random() par des flux PRNG Mulberry32 dérivés d’un code lisible (ex. "BRAISE-42") : sépare les flux worldGen, lootDrops, shopOffers et vfxCosmetics pour que le nombre de particules ou de tirs ne décale jamais la carte ni le contenu des coffres.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use one global seededRandom() function for everything in the game including dust particles.',
        fr: 'Utilise une seule fonction seededRandom() globale pour tout le jeu, poussière comprise.',
      },
      precise: {
        en: 'Derive isolated sub-streams (rng.fork("map"), rng.fork(`chest-${roomId}`), rng.fork("vfx")) from the master seed.',
        fr: 'Dérive des sous-flux isolés (rng.fork("map"), rng.fork(`chest-${roomId}`), rng.fork("vfx")) à partir de la seed principale.',
      },
      outcome: {
        en: 'Guarantees identical map and loot across machines regardless of frame rate or particle count.',
        fr: 'Garantit des cartes et récompenses identiques quel que soit le nombre d’images ou d’effets joués.',
      },
    },
  },
  {
    id: 'pity-timer-bad-luck-protection',
    media: {
      kind: 'youtube', creator: 'Earlbedo Plays', videoId: 'hdeC24S7rgI', start: 44,
      caption: { en: 'Follow the wish count as it approaches a guaranteed reward.', fr: 'Suis le nombre de vœux à l’approche d’une récompense garantie.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Balance and pacing', fr: 'Équilibrage et rythme' },
    term: 'Pity Timer / Bad-Luck Protection',
    localTerm: { fr: 'Compteur pity (protection anti-malchance)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Ramping up the effective probability of a rare drop or critical proc after each consecutive miss—or using a shuffle bag—to eliminate soul-crushing dry streaks.',
      fr: 'Augmenter progressivement la probabilité effective après chaque échec consécutif (ou tirer dans un sac mélangé) pour éliminer les séries noires statistiquement frustrantes.',
    },
    whyItMatters: {
      en: 'True independent 20% probability still produces 12 misses in a row regularly, making players swear your RNG is bugged.',
      fr: 'Avec un vrai tirage indépendant à 20 %, rater 12 fois d’affilée arrive souvent et convainc les joueurs que votre jeu est buggé.',
    },
    symptoms: {
      en: ['25% crit chance missed 11 times in a row', 'zero healing potions dropped across 3 whole floors', 'players complain RNG feels rigged', 'pseudo-random distribution PRD', 'Tetris shuffle bag randomness'],
      fr: ['25 % de chance de critique mais 11 coups normaux d’affilée', 'aucun objet de soin sur trois étages entiers', 'les testeurs trouvent l’aléatoire injuste ou cassé', 'distribution pseudo-aléatoire lissée', 'tirage par sac mélangé façon Tetris'],
    },
    vaguePrompt: {
      en: 'Keep drops and procs random, but stop horrible unlucky streaks where players get nothing 15 times in a row.',
      fr: 'Garde de l’aléatoire sur le butin et les critiques, mais évite les séries noires de 15 échecs d’affilée.',
    },
    promptTemplate: {
      en: 'Add Bad-Luck Protection: use escalating Pity Timers on rare drops (+4% weight per dry chest, hard-guarantee at chest 12, reset on hit) and Pseudo-Random Distribution (PRD) on combat proc chances so nominal average rates hold without extreme dry streaks.',
      fr: 'Ajoute une Bad-Luck Protection : applique un Pity Timer progressif aux objets rares (+4 % par coffre vide, garanti au 12e, remis à zéro à l’obtention) et une distribution pseudo-aléatoire (PRD) aux effets de combat pour respecter le taux moyen sans séries noires extrêmes.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.55, 0.05, 0.25, 1],
      durationMs: 700,
    },
  },
  {
    id: 'ghost-replay-recording',
    media: {
      kind: 'youtube', creator: 'NRZDX', videoId: 'cRM86kXIBC4', start: 4,
      caption: { en: 'Compare the ghost cars’ lines through the same turn.', fr: 'Compare les trajectoires des voitures fantômes dans un même virage.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Tooling and QA', fr: 'Outils et test' },
    term: 'Ghost Replay (Personal Best)',
    localTerm: { fr: 'Fantôme du meilleur temps (Ghost)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sampling compact timestamped player poses (x, y, flip, animFrame) during a level run to render a translucent personal-best racer alongside the live player.',
      fr: 'Échantillonner de façon compacte la position et l’animation du héros au fil d’un niveau pour afficher le fantôme translucide de son propre record à battre.',
    },
    whyItMatters: {
      en: 'Interpolating pose snapshots at 15-20Hz keeps stored JSON tiny (<15KB per minute) and stays 100% immune to physics floating-point drift.',
      fr: 'Interpoler 15 à 20 poses par seconde produit une sauvegarde minuscule (<15 Ko/min) sans aucun risque de désynchronisation physique.',
    },
    symptoms: {
      en: ['speedrun time trial feels lonely with just a timer', 'input replay desyncs halfway through the level', 'translucent ghost racer gets in the way when overlapping player', 'Trackmania Mario Kart personal best ghost', 'compact JSON replay storage'],
      fr: ['le mode contre-la-montre manque de repère visuel avec juste un chrono', 'rejouer uniquement les touches finit par se décaler à mi-parcours', 'le fantôme gêne la lisibilité quand il est pile sur mon personnage', 'courir contre son propre record façon Mario Kart', 'stocker un replay léger dans localStorage'],
    },
    vaguePrompt: {
      en: 'Record the player’s fastest run on each level and show a translucent ghost of it when they replay.',
      fr: 'Enregistre le meilleur temps du joueur sur chaque niveau et affiche son fantôme translucide quand il rejoue.',
    },
    promptTemplate: {
      en: 'Add Personal Best Ghost Replays: sample [tMs, round(x), round(y), stateId, facing] at 20Hz during active timer runs, overwrite saved ghost only on a new PB, interpolate smoothly between keyframes during playback, and fade ghost opacity to 0.15 whenever within 28px of the live player.',
      fr: 'Ajoute un Ghost Replay du record personnel : échantillonne [tMs, round(x), round(y), stateId, facing] à 20 Hz, remplace l’enregistrement uniquement en cas de nouveau record, interpole entre deux poses à la lecture et abaisse l’opacité du fantôme à 0,15 à moins de 28px du joueur.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0.42, 0, 0.58, 1],
      afterBezier: [0.22, 1, 0.36, 1],
      durationMs: 640,
    },
  },
  {
    id: 'leaderboard-anti-cheat',
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Leaderboard Sanity & Replay Validation',
    localTerm: { fr: 'Protection anti-triche des classements' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Never trusting a raw client POST { score: 999999999 }—validating server-side session tokens, plausible score/second ceilings, and deterministic input/event logs.',
      fr: 'Ne jamais accepter un simple score envoyé tel quel par le navigateur : vérifier côté serveur un jeton de session, des plafonds plausibles par seconde et le journal de partie.',
    },
    whyItMatters: {
      en: 'Any public web game with an unguarded POST /api/scores gets wiped out within 10 minutes by someone opening DevTools and posting MAX_SAFE_INTEGER.',
      fr: 'Tout jeu web doté d’un simple POST /api/scores sans contrôle voit son classement détruit en dix minutes via la console F12.',
    },
    symptoms: {
      en: ['top 10 leaderboard filled with 999999999 fake scores', 'anyone can curl fake high scores to my API', 'speedrun table has 0.01s impossible clear times', 'server-side score plausibility check', 'validate game run before saving leaderboard'],
      fr: ['le top 10 du classement est rempli de faux scores à 999999999', 'n’importe qui peut envoyer un score truqué depuis la console F12', 'temps records impossibles de 0,01 seconde', 'vérifier la cohérence durée/score côté serveur', 'lier un score à une vraie session de jeu démarrée'],
    },
    vaguePrompt: {
      en: 'Stop people from cheating our online high-score leaderboard using browser DevTools.',
      fr: 'Empêche les tricheurs de polluer notre classement en ligne depuis la console du navigateur.',
    },
    promptTemplate: {
      en: 'Harden Leaderboard submissions on the server: issue a signed single-use runId + seed at run start, enforce minimum elapsed wall-clock time and max theoretical score-per-second bounds on submit, verify checkpoint splits/input log consistency, rate-limit by IP/user, and shadow-quarantine anomalous scores.',
      fr: 'Sécurise le Leaderboard côté serveur : délivre un runId signé à usage unique + seed au départ, vérifie le temps réel écoulé minimal et le plafond théorique de points par seconde à l’envoi, contrôle la cohérence des passages clés, limite la cadence par IP et isole les scores suspects.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'POST { username, score } from the browser directly into the database.',
        fr: 'Envoie POST { username, score } depuis le navigateur directement en base de données.',
      },
      precise: {
        en: 'Issue a server-signed start token with seed, validate elapsed duration + theoretical max score/sec + checkpoint summary on finish, and rate-limit submissions.',
        fr: 'Émets un jeton de départ signé côté serveur avec seed, vérifie durée réelle écoulée + score théorique maximal/sec + jalons franchis à la fin, avec rate-limit.',
      },
      outcome: {
        en: 'Blocks trivial DevTools/cURL score spoofing and keeps the public leaderboard playable.',
        fr: 'Bloque les faux scores envoyés via F12 ou cURL et garde un classement public crédible.',
      },
    },
  },
  {
    id: 'input-remapping-azerty',
    media: {
      kind: 'youtube', creator: 'Mostly Mad Productions', videoId: 'of9O44xr0Go', start: 2,
      caption: { en: 'Watch which key changes beside the selected action.', fr: 'Regarde quelle touche change à côté de l’action sélectionnée.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Input Remapping & Physical Key Codes',
    localTerm: { fr: 'Reconfiguration des touches (compatible AZERTY)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Binding abstract actions (MoveLeft, Jump) to physical KeyboardEvent.code positions ("KeyW", "KeyA") and Gamepad buttons, with an interactive rebind menu.',
      fr: 'Relier des actions abstraites (Gauche, Saut) aux emplacements physiques KeyboardEvent.code ("KeyW", "KeyA") et à la manette, avec un écran de reconfiguration.',
    },
    whyItMatters: {
      en: 'Checking event.key === "w" breaks movement completely on French AZERTY keyboards, whereas physical event.code === "KeyW" automatically maps to Z on AZERTY.',
      fr: 'Tester event.key === "w" rend le jeu injouable sur un clavier AZERTY français, alors que event.code === "KeyW" tombe automatiquement sur la touche Z physique.',
    },
    symptoms: {
      en: ['WASD controls are broken on French AZERTY keyboards', 'hardcoded e.key checks scattered across 10 files', 'left-handed players cannot rebind keys', 'UI prompt still says Press Space after rebinding to E', 'rebinding two actions to the same key breaks controls'],
      fr: ['les touches WASD sont injouables sur un clavier AZERTY français', 'des tests e.key codés en dur dans dix fichiers différents', 'impossible de reconfigurer les touches clavier ou manette', 'l’écran affiche encore Espace alors que j’ai changé la touche', 'conflit quand deux actions reçoivent la même touche'],
    },
    vaguePrompt: {
      en: 'Make movement work properly on both QWERTY and AZERTY keyboards and let players customize controls.',
      fr: 'Fais en sorte que les déplacements marchent aussi bien en AZERTY qu’en QWERTY avec un menu pour changer les touches.',
    },
    promptTemplate: {
      en: 'Build an Action-based Input Mapper using physical KeyboardEvent.code ("KeyW", "KeyA", "KeyS", "KeyD") + Gamepad buttons persisted in localStorage: resolve readable key labels via navigator.keyboard?.getLayoutMap() (showing ZQSD on AZERTY), handle binding swaps on conflict, and always include a Reset Defaults button.',
      fr: 'Crée un Input Mapper par actions abstraites utilisant KeyboardEvent.code physique ("KeyW", "KeyA", "KeyS", "KeyD") + boutons manette sauvegardés dans localStorage : affiche le vrai symbole local via getLayoutMap() (ZQSD en AZERTY), échange proprement les touches en conflit et prévois un bouton Réinitialiser.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Listen for if (e.key === "w") moveUp() and if (e.key === "a") moveLeft().',
        fr: 'Teste if (e.key === "w") haut() et if (e.key === "a") gauche().',
      },
      precise: {
        en: 'Bind logical actions to physical KeyboardEvent.code ("KeyW"/"KeyA") with customizable rebinding and localized keycap labels.',
        fr: 'Associe des actions logiques aux emplacements physiques KeyboardEvent.code ("KeyW"/"KeyA") avec menu de reconfiguration et libellés adaptés au clavier.',
      },
      outcome: {
        en: 'Works out-of-the-box on QWERTY, AZERTY and QWERTZ while supporting full accessibility remapping.',
        fr: 'Fonctionne nativement en AZERTY comme en QWERTY dès la première seconde.',
      },
    },
  },
  {
    id: 'controller-rumble-haptics',
    media: {
      kind: 'youtube', creator: 'iPanko', videoId: 'Qnoosq3USL8', start: 55,
      caption: { en: 'Watch the controller animation that accompanies the vibration demo.', fr: 'Observe l’animation de la manette pendant la démonstration des vibrations.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Impact feel', fr: 'Sensation d’impact' },
    term: 'Controller Rumble / Dual-Motor Haptics',
    localTerm: { fr: 'Vibrations manette (moteurs lourd et fin)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Driving gamepad vibrationActuator dual motors selectively—low-frequency strong motor for heavy slams/explosions, high-frequency weak motor for crisp ticks/slides—with an off toggle.',
      fr: 'Piloter séparément les deux moteurs de la manette (basse fréquence lourde pour les chocs, haute fréquence fine pour les tirs légers) avec arrêt immédiat en pause.',
    },
    whyItMatters: {
      en: 'Blasting 100% vibration for 1 second on every footstep or forgetting to stop motors on pause/death makes players yank out their USB cable.',
      fr: 'Faire vibrer la manette à 100 % au moindre tir ou oublier de couper le moteur pendant le menu pause devient vite insupportable.',
    },
    symptoms: {
      en: ['controller keeps vibrating forever on the pause menu', 'every tiny hit triggers max obnoxious rumble', 'Web Gamepad API vibrationActuator playEffect', 'heavy thud vs crisp tick controller feedback', 'accessibility slider to disable controller vibration'],
      fr: ['la manette continue de vibrer toute seule sur l’écran de pause', 'le moindre petit impact déclenche une vibration énorme et fatigante', 'utiliser vibrationActuator proprement dans le navigateur', 'distinguer un choc lourd d’un petit clic de tir dans les mains', 'option pour régler ou couper les vibrations'],
    },
    vaguePrompt: {
      en: 'Add nice controller vibration for hits, landings and explosions when playing with a gamepad.',
      fr: 'Ajoute des vibrations agréables à la manette sur les coups, atterrissages et explosions.',
    },
    promptTemplate: {
      en: 'Add a Haptics helper wrapping gamepad.vibrationActuator?.playEffect("dual-rumble", ...): define presets LightTick (weak: 0.25, 35ms), HeavyHit (strong: 0.7, weak: 0.3, 95ms) and Explosion (strong: 1.0, 220ms), scale by a 0-100% settings slider, and call reset() immediately on pause, death or window blur.',
      fr: 'Crée un gestionnaire Haptics autour de gamepad.vibrationActuator?.playEffect("dual-rumble", ...) : définis LightTick (weak: 0,25, 35ms), HeavyHit (strong: 0,7, weak: 0,3, 95ms) et Explosion (strong: 1,0, 220ms), indexés sur un curseur 0-100 % et coupés net en pause, mort ou perte de focus.',
    },
    demoSpec: {
      kind: 'easing',
      beforeBezier: [0, 0, 1, 1],
      afterBezier: [0.08, 1.35, 0.35, 1],
      durationMs: 220,
    },
  },
  {
    id: 'camera-deadzone-window',
    media: {
      kind: 'youtube', creator: 'Coding Quests', videoId: 'wryaAMRHGtg', start: 73,
      caption: { en: 'Watch how far the character can move before the camera follows.', fr: 'Observe jusqu’où le personnage se déplace avant que la caméra le suive.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Camera', fr: 'Caméra' },
    term: 'Camera Deadzone Window',
    localTerm: { fr: 'Fenêtre morte de caméra' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'An invisible central rectangle where small player micro-adjustments or short hops do not shift the camera at all until the character pushes against the box edge.',
      fr: 'Un rectangle invisible au centre de l’écran dans lequel les petits ajustements ou petits sauts du héros ne font pas bouger la caméra tant qu’il n’atteint pas le bord.',
    },
    whyItMatters: {
      en: 'Without a vertical and horizontal deadzone, micro-dodging left-right or hopping up small stairs makes the entire background bob up and down nauseatingly.',
      fr: 'Sans zone morte, chaque micro-pas gauche-droite ou chaque petit saut fait tanguer tout le décor en permanence et fatigue les yeux.',
    },
    symptoms: {
      en: ['entire screen bobs up and down on every tiny jump', 'micro-adjusting position on a platform jitters the camera', 'Super Mario World platform-snap vertical camera', 'visualize camera deadzone rectangle in debug mode', 'calm steady 2D platformer camera'],
      fr: ['tout le décor monte et descend au moindre petit saut', 'ajuster sa position d’un pas fait bouger toute la caméra', 'caméra verticale qui ne bouge qu’en changeant d’étage', 'afficher le cadre de la zone morte caméra en mode debug', 'caméra 2D stable et reposante pour les yeux'],
    },
    vaguePrompt: {
      en: 'Stop the camera from bobbing around constantly on every tiny step or small jump.',
      fr: 'Empêche la caméra de bouger sans arrêt au moindre petit pas ou petit saut sur place.',
    },
    promptTemplate: {
      en: 'Add a Camera Deadzone Window (110px wide x 90px tall around screen center): keep the camera target stationary while the player moves inside the box, smoothly scroll only when pushing outside its bounds, and update vertical baseline primarily on grounded landings or fall thresholds.',
      fr: 'Ajoute une Camera Deadzone Window (110px de large x 90px de haut au centre) : garde la cible caméra immobile tant que le héros évolue dans ce cadre, ne défile en douceur que lorsqu’il pousse ses bords et recale la hauteur verticale surtout à l’atterrissage.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'alignment',
      itemCount: 1,
      beforeStyle: { justifyContent: 'flex-start', alignItems: 'flex-start' },
      afterStyle: { justifyContent: 'center', alignItems: 'center' },
    },
  },
  {
    id: 'camera-bounds-clamping',
    media: {
      kind: 'youtube', creator: 'Soma Animus', videoId: 'Ly-QiCvez6c', start: 0,
      caption: { en: 'Watch the camera stop at the room boundary.', fr: 'Regarde la caméra s’arrêter à la limite de la salle.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Camera', fr: 'Caméra' },
    term: 'Camera Room Bounds & Viewport Clamping',
    localTerm: { fr: 'Bornage caméra aux limites de la salle' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Clamping the camera viewport rectangle strictly inside the current room’s outer tile bounds (and centering smaller rooms) so ugly void never leaks onscreen.',
      fr: 'Borner le rectangle visible de la caméra aux limites extérieures de la salle active (ou centrer une petite pièce) pour ne jamais montrer le vide hors décor.',
    },
    whyItMatters: {
      en: 'Remembering to apply screen-shake AFTER bounds clamping—or adding a 12px outer border margin—prevents void flashes while keeping corners clean.',
      fr: 'Centrer proprement le cas où la salle est plus petite que l’écran évite un tremblement infini entre `min` et `max` inversés.',
    },
    symptoms: {
      en: ['ugly black void shows outside the edges of the level', 'camera glitches wildly in small rooms narrower than screen', 'Celeste smooth camera transition between room bounds', 'player walks off bottom of screen without camera clamping', 'secret adjacent room spoiled by unconstrained camera'],
      fr: ['on voit du vide noir moche derrière les murs extérieurs du niveau', 'la caméra bugge dans une petite salle moins large que l’écran', 'transition caméra fluide d’une salle bornée à la suivante', 'la caméra dévoile la salle secrète derrière le mur', 'cadrage propre dans les coins du niveau'],
    },
    vaguePrompt: {
      en: 'Stop the camera from scrolling past the outer walls of the level and showing empty background.',
      fr: 'Empêche la caméra de dépasser les murs extérieurs du niveau et de montrer le fond vide.',
    },
    promptTemplate: {
      en: 'Clamp the camera viewport to active Room Bounds: if roomWidth <= viewWidth center on roomCenterX, otherwise clamp cameraCenterX to [room.left + viewWidth/2, room.right - viewWidth/2] (same for Y), and lerp smoothly over 280ms when crossing into an adjacent room.',
      fr: 'Borne la caméra aux Room Bounds actives : si roomWidth <= viewWidth centre sur roomCenterX, sinon borne cameraCenterX dans [room.left + viewWidth/2, room.right - viewWidth/2] (idem en Y), et interpole en 280ms lors du passage à la salle voisine.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 4,
      beforeStyle: { gridTemplateColumns: '1fr 1fr', gap: '20px', padding: '0px' },
      afterStyle: { gridTemplateColumns: '1fr 1fr', gap: '6px', padding: '8px' },
    },
  },
  {
    id: 'tilemap-auto-tiling',
    media: {
      kind: 'youtube', creator: 'MakerTech', videoId: 'N6aVQ2ylMrU', start: 3,
      caption: { en: 'Watch adjacent tiles change shape as the terrain is painted.', fr: 'Observe les tuiles voisines changer de forme quand le terrain est peint.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'World building', fr: 'Génération de monde' },
    term: 'Tilemap & Bitmask Auto-Tiling',
    localTerm: { fr: 'Tilemap et auto-tuilage par masque binaire' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Computing a 4-bit (16-tile) or 8-bit neighbor bitmask around each solid grid cell to automatically pick top-grass, inner-corner, wall or solo-island tile variants.',
      fr: 'Calculer un masque binaire sur les 4 ou 8 cellules voisines d’une tuile pleine pour choisir automatiquement le bon bord d’herbe, angle rentrant ou bloc isolé.',
    },
    whyItMatters: {
      en: 'Without auto-tiling, generated or edited levels look like monotonous checkerboard bricks; bitmask lookup paints crisp corners automatically as tiles change.',
      fr: 'Sans auto-tuilage, chaque mur ressemble à un damier répétitif ; le masque binaire dessine automatiquement bords et coins nets même quand un bloc est détruit.',
    },
    symptoms: {
      en: ['procedurally generated cave walls look like ugly repeating squares', 'placing corner and edge tiles manually takes hours', '4-bit 16-tile Wang blob autotile bitmask', 'seams or 1px bleeding lines between tiles on canvas', 'merge contiguous solid tiles into larger collision boxes'],
      fr: ['les murs générés ressemblent à des carrés répétés sans bordures', 'poser chaque coin et bord d’herbe à la main prend des heures', 'masque binaire 4-bit (16 tuiles) pour choisir les bords automatiquement', 'fines lignes parasites d’un pixel qui bavent entre deux tuiles', 'mettre à jour les bords voisins quand on casse un bloc'],
    },
    vaguePrompt: {
      en: 'Automatically pick the right grass top, wall side and corner sprites for our 2D grid map.',
      fr: 'Choisis automatiquement les bons sprites d’herbe en haut, de mur sur les côtés et de coins sur notre carte 2D.',
    },
    promptTemplate: {
      en: 'Implement 4-bit Bitmask Auto-Tiling (North=1, East=2, South=4, West=8 -> 16-entry lookup table, treating out-of-bounds edges as solid): recompute only the dirty 3x3 neighborhood when a tile breaks, render with integer coords + imageSmoothingEnabled = false, and merge horizontal tile runs into single AABB colliders.',
      fr: 'Implémente un Bitmask Auto-Tiling 4-bit (Nord=1, Est=2, Sud=4, Ouest=8 -> table de 16 tuiles, bords hors carte traités comme pleins) : recalcule uniquement le voisinage 3x3 quand un bloc casse, affiche en coordonnées entières avec imageSmoothingEnabled = false et fusionne les segments horizontaux en colliders uniques.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 9,
      beforeStyle: { gridTemplateColumns: 'repeat(3, 26px)', gap: '4px' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 28px)', gap: '0px' },
    },
  },
  {
    id: 'sprite-sheet-flipbook',
    media: {
      kind: 'youtube', creator: 'IcyEngine', videoId: '-f1bHR0iiEY', start: 16,
      caption: { en: 'Compare the poses laid out on the sprite sheet.', fr: 'Compare les poses regroupées sur la planche d’animation.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Animation', fr: 'Animation' },
    term: 'Sprite Sheet & Flipbook Animator',
    localTerm: { fr: 'Planche de sprites et animation image par image' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Packing character animation frames into one texture grid with per-clip frame rates, loop/one-shot modes, consistent feet pivot anchors, and frame-triggered events.',
      fr: 'Regrouper les poses d’un personnage sur une seule image avec cadence par clip, mode boucle ou unique, point de pivot fixe aux pieds et événements synchronisés à une pose.',
    },
    whyItMatters: {
      en: 'Loading 40 separate PNG files causes first-play flicker, and forgetting frame events means footsteps or sword hitboxes desync from the visible swing.',
      fr: 'Charger 40 fichiers PNG séparés fait clignoter la première lecture, et lier le son de pas ou le coup d’épée à l’image exacte rend l’animation ultra précise.',
    },
    symptoms: {
      en: ['character flickers invisible the first time an animation plays', 'attack animation loops twice instead of stopping on last frame', 'sword sound plays out of sync with visible swing frame', 'sprite shifts sideways when flipping left vs right', 'pixel art looks blurry on HTML5 canvas'],
      fr: ['le personnage clignote la première fois qu’il joue son attaque', 'l’animation de mort tourne en boucle au lieu de rester au sol', 'le bruit de l’épée n’est pas calé sur l’image où elle frappe', 'le personnage se décale de quelques pixels en se retournant gauche/droite', 'le pixel art paraît flou sur le canvas'],
    },
    vaguePrompt: {
      en: 'Animate our pixel-art character cleanly from a sprite sheet for idle, run, jump and attack.',
      fr: 'Anime proprement notre personnage pixel art depuis une planche de sprites pour repos, course, saut et attaque.',
    },
    promptTemplate: {
      en: 'Build a Flipbook Animator over a single packed Sprite Sheet (imageSmoothingEnabled = false, bottom-center feet anchor so horizontal scaleX(-1) never shifts the collider): support per-clip fps, loop vs hold-last-frame one-shots, and frame callbacks (e.g. frame 3 -> enableHitbox, frames 2 & 6 -> footstepSFX).',
      fr: 'Crée un Flipbook Animator sur une Sprite Sheet unique (imageSmoothingEnabled = false, pivot centré aux pieds pour qu’un retournement scaleX(-1) ne décale jamais la hitbox) : gère les FPS par clip, boucle vs arrêt sur dernière image, et des callbacks d’image précise (image 3 -> hitbox, images 2 et 6 -> bruit de pas).',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      itemCount: 5,
      beforeStyle: { gap: '1px', opacity: '0.5' },
      afterStyle: { gap: '8px', opacity: '1' },
    },
  },
  {
    id: 'frame-independent-damping',
    describedAs: {
      en: [
        'character slides after releasing stick', 'stopping distance changes with fps', 'feels like ice skating', 'slow down smoothly',
        'speed fades too fast', 'keep rolling after letting go', 'movement has no friction', 'momentum changes on fast screens',
      ],
      fr: [
        'le perso glisse quand je lâche', 'freinage différent selon les fps', 'on patine sur la glace', 'ralentir en douceur',
        'vitesse qui tombe trop vite', 'continuer à rouler sans appuyer', 'mouvement sans frottement', 'élan différent sur écran rapide',
      ],
    },
    media: {
      kind: 'youtube', creator: 'Freya Holmér', videoId: 'LSNQuFEDOyQ', start: 127,
      caption: { en: 'Compare how quickly the motion settles at different frame rates.', fr: 'Compare le temps que met le mouvement à se stabiliser selon la fréquence d’affichage.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Movement', fr: 'Déplacements' },
    term: 'Frame-Independent Movement & Exponential Decay',
    localTerm: { fr: 'Mouvement et friction indépendants des FPS' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Integrating velocity in units/second with clamped dt, and replacing naive velocity *= 0.9 friction with velocity *= Math.exp(-decay * dt) so 60Hz and 240Hz play identically.',
      fr: 'Exprimer vitesses et gravité en unités par seconde avec un dt plafonné, et remplacer velocity *= 0.9 par Math.exp(-decay * dt) pour un ressenti identique à 60 ou 240 Hz.',
    },
    whyItMatters: {
      en: 'Writing vx *= 0.85 every requestAnimationFrame stops the player 4x faster on a 240Hz monitor than on a 60Hz laptop, breaking jump distances completely.',
      fr: 'Écrire vx *= 0.85 à chaque image freine le joueur quatre fois plus fort sur un écran 240 Hz que sur un portable 60 Hz, faussant tous les sauts.',
    },
    symptoms: {
      en: ['game runs twice as fast or slippery on 144Hz and 240Hz monitors', 'character falls through the floor after switching browser tabs', 'vx *= 0.9 friction breaks at different frame rates', 'jump height changes between 60fps and 120fps', 'exponential decay lerp formula'],
      fr: ['le personnage glisse ou s’arrête trop vite sur un écran 144 Hz ou 240 Hz', 'le héros traverse le sol quand je reviens d’un autre onglet navigateur', 'la friction vx *= 0.9 change la distance des sauts selon la machine', 'la hauteur de saut varie entre 60 FPS et 120 FPS', 'formule d’amortissement exponentiel indépendante de la cadence'],
    },
    vaguePrompt: {
      en: 'Fix movement, gravity and friction so the game plays the exact same on 60Hz, 144Hz and 240Hz screens.',
      fr: 'Corrige déplacements, gravité et friction pour que le jeu réagisse exactement pareil à 60 Hz, 144 Hz et 240 Hz.',
    },
    promptTemplate: {
      en: 'Audit all movement for Frame-Rate Independence: clamp frame dt = Math.min((now - prev) / 1000, 0.05) against tab-switch spikes, use semi-implicit Euler or Velocity Verlet in px/s and px/s^2, and replace every per-frame factor (v *= 0.9 or lerp(a, b, 0.1)) with Math.exp(-lambda * dt) and 1 - Math.exp(-lambda * dt).',
      fr: 'Rends tous les déplacements indépendants des FPS : plafonne dt = Math.min((now - prev) / 1000, 0.05) contre les retours d’onglet, exprime vitesses et gravité en px/s et px/s^2, et remplace tout facteur par image (v *= 0.9 ou lerp(a, b, 0.1)) par Math.exp(-lambda * dt) et 1 - Math.exp(-lambda * dt).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'In requestAnimationFrame: player.x += player.vx; player.vx *= 0.88;',
        fr: 'Dans requestAnimationFrame : player.x += player.vx; player.vx *= 0.88;',
      },
      precise: {
        en: 'Clamp dt <= 0.05s, apply player.vx *= Math.exp(-14 * dt), and integrate player.x += player.vx * dt.',
        fr: 'Plafonne dt <= 0,05 s, applique player.vx *= Math.exp(-14 * dt) et intègre player.x += player.vx * dt.',
      },
      outcome: {
        en: 'Identical jump arcs and stopping distances across 30Hz, 60Hz, 144Hz and 240Hz displays.',
        fr: 'Garantit exactement la même distance de saut et de freinage de 30 Hz à 240 Hz.',
      },
    },
  },
  {
    id: 'spatial-hash-grid-quadtree',
    media: {
      kind: 'youtube', creator: 'Rust without rust', videoId: 'vfs6qRP2bSU', start: 14,
      caption: { en: 'Watch the grid subdivide where objects cluster together.', fr: 'Observe la grille se subdiviser là où les objets se regroupent.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Collisions', fr: 'Collisions' },
    term: 'Spatial Hash Grid / Quadtree',
    localTerm: { fr: 'Grille de hachage spatial / Quadtree' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Bucketing entities into uniform world cells (such as 64x64px) each frame so collision and separation checks only test nearby neighbors in O(N) instead of O(N^2) all-pairs.',
      fr: 'Répartir les entités dans des cellules régulières (ex. 64x64px) pour ne tester les collisions qu’avec les voisins immédiats en O(N) au lieu de comparer tout avec tout en O(N^2).',
    },
    whyItMatters: {
      en: 'Nested double loops comparing 600 bullets against 300 enemies run 180,000 checks every single frame, tanking survivor and bullet-hell games to 15 FPS.',
      fr: 'Une double boucle comparant 600 projectiles et 300 monstres lance 180 000 tests à chaque image et fait s’effondrer un bullet-hell à 15 FPS.',
    },
    symptoms: {
      en: ['FPS tanks when 300 bullets and 200 enemies are on screen', 'nested for-loop collision check eats 14ms per frame', 'fast broad-phase 2D collision detection', 'query nearby enemies within explosion radius instantly', 'bullet hell survivor performance optimization'],
      fr: ['les FPS s’écroulent dès qu’il y a 300 tirs et 200 ennemis à l’écran', 'la double boucle de collisions consomme tout le budget CPU', 'accélérer les tests de proximité 2D à grande échelle', 'trouver instantanément toutes les cibles dans le rayon d’une explosion', 'optimiser les collisions d’un jeu survivor'],
    },
    vaguePrompt: {
      en: 'Speed up collision detection because the game lags badly when hundreds of bullets and enemies appear.',
      fr: 'Accélère la détection de collision car le jeu rame dès que des centaines de tirs et d’ennemis sont à l’écran.',
    },
    promptTemplate: {
      en: 'Replace O(N^2) nested collision loops with a zero-allocation Spatial Hash Grid (cellSize = 64px, reusing pooled bucket arrays cleared each tick): insert colliders into overlapped cells, query only the 3x3 cell neighborhood for broad-phase hits and Boids separation, then run narrow-phase circle/AABB tests.',
      fr: 'Remplace la double boucle O(N^2) par une Spatial Hash Grid sans allocation (cellSize = 64px, réutilisant ses tableaux vidés à chaque image) : insère les entités dans leurs cellules, n’interroge que le voisinage local pour la broad-phase et la séparation Boids, puis teste les cercles/AABB exacts.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      itemCount: 12,
      beforeStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' },
    },
  },
  {
    id: 'entity-component-system',
    media: {
      kind: 'youtube', creator: 'Board To Bits Games', videoId: '2rW7ALyHaas', start: 65,
      caption: { en: 'Follow the diagram from an entity to its components.', fr: 'Suis le schéma qui relie une entité à ses composants.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Architecture and design', fr: 'Architecture et conception' },
    term: 'Entity Component System (ECS)',
    localTerm: { fr: 'Architecture Entité-Composant-Système (ECS)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Representing game objects as lightweight numeric IDs attaching pure data Components (Position, Velocity, Health, Burn) processed by focused Systems instead of deep class inheritance.',
      fr: 'Représenter chaque élément par un simple ID auquel on attache des composants de données pures (Position, Vitesse, Santé) traités par des systèmes dédiés plutôt qu’un héritage de classes rigide.',
    },
    whyItMatters: {
      en: 'Deep OOP trees (`class ExplodingFlyingArmoredBarrel extends Enemy`) collapse as soon as a barrel needs Health and Explosion without AI; ECS composes traits freely.',
      fr: 'Un héritage profond (`BarilExplosif extends Ennemi`) se bloque vite dès qu’un baril doit avoir des PV sans IA ; en ECS on assemble les composants à la carte.',
    },
    symptoms: {
      en: ['deep class inheritance Enemy -> FlyingEnemy -> Boss is a nightmare', 'breakable crate needs health and knockback without being an Enemy subclass', 'clean architecture for thousands of bullets and units', 'composition over inheritance in game code', 'typed arrays SoA ECS performance'],
      fr: ['la hiérarchie de classes Entity -> Actor -> Enemy devient ingérable', 'un baril explosif a besoin de PV et de recul sans hériter de toute la classe Ennemi', 'architecture propre pour gérer des milliers d’entités', 'préférer la composition de données à l’héritage en jeu vidéo', 'ajouter un effet de brûlure à n’importe quel objet en une ligne'],
    },
    vaguePrompt: {
      en: 'Refactor our messy class hierarchy so players, enemies, barrels and projectiles can flexibly share traits like health, velocity and status effects.',
      fr: 'Refactorise notre hiérarchie de classes confuse pour que héros, monstres, barils et tirs partagent souplement vie, vitesse et effets.',
    },
    promptTemplate: {
      en: 'Refactor game entities into a lightweight TypeScript ECS: entities are integer IDs, Components are plain data stores (Transform, Velocity, Collider, Health, BurnTag), and deterministic Systems run in explicit order (Input -> AI -> Movement -> Collision -> Combat -> Lifetime -> Render) with deferred end-of-tick entity destruction.',
      fr: 'Refactorise les objets du jeu en ECS TypeScript léger : les entités sont des ID numériques, les Composants de simples données (Transform, Velocity, Collider, Health, BurnTag) et les Systèmes s’exécutent dans un ordre explicite (Input -> AI -> Movement -> Collision -> Combat -> Lifetime -> Render) avec suppression différée en fin de tick.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Create BaseObject -> MovableObject -> LivingObject -> Enemy -> ExplosiveEnemy class inheritance.',
        fr: 'Crée une chaîne d’héritage BaseObject -> MovableObject -> LivingObject -> Enemy -> ExplosiveEnemy.',
      },
      precise: {
        en: 'Compose an explosive barrel as entityId + [Transform, Collider, Health, ExplodeOnDeath] processed by shared DamageSystem and ExplosionSystem.',
        fr: 'Assemble un baril explosif par simple composition entityId + [Transform, Collider, Health, ExplodeOnDeath] traités par DamageSystem et ExplosionSystem.',
      },
      outcome: {
        en: 'Eliminates rigid inheritance knots and makes new hybrid mechanics effortless to compose.',
        fr: 'Supprime les blocages d’héritage et permet de combiner n’importe quels comportements sans duplication.',
      },
    },
  },
  {
    id: 'coyote-ledge-mantle',
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Coyote Ledge Mantle',
    localTerm: { fr: 'Rattrapage de corniche' },
    partOfSpeech: 'n.',
    shortDef: { en: 'A brief grace period that allows a climb after a falling character has passed below a ledge catch point.', fr: 'Court délai pendant lequel un personnage en chute peut encore se hisser après avoir dépassé le point de saisie d’une corniche.' },
    whyItMatters: { en: 'It forgives near misses while keeping unreachable platforms out of range.', fr: 'Il pardonne un saut presque réussi tout en préservant la portée prévue des sauts.' },
    symptoms: {
      en: ['misses a ledge by a pixel', 'climb starts after a long fall', 'character snaps through ceilings', 'releasing toward the wall still grabs'],
      fr: ['corniche ratée d’un pixel', 'grimpée déclenchée après une longue chute', 'personnage qui traverse le plafond', 'saisie malgré une direction relâchée'],
    },
    vaguePrompt: { en: 'Make ledges easier to grab.', fr: 'Facilite la saisie des corniches.' },
    promptTemplate: { en: 'While falling and holding toward the wall, allow a mantle up to 80 ms after passing the ledge and within 12 px vertically. Require clearance for the standing collider and cancel on a down input.', fr: 'Pendant la chute et tant que la direction vers le mur est maintenue, autorise la remontée jusqu’à 80 ms après le passage de la corniche, avec un écart vertical maximal de 12 px. Vérifie la place debout et annule sur une pression vers le bas.' },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make ledges easier to grab.', fr: 'Facilite la saisie des corniches.' },
      precise: { en: 'While falling and holding toward the wall, allow a mantle up to 80 ms after passing the ledge and within 12 px vertically. Require clearance for the standing collider and cancel on a down input.', fr: 'Pendant la chute et tant que la direction vers le mur est maintenue, autorise la remontée jusqu’à 80 ms après le passage de la corniche, avec un écart vertical maximal de 12 px. Vérifie la place debout et annule sur une pression vers le bas.' },
      outcome: { en: 'It forgives near misses while keeping unreachable platforms out of range.', fr: 'Il pardonne un saut presque réussi tout en préservant la portée prévue des sauts.' },
    },
  },
  {
    id: 'grapple-hook-swing',
    media: {
      kind: 'youtube', creator: 'Dave / GameDevelopment', videoId: 'TYzZsBl3OI0', start: 4,
      caption: { en: 'Follow the arc of the swing around the anchor point.', fr: 'Suis la courbe du balancement autour du point d’ancrage.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Player controls', fr: 'Contrôles du joueur' },
    term: 'Grapple Hook Swing',
    localTerm: { fr: 'Balancement au grappin' },
    partOfSpeech: 'n.',
    shortDef: { en: 'A rope constraint that lets a character swing around an anchor and carry tangential momentum after release.', fr: 'Une contrainte de corde qui permet de se balancer autour d’un ancrage et de conserver sa vitesse tangentielle au lâcher.' },
    whyItMatters: { en: 'Predictable arcs let players build speed and aim their release.', fr: 'Des arcs prévisibles permettent de prendre de l’élan et de viser le point de lâcher.' },
    symptoms: {
      en: ['rope stretches under load', 'release kills all speed', 'swing cuts through a wall', 'hook latches behind cover'],
      fr: ['corde qui s’étire sous tension', 'vitesse perdue au lâcher', 'arc qui traverse un mur', 'grappin qui s’ancre derrière un obstacle'],
    },
    vaguePrompt: { en: 'Let the hero swing from hooks.', fr: 'Permets au héros de se balancer au grappin.' },
    promptTemplate: { en: 'Limit attachments to visible anchors within 8 m. Cap the rope at its attachment length, remove outward radial velocity when taut, respect terrain collisions, and preserve tangential velocity on release.', fr: 'Limite l’accroche aux ancrages visibles à moins de 8 m. Garde la longueur initiale, supprime la vitesse radiale sortante quand la corde se tend, respecte le terrain et conserve la vitesse tangentielle au lâcher.' },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Let the hero swing from hooks.', fr: 'Permets au héros de se balancer au grappin.' },
      precise: { en: 'Limit attachments to visible anchors within 8 m. Cap the rope at its attachment length, remove outward radial velocity when taut, respect terrain collisions, and preserve tangential velocity on release.', fr: 'Limite l’accroche aux ancrages visibles à moins de 8 m. Garde la longueur initiale, supprime la vitesse radiale sortante quand la corde se tend, respecte le terrain et conserve la vitesse tangentielle au lâcher.' },
      outcome: { en: 'Predictable arcs let players build speed and aim their release.', fr: 'Des arcs prévisibles permettent de prendre de l’élan et de viser le point de lâcher.' },
    },
  },
  {
    id: 'stamina-exhaustion-state',
    domain: 'gamedev',
    subCategory: { en: 'Combat feedback', fr: 'Retour de combat' },
    term: 'Stamina Exhaustion State',
    localTerm: { fr: 'État d’épuisement' },
    partOfSpeech: 'n.',
    shortDef: { en: 'A distinct state entered when stamina is depleted, with a threshold for regaining costly actions.', fr: 'État déclenché à épuisement de l’endurance, avec un seuil pour retrouver les actions qui en consomment.' },
    whyItMatters: { en: 'A recovery threshold prevents rapidly alternating between blocked and available actions near zero.', fr: 'Un seuil de récupération évite que les actions deviennent disponibles puis se rebloquent sans cesse autour de zéro.' },
    symptoms: {
      en: ['sprint flickers on and off', 'dodge fails a frame after becoming available', 'walking is blocked at zero', 'exhaustion cue repeats every frame'],
      fr: ['sprint qui se coupe et reprend sans cesse', 'esquive refusée juste après sa réactivation', 'marche bloquée à zéro', 'signal d’épuisement répété à chaque image'],
    },
    vaguePrompt: { en: 'Punish the player if stamina runs out.', fr: 'Applique une pénalité si l’endurance tombe à zéro.' },
    promptTemplate: { en: 'At zero stamina, enter Exhausted once, keep walking available, and lock sprint and dodge until the bar reaches 25%. Play a single cue on entry and another on recovery.', fr: 'À zéro endurance, déclenche une seule entrée dans l’état Épuisé. Garde la marche disponible et bloque sprint et esquive jusqu’à 25 %. Joue un signal à l’entrée puis un autre à la récupération.' },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Punish the player if stamina runs out.', fr: 'Applique une pénalité si l’endurance tombe à zéro.' },
      precise: { en: 'At zero stamina, enter Exhausted once, keep walking available, and lock sprint and dodge until the bar reaches 25%. Play a single cue on entry and another on recovery.', fr: 'À zéro endurance, déclenche une seule entrée dans l’état Épuisé. Garde la marche disponible et bloque sprint et esquive jusqu’à 25 %. Joue un signal à l’entrée puis un autre à la récupération.' },
      outcome: { en: 'A recovery threshold prevents rapidly alternating between blocked and available actions near zero.', fr: 'Un seuil de récupération évite que les actions deviennent disponibles puis se rebloquent sans cesse autour de zéro.' },
    },
  },
  {
    id: 'crit-feedback-flash',
    media: {
      kind: 'youtube', creator: 'migiTF2', videoId: 'O3Hrdo5PW2w', start: 33,
      caption: { en: 'Look for the bright critical-hit text above the target.', fr: 'Repère le texte lumineux qui signale un coup critique au-dessus de la cible.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat feedback', fr: 'Retour de combat' },
    term: 'Critical Hit Feedback Flash',
    localTerm: { fr: 'Flash de coup critique' },
    partOfSpeech: 'n.',
    shortDef: { en: 'A brief, distinct visual cue that identifies a confirmed critical hit.', fr: 'Un signal visuel bref et distinct qui identifie un coup critique confirmé.' },
    whyItMatters: { en: 'A localized cue highlights the result amid normal hit effects without flooding the screen.', fr: 'Un signal localisé distingue le résultat parmi les impacts ordinaires et garde l’écran lisible.' },
    symptoms: {
      en: ['critical hits look ordinary', 'all hits flash equally', 'rapid crits fill the screen', 'indicator relies on hue alone'],
      fr: ['critiques identiques aux coups normaux', 'même flash pour chaque impact', 'critiques rapides qui saturent l’écran', 'indication fondée seulement sur la teinte'],
    },
    vaguePrompt: { en: 'Make critical hits feel bigger.', fr: 'Donne plus d’impact aux coups critiques.' },
    promptTemplate: { en: 'On a confirmed crit, show a distinct star silhouette and an 80 ms highlight on the target. Cap highlights at one per target per 200 ms and offer a static icon setting.', fr: 'Sur un critique confirmé, affiche une étoile distincte et un surlignage de 80 ms sur la cible. Limite le surlignage à un toutes les 200 ms par cible et propose une icône statique.' },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make critical hits feel bigger.', fr: 'Donne plus d’impact aux coups critiques.' },
      precise: { en: 'On a confirmed crit, show a distinct star silhouette and an 80 ms highlight on the target. Cap highlights at one per target per 200 ms and offer a static icon setting.', fr: 'Sur un critique confirmé, affiche une étoile distincte et un surlignage de 80 ms sur la cible. Limite le surlignage à un toutes les 200 ms par cible et propose une icône statique.' },
      outcome: { en: 'A localized cue highlights the result amid normal hit effects without flooding the screen.', fr: 'Un signal localisé distingue le résultat parmi les impacts ordinaires et garde l’écran lisible.' },
    },
  },
  {
    id: 'boss-telegraph-audio',
    media: {
      kind: 'youtube', creator: 'FeelTheDango', videoId: 'bEATStLWF1Q', start: 39,
      caption: { en: 'Listen for Hornet’s cry just before she lunges.', fr: 'Écoute le cri de Hornet juste avant qu’elle bondisse.' },
    },
    domain: 'gamedev',
    subCategory: { en: 'Combat feedback', fr: 'Retour de combat' },
    term: 'Boss Telegraph Audio',
    localTerm: { fr: 'Signal sonore d’attaque de boss' },
    partOfSpeech: 'n.',
    shortDef: { en: 'A recognizable sound played during the wind-up of a boss attack.', fr: 'Un son reconnaissable joué pendant la préparation d’une attaque de boss.' },
    whyItMatters: { en: 'Players can time a response even when the boss is off camera.', fr: 'Le joueur peut réagir au bon moment même si le boss est hors champ.' },
    symptoms: {
      en: ['offscreen attack feels sudden', 'two attacks share the same cue', 'music masks the warning', 'warning plays on impact'],
      fr: ['attaque hors champ trop soudaine', 'même signal pour deux attaques', 'avertissement masqué par la musique', 'son déclenché au moment de l’impact'],
    },
    vaguePrompt: { en: 'Give the boss scary attack sounds.', fr: 'Donne des sons menaçants aux attaques du boss.' },
    promptTemplate: { en: 'Give the sweep and slam distinct cues at wind-up entry, 500 ms and 700 ms before their active frames. Lower music by 4 dB during the cue and synchronize a matching visual warning.', fr: 'Donne au balayage et à l’écrasement des signaux différents au début de leur préparation, 500 ms et 700 ms avant les images actives. Baisse la musique de 4 dB pendant le signal et synchronise un avertissement visuel.' },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the boss scary attack sounds.', fr: 'Donne des sons menaçants aux attaques du boss.' },
      precise: { en: 'Give the sweep and slam distinct cues at wind-up entry, 500 ms and 700 ms before their active frames. Lower music by 4 dB during the cue and synchronize a matching visual warning.', fr: 'Donne au balayage et à l’écrasement des signaux différents au début de leur préparation, 500 ms et 700 ms avant les images actives. Baisse la musique de 4 dB pendant le signal et synchronise un avertissement visuel.' },
      outcome: { en: 'Players can time a response even when the boss is off camera.', fr: 'Le joueur peut réagir au bon moment même si le boss est hors champ.' },
    },
  },
]
