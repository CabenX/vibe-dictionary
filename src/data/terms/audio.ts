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
    describedAs: {
      en: [
        'whispers quiet screams loud', 'constantly adjusting volume', 'voice jumps in level', 'even out soft and loud parts',
        'can\'t hear quiet words', 'tame the big peaks', 'dialogue gets too loud', 'voice volume all over the place',
      ],
      fr: [
        'chuchotements faibles cris forts', 'je règle le volume sans arrêt', 'voix qui change de niveau', 'équilibrer passages faibles et forts',
        'mots doux inaudibles', 'calmer les pics', 'dialogue soudain trop fort', 'volume de voix irrégulier',
      ],
    },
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
    describedAs: {
      en: [
        'fan between sentences', 'mute pauses automatically', 'background hiss when silent', 'keyboard between words',
        'room noise when I stop talking', 'mic cuts off word endings', 'close mic during silence', 'quiet buzz in gaps',
      ],
      fr: [
        'ventilo entre les phrases', 'couper les pauses automatiquement', 'souffle dans les silences', 'clavier entre les mots',
        'bruit de fond quand je me tais', 'micro qui coupe la fin des mots', 'couper le micro pendant les silences', 'bourdonnement entre les phrases',
      ],
    },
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
    describedAs: {
      en: [
        'make it louder without distortion', 'stop peaks going red', 'quiet final mix', 'cap maximum volume',
        'push volume safely', 'master sounds too soft', 'catch sudden spikes', 'loud but clean',
      ],
      fr: [
        'monter le son sans saturation', 'éviter les pics rouges', 'mix final trop faible', 'plafonner le volume',
        'pousser le son sans casse', 'rendu pas assez fort', 'bloquer les pointes soudaines', 'son fort et propre',
      ],
    },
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
  {
    id: 'foley',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Foley',
    localTerm: { fr: 'Bruitage (foley)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Everyday sounds recorded or performed to match what happens on screen, such as footsteps, cloth or a cup set down.',
      fr: 'Des sons du quotidien enregistrés ou rejoués pour coller à l’image : pas, froissements de tissu, tasse qu’on pose.',
    },
    whyItMatters: {
      en: 'It asks for sounds tied to visible actions, not for background music.',
      fr: 'Ce mot demande des sons liés aux gestes visibles, pas une musique de fond.',
    },
    symptoms: {
      en: ['video feels silent', 'footsteps are missing', 'actions have no sound', 'sounds feel fake', 'realistic sound effects'],
      fr: ['vidéo qui paraît muette', 'il manque les bruits de pas', 'les gestes ne font aucun bruit', 'bruitages qui sonnent faux', 'effets sonores réalistes'],
    },
    vaguePrompt: { en: 'Add sounds to my video.', fr: 'Ajoute des sons à ma vidéo.' },
    promptTemplate: {
      en: 'Add foley synced to the picture: soft footsteps on wood, cloth rustle on each arm movement, a ceramic clink when the cup touches the table at 00:04.',
      fr: 'Ajoute un bruitage synchronisé à l’image : pas discrets sur parquet, froissement de tissu à chaque geste du bras, tintement de céramique quand la tasse touche la table à 00:04.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add sounds to my video.', fr: 'Ajoute des sons à ma vidéo.' },
      precise: {
        en: 'Add foley synced to the picture: soft footsteps on wood, cloth rustle on each arm movement, a ceramic clink when the cup touches the table at 00:04.',
        fr: 'Ajoute un bruitage synchronisé à l’image : pas discrets sur parquet, froissement de tissu à chaque geste du bras, tintement de céramique quand la tasse touche la table à 00:04.',
      },
      outcome: {
        en: 'Each visible action gets its own matching sound at the right moment.',
        fr: 'Chaque geste visible reçoit son propre son au bon moment.',
      },
    },
  },
  {
    id: 'sub-bass',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Sub-Bass',
    localTerm: { fr: 'Infra-basses' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The very low range, roughly 20 to 60 Hz, felt in the chest more than heard.',
      fr: 'La zone la plus grave, environ 20 à 60 Hz, qu’on ressent dans la poitrine plus qu’on ne l’entend.',
    },
    whyItMatters: {
      en: 'It separates the physical weight of a sound from the audible bass line.',
      fr: 'Ce mot sépare le poids physique d’un son de la ligne de basse qu’on entend.',
    },
    symptoms: {
      en: ['bass with no weight', 'cannot feel the kick', 'phone speaker loses the bass', 'trap style 808', 'cinematic rumble'],
      fr: ['basse sans poids', 'on ne sent pas la grosse caisse', 'la basse disparaît sur téléphone', '808 façon trap', 'grondement de cinéma'],
    },
    vaguePrompt: { en: 'Make the bass deeper.', fr: 'Mets une basse plus profonde.' },
    promptTemplate: {
      en: 'Add a mono sine sub-bass around 45 Hz under the kick, keep it clear of the voice, and add light harmonics so small speakers still suggest it.',
      fr: 'Ajoute une infra-basse sinusoïdale en mono vers 45 Hz sous la grosse caisse, loin de la voix, avec de légères harmoniques pour que les petites enceintes la suggèrent encore.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 45 },
  },
  {
    id: 'riser-swell',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Riser / Swell',
    localTerm: { fr: 'Montée (riser)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sound that grows in pitch, brightness or volume to build tension before a key moment.',
      fr: 'Un son qui gagne en hauteur, en brillance ou en volume pour faire monter la tension avant un moment fort.',
    },
    whyItMatters: {
      en: 'It gives the build-up a length and an exact arrival point.',
      fr: 'Ce mot donne à la montée une durée et un point d’arrivée précis.',
    },
    symptoms: {
      en: ['build suspense', 'sound before the reveal', 'tension before the drop', 'trailer style rise', 'intro feels flat'],
      fr: ['faire monter le suspense', 'son avant la révélation', 'tension avant le drop', 'montée façon bande-annonce', 'intro trop plate'],
    },
    vaguePrompt: {
      en: 'Make it more epic before the reveal.',
      fr: 'Rends ça plus épique avant la révélation.',
    },
    promptTemplate: {
      en: 'Add a 3s riser, rising in pitch and brightness, that cuts off dead exactly on the logo reveal, followed by a short impact.',
      fr: 'Ajoute un riser de 3 s, qui monte en hauteur et en brillance, coupé net exactement à l’apparition du logo, suivi d’un impact court.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Make it more epic before the reveal.',
        fr: 'Rends ça plus épique avant la révélation.',
      },
      precise: {
        en: 'Add a 3s riser, rising in pitch and brightness, that cuts off dead exactly on the logo reveal, followed by a short impact.',
        fr: 'Ajoute un riser de 3 s, qui monte en hauteur et en brillance, coupé net exactement à l’apparition du logo, suivi d’un impact court.',
      },
      outcome: {
        en: 'Tension builds for a set time and releases on the reveal frame.',
        fr: 'La tension monte sur une durée fixée et se libère sur l’image de la révélation.',
      },
    },
  },
  {
    id: 'whoosh-transition-sfx',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Whoosh / Transition SFX',
    localTerm: { fr: 'Souffle de transition (whoosh)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A quick rush of air that accompanies a movement or a change of scene.',
      fr: 'Un souffle bref qui accompagne un mouvement ou un changement de scène.',
    },
    whyItMatters: {
      en: 'It ties a sound to a visual move, with its direction and speed.',
      fr: 'Ce mot lie un son à un mouvement à l’image, avec son sens et sa vitesse.',
    },
    symptoms: {
      en: ['silent transitions', 'swoosh on text', 'text flies in without sound', 'scene change feels weak', 'tiktok transition sound'],
      fr: ['transitions muettes', 'swoosh sur le texte', 'texte qui arrive sans bruit', 'changement de scène mou', 'son de transition tiktok'],
    },
    vaguePrompt: { en: 'Put a sound on the transitions.', fr: 'Mets un son sur les transitions.' },
    promptTemplate: {
      en: 'Add a short 300ms whoosh on each slide transition, panned in the direction of the movement, peaking on the cut and 8 dB under the voice.',
      fr: 'Ajoute un whoosh court de 300ms sur chaque transition glissée, panoramiqué dans le sens du mouvement, avec le pic sur la coupe et 8 dB sous la voix.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Put a sound on the transitions.', fr: 'Mets un son sur les transitions.' },
      precise: {
        en: 'Add a short 300ms whoosh on each slide transition, panned in the direction of the movement, peaking on the cut and 8 dB under the voice.',
        fr: 'Ajoute un whoosh court de 300ms sur chaque transition glissée, panoramiqué dans le sens du mouvement, avec le pic sur la coupe et 8 dB sous la voix.',
      },
      outcome: {
        en: 'The sound follows the movement and lands on the cut.',
        fr: 'Le son suit le mouvement et tombe sur la coupe.',
      },
    },
  },
  {
    id: 'lufs-integrated-loudness',
    describedAs: {
      en: [
        'video sounds quiet', 'podcast quieter than other shows', 'volume low after upload', 'match loudness across episodes',
        'too soft compared to YouTube', 'have to crank up the sound', 'audio barely audible', 'consistent volume across videos',
      ],
      fr: [
        'son faible dans la vidéo', 'podcast moins fort que les autres', 'volume bas après publication', 'même niveau entre épisodes',
        'trop faible par rapport aux autres vidéos', 'je dois monter le son à fond', 'audio à peine audible', 'volume constant entre vidéos',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'LUFS (Integrated Loudness)',
    localTerm: { fr: 'LUFS (sonie intégrée)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A measure of perceived loudness averaged over the whole programme, closer to human hearing than peak level.',
      fr: 'Une mesure du volume perçu, moyenné sur tout le programme, plus proche de l’oreille que le niveau de crête.',
    },
    whyItMatters: {
      en: 'It turns "louder" into a number that can be checked.',
      fr: 'Ce mot transforme « plus fort » en un chiffre vérifiable.',
    },
    symptoms: {
      en: ['episodes have different volumes', 'too quiet on spotify', 'platform turns my audio down', 'how loud should it be', 'podcast loudness'],
      fr: ['épisodes à des volumes différents', 'trop faible sur spotify', 'la plateforme baisse mon son', 'à quel volume exporter', 'niveau d’un podcast'],
    },
    vaguePrompt: { en: 'Make the volume right for Spotify.', fr: 'Mets le bon volume pour Spotify.' },
    promptTemplate: {
      en: 'Measure the integrated loudness, normalize the episode to -16 LUFS with true peaks under -1 dBTP, then report both values before and after.',
      fr: 'Mesure la sonie intégrée, normalise l’épisode à -16 LUFS avec des crêtes réelles sous -1 dBTP, puis donne les deux valeurs avant et après.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the volume right for Spotify.', fr: 'Mets le bon volume pour Spotify.' },
      precise: {
        en: 'Measure the integrated loudness, normalize the episode to -16 LUFS with true peaks under -1 dBTP, then report both values before and after.',
        fr: 'Mesure la sonie intégrée, normalise l’épisode à -16 LUFS avec des crêtes réelles sous -1 dBTP, puis donne les deux valeurs avant et après.',
      },
      outcome: {
        en: 'The level becomes measurable and consistent between episodes.',
        fr: 'Le niveau devient mesurable et cohérent d’un épisode à l’autre.',
      },
    },
  },
  {
    id: 'mastering',
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'Mastering',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The last pass on the finished mix: overall tone, dynamics and loudness, so it holds up on any system.',
      fr: 'La dernière passe sur le mix terminé : équilibre général, dynamique et volume, pour qu’il tienne sur tous les appareils.',
    },
    whyItMatters: {
      en: 'It asks for gentle moves on the whole mix, not for changes to single tracks.',
      fr: 'Ce mot demande des retouches douces sur l’ensemble, pas sur les pistes une par une.',
    },
    symptoms: {
      en: ['song sounds unfinished', 'quieter than commercial tracks', 'sounds different in the car', 'polish my AI song', 'release ready'],
      fr: ['morceau qui sonne pas fini', 'moins fort que les titres du commerce', 'sonne différemment en voiture', 'peaufiner ma chanson IA', 'prêt à publier'],
    },
    vaguePrompt: { en: 'Make my song sound professional.', fr: 'Fais sonner ma chanson comme une pro.' },
    promptTemplate: {
      en: 'Master the stereo mix: gentle EQ balance, 1 to 2 dB of bus compression, limiter at -1 dBTP, around -14 LUFS, and compare with a reference track at matched loudness.',
      fr: 'Fais le mastering du mix stéréo : EQ d’équilibre légère, 1 à 2 dB de compression de bus, limiteur à -1 dBTP, environ -14 LUFS, et compare avec un titre de référence à volume égal.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my song sound professional.', fr: 'Fais sonner ma chanson comme une pro.' },
      precise: {
        en: 'Master the stereo mix: gentle EQ balance, 1 to 2 dB of bus compression, limiter at -1 dBTP, around -14 LUFS, and compare with a reference track at matched loudness.',
        fr: 'Fais le mastering du mix stéréo : EQ d’équilibre légère, 1 à 2 dB de compression de bus, limiteur à -1 dBTP, environ -14 LUFS, et compare avec un titre de référence à volume égal.',
      },
      outcome: {
        en: 'Precise limits replace a vague request for professional sound.',
        fr: 'Des limites précises remplacent une demande floue de rendu professionnel.',
      },
    },
  },
  {
    id: 'eq-sweep',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'EQ Sweep',
    localTerm: { fr: 'Balayage à l’égaliseur' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A narrow boost moved across the spectrum to find a harsh or ringing frequency, or used as a moving effect.',
      fr: 'Une bosse étroite qu’on déplace dans le spectre pour repérer une fréquence gênante, ou qu’on utilise comme effet.',
    },
    whyItMatters: {
      en: 'It gives a method to locate the problem before cutting it.',
      fr: 'Ce mot donne une méthode pour localiser le problème avant de le couper.',
    },
    symptoms: {
      en: ['a ringing frequency', 'something whistles but where', 'annoying resonance', 'honky tone', 'moving filter effect'],
      fr: ['une fréquence qui résonne', 'ça siffle mais où', 'résonance agaçante', 'timbre nasillard', 'effet de filtre qui bouge'],
    },
    vaguePrompt: { en: 'Remove the weird ringing.', fr: 'Enlève le sifflement bizarre.' },
    promptTemplate: {
      en: 'Sweep a narrow +10 dB peak (Q 8) from 200 Hz to 8 kHz to find the ringing frequency, then turn that boost into a -5 dB cut.',
      fr: 'Balaie avec une bosse étroite de +10 dB (Q 8) de 200 Hz à 8 kHz pour trouver la résonance, puis transforme cette bosse en creux de -5 dB.',
    },
    demoSpec: {
      kind: 'audio-preset',
      filterType: 'peaking',
      freqBefore: 200,
      freqAfter: 1500,
      gainDb: 12,
      noteHz: 220,
    },
  },
  {
    id: 'distortion-overdrive',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Distortion / Overdrive',
    localTerm: { fr: 'Distorsion (overdrive)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pushing a signal until its shape is altered, adding harmonics from a light grit to an aggressive roar.',
      fr: 'Pousser un signal jusqu’à déformer sa forme : des harmoniques apparaissent, du léger grain au rugissement agressif.',
    },
    whyItMatters: {
      en: 'It states that the dirt is wanted and how strong it should be.',
      fr: 'Ce mot précise que la salissure est voulue et à quelle dose.',
    },
    symptoms: {
      en: ['gritty guitar', 'aggressive voice', 'broken radio sound', 'rock tone', 'bass that growls'],
      fr: ['guitare qui crache', 'voix agressive', 'son de radio cassée', 'son rock', 'basse qui grogne'],
    },
    vaguePrompt: { en: 'Make the guitar more aggressive.', fr: 'Rends la guitare plus agressive.' },
    promptTemplate: {
      en: 'Add a tube-style overdrive on the guitar: medium drive, tone slightly darkened above 6 kHz, output matched to the clean level.',
      fr: 'Ajoute un overdrive type lampe sur la guitare : drive moyen, aigus adoucis au-dessus de 6 kHz, sortie ramenée au niveau du son propre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the guitar more aggressive.', fr: 'Rends la guitare plus agressive.' },
      precise: {
        en: 'Add a tube-style overdrive on the guitar: medium drive, tone slightly darkened above 6 kHz, output matched to the clean level.',
        fr: 'Ajoute un overdrive type lampe sur la guitare : drive moyen, aigus adoucis au-dessus de 6 kHz, sortie ramenée au niveau du son propre.',
      },
      outcome: {
        en: 'Grit is dosed without turning the track up.',
        fr: 'Le grain est dosé sans monter la piste.',
      },
    },
  },
  {
    id: 'chorus-effect',
    domain: 'audio',
    subCategory: { en: 'Modulation effects', fr: 'Effets de modulation' },
    term: 'Chorus',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Slightly delayed and detuned copies mixed with the original, so one source sounds like several.',
      fr: 'Des copies légèrement retardées et désaccordées se mêlent à l’original : une source semble en devenir plusieurs.',
    },
    whyItMatters: {
      en: 'It asks for width and thickness without recording extra takes.',
      fr: 'Ce mot demande de la largeur et de l’épaisseur sans enregistrer d’autres prises.',
    },
    symptoms: {
      en: ['voice sounds thin', 'make it wider', '80s clean guitar', 'choir feeling', 'shimmering sound'],
      fr: ['voix maigre', 'élargir le son', 'guitare claire années 80', 'impression de chorale', 'son qui scintille'],
    },
    vaguePrompt: { en: 'Make the voice bigger.', fr: 'Grossis la voix.' },
    promptTemplate: {
      en: 'Add a subtle chorus to the backing vocals: 0.8 Hz rate, shallow depth, 25% mix, lead vocal left dry.',
      fr: 'Ajoute un chorus discret sur les chœurs : vitesse 0,8 Hz, faible profondeur, 25 % de mélange, voix principale laissée sans effet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the voice bigger.', fr: 'Grossis la voix.' },
      precise: {
        en: 'Add a subtle chorus to the backing vocals: 0.8 Hz rate, shallow depth, 25% mix, lead vocal left dry.',
        fr: 'Ajoute un chorus discret sur les chœurs : vitesse 0,8 Hz, faible profondeur, 25 % de mélange, voix principale laissée sans effet.',
      },
      outcome: {
        en: 'The backing gets wider while the lead stays clear.',
        fr: 'Les chœurs s’élargissent et la voix principale reste nette.',
      },
    },
  },
  {
    id: 'flanger-effect',
    domain: 'audio',
    subCategory: { en: 'Modulation effects', fr: 'Effets de modulation' },
    term: 'Flanger',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A very short, moving delay mixed with the original, producing a sweeping jet-plane whoosh.',
      fr: 'Un retard très court et mobile mêlé à l’original, qui crée un balayage rappelant un avion à réaction.',
    },
    whyItMatters: {
      en: 'It names the jet sweep, distinct from chorus and phaser.',
      fr: 'Ce mot désigne le balayage d’avion, différent du chorus et du phaser.',
    },
    symptoms: {
      en: ['jet plane sound', 'metallic sweep', 'psychedelic effect', 'spaceship tone', 'swirling drums'],
      fr: ['bruit d’avion à réaction', 'balayage métallique', 'effet psychédélique', 'son de vaisseau spatial', 'batterie qui tourbillonne'],
    },
    vaguePrompt: { en: 'Add a spaceship effect.', fr: 'Ajoute un effet vaisseau spatial.' },
    promptTemplate: {
      en: 'Apply a flanger to the drum fill only: 1 to 5ms sweeping delay, 0.25 Hz rate, 50% feedback, 40% mix.',
      fr: 'Applique un flanger sur le break de batterie seulement : retard balayé de 1 à 5ms, vitesse 0,25 Hz, 50 % de réinjection, 40 % de mélange.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a spaceship effect.', fr: 'Ajoute un effet vaisseau spatial.' },
      precise: {
        en: 'Apply a flanger to the drum fill only: 1 to 5ms sweeping delay, 0.25 Hz rate, 50% feedback, 40% mix.',
        fr: 'Applique un flanger sur le break de batterie seulement : retard balayé de 1 à 5ms, vitesse 0,25 Hz, 50 % de réinjection, 40 % de mélange.',
      },
      outcome: {
        en: 'The metallic sweep is limited to one chosen moment.',
        fr: 'Le balayage métallique est limité à un moment choisi.',
      },
    },
  },
  {
    id: 'phaser-effect',
    domain: 'audio',
    subCategory: { en: 'Modulation effects', fr: 'Effets de modulation' },
    term: 'Phaser',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Moving notches carved in the spectrum, giving a soft, swirling, liquid movement.',
      fr: 'Des creux qui se déplacent dans le spectre et donnent un mouvement doux, tournoyant et liquide.',
    },
    whyItMatters: {
      en: 'It asks for movement softer and less metallic than a flanger.',
      fr: 'Ce mot demande un mouvement plus doux et moins métallique qu’un flanger.',
    },
    symptoms: {
      en: ['liquid swirling sound', '70s funk guitar', 'keys feel static', 'soft psychedelia', 'moving pad'],
      fr: ['son liquide qui tournoie', 'guitare funk années 70', 'clavier figé', 'psychédélisme doux', 'nappe qui bouge'],
    },
    vaguePrompt: { en: 'Make the keyboard move.', fr: 'Fais bouger le clavier.' },
    promptTemplate: {
      en: 'Add a 4-stage phaser to the electric piano: 0.4 Hz rate, moderate depth, low feedback, 35% mix.',
      fr: 'Ajoute un phaser 4 étages au piano électrique : vitesse 0,4 Hz, profondeur modérée, peu de réinjection, 35 % de mélange.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the keyboard move.', fr: 'Fais bouger le clavier.' },
      precise: {
        en: 'Add a 4-stage phaser to the electric piano: 0.4 Hz rate, moderate depth, low feedback, 35% mix.',
        fr: 'Ajoute un phaser 4 étages au piano électrique : vitesse 0,4 Hz, profondeur modérée, peu de réinjection, 35 % de mélange.',
      },
      outcome: {
        en: 'A slow, soft swirl replaces an undefined sense of movement.',
        fr: 'Un tournoiement lent et doux remplace une envie de mouvement mal définie.',
      },
    },
  },
  {
    id: 'ambience-bed',
    domain: 'audio',
    subCategory: { en: 'Ambience', fr: 'Ambiance' },
    term: 'Ambience / Bed',
    localTerm: { fr: 'Tapis d’ambiance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A continuous background layer (street, forest, café) that places the scene under voices and effects.',
      fr: 'Une couche de fond continue (rue, forêt, café) qui situe la scène sous les voix et les bruitages.',
    },
    whyItMatters: {
      en: 'It asks for a sense of place that stays behind the foreground.',
      fr: 'Ce mot demande une sensation de lieu qui reste derrière le premier plan.',
    },
    symptoms: {
      en: ['scene feels empty', 'where are we supposed to be', 'add street noise', 'background atmosphere', 'dead air under voice'],
      fr: ['scène qui paraît vide', 'on ne sait pas où on est', 'ajouter des bruits de rue', 'atmosphère de fond', 'vide derrière la voix'],
    },
    vaguePrompt: { en: 'Add some background sound.', fr: 'Ajoute un bruit de fond.' },
    promptTemplate: {
      en: 'Lay a quiet café ambience bed under the whole scene, 22 dB below the voice, no intelligible words, with 1s fades at both ends.',
      fr: 'Pose un tapis d’ambiance de café discret sous toute la scène, 22 dB sous la voix, sans paroles compréhensibles, avec des fondus de 1 s aux deux bouts.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add some background sound.', fr: 'Ajoute un bruit de fond.' },
      precise: {
        en: 'Lay a quiet café ambience bed under the whole scene, 22 dB below the voice, no intelligible words, with 1s fades at both ends.',
        fr: 'Pose un tapis d’ambiance de café discret sous toute la scène, 22 dB sous la voix, sans paroles compréhensibles, avec des fondus de 1 s aux deux bouts.',
      },
      outcome: {
        en: 'The place is heard without competing with the voice.',
        fr: 'Le lieu s’entend sans concurrencer la voix.',
      },
    },
  },
  {
    id: 'binaural-audio',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Binaural Audio',
    localTerm: { fr: 'Son binaural' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Audio made for headphones that mimics how two ears hear, so sounds seem to come from around your head.',
      fr: 'Un son conçu pour le casque, qui imite l’écoute à deux oreilles : les sons semblent venir d’autour de la tête.',
    },
    whyItMatters: {
      en: 'It asks for 3D placement, beyond simple left and right panning.',
      fr: 'Ce mot demande un placement en 3D, au-delà du simple gauche-droite.',
    },
    symptoms: {
      en: ['3D sound in headphones', 'someone whispers behind me', 'ASMR effect', 'immersive audio', 'sound circles my head'],
      fr: ['son 3D au casque', 'quelqu’un chuchote derrière moi', 'effet ASMR', 'audio immersif', 'le son tourne autour de ma tête'],
    },
    vaguePrompt: { en: 'Make the sound 3D.', fr: 'Fais un son en 3D.' },
    promptTemplate: {
      en: 'Render the whisper binaurally with HRTF, moving from behind the left ear to behind the right over 4s, and state that headphones are required.',
      fr: 'Restitue le chuchotement en binaural avec HRTF, de derrière l’oreille gauche à derrière la droite en 4 s, en précisant que le casque est requis.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the sound 3D.', fr: 'Fais un son en 3D.' },
      precise: {
        en: 'Render the whisper binaurally with HRTF, moving from behind the left ear to behind the right over 4s, and state that headphones are required.',
        fr: 'Restitue le chuchotement en binaural avec HRTF, de derrière l’oreille gauche à derrière la droite en 4 s, en précisant que le casque est requis.',
      },
      outcome: {
        en: 'The sound gets a path around the listener, not just a side.',
        fr: 'Le son reçoit une trajectoire autour de l’auditeur, pas seulement un côté.',
      },
    },
  },
  {
    id: 'audio-stems',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Stems',
    localTerm: { fr: 'Pistes séparées (stems)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Separate exports of groups such as vocals, drums, bass and instruments, which add up to the full mix.',
      fr: 'Des exports séparés par groupes (voix, batterie, basse, instruments) qui, additionnés, redonnent le mix complet.',
    },
    whyItMatters: {
      en: 'It lets you edit or remix one part without touching the others.',
      fr: 'Ce mot permet de retoucher ou remixer une partie sans toucher aux autres.',
    },
    symptoms: {
      en: ['remove vocals from a song', 'need only the drums', 'karaoke version', 'separate tracks from AI song', 'remix my track'],
      fr: ['enlever la voix d’une chanson', 'garder seulement la batterie', 'version karaoké', 'séparer les pistes d’une chanson IA', 'remixer mon morceau'],
    },
    vaguePrompt: { en: 'Give me the parts of the song.', fr: 'Donne-moi les morceaux de la chanson.' },
    promptTemplate: {
      en: 'Export four stems (vocals, drums, bass, other) as 24-bit WAV files, same start point and length, so they sum back to the original mix.',
      fr: 'Exporte quatre stems (voix, batterie, basse, reste) en WAV 24 bits, même point de départ et même durée, pour que leur somme redonne le mix d’origine.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give me the parts of the song.', fr: 'Donne-moi les morceaux de la chanson.' },
      precise: {
        en: 'Export four stems (vocals, drums, bass, other) as 24-bit WAV files, same start point and length, so they sum back to the original mix.',
        fr: 'Exporte quatre stems (voix, batterie, basse, reste) en WAV 24 bits, même point de départ et même durée, pour que leur somme redonne le mix d’origine.',
      },
      outcome: {
        en: 'The files line up and can be edited one by one.',
        fr: 'Les fichiers sont alignés et modifiables un par un.',
      },
    },
  },
  {
    id: 'bpm-tempo',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'BPM / Tempo',
    localTerm: { fr: 'BPM (tempo)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The speed of the music in beats per minute.',
      fr: 'La vitesse de la musique, en battements par minute.',
    },
    whyItMatters: {
      en: 'It gives the generator or the editor a fixed pulse to cut and sync on.',
      fr: 'Ce mot donne au générateur ou au montage une pulsation fixe pour couper et caler.',
    },
    symptoms: {
      en: ['music too slow', 'cuts not on the beat', 'energetic workout track', 'match two songs', 'lo-fi speed'],
      fr: ['musique trop lente', 'coupes pas en rythme', 'morceau énergique pour le sport', 'accorder deux chansons', 'vitesse lo-fi'],
    },
    vaguePrompt: { en: 'Make faster music.', fr: 'Fais une musique plus rapide.' },
    promptTemplate: {
      en: 'Generate an instrumental at 124 BPM in 4/4 and place the video cuts on every second bar.',
      fr: 'Génère un instrumental à 124 BPM en 4/4 et place les coupes vidéo toutes les deux mesures.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make faster music.', fr: 'Fais une musique plus rapide.' },
      precise: {
        en: 'Generate an instrumental at 124 BPM in 4/4 and place the video cuts on every second bar.',
        fr: 'Génère un instrumental à 124 BPM en 4/4 et place les coupes vidéo toutes les deux mesures.',
      },
      outcome: {
        en: 'A number fixes the pulse and makes the sync predictable.',
        fr: 'Un chiffre fixe la pulsation et rend la synchro prévisible.',
      },
    },
  },
  {
    id: 'music-drop',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Drop',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The moment after a build-up when the full beat and bass hit at once.',
      fr: 'Le moment qui suit la montée, où le rythme complet et la basse arrivent d’un coup.',
    },
    whyItMatters: {
      en: 'It marks the peak of energy, ideal for a reveal or a key cut.',
      fr: 'Ce mot marque le pic d’énergie, idéal pour une révélation ou une coupe clé.',
    },
    symptoms: {
      en: ['the big moment in the song', 'beat kicks in', 'reveal on the music', 'EDM energy', 'song never takes off'],
      fr: ['le moment fort du morceau', 'le beat qui démarre', 'révélation sur la musique', 'énergie électro', 'le morceau ne décolle jamais'],
    },
    vaguePrompt: {
      en: 'Make the music explode at some point.',
      fr: 'Fais exploser la musique à un moment.',
    },
    promptTemplate: {
      en: 'Build for 8 bars, cut everything for half a beat, then drop the full drums and sub-bass at 00:15, on the product reveal.',
      fr: 'Monte pendant 8 mesures, coupe tout un demi-temps, puis lâche la batterie complète et l’infra-basse à 00:15, sur la révélation du produit.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Make the music explode at some point.',
        fr: 'Fais exploser la musique à un moment.',
      },
      precise: {
        en: 'Build for 8 bars, cut everything for half a beat, then drop the full drums and sub-bass at 00:15, on the product reveal.',
        fr: 'Monte pendant 8 mesures, coupe tout un demi-temps, puis lâche la batterie complète et l’infra-basse à 00:15, sur la révélation du produit.',
      },
      outcome: {
        en: 'The peak has a timestamp and a preparation.',
        fr: 'Le pic a un horodatage et une préparation.',
      },
    },
  },
  {
    id: 'music-breakdown',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Breakdown',
    localTerm: { fr: 'Break (breakdown)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A stripped-back section where drums or bass leave, giving air before the energy returns.',
      fr: 'Un passage dépouillé où la batterie ou la basse s’effacent, pour respirer avant le retour de l’énergie.',
    },
    whyItMatters: {
      en: 'It asks for contrast, useful under an important spoken line.',
      fr: 'Ce mot demande un contraste, utile sous une phrase importante.',
    },
    symptoms: {
      en: ['music never breathes', 'calm part in the middle', 'space for the voiceover', 'too intense all along', 'emotional pause'],
      fr: ['musique qui ne respire jamais', 'passage calme au milieu', 'de la place pour la voix off', 'intense tout le long', 'pause émotion'],
    },
    vaguePrompt: { en: 'Calm the music down in the middle.', fr: 'Calme la musique au milieu.' },
    promptTemplate: {
      en: 'Add an 8-bar breakdown from 00:30: remove drums and bass, keep the pad and melody, then rebuild into the second drop.',
      fr: 'Ajoute un break de 8 mesures à partir de 00:30 : retire batterie et basse, garde la nappe et la mélodie, puis remonte vers le second drop.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Calm the music down in the middle.', fr: 'Calme la musique au milieu.' },
      precise: {
        en: 'Add an 8-bar breakdown from 00:30: remove drums and bass, keep the pad and melody, then rebuild into the second drop.',
        fr: 'Ajoute un break de 8 mesures à partir de 00:30 : retire batterie et basse, garde la nappe et la mélodie, puis remonte vers le second drop.',
      },
      outcome: {
        en: 'The calm section is defined by what leaves and what stays.',
        fr: 'Le passage calme est défini par ce qui part et ce qui reste.',
      },
    },
  },
  {
    id: 'reverb-tail-decay',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Reverb Tail / Decay',
    localTerm: { fr: 'Queue de réverbération (déclin)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'What remains of the reverb after the sound stops, and how long it takes to fade out.',
      fr: 'Ce qui reste de la réverbération après la fin du son, et le temps qu’elle met à s’éteindre.',
    },
    whyItMatters: {
      en: 'It adjusts the length of the space separately from its volume.',
      fr: 'Ce mot règle la durée de l’espace séparément de son volume.',
    },
    symptoms: {
      en: ['echo lingers too long', 'ending cut off abruptly', 'words blur together', 'let the last note ring', 'hall is too long'],
      fr: ['l’écho traîne trop', 'fin coupée net', 'les mots se mélangent', 'laisser sonner la dernière note', 'salle trop longue'],
    },
    vaguePrompt: { en: 'There is too much echo at the end.', fr: 'Il y a trop d’écho à la fin.' },
    promptTemplate: {
      en: 'Shorten the reverb decay from 2.5s to 0.9s on the voice, but let the final word ring with a full 2.5s tail before the file ends.',
      fr: 'Raccourcis le déclin de la reverb de 2,5 s à 0,9 s sur la voix, mais laisse le dernier mot sonner avec une queue de 2,5 s avant la fin du fichier.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'There is too much echo at the end.', fr: 'Il y a trop d’écho à la fin.' },
      precise: {
        en: 'Shorten the reverb decay from 2.5s to 0.9s on the voice, but let the final word ring with a full 2.5s tail before the file ends.',
        fr: 'Raccourcis le déclin de la reverb de 2,5 s à 0,9 s sur la voix, mais laisse le dernier mot sonner avec une queue de 2,5 s avant la fin du fichier.',
      },
      outcome: {
        en: 'Speech gets clearer and the ending is not chopped.',
        fr: 'La parole devient nette et la fin n’est pas tronquée.',
      },
    },
  },
  {
    id: 'vocal-presence',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Vocal Presence (3-5 kHz)',
    localTerm: { fr: 'Présence vocale (3-5 kHz)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The 3 to 5 kHz area that brings consonants forward and makes a voice feel close and intelligible.',
      fr: 'La zone de 3 à 5 kHz qui met les consonnes en avant et rend la voix proche et intelligible.',
    },
    whyItMatters: {
      en: 'It targets clarity without raising the whole voice.',
      fr: 'Ce mot vise la clarté sans monter toute la voix.',
    },
    symptoms: {
      en: ['voice lost behind music', 'words hard to catch', 'voice feels distant', 'dull vocal', 'make speech cut through'],
      fr: ['voix perdue derrière la musique', 'mots difficiles à saisir', 'voix lointaine', 'chant terne', 'faire ressortir la parole'],
    },
    vaguePrompt: { en: 'Make the voice clearer.', fr: 'Rends la voix plus claire.' },
    promptTemplate: {
      en: 'Boost the voice by +3 dB at 4 kHz with a wide Q of 1, then check that no harshness or sibilance appears.',
      fr: 'Monte la voix de +3 dB à 4 kHz avec un Q large de 1, puis vérifie qu’aucune agressivité ni sibilance n’apparaît.',
    },
    demoSpec: {
      kind: 'audio-preset',
      filterType: 'peaking',
      freqBefore: 4000,
      freqAfter: 4000,
      gainDb: 9,
      noteHz: 220,
    },
  },
  {
    id: 'air-band',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Air Band (10-16 kHz)',
    localTerm: { fr: 'Bande d’air (10-16 kHz)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The top of the spectrum, around 10 to 16 kHz, that adds openness, breath and shine.',
      fr: 'Le haut du spectre, vers 10 à 16 kHz, qui apporte ouverture, souffle et brillance.',
    },
    whyItMatters: {
      en: 'It asks for sparkle without pushing the harsh presence area.',
      fr: 'Ce mot demande de l’éclat sans pousser la zone agressive.',
    },
    symptoms: {
      en: ['sound lacks sparkle', 'closed and stuffy', 'expensive vocal sheen', 'no breath in the voice', 'dull high end'],
      fr: ['son qui manque d’éclat', 'son fermé et étouffé', 'brillance de voix haut de gamme', 'pas de souffle dans la voix', 'aigus ternes'],
    },
    vaguePrompt: { en: 'Make it sound more expensive.', fr: 'Fais sonner ça plus haut de gamme.' },
    promptTemplate: {
      en: 'Add a gentle +2.5 dB high shelf from 12 kHz on the vocal, after the de-esser, and check that hiss does not rise.',
      fr: 'Ajoute un shelf aigu léger de +2,5 dB à partir de 12 kHz sur le chant, après le de-esser, et vérifie que le souffle ne remonte pas.',
    },
    demoSpec: {
      kind: 'audio-preset',
      filterType: 'peaking',
      freqBefore: 12000,
      freqAfter: 12000,
      gainDb: 10,
      noteHz: 500,
    },
  },
  {
    id: 'plosives-pop-filter',
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'Plosives (Pop Filter)',
    localTerm: { fr: 'Plosives (filtre anti-pop)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Bursts of air on "p" and "b" that thump the microphone. A pop filter or a slight mic angle prevents them.',
      fr: 'Les bouffées d’air des « p » et « b » qui tapent le micro. Un filtre anti-pop ou un micro légèrement de côté les évite.',
    },
    whyItMatters: {
      en: 'It names a thump that sibilance tools cannot fix.',
      fr: 'Ce mot nomme un choc que les outils contre les sifflantes ne corrigent pas.',
    },
    symptoms: {
      en: ['P sounds boom', 'popping mic', 'thump when I speak', 'air hits the microphone', 'recording voiceover'],
      fr: ['les P font boum', 'micro qui poppe', 'choc quand je parle', 'l’air tape dans le micro', 'enregistrer une voix off'],
    },
    vaguePrompt: { en: 'Fix the booms when I talk.', fr: 'Corrige les boums quand je parle.' },
    promptTemplate: {
      en: 'Reduce the plosives: high-pass at 100 Hz only on the affected syllables, short 10ms fades around each pop, and note to use a pop filter next time.',
      fr: 'Réduis les plosives : passe-haut à 100 Hz seulement sur les syllabes touchées, fondus de 10ms autour de chaque pop, et note d’utiliser un anti-pop la prochaine fois.',
    },
    demoSpec: {
      kind: 'audio-preset',
      filterType: 'highpass',
      freqBefore: 20,
      freqAfter: 160,
      noteHz: 60,
    },
  },
  {
    id: 'clipping-headroom',
    describedAs: {
      en: [
        'mic distorts when shouting', 'loud parts crackle', 'recording hits red', 'crunchy peaks',
        'sound breaks up when loud', 'leave room for peaks', 'waveform chopped flat', 'voice sounds blown out',
      ],
      fr: [
        'micro qui sature quand je crie', 'passages forts qui craquent', 'enregistrement dans le rouge', 'pics qui grésillent',
        'son cassé quand ça monte', 'garder de la marge', 'ondes coupées à plat', 'voix saturée',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Clipping / Headroom',
    localTerm: { fr: 'Écrêtage et marge (headroom)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Clipping flattens peaks that exceed the maximum and crackles. Headroom is the safety margin left below that limit.',
      fr: 'L’écrêtage rabote les crêtes qui dépassent le maximum et grésille. Le headroom est la marge de sécurité sous cette limite.',
    },
    whyItMatters: {
      en: 'It asks to keep room for peaks before any processing.',
      fr: 'Ce mot demande de garder de la place pour les crêtes avant tout traitement.',
    },
    symptoms: {
      en: ['crackling when loud', 'distorted recording', 'red meter', 'peaks are chopped', 'recording level'],
      fr: ['grésillement quand c’est fort', 'enregistrement saturé', 'voyant dans le rouge', 'crêtes rabotées', 'niveau d’enregistrement'],
    },
    vaguePrompt: { en: 'The sound crackles, fix it.', fr: 'Le son grésille, répare ça.' },
    promptTemplate: {
      en: 'Set recording gain so peaks sit between -12 and -6 dBFS; for the clipped take, run a declipper and lower the level by 6 dB before processing.',
      fr: 'Règle le gain pour des crêtes entre -12 et -6 dBFS ; sur la prise écrêtée, passe un declipper et baisse de 6 dB avant tout traitement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The sound crackles, fix it.', fr: 'Le son grésille, répare ça.' },
      precise: {
        en: 'Set recording gain so peaks sit between -12 and -6 dBFS; for the clipped take, run a declipper and lower the level by 6 dB before processing.',
        fr: 'Règle le gain pour des crêtes entre -12 et -6 dBFS ; sur la prise écrêtée, passe un declipper et baisse de 6 dB avant tout traitement.',
      },
      outcome: {
        en: 'Prevention and repair are both given numbers.',
        fr: 'La prévention et la réparation reçoivent des chiffres.',
      },
    },
  },
  {
    id: 'attack-release',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Attack & Release',
    localTerm: { fr: 'Attaque et relâchement' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'How fast a compressor or gate starts acting, then how fast it lets go.',
      fr: 'La vitesse à laquelle un compresseur ou une porte commence à agir, puis celle à laquelle il lâche.',
    },
    whyItMatters: {
      en: 'It controls punch and pumping, which threshold alone cannot.',
      fr: 'Ce mot maîtrise l’impact et l’effet de pompage, ce que le seuil seul ne fait pas.',
    },
    symptoms: {
      en: ['compression is pumping', 'drums lost their punch', 'volume swells strangely', 'words get cut off', 'breathing effect'],
      fr: ['compression qui pompe', 'batterie qui perd son punch', 'volume qui gonfle bizarrement', 'mots coupés', 'effet de respiration'],
    },
    vaguePrompt: { en: 'The compression sounds weird.', fr: 'La compression sonne bizarre.' },
    promptTemplate: {
      en: 'On the drum bus, use a 30ms attack to let hits through and a 100ms release that recovers before the next beat, with 3 dB of reduction.',
      fr: 'Sur le bus batterie, mets une attaque de 30ms pour laisser passer les frappes et un relâchement de 100ms qui remonte avant le temps suivant, avec 3 dB de réduction.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The compression sounds weird.', fr: 'La compression sonne bizarre.' },
      precise: {
        en: 'On the drum bus, use a 30ms attack to let hits through and a 100ms release that recovers before the next beat, with 3 dB of reduction.',
        fr: 'Sur le bus batterie, mets une attaque de 30ms pour laisser passer les frappes et un relâchement de 100ms qui remonte avant le temps suivant, avec 3 dB de réduction.',
      },
      outcome: {
        en: 'Timing values explain and fix the pumping.',
        fr: 'Des durées expliquent et corrigent le pompage.',
      },
    },
  },
  {
    id: 'parallel-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Parallel Compression',
    localTerm: { fr: 'Compression parallèle' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A heavily compressed copy mixed under the untouched signal, adding body while keeping the natural peaks.',
      fr: 'Une copie très compressée ajoutée sous le signal intact : du corps en plus, sans perdre les crêtes naturelles.',
    },
    whyItMatters: {
      en: 'It gets density without the flattened sound of heavy compression.',
      fr: 'Ce mot apporte de la densité sans le rendu écrasé d’une forte compression.',
    },
    symptoms: {
      en: ['fatter drums but still punchy', 'quiet details disappear', 'New York compression', 'voice needs body', 'compression squashes everything'],
      fr: ['batterie plus grosse mais vive', 'les détails faibles disparaissent', 'compression new-yorkaise', 'voix qui manque de corps', 'la compression écrase tout'],
    },
    vaguePrompt: {
      en: 'Make the drums fatter without crushing them.',
      fr: 'Grossis la batterie sans l’écraser.',
    },
    promptTemplate: {
      en: 'Send the drums to a parallel bus, compress it 10:1 with about 12 dB of reduction, and blend it 12 dB under the dry drums.',
      fr: 'Envoie la batterie sur un bus parallèle, compresse-le à 10:1 avec environ 12 dB de réduction, et mélange-le 12 dB sous la batterie d’origine.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Make the drums fatter without crushing them.',
        fr: 'Grossis la batterie sans l’écraser.',
      },
      precise: {
        en: 'Send the drums to a parallel bus, compress it 10:1 with about 12 dB of reduction, and blend it 12 dB under the dry drums.',
        fr: 'Envoie la batterie sur un bus parallèle, compresse-le à 10:1 avec environ 12 dB de réduction, et mélange-le 12 dB sous la batterie d’origine.',
      },
      outcome: {
        en: 'Body is added underneath while the hits stay sharp.',
        fr: 'Le corps s’ajoute dessous et les frappes restent vives.',
      },
    },
  },
  {
    id: 'stereo-imaging',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Stereo Imaging',
    localTerm: { fr: 'Image stéréo (largeur)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How wide the mix feels and where each element sits between the two speakers.',
      fr: 'La largeur ressentie du mix et la place de chaque élément entre les deux enceintes.',
    },
    whyItMatters: {
      en: 'It treats width as a whole, not the position of a single sound.',
      fr: 'Ce mot traite la largeur globale, pas la position d’un seul son.',
    },
    symptoms: {
      en: ['mix sounds narrow', 'everything stacked in the center', 'make the song wider', 'too wide and hollow', 'headphone spread'],
      fr: ['mix étroit', 'tout est empilé au centre', 'élargir le morceau', 'trop large et creux', 'répartition au casque'],
    },
    vaguePrompt: { en: 'Make the mix wider.', fr: 'Élargis le mix.' },
    promptTemplate: {
      en: 'Widen the pads and backing vocals only, keep kick, bass and lead vocal centered and everything under 150 Hz in mono.',
      fr: 'Élargis seulement les nappes et les chœurs, garde grosse caisse, basse et voix au centre, et tout ce qui est sous 150 Hz en mono.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the mix wider.', fr: 'Élargis le mix.' },
      precise: {
        en: 'Widen the pads and backing vocals only, keep kick, bass and lead vocal centered and everything under 150 Hz in mono.',
        fr: 'Élargis seulement les nappes et les chœurs, garde grosse caisse, basse et voix au centre, et tout ce qui est sous 150 Hz en mono.',
      },
      outcome: {
        en: 'Width is added where it helps and the low end stays solid.',
        fr: 'La largeur est ajoutée là où elle aide et le bas reste solide.',
      },
    },
  },
  {
    id: 'mono-compatibility',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Mono Compatibility',
    localTerm: { fr: 'Compatibilité mono' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A mix that still sounds right when left and right are summed into one speaker.',
      fr: 'Un mix qui sonne toujours juste quand gauche et droite sont additionnées sur une seule enceinte.',
    },
    whyItMatters: {
      en: 'It catches elements that cancel out on phones and public speakers.',
      fr: 'Ce mot repère les éléments qui s’annulent sur téléphone ou sono.',
    },
    symptoms: {
      en: ['instrument vanishes on phone', 'sounds hollow on one speaker', 'bass disappears in clubs', 'phase problem', 'bluetooth speaker sounds different'],
      fr: ['un instrument disparaît sur téléphone', 'son creux sur une seule enceinte', 'la basse disparaît en club', 'problème de phase', 'sonne autrement sur enceinte bluetooth'],
    },
    vaguePrompt: { en: 'It sounds odd on my phone.', fr: 'Ça sonne bizarre sur mon téléphone.' },
    promptTemplate: {
      en: 'Sum the mix to mono, list what drops by more than 3 dB or sounds hollow, check phase correlation and reduce widening on those tracks.',
      fr: 'Passe le mix en mono, liste ce qui perd plus de 3 dB ou sonne creux, contrôle la corrélation de phase et réduis l’élargissement sur ces pistes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'It sounds odd on my phone.', fr: 'Ça sonne bizarre sur mon téléphone.' },
      precise: {
        en: 'Sum the mix to mono, list what drops by more than 3 dB or sounds hollow, check phase correlation and reduce widening on those tracks.',
        fr: 'Passe le mix en mono, liste ce qui perd plus de 3 dB ou sonne creux, contrôle la corrélation de phase et réduis l’élargissement sur ces pistes.',
      },
      outcome: {
        en: 'A concrete test replaces a vague phone complaint.',
        fr: 'Un test concret remplace une plainte vague sur le téléphone.',
      },
    },
  },
  {
    id: 'pitch-shift',
    domain: 'audio',
    subCategory: { en: 'Audio editing', fr: 'Montage audio' },
    term: 'Pitch Shift',
    localTerm: { fr: 'Transposition (pitch shift)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Raises or lowers the pitch of a sound, ideally without changing its duration.',
      fr: 'Monte ou descend la hauteur d’un son, idéalement sans changer sa durée.',
    },
    whyItMatters: {
      en: 'It states how many semitones, and that the speed must stay.',
      fr: 'Ce mot précise le nombre de demi-tons et que la vitesse ne bouge pas.',
    },
    symptoms: {
      en: ['song is too high to sing', 'deeper voice', 'chipmunk voice', 'match the key', 'anonymous voice'],
      fr: ['chanson trop aiguë à chanter', 'voix plus grave', 'voix de chipmunk', 'accorder la tonalité', 'voix anonyme'],
    },
    vaguePrompt: { en: 'Make the voice higher.', fr: 'Rends la voix plus aiguë.' },
    promptTemplate: {
      en: 'Pitch the voice up by 3 semitones with formant preservation and unchanged duration.',
      fr: 'Monte la voix de 3 demi-tons en préservant les formants et sans changer la durée.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 220, detune: 300 },
  },
  {
    id: 'time-stretch',
    domain: 'audio',
    subCategory: { en: 'Audio editing', fr: 'Montage audio' },
    term: 'Time Stretch',
    localTerm: { fr: 'Étirement temporel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Makes audio longer or shorter without changing its pitch.',
      fr: 'Allonge ou raccourcit un son sans changer sa hauteur.',
    },
    whyItMatters: {
      en: 'It fits audio to a duration while keeping voices natural.',
      fr: 'Ce mot ajuste un son à une durée en gardant des voix naturelles.',
    },
    symptoms: {
      en: ['voiceover is 3 seconds too long', 'fit music to the video', 'speed up without chipmunk', 'slow a loop to tempo', 'ad must be exactly 30s'],
      fr: ['voix off trop longue de 3 secondes', 'caler la musique sur la vidéo', 'accélérer sans voix de canard', 'ralentir une boucle au tempo', 'pub de 30 s pile'],
    },
    vaguePrompt: { en: 'Make the voiceover fit the video.', fr: 'Fais rentrer la voix off dans la vidéo.' },
    promptTemplate: {
      en: 'Time-stretch the voiceover from 33s to 30s (about 110% speed) with pitch preserved, after trimming the longest pauses first.',
      fr: 'Étire la voix off de 33 s à 30 s (environ 110 % de vitesse) sans changer la hauteur, après avoir raccourci les plus longues pauses.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the voiceover fit the video.', fr: 'Fais rentrer la voix off dans la vidéo.' },
      precise: {
        en: 'Time-stretch the voiceover from 33s to 30s (about 110% speed) with pitch preserved, after trimming the longest pauses first.',
        fr: 'Étire la voix off de 33 s à 30 s (environ 110 % de vitesse) sans changer la hauteur, après avoir raccourci les plus longues pauses.',
      },
      outcome: {
        en: 'The target duration is met and the voice keeps its pitch.',
        fr: 'La durée visée est atteinte et la voix garde sa hauteur.',
      },
    },
  },
  {
    id: 'fade-in-fade-out',
    domain: 'audio',
    subCategory: { en: 'Transitions', fr: 'Transitions' },
    term: 'Fade-In / Fade-Out',
    localTerm: { fr: 'Fondu d’entrée et de sortie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A gradual rise from silence at the start, or a gradual drop to silence at the end.',
      fr: 'Une montée progressive depuis le silence au début, ou une descente progressive vers le silence à la fin.',
    },
    whyItMatters: {
      en: 'It avoids clicks and abrupt endings with a chosen duration.',
      fr: 'Ce mot évite les clics et les fins brutales avec une durée choisie.',
    },
    symptoms: {
      en: ['music starts too suddenly', 'song ends abruptly', 'click at the start of a clip', 'smooth intro', 'outro music'],
      fr: ['musique qui démarre d’un coup', 'fin brutale du morceau', 'clic au début d’un extrait', 'intro en douceur', 'musique de fin'],
    },
    vaguePrompt: {
      en: 'Do not let the music stop so suddenly.',
      fr: 'Que la musique ne s’arrête pas d’un coup.',
    },
    promptTemplate: {
      en: 'Add a 1s fade-in on the music and a 3s exponential fade-out ending exactly on the last frame.',
      fr: 'Ajoute un fondu d’entrée de 1 s sur la musique et un fondu de sortie exponentiel de 3 s qui finit pile sur la dernière image.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Do not let the music stop so suddenly.',
        fr: 'Que la musique ne s’arrête pas d’un coup.',
      },
      precise: {
        en: 'Add a 1s fade-in on the music and a 3s exponential fade-out ending exactly on the last frame.',
        fr: 'Ajoute un fondu d’entrée de 1 s sur la musique et un fondu de sortie exponentiel de 3 s qui finit pile sur la dernière image.',
      },
      outcome: {
        en: 'Start and end get a duration and a curve.',
        fr: 'Le début et la fin reçoivent une durée et une courbe.',
      },
    },
  },
  {
    id: 'soundscape',
    domain: 'audio',
    subCategory: { en: 'Ambience', fr: 'Ambiance' },
    term: 'Soundscape',
    localTerm: { fr: 'Paysage sonore' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A designed world of layered sounds that tells where and when you are, sometimes with no picture at all.',
      fr: 'Un univers composé de couches sonores qui raconte où et quand on se trouve, parfois sans aucune image.',
    },
    whyItMatters: {
      en: 'It asks for a composed scene with depth, more than one background loop.',
      fr: 'Ce mot demande une scène composée en profondeur, plus qu’une boucle de fond.',
    },
    symptoms: {
      en: ['immersive world with sound', 'meditation background', 'fantasy forest at night', 'game location audio', 'audio storytelling'],
      fr: ['univers sonore immersif', 'fond pour méditation', 'forêt fantastique la nuit', 'son d’un lieu de jeu', 'récit audio'],
    },
    vaguePrompt: { en: 'Make a forest sound.', fr: 'Fais un son de forêt.' },
    promptTemplate: {
      en: 'Build a 60s night forest soundscape in three layers: distant wind, nearby crickets panned wide, and a rare owl call every 15 to 20s, loopable.',
      fr: 'Compose un paysage sonore de forêt de nuit de 60 s en trois couches : vent lointain, grillons proches répartis en largeur, et un hibou toutes les 15 à 20 s, bouclable.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make a forest sound.', fr: 'Fais un son de forêt.' },
      precise: {
        en: 'Build a 60s night forest soundscape in three layers: distant wind, nearby crickets panned wide, and a rare owl call every 15 to 20s, loopable.',
        fr: 'Compose un paysage sonore de forêt de nuit de 60 s en trois couches : vent lointain, grillons proches répartis en largeur, et un hibou toutes les 15 à 20 s, bouclable.',
      },
      outcome: {
        en: 'Layers, distance and rhythm describe a place.',
        fr: 'Couches, distances et rythme décrivent un lieu.',
      },
    },
  },
]
