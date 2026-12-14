import type { TermEntry } from '../../types/dictionary.ts'

export const AUDIO_TERMS: TermEntry[] = [
  {
    id: 'sidechain-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Sidechain Compression',
    localTerm: { fr: 'Compression sidechain' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'One sound triggers a temporary volume drop in another, for example a voice that pushes the music down while it speaks.',
      fr: 'Un son déclenche une baisse temporaire du volume d’un autre, par exemple la voix qui fait baisser la musique quand elle parle.',
    },
    whyItMatters: {
      en: 'It tells the agent which signal triggers the drop and which one should duck.',
      fr: 'Ce mot indique à l’agent quel signal déclenche la baisse et lequel doit s’effacer.',
    },
    symptoms: {
      en: ['music drowns out the voice', 'lower music when I talk', 'ducking', 'kick covers the bass', 'youtube video'],
      fr: ['voix noyée', 'musique qui couvre la voix', 'baisser la musique quand je parle', 'grosse caisse qui couvre la basse', 'youtube'],
    },
    promptTemplate: {
      en: 'Apply sidechain compression to the music, keyed by the voice track: -8 dB of reduction, 10ms attack, 250ms release, so the music returns smoothly in pauses.',
      fr: 'Applique une compression sidechain à la musique, déclenchée par la voix : -8 dB de réduction, attaque 10ms, relâchement 250ms, pour que la musique remonte en douceur pendant les pauses.',
    },
    demoId: 'sidechain-compression',
    references: [{
      label: { en: 'FFmpeg filters (sidechaincompress)', fr: 'Filtres FFmpeg, dont sidechaincompress (en anglais)' },
      url: 'https://ffmpeg.org/ffmpeg-filters.html',
      source: 'FFmpeg',
    }],
  },
  {
    id: 'low-pass-filter',
    domain: 'audio',
    subCategory: { en: 'Filtering', fr: 'Filtrage' },
    term: 'Low-Pass Filter',
    localTerm: { fr: 'Filtre passe-bas' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Keeps the low frequencies and cuts the highs, so the sound becomes muffled, as if heard through a wall.',
      fr: 'Garde les graves et coupe les aigus : le son devient étouffé, comme entendu à travers un mur.',
    },
    whyItMatters: {
      en: 'It gets a muffled or underwater effect without simply lowering the volume.',
      fr: 'Ce mot permet d’obtenir un son étouffé ou sous l’eau, sans simplement baisser le volume.',
    },
    symptoms: {
      en: ['muffled sound', 'music through a wall', 'underwater effect', 'harsh highs', 'pause menu music in a game'],
      fr: ['son étouffé', 'musique à travers un mur', 'effet sous l’eau', 'son qui agresse', 'musique de menu pause d’un jeu'],
    },
    promptTemplate: {
      en: 'When the pause menu opens, apply a low-pass filter to the music, sweeping the cutoff from 18 kHz down to 800 Hz over 300ms.',
      fr: 'À l’ouverture du menu pause, applique un filtre passe-bas à la musique, avec une coupure qui descend de 18 kHz à 800 Hz en 300ms.',
    },
    demoId: 'low-pass-filter',
    references: [{
      label: { en: 'Web Audio BiquadFilterNode', fr: 'BiquadFilterNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode',
      source: 'MDN',
    }],
  },
  {
    id: 'high-pass-filter',
    domain: 'audio',
    subCategory: { en: 'Filtering', fr: 'Filtrage' },
    term: 'High-Pass Filter',
    localTerm: { fr: 'Filtre passe-haut' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Keeps the high frequencies and removes the lows, clearing rumble and thumps. Pushed far, it sounds thin, like a phone call.',
      fr: 'Garde les aigus et retire les graves, ce qui enlève grondements et chocs sourds. Poussé loin, le son devient maigre, comme au téléphone.',
    },
    whyItMatters: {
      en: 'It targets low-end noise in a recording with a precise cutoff frequency.',
      fr: 'Ce mot vise les bruits graves d’un enregistrement avec une fréquence de coupure précise.',
    },
    symptoms: {
      en: ['low rumble on the mic', 'traffic noise under my voice', 'desk thumps', 'phone voice effect', 'podcast'],
      fr: ['grondement dans le micro', 'bruit de circulation sous ma voix', 'chocs sur le bureau', 'effet voix au téléphone', 'podcast'],
    },
    promptTemplate: {
      en: 'Apply a high-pass filter at 80 Hz to the voice track to remove rumble and desk thumps without thinning the voice.',
      fr: 'Applique un filtre passe-haut à 80 Hz sur la voix pour retirer les grondements et les chocs de bureau sans amaigrir le timbre.',
    },
    demoId: 'high-pass-filter',
    references: [{
      label: { en: 'Web Audio BiquadFilterNode', fr: 'BiquadFilterNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode',
      source: 'MDN',
    }],
  },
  {
    id: 'sibilance-deesser',
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'De-esser',
    localTerm: { fr: 'Dé-esseur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tames sibilance, the piercing "s" and "sh" sounds in a voice, only at the moments they occur.',
      fr: 'Atténue les sibilances, ces « s » et « ch » perçants d’une voix, uniquement au moment où ils surviennent.',
    },
    whyItMatters: {
      en: 'It fixes harsh consonants without dulling the whole voice.',
      fr: 'Ce mot corrige les consonnes agressives sans ternir toute la voix.',
    },
    symptoms: {
      en: ['S sounds hurt my ears', 'hissing voice', 'sibilance', 'sharp voice', 'youtube voiceover'],
      fr: ['les S font mal aux oreilles', 'voix qui siffle', 'son qui agresse', 'sibilances', 'voix off youtube'],
    },
    promptTemplate: {
      en: 'Add a de-esser to the voice, targeting 5 to 8 kHz with up to -6 dB of reduction, only when sibilance peaks.',
      fr: 'Ajoute un de-esser sur la voix, ciblé entre 5 et 8 kHz avec jusqu’à -6 dB de réduction, seulement quand les sibilances dépassent.',
    },
    demoId: 'sibilance-deesser',
    references: [{
      label: { en: 'FFmpeg filters (deesser)', fr: 'Filtres FFmpeg, dont deesser (en anglais)' },
      url: 'https://ffmpeg.org/ffmpeg-filters.html',
      source: 'FFmpeg',
    }],
  },
  {
    id: 'reverb-room',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Reverb',
    localTerm: { fr: 'Réverbération' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The tail of countless tiny reflections that makes a sound feel like it is in a room, a hall or a cathedral.',
      fr: 'La traîne faite d’une multitude de réflexions qui donne l’impression d’être dans une pièce, une salle ou une cathédrale.',
    },
    whyItMatters: {
      en: 'It lets you choose the size of the space and how much of it should be heard.',
      fr: 'Ce mot permet de choisir la taille de l’espace et la quantité qu’on doit entendre.',
    },
    symptoms: {
      en: ['voice sounds too dry', 'sounds like a bathroom', 'cathedral effect', 'give the sound some space', 'game ambience'],
      fr: ['voix trop sèche', 'on dirait une salle de bain', 'effet cathédrale', 'donner de l’espace au son', 'ambiance de jeu'],
    },
    promptTemplate: {
      en: 'Add a small room reverb to the voice: 0.6s decay, 20ms pre-delay, 12% wet, with the reverb low cut at 200 Hz.',
      fr: 'Ajoute une reverb de petite pièce à la voix : déclin de 0,6 s, pré-délai de 20ms, 12 % de signal traité, avec les graves de la reverb coupés sous 200 Hz.',
    },
    demoId: 'reverb-room',
    references: [{
      label: { en: 'Web Audio ConvolverNode', fr: 'ConvolverNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/ConvolverNode',
      source: 'MDN',
    }],
  },
  {
    id: 'dynamic-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Dynamic Range Compression',
    localTerm: { fr: 'Compression dynamique' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Turns down the loudest moments so the gap between quiet and loud shrinks and the level sounds steady.',
      fr: 'Baisse les passages les plus forts pour réduire l’écart avec les passages faibles : le niveau paraît régulier.',
    },
    whyItMatters: {
      en: 'It asks for consistent loudness from phrase to phrase, which has nothing to do with shrinking the file.',
      fr: 'Ce mot demande un volume régulier d’une phrase à l’autre, sans rapport avec la taille du fichier.',
    },
    symptoms: {
      en: ['volume goes up and down', 'whispers too quiet and shouts too loud', 'uneven voice', 'I keep adjusting the volume', 'podcast'],
      fr: ['volume qui fait le yo-yo', 'chuchotements trop faibles et cris trop forts', 'voix irrégulière', 'je dois toujours régler le volume', 'podcast'],
    },
    promptTemplate: {
      en: 'Compress the voice with a 3:1 ratio, -18 dB threshold, 10ms attack and 120ms release, aiming for about 4 to 6 dB of gain reduction.',
      fr: 'Compresse la voix avec un ratio de 3:1, un seuil à -18 dB, 10ms d’attaque et 120ms de relâchement, pour environ 4 à 6 dB de réduction.',
    },
    demoId: 'dynamic-compression',
    references: [{
      label: { en: 'Web Audio DynamicsCompressorNode', fr: 'DynamicsCompressorNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode',
      source: 'MDN',
    }],
  },
  {
    id: 'eq-mud-cut',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'EQ Mud Cut',
    localTerm: { fr: 'Nettoyage des bas-médiums à l’EQ' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A gentle equalizer dip around 200 to 500 Hz that removes the boxy, cloudy build-up in a mix.',
      fr: 'Un léger creux à l’égaliseur entre 200 et 500 Hz qui retire l’effet « bouillie » ou « dans une boîte ».',
    },
    whyItMatters: {
      en: 'It points the agent to the frequency area that makes a sound unclear, instead of just adding treble.',
      fr: 'Ce mot oriente l’agent vers la zone de fréquences qui brouille le son, au lieu d’ajouter simplement des aigus.',
    },
    symptoms: {
      en: ['muddy sound', 'voice sounds boxy', 'cloudy mix', 'words are unclear', 'buried voice'],
      fr: ['son brouillon', 'voix dans une boîte en carton', 'mix pâteux', 'on comprend mal les mots', 'voix noyée'],
    },
    promptTemplate: {
      en: 'Cut the mud with an EQ: -4 dB at 300 Hz with a Q of 1.4 on the voice, then compare at matched volume.',
      fr: 'Nettoie les bas-médiums à l’EQ : -4 dB à 300 Hz avec un Q de 1,4 sur la voix, puis compare à volume égal.',
    },
    demoId: 'eq-mud-cut',
    references: [{
      label: { en: 'Web Audio BiquadFilterNode', fr: 'BiquadFilterNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode',
      source: 'MDN',
    }],
  },
  {
    id: 'stereo-panning',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Stereo Panning',
    localTerm: { fr: 'Panoramique stéréo' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Places a sound toward the left or right speaker, so you hear where it comes from.',
      fr: 'Place un son vers l’enceinte gauche ou droite, pour qu’on entende d’où il vient.',
    },
    whyItMatters: {
      en: 'It asks for a position in space, which frees the center for the voice.',
      fr: 'Ce mot demande une position dans l’espace, ce qui libère le centre pour la voix.',
    },
    symptoms: {
      en: ['sound from the left ear', 'footsteps moving left to right', 'everything is in the middle', 'headphone direction', 'game audio'],
      fr: ['son dans l’oreille gauche', 'pas qui passent de gauche à droite', 'tout est au centre', 'direction au casque', 'son de jeu'],
    },
    promptTemplate: {
      en: 'Pan each sound effect by its on-screen position, from -0.7 (left) to 0.7 (right), and keep the voice and bass centered.',
      fr: 'Panoramique chaque bruitage selon sa position à l’écran, de -0,7 (gauche) à 0,7 (droite), et garde la voix et la basse au centre.',
    },
    demoId: 'stereo-panning',
    references: [{
      label: { en: 'Web Audio StereoPannerNode', fr: 'StereoPannerNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/StereoPannerNode',
      source: 'MDN',
    }],
  },
  {
    id: 'crossfade',
    domain: 'audio',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Crossfade',
    localTerm: { fr: 'Fondu enchaîné audio' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One sound fades out while the next fades in, overlapping for a moment so there is no gap or click.',
      fr: 'Un son s’éteint pendant que le suivant monte : les deux se chevauchent un instant, sans trou ni clic.',
    },
    whyItMatters: {
      en: 'It specifies an overlapping transition and its length instead of a hard cut.',
      fr: 'Ce mot précise une transition avec chevauchement et sa durée, à la place d’une coupe sèche.',
    },
    symptoms: {
      en: ['music changes abruptly', 'click between two clips', 'smooth song transition', 'loop restart is audible', 'youtube editing'],
      fr: ['musique qui change d’un coup', 'clic entre deux extraits', 'enchaîner deux morceaux', 'on entend la boucle redémarrer', 'montage youtube'],
    },
    promptTemplate: {
      en: 'Crossfade between the two music tracks over 2s with equal-power curves so the loudness does not dip in the middle.',
      fr: 'Fais un crossfade de 2 s entre les deux musiques avec des courbes à puissance constante, pour éviter un creux au milieu.',
    },
    demoId: 'crossfade',
    references: [{
      label: { en: 'FFmpeg filters (acrossfade)', fr: 'Filtres FFmpeg, dont acrossfade (en anglais)' },
      url: 'https://ffmpeg.org/ffmpeg-filters.html',
      source: 'FFmpeg',
    }],
  },
  {
    id: 'saturation-warmth',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Saturation',
    localTerm: { fr: 'Saturation douce' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Gentle distortion that adds harmonics, making a sound feel warmer, thicker and a little vintage.',
      fr: 'Une distorsion légère qui ajoute des harmoniques : le son paraît plus chaud, plus épais, un peu vintage.',
    },
    whyItMatters: {
      en: 'It asks for body and character without raising the volume or distorting obviously.',
      fr: 'Ce mot demande du corps et du caractère sans monter le volume ni distordre de façon évidente.',
    },
    symptoms: {
      en: ['sound is too clean', 'cold digital sound', 'make it warmer', 'vintage tape feel', 'thin bass'],
      fr: ['son trop propre', 'son froid et numérique', 'rendre le son plus chaleureux', 'effet cassette vintage', 'basse maigre'],
    },
    promptTemplate: {
      en: 'Add subtle tape-style saturation to the bass at 20% mix, matched in volume, with no audible crackle.',
      fr: 'Ajoute une saturation légère type bande magnétique sur la basse, à 20 % de mélange, à volume égal et sans crépitement audible.',
    },
    demoId: 'saturation-warmth',
    references: [{
      label: { en: 'Web Audio WaveShaperNode', fr: 'WaveShaperNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/WaveShaperNode',
      source: 'MDN',
    }],
  },
  {
    id: 'noise-gate',
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'Noise Gate',
    localTerm: { fr: 'Porte de bruit' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Mutes or lowers a track whenever its level falls under a threshold, so noise disappears between phrases.',
      fr: 'Coupe ou baisse une piste dès que son niveau passe sous un seuil : le bruit disparaît entre les phrases.',
    },
    whyItMatters: {
      en: 'It targets noise in the silences, without altering the voice while it speaks.',
      fr: 'Ce mot vise le bruit dans les silences, sans modifier la voix quand elle parle.',
    },
    symptoms: {
      en: ['hiss between words', 'keyboard noise when I am silent', 'fan noise in pauses', 'breathing is too loud', 'streaming mic'],
      fr: ['souffle entre les mots', 'bruit de clavier quand je me tais', 'ventilateur dans les pauses', 'respiration trop forte', 'micro de stream'],
    },
    promptTemplate: {
      en: 'Add a noise gate to the mic: -45 dB threshold, 5ms attack, 150ms release, reducing by 15 dB rather than muting completely.',
      fr: 'Ajoute un noise gate au micro : seuil à -45 dB, attaque 5ms, relâchement 150ms, en réduisant de 15 dB plutôt qu’en coupant net.',
    },
    demoId: 'noise-gate',
    references: [{
      label: { en: 'FFmpeg filters (agate)', fr: 'Filtres FFmpeg, dont agate (en anglais)' },
      url: 'https://ffmpeg.org/ffmpeg-filters.html',
      source: 'FFmpeg',
    }],
  },
  {
    id: 'transient-shaping',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Transient Shaping',
    localTerm: { fr: 'Façonnage des transitoires' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Boosts or softens the very start of a sound, the snap of a drum or a click, separately from its tail.',
      fr: 'Renforce ou adoucit le tout début d’un son (le claquement d’une caisse, un clic), séparément de sa résonance.',
    },
    whyItMatters: {
      en: 'It asks for more or less punch without changing the overall volume.',
      fr: 'Ce mot demande plus ou moins d’impact sans changer le volume général.',
    },
    symptoms: {
      en: ['drums lack punch', 'hit sounds soft', 'attack is too sharp', 'click sound needs snap', 'game sound effects'],
      fr: ['batterie sans punch', 'bruit d’impact trop mou', 'attaque trop sèche', 'clic qui manque de claquant', 'bruitages de jeu'],
    },
    promptTemplate: {
      en: 'Use a transient shaper on the punch sound effect: +4 dB on the attack, -3 dB on the sustain, with peaks kept under -1 dBFS.',
      fr: 'Utilise un transient shaper sur le bruit de coup : +4 dB sur l’attaque, -3 dB sur la tenue, avec des crêtes sous -1 dBFS.',
    },
    demoId: 'transient-shaping',
  },
  {
    id: 'delay-echo',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Delay',
    localTerm: { fr: 'Écho (delay)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Repeats a sound after a set time. You hear distinct echoes, unlike the continuous wash of reverb.',
      fr: 'Répète un son après un temps donné. On entend des échos distincts, contrairement à la nappe continue de la reverb.',
    },
    whyItMatters: {
      en: 'It lets you set the time between repeats and how quickly they die out.',
      fr: 'Ce mot permet de régler le temps entre les répétitions et la vitesse à laquelle elles s’éteignent.',
    },
    symptoms: {
      en: ['voice repeats', 'echo effect', 'word bounces at the end', 'mountain echo', 'dreamy sound'],
      fr: ['voix qui se répète', 'effet écho', 'dernier mot qui rebondit', 'écho de montagne', 'son planant'],
    },
    promptTemplate: {
      en: 'Add a delay on the last word only: 250ms between repeats, 30% feedback, 25% wet, each repeat slightly darker.',
      fr: 'Ajoute un delay sur le dernier mot seulement : 250ms entre les répétitions, 30 % de réinjection, 25 % de signal traité, chaque écho un peu plus sombre.',
    },
    demoId: 'delay-echo',
    references: [{
      label: { en: 'Web Audio DelayNode', fr: 'DelayNode de Web Audio' },
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/DelayNode',
      source: 'MDN',
    }],
  },
  {
    id: 'limiter-loudness',
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'Limiter and Loudness',
    localTerm: { fr: 'Limiteur et volume perçu (LUFS)' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A limiter sets a ceiling that peaks cannot cross. It lets you raise the perceived loudness, measured in LUFS, without clipping.',
      fr: 'Un limiteur fixe un plafond que les crêtes ne dépassent pas. Il permet de monter le volume perçu, mesuré en LUFS, sans écrêtage.',
    },
    whyItMatters: {
      en: 'It gives a measurable delivery target instead of asking for the sound to be "louder".',
      fr: 'Ce mot donne un objectif mesurable au lieu de demander un son « plus fort ».',
    },
    symptoms: {
      en: ['my video is quieter than others', 'sound crackles when loud', 'clipping', 'make it louder', 'youtube upload'],
      fr: ['ma vidéo est moins forte que les autres', 'son qui grésille quand c’est fort', 'écrêtage', 'monter le volume', 'publier sur youtube'],
    },
    promptTemplate: {
      en: 'Master the mix to -14 LUFS integrated for YouTube, with a true peak limiter ceiling at -1 dBTP, and report the measured values.',
      fr: 'Finalise le mix à -14 LUFS intégrés pour YouTube, avec un limiteur à -1 dBTP de crête réelle, et donne les valeurs mesurées.',
    },
    demoId: 'limiter-loudness',
    references: [{
      label: { en: 'EBU R 128: LUFS in broadcasting (-23 LUFS target)', fr: 'EBU R 128 : les LUFS en diffusion TV et radio, cible -23 LUFS (en anglais)' },
      url: 'https://tech.ebu.ch/publications/r128',
      source: 'EBU',
    }],
  },
  {
    id: 'room-tone',
    domain: 'audio',
    subCategory: { en: 'Ambience', fr: 'Ambiance' },
    term: 'Room Tone',
    localTerm: { fr: 'Son seul d’ambiance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The quiet background sound of a place when nobody speaks, used to fill gaps so edits do not drop to dead silence.',
      fr: 'Le bruit de fond discret d’un lieu quand personne ne parle, qui comble les coupes pour éviter un silence mort.',
    },
    whyItMatters: {
      en: 'It asks the agent to fill cuts with matching ambience rather than digital silence.',
      fr: 'Ce mot demande à l’agent de remplir les coupes avec la même ambiance, plutôt qu’avec un silence numérique.',
    },
    symptoms: {
      en: ['dead silence between cuts', 'sound drops out', 'background changes at each cut', 'edit sounds choppy', 'interview video'],
      fr: ['silence total entre les coupes', 'le son disparaît', 'le fond change à chaque coupe', 'montage haché', 'vidéo d’interview'],
    },
    promptTemplate: {
      en: 'Lay a continuous room tone bed, taken from a quiet part of the same recording, under all the cuts, with 100ms fades at the joins.',
      fr: 'Pose sous toutes les coupes un room tone continu, pris dans un passage calme du même enregistrement, avec des fondus de 100ms aux raccords.',
    },
    demoId: 'room-tone',
  },
]
