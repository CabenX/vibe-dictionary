import type { TermEntry } from '../../types/dictionary.ts'

export const AUDIO_EXTRA_1_TERMS: TermEntry[] = [
  {
    id: 'audio-ducking-curve',
    describedAs: {
      en: [
        'music covers narration', 'lower music when speaking', 'voice buried under soundtrack', 'fade background under speech',
        'music comes back too fast', 'can\'t hear talking over music', 'dip music gently', 'beat swallows my voice',
      ],
      fr: [
        'musique qui couvre la narration', 'baisser la musique quand je parle', 'voix noyée sous la musique', 'atténuer le fond pendant la parole',
        'musique qui remonte trop vite', 'musique plus forte que la voix', 'baisse douce de la musique', 'rythme qui mange ma voix',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Audio Ducking Curve',
    localTerm: { fr: 'Courbe de ducking' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'The shape of the volume dip applied to music while a voice speaks: how fast it drops, how low it goes and how it comes back.',
      fr: 'La forme de la baisse appliquée à la musique pendant que la voix parle : vitesse de descente, profondeur et remontée.',
    },
    whyItMatters: {
      en: 'It controls the feel of the dip, so the music does not jump down and pop back up between words.',
      fr: 'Ce mot règle le ressenti de la baisse, pour que la musique ne plonge pas d’un coup et ne remonte pas entre deux mots.',
    },
    symptoms: {
      en: ['music pumps between words', 'volume jumps under my voice', 'smooth the music dip', 'fade music when narrator talks'],
      fr: ['la musique pompe entre les mots', 'le volume saute sous ma voix', 'adoucir la baisse de la musique', 'fondre la musique quand la voix parle'],
    },
    vaguePrompt: {
      en: 'Make the music go down smoothly when I talk.',
      fr: 'Fais baisser la musique en douceur quand je parle.',
    },
    promptTemplate: {
      en: 'Draw a ducking curve on the music: -10 dB under speech, 150 ms down ramp starting before the first word, 500 ms recovery, no recovery for pauses under 1s.',
      fr: 'Dessine une courbe de ducking sur la musique : -10 dB sous la voix, descente en 150 ms avant le premier mot, remontée en 500 ms, pas de remontée pour les pauses de moins d’1 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the music go down smoothly when I talk.', fr: 'Fais baisser la musique en douceur quand je parle.' },
      precise: { en: 'Duck music -10 dB with a 150 ms anticipation ramp and 500 ms recovery, hold through pauses under 1s.', fr: 'Baisse la musique de 10 dB avec une rampe anticipée de 150 ms et une remontée de 500 ms, maintenue pendant les pauses de moins d’1 s.' },
      outcome: { en: 'The voice stays clear and the music moves without being noticed.', fr: 'La voix reste claire et la musique bouge sans qu’on le remarque.' },
    },
  },
  {
    id: 'parametric-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Parametric EQ',
    localTerm: { fr: 'Égaliseur paramétrique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An equalizer where you choose the exact frequency, the boost or cut amount and the width of the area affected.',
      fr: 'Un égaliseur où l’on choisit la fréquence exacte, la quantité de gain ou de coupe et la largeur de la zone touchée.',
    },
    whyItMatters: {
      en: 'It lets you give numbers (frequency, gain, Q) instead of asking for a better sound.',
      fr: 'Ce mot permet de donner des chiffres (fréquence, gain, facteur Q) au lieu de demander un meilleur son.',
    },
    symptoms: {
      en: ['voice sounds boxy', 'fix one annoying frequency', 'precise tone control', 'a bit more presence'],
      fr: ['voix qui sonne boîte', 'corriger une fréquence gênante', 'réglage précis du timbre', 'un peu plus de présence'],
    },
    vaguePrompt: {
      en: 'Make my voice sound better.',
      fr: 'Améliore le son de ma voix.',
    },
    promptTemplate: {
      en: 'Use a parametric EQ on the voice: high-pass at 80 Hz, -3 dB at 400 Hz (Q 1.4), +2 dB at 3.5 kHz (Q 1).',
      fr: 'Applique un égaliseur paramétrique à la voix : passe-haut à 80 Hz, -3 dB à 400 Hz (Q 1,4), +2 dB à 3,5 kHz (Q 1).',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 1000, freqAfter: 1000, gainDb: 12, noteHz: 500 },
  },
  {
    id: 'shelf-filter',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Shelf Filter',
    localTerm: { fr: 'Filtre en plateau' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'An EQ curve that raises or lowers everything above or below a chosen frequency by the same amount.',
      fr: 'Une courbe d’égalisation qui monte ou baisse d’un même niveau tout ce qui est au-dessus ou en dessous d’une fréquence choisie.',
    },
    whyItMatters: {
      en: 'It changes brightness or warmth gently without cutting anything off.',
      fr: 'Ce mot change la brillance ou la chaleur en douceur, sans rien supprimer.',
    },
    symptoms: {
      en: ['sound a bit dull', 'too much bass overall', 'add brightness gently', 'tone down all the highs'],
      fr: ['son un peu terne', 'trop de graves en général', 'ajouter de la brillance en douceur', 'calmer tous les aigus'],
    },
    vaguePrompt: {
      en: 'Make it a bit brighter.',
      fr: 'Rends le son un peu plus brillant.',
    },
    promptTemplate: {
      en: 'Add a high shelf of +3 dB from 8 kHz on the master, and a low shelf of -2 dB below 120 Hz.',
      fr: 'Ajoute un plateau aigu de +3 dB à partir de 8 kHz sur le master, et un plateau grave de -2 dB sous 120 Hz.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it a bit brighter.', fr: 'Rends le son un peu plus brillant.' },
      precise: { en: 'High shelf +3 dB from 8 kHz, low shelf -2 dB below 120 Hz, nothing fully cut.', fr: 'Plateau aigu +3 dB dès 8 kHz, plateau grave -2 dB sous 120 Hz, rien n’est supprimé.' },
      outcome: { en: 'The mix gains air and loses some weight while staying natural.', fr: 'Le mix gagne de l’air et s’allège en restant naturel.' },
    },
  },
  {
    id: 'notch-filter',
    domain: 'audio',
    subCategory: { en: 'Filtering', fr: 'Filtrage' },
    term: 'Notch Filter',
    localTerm: { fr: 'Filtre coupe-bande' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'A very narrow cut that removes one precise frequency, such as a mains hum or a whistle.',
      fr: 'Une coupe très étroite qui retire une fréquence précise, comme un ronflement secteur ou un sifflement.',
    },
    whyItMatters: {
      en: 'It removes one noise without dulling the rest of the recording.',
      fr: 'Ce mot retire un bruit précis sans éteindre le reste de l’enregistrement.',
    },
    symptoms: {
      en: ['constant buzzing noise', 'electrical hum on the mic', 'high whistle in the recording', 'one tone I want gone'],
      fr: ['bourdonnement constant', 'ronflement électrique dans le micro', 'sifflement aigu dans la prise', 'une note que je veux faire disparaître'],
    },
    vaguePrompt: {
      en: 'Remove that buzzing noise.',
      fr: 'Enlève ce bruit de bourdonnement.',
    },
    promptTemplate: {
      en: 'Apply narrow notch filters (Q 30) at 50 Hz and its harmonics 100 and 150 Hz to remove the mains hum.',
      fr: 'Applique des filtres coupe-bande étroits (Q 30) à 50 Hz et ses harmoniques 100 et 150 Hz pour retirer le ronflement secteur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove that buzzing noise.', fr: 'Enlève ce bruit de bourdonnement.' },
      precise: { en: 'Notch at 50, 100 and 150 Hz, Q 30, leave everything else untouched.', fr: 'Coupe-bande à 50, 100 et 150 Hz, Q 30, sans toucher au reste.' },
      outcome: { en: 'The hum disappears and the voice keeps its body.', fr: 'Le ronflement disparaît et la voix garde son corps.' },
    },
  },
  {
    id: 'band-pass-filter',
    domain: 'audio',
    subCategory: { en: 'Filtering', fr: 'Filtrage' },
    term: 'Band-Pass Filter',
    localTerm: { fr: 'Filtre passe-bande' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Keeps only a range of frequencies and removes both the lows and the highs around it.',
      fr: 'Ne garde qu’une plage de fréquences et retire les graves comme les aigus autour.',
    },
    whyItMatters: {
      en: 'It creates the small speaker, radio or walkie-talkie color with one instruction.',
      fr: 'Ce mot crée la couleur petit haut-parleur, radio ou talkie-walkie en une seule consigne.',
    },
    symptoms: {
      en: ['walkie talkie voice', 'sound from a tiny speaker', 'old radio effect', 'keep only the middle'],
      fr: ['voix de talkie-walkie', 'son de petit haut-parleur', 'effet vieille radio', 'ne garder que les médiums'],
    },
    vaguePrompt: {
      en: 'Make it sound like a walkie-talkie.',
      fr: 'Fais sonner ça comme un talkie-walkie.',
    },
    promptTemplate: {
      en: 'Band-pass the voice between 500 Hz and 3 kHz, add light saturation and a short squelch click at start and end.',
      fr: 'Passe la voix dans un passe-bande de 500 Hz à 3 kHz, ajoute une légère saturation et un clic de squelch au début et à la fin.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'bandpass', freqBefore: 200, freqAfter: 1500, noteHz: 440 },
  },
  {
    id: 'telephone-effect',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Telephone Effect',
    localTerm: { fr: 'Effet téléphone' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A voice reduced to the narrow range of a phone line, about 300 Hz to 3.4 kHz, so it reads as a call.',
      fr: 'Une voix réduite à la bande étroite d’une ligne téléphonique, environ 300 Hz à 3,4 kHz, pour faire comprendre qu’il s’agit d’un appel.',
    },
    whyItMatters: {
      en: 'It tells the viewer who is on the other end of the line without any on-screen explanation.',
      fr: 'Ce mot fait comprendre qui est au bout du fil sans aucune explication à l’écran.',
    },
    symptoms: {
      en: ['character talks on the phone', 'voice from a call', 'lo-fi phone quote', 'interview by phone'],
      fr: ['un personnage parle au téléphone', 'voix d’un appel', 'citation façon téléphone', 'interview par téléphone'],
    },
    vaguePrompt: {
      en: 'Make it sound like a phone call.',
      fr: 'Fais comme un appel téléphonique.',
    },
    promptTemplate: {
      en: 'Telephone effect on the caller: band-limit 300 Hz to 3.4 kHz, mild compression and distortion, mono, no reverb.',
      fr: 'Effet téléphone sur l’interlocuteur : bande limitée de 300 Hz à 3,4 kHz, compression et distorsion légères, mono, sans réverbération.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'highpass', freqBefore: 60, freqAfter: 900, noteHz: 300 },
  },
  {
    id: 'radio-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Radio Compression',
    localTerm: { fr: 'Compression radio' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Heavy, fast compression that makes a voice dense, loud and always at the same level, like a broadcast host.',
      fr: 'Une compression forte et rapide qui rend la voix dense, puissante et toujours au même niveau, comme à l’antenne.',
    },
    whyItMatters: {
      en: 'It asks for a punchy announcer voice, not just a louder file.',
      fr: 'Ce mot demande une voix d’animateur percutante, et pas seulement un fichier plus fort.',
    },
    symptoms: {
      en: ['radio host voice', 'voice level goes up and down', 'punchy narration', 'sounds weak and distant'],
      fr: ['voix d’animateur radio', 'niveau de voix qui fluctue', 'narration percutante', 'voix faible et lointaine'],
    },
    vaguePrompt: {
      en: 'Make my voice sound like radio.',
      fr: 'Donne à ma voix un son radio.',
    },
    promptTemplate: {
      en: 'Radio-style compression on the voice: ratio 6:1, attack 3 ms, release 80 ms, about 8 dB of gain reduction, then a limiter at -1 dB.',
      fr: 'Compression façon radio sur la voix : ratio 6:1, attaque 3 ms, relâchement 80 ms, environ 8 dB de réduction, puis limiteur à -1 dB.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my voice sound like radio.', fr: 'Donne à ma voix un son radio.' },
      precise: { en: 'Ratio 6:1, fast attack and release, 8 dB reduction, make-up gain and limiter.', fr: 'Ratio 6:1, attaque et relâchement rapides, 8 dB de réduction, gain de compensation et limiteur.' },
      outcome: { en: 'Every word lands at the same level, close and confident.', fr: 'Chaque mot arrive au même niveau, proche et assuré.' },
    },
  },
  {
    id: 'multiband-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Multiband Compression',
    localTerm: { fr: 'Compression multibande' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Compression applied separately to lows, mids and highs, so one range can be tamed without squashing the others.',
      fr: 'Une compression appliquée séparément aux graves, médiums et aigus, pour calmer une plage sans écraser les autres.',
    },
    whyItMatters: {
      en: 'It solves problems that only appear in one part of the spectrum.',
      fr: 'Ce mot règle les défauts qui n’apparaissent que dans une partie du spectre.',
    },
    symptoms: {
      en: ['bass booms on some notes', 'harsh only when loud', 'mix collapses on kicks', 'tame one range only'],
      fr: ['les graves résonnent sur certaines notes', 'agressif seulement quand c’est fort', 'le mix s’écrase sur les grosses caisses', 'calmer une seule plage'],
    },
    vaguePrompt: {
      en: 'Fix the mix when the bass gets too loud.',
      fr: 'Corrige le mix quand la basse devient trop forte.',
    },
    promptTemplate: {
      en: 'Use multiband compression: compress only below 150 Hz at 3:1 with 30 ms attack, leave mids and highs untouched.',
      fr: 'Utilise une compression multibande : comprime seulement sous 150 Hz à 3:1 avec 30 ms d’attaque, sans toucher aux médiums ni aux aigus.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Fix the mix when the bass gets too loud.', fr: 'Corrige le mix quand la basse devient trop forte.' },
      precise: { en: 'Three bands, compression active only below 150 Hz at 3:1.', fr: 'Trois bandes, compression active uniquement sous 150 Hz à 3:1.' },
      outcome: { en: 'The bass stays steady while the voice keeps its life.', fr: 'La basse reste stable et la voix garde sa vie.' },
    },
  },
  {
    id: 'upward-compression',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Upward Compression',
    localTerm: { fr: 'Compression ascendante' },
    partOfSpeech: 'tech.',
    shortDef: {
      en: 'Compression that raises the quiet parts instead of lowering the loud ones, revealing detail.',
      fr: 'Une compression qui remonte les passages faibles au lieu de baisser les forts, ce qui révèle les détails.',
    },
    whyItMatters: {
      en: 'It brings up whispers and texture without crushing the peaks.',
      fr: 'Ce mot fait ressortir les chuchotements et la texture sans écraser les pics.',
    },
    symptoms: {
      en: ['quiet parts disappear', 'keep the punch but raise details', 'whispers too low', 'lifeless after heavy compression'],
      fr: ['les passages doux disparaissent', 'garder le punch et remonter les détails', 'chuchotements trop bas', 'son sans vie après forte compression'],
    },
    vaguePrompt: {
      en: 'I cannot hear the quiet parts.',
      fr: 'On n’entend pas les passages faibles.',
    },
    promptTemplate: {
      en: 'Apply upward compression below -30 dB with a 2:1 ratio to lift quiet words and details, leaving peaks untouched.',
      fr: 'Applique une compression ascendante sous -30 dB avec un ratio de 2:1 pour remonter les mots faibles, sans toucher aux pics.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I cannot hear the quiet parts.', fr: 'On n’entend pas les passages faibles.' },
      precise: { en: 'Lift signal below -30 dB at 2:1, peaks unchanged, watch the noise floor.', fr: 'Remonter le signal sous -30 dB à 2:1, pics inchangés, en surveillant le bruit de fond.' },
      outcome: { en: 'Soft words become audible and hits keep their punch.', fr: 'Les mots doux deviennent audibles et les attaques gardent leur punch.' },
    },
  },
  {
    id: 'expander-dynamics',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique sonore' },
    term: 'Expander',
    localTerm: { fr: 'Expanseur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The opposite of a compressor: it makes quiet sounds even quieter, increasing contrast and lowering background noise.',
      fr: 'L’inverse d’un compresseur : il rend les sons faibles encore plus faibles, augmente le contraste et réduit le bruit de fond.',
    },
    whyItMatters: {
      en: 'It reduces noise between words more gently than a gate that cuts everything.',
      fr: 'Ce mot réduit le bruit entre les mots plus en douceur qu’un noise gate qui coupe tout.',
    },
    symptoms: {
      en: ['background noise between sentences', 'gate sounds choppy', 'room noise in pauses', 'more dynamic contrast'],
      fr: ['bruit de fond entre les phrases', 'le gate hache le son', 'bruit de pièce dans les silences', 'plus de contraste dynamique'],
    },
    vaguePrompt: {
      en: 'Lower the noise when I am not talking.',
      fr: 'Baisse le bruit quand je ne parle pas.',
    },
    promptTemplate: {
      en: 'Add a downward expander with a -45 dB threshold, 2:1 ratio, 5 ms attack and 200 ms release to soften room noise in pauses.',
      fr: 'Ajoute un expanseur avec un seuil à -45 dB, un ratio de 2:1, 5 ms d’attaque et 200 ms de relâchement pour atténuer le bruit de pièce dans les silences.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Lower the noise when I am not talking.', fr: 'Baisse le bruit quand je ne parle pas.' },
      precise: { en: 'Downward expansion 2:1 below -45 dB, smooth 200 ms release.', fr: 'Expansion 2:1 sous -45 dB avec relâchement doux de 200 ms.' },
      outcome: { en: 'Pauses get quieter without sounding cut off.', fr: 'Les silences deviennent plus calmes sans paraître coupés.' },
    },
  },
  {
    id: 'de-reverb',
    describedAs: {
      en: [
        'voice sounds like a bathroom', 'remove room echo', 'hollow recording', 'dry up dialogue',
        'sounds recorded in a cave', 'too much room in my mic', 'reduce reflections after recording', 'speech echoes in empty room',
      ],
      fr: [
        'voix de salle de bain', 'enlever l’écho de la pièce', 'prise qui sonne creux', 'assécher le dialogue',
        'on dirait une grotte', 'micro qui capte trop la pièce', 'réduire les résonances après enregistrement', 'voix qui résonne dans une pièce vide',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'De-Reverb',
    localTerm: { fr: 'Suppression de réverbération' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Processing that reduces the echo of a room that was recorded along with the voice.',
      fr: 'Un traitement qui réduit l’écho de la pièce enregistré en même temps que la voix.',
    },
    whyItMatters: {
      en: 'It names the real problem of a bathroom-sounding take, which noise removal alone does not fix.',
      fr: 'Ce mot nomme le vrai problème d’une prise qui sonne salle de bain, que la réduction de bruit seule ne corrige pas.',
    },
    symptoms: {
      en: ['sounds like a bathroom', 'room echo on my voice', 'recorded in an empty room', 'voice sounds far away'],
      fr: ['on dirait une salle de bain', 'écho de la pièce sur ma voix', 'enregistré dans une pièce vide', 'la voix semble loin'],
    },
    vaguePrompt: {
      en: 'Remove the echo from my recording.',
      fr: 'Enlève l’écho de mon enregistrement.',
    },
    promptTemplate: {
      en: 'De-reverb the voice at moderate strength (about 50 percent) to reduce room reflections without metallic artifacts.',
      fr: 'Retire la réverbération de la voix avec une force modérée (environ 50 pour cent) pour réduire les réflexions sans artefacts métalliques.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove the echo from my recording.', fr: 'Enlève l’écho de mon enregistrement.' },
      precise: { en: 'De-reverb at 50 percent, check for watery artifacts, then light EQ.', fr: 'Dé-réverbération à 50 pour cent, vérifier les artefacts aqueux, puis égalisation légère.' },
      outcome: { en: 'The voice sounds closer and drier, still natural.', fr: 'La voix paraît plus proche et plus sèche, toujours naturelle.' },
    },
  },
  {
    id: 'de-click-mouth-noise',
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'De-Click / Mouth Noise Removal',
    localTerm: { fr: 'Suppression des clics et bruits de bouche' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Repair that removes small clicks, lip smacks and saliva noises from a voice recording.',
      fr: 'Une réparation qui retire les petits clics, claquements de lèvres et bruits de salive d’une voix.',
    },
    whyItMatters: {
      en: 'It asks for targeted repair instead of cutting words by hand.',
      fr: 'Ce mot demande une réparation ciblée au lieu de couper des mots à la main.',
    },
    symptoms: {
      en: ['lip smacking sounds', 'tiny clicks between words', 'wet mouth noises', 'close mic sounds gross'],
      fr: ['claquements de lèvres', 'petits clics entre les mots', 'bruits de bouche humide', 'micro proche désagréable'],
    },
    vaguePrompt: {
      en: 'Clean the weird mouth sounds.',
      fr: 'Nettoie les bruits de bouche bizarres.',
    },
    promptTemplate: {
      en: 'Run de-click and mouth-noise removal on the voice at medium sensitivity, preserving consonants like T and K.',
      fr: 'Passe une suppression de clics et de bruits de bouche sur la voix à sensibilité moyenne, en préservant les consonnes comme T et K.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Clean the weird mouth sounds.', fr: 'Nettoie les bruits de bouche bizarres.' },
      precise: { en: 'Medium sensitivity, protect plosive consonants, compare before and after.', fr: 'Sensibilité moyenne, protéger les consonnes explosives, comparer avant et après.' },
      outcome: { en: 'Clicks vanish and words stay crisp.', fr: 'Les clics disparaissent et les mots restent nets.' },
    },
  },
  {
    id: 'breath-control',
    domain: 'audio',
    subCategory: { en: 'Voice cleanup', fr: 'Nettoyage de la voix' },
    term: 'Breath Control',
    localTerm: { fr: 'Contrôle des respirations' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Lowering the volume of breaths between phrases instead of deleting them.',
      fr: 'Baisser le volume des respirations entre les phrases au lieu de les supprimer.',
    },
    whyItMatters: {
      en: 'It keeps a voice human while removing the gasps that distract.',
      fr: 'Ce mot garde une voix humaine tout en retirant les inspirations qui distraient.',
    },
    symptoms: {
      en: ['loud breathing in narration', 'gasps before each sentence', 'breaths sound huge after compression', 'voice sounds robotic without breaths'],
      fr: ['respiration forte en narration', 'inspirations avant chaque phrase', 'souffles énormes après compression', 'voix robotique sans respirations'],
    },
    vaguePrompt: {
      en: 'Remove all the breathing.',
      fr: 'Supprime toutes les respirations.',
    },
    promptTemplate: {
      en: 'Reduce breaths by 10 dB instead of deleting them, with short fades, so the narration stays natural.',
      fr: 'Baisse les respirations de 10 dB au lieu de les supprimer, avec de courts fondus, pour garder une narration naturelle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove all the breathing.', fr: 'Supprime toutes les respirations.' },
      precise: { en: 'Detect breaths and attenuate them by 10 dB with 20 ms fades.', fr: 'Détecter les respirations et les atténuer de 10 dB avec des fondus de 20 ms.' },
      outcome: { en: 'The voice flows naturally without distracting gasps.', fr: 'La voix reste fluide et naturelle, sans inspirations gênantes.' },
    },
  },
  {
    id: 'peak-vs-loudness-normalization',
    describedAs: {
      en: [
        'same peaks different volumes', 'balance several clips', 'match perceived volume', 'sound still weak after normalizing',
        'even levels across files', 'one clip louder than another', 'volume changes between videos', 'match sound by ear',
      ],
      fr: [
        'mêmes pics volumes différents', 'équilibrer plusieurs extraits', 'égaliser le volume perçu', 'son encore faible après normalisation',
        'même niveau entre fichiers', 'un extrait plus fort que l’autre', 'volume différent entre vidéos', 'caler le son à l’oreille',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'Normalization (Peak vs LUFS)',
    localTerm: { fr: 'Normalisation (crête ou LUFS)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Automatically adjusting a file level, either so its highest peak hits a target or so its perceived loudness (LUFS) does.',
      fr: 'Ajuster automatiquement le niveau d’un fichier, soit pour que sa crête atteigne une cible, soit pour que son volume perçu (LUFS) le fasse.',
    },
    whyItMatters: {
      en: 'It avoids videos that reach the same peak but still sound far louder or quieter than each other.',
      fr: 'Ce mot évite des vidéos avec les mêmes crêtes mais des volumes perçus très différents.',
    },
    symptoms: {
      en: ['clips have different volumes', 'my video is quieter than others', 'normalize did nothing', 'level all the episodes'],
      fr: ['des clips à des volumes différents', 'ma vidéo est plus faible que les autres', 'la normalisation n’a rien changé', 'égaliser tous les épisodes'],
    },
    vaguePrompt: {
      en: 'Make all my audio the same volume.',
      fr: 'Mets tous mes audios au même volume.',
    },
    promptTemplate: {
      en: 'Loudness-normalize every clip to -14 LUFS integrated with a -1 dBTP ceiling, not peak normalization.',
      fr: 'Normalise chaque clip en volume perçu à -14 LUFS intégrés avec un plafond à -1 dBTP, et non en crête.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make all my audio the same volume.', fr: 'Mets tous mes audios au même volume.' },
      precise: { en: 'Measure integrated loudness, target -14 LUFS, limit true peak to -1 dBTP.', fr: 'Mesurer le volume intégré, viser -14 LUFS, limiter la crête vraie à -1 dBTP.' },
      outcome: { en: 'All clips feel equally loud.', fr: 'Tous les clips paraissent aussi forts les uns que les autres.' },
    },
  },
  {
    id: 'true-peak-dbtp',
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'True Peak (-1 dBTP)',
    localTerm: { fr: 'Crête vraie (-1 dBTP)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The real highest level of a signal once rebuilt as sound, which can exceed what the sample meter shows.',
      fr: 'Le niveau maximal réel du signal une fois reconstitué en son, qui peut dépasser ce qu’affiche le mètre numérique.',
    },
    whyItMatters: {
      en: 'It prevents distortion after platforms re-encode your file.',
      fr: 'Ce mot évite la distorsion après le réencodage par les plateformes.',
    },
    symptoms: {
      en: ['crackles after upload', 'clean in editor but distorted online', 'meter shows no clipping', 'delivery spec asks dBTP'],
      fr: ['grésillements après mise en ligne', 'propre au montage mais saturé en ligne', 'le mètre ne montre aucune saturation', 'un cahier des charges demande des dBTP'],
    },
    vaguePrompt: {
      en: 'Stop the audio from distorting on YouTube.',
      fr: 'Empêche le son de saturer sur YouTube.',
    },
    promptTemplate: {
      en: 'Set a true-peak limiter with a -1 dBTP ceiling on the master and verify it with a true-peak meter.',
      fr: 'Place un limiteur en crête vraie avec un plafond à -1 dBTP sur le master et vérifie avec un mètre true peak.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop the audio from distorting on YouTube.', fr: 'Empêche le son de saturer sur YouTube.' },
      precise: { en: 'Oversampled limiter, ceiling -1 dBTP, re-measure the exported file.', fr: 'Limiteur suréchantillonné, plafond -1 dBTP, nouvelle mesure du fichier exporté.' },
      outcome: { en: 'No hidden overs after encoding.', fr: 'Aucune saturation cachée après encodage.' },
    },
  },
  {
    id: 'dynamic-range-dr',
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'Dynamic Range (DR)',
    localTerm: { fr: 'Plage dynamique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The gap between the quietest and loudest parts of a sound. A large gap feels alive, a small one feels dense.',
      fr: 'L’écart entre les passages les plus faibles et les plus forts. Un grand écart paraît vivant, un petit paraît dense.',
    },
    whyItMatters: {
      en: 'It lets you ask for contrast or for consistency depending on where people listen.',
      fr: 'Ce mot permet de demander du contraste ou de la régularité selon le lieu d’écoute.',
    },
    symptoms: {
      en: ['music sounds flat and squashed', 'too quiet then too loud', 'phone listeners miss words', 'no impact on big moments'],
      fr: ['musique plate et écrasée', 'trop faible puis trop fort', 'sur téléphone on rate des mots', 'aucun impact sur les grands moments'],
    },
    vaguePrompt: {
      en: 'Make the sound less flat.',
      fr: 'Rends le son moins plat.',
    },
    promptTemplate: {
      en: 'Preserve a wide dynamic range on the music: lighten master compression so the chorus is clearly louder than the verse.',
      fr: 'Préserve une large plage dynamique sur la musique : allège la compression du master pour que le refrain soit nettement plus fort que le couplet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the sound less flat.', fr: 'Rends le son moins plat.' },
      precise: { en: 'Reduce bus compression, keep at least 8 dB between peaks and average level.', fr: 'Réduire la compression générale, garder au moins 8 dB entre les crêtes et le niveau moyen.' },
      outcome: { en: 'Big moments hit harder because quiet ones breathe.', fr: 'Les grands moments frappent plus fort parce que les calmes respirent.' },
    },
  },
  {
    id: 'crest-factor',
    domain: 'audio',
    subCategory: { en: 'Mastering', fr: 'Finalisation (mastering)' },
    term: 'Crest Factor',
    localTerm: { fr: 'Facteur de crête' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The difference between the peak level and the average level of a sound, a quick measure of how punchy it is.',
      fr: 'La différence entre le niveau de crête et le niveau moyen d’un son, une mesure rapide de son punch.',
    },
    whyItMatters: {
      en: 'It gives a number to check that a master has not been crushed.',
      fr: 'Ce mot donne un chiffre pour vérifier qu’un master n’a pas été écrasé.',
    },
    symptoms: {
      en: ['drums lost their punch', 'waveform looks like a brick', 'compare two masters', 'over limited track'],
      fr: ['la batterie a perdu son punch', 'forme d’onde en brique', 'comparer deux masters', 'morceau trop limité'],
    },
    vaguePrompt: {
      en: 'The drums feel weak after mastering.',
      fr: 'La batterie paraît faible après le mastering.',
    },
    promptTemplate: {
      en: 'Measure the crest factor before and after mastering and keep it above 9 dB so transients still punch.',
      fr: 'Mesure le facteur de crête avant et après mastering et garde-le au-dessus de 9 dB pour que les attaques restent percutantes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The drums feel weak after mastering.', fr: 'La batterie paraît faible après le mastering.' },
      precise: { en: 'Compare peak minus RMS, back off the limiter if it drops under 9 dB.', fr: 'Comparer crête moins RMS, relâcher le limiteur si l’écart passe sous 9 dB.' },
      outcome: { en: 'The drums punch again at the same perceived level.', fr: 'La batterie frappe de nouveau à volume perçu égal.' },
    },
  },
  {
    id: 'mid-side-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Mid-Side EQ',
    localTerm: { fr: 'Égalisation mid-side' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Equalizing the center of a stereo mix and its sides separately.',
      fr: 'Égaliser séparément le centre d’un mix stéréo et ses côtés.',
    },
    whyItMatters: {
      en: 'It clears space for a centered voice without thinning the wide instruments.',
      fr: 'Ce mot libère de la place pour la voix au centre sans amaigrir les instruments larges.',
    },
    symptoms: {
      en: ['voice fights the music in the center', 'bass feels wide and weak', 'widen only the highs', 'muddy middle'],
      fr: ['la voix se bat avec la musique au centre', 'des graves larges et mous', 'élargir seulement les aigus', 'centre boueux'],
    },
    vaguePrompt: {
      en: 'Make room for the voice in the music.',
      fr: 'Fais de la place à la voix dans la musique.',
    },
    promptTemplate: {
      en: 'Mid-side EQ on the music: cut 3 dB around 2.5 kHz in the mid only, boost 2 dB above 8 kHz on the sides, high-pass the sides at 150 Hz.',
      fr: 'Égalisation mid-side sur la musique : -3 dB vers 2,5 kHz au centre seulement, +2 dB au-dessus de 8 kHz sur les côtés, passe-haut à 150 Hz sur les côtés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make room for the voice in the music.', fr: 'Fais de la place à la voix dans la musique.' },
      precise: { en: 'Cut the mid around 2.5 kHz, brighten the sides, keep bass in mono.', fr: 'Creuser le centre vers 2,5 kHz, éclaircir les côtés, garder les graves en mono.' },
      outcome: { en: 'The voice sits in the middle and the music stays wide.', fr: 'La voix prend sa place au centre et la musique reste large.' },
    },
  },
  {
    id: 'phase-cancellation',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Phase Cancellation',
    localTerm: { fr: 'Annulation de phase' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'When two similar signals arrive offset or inverted, they partly erase each other and the sound turns thin.',
      fr: 'Quand deux signaux proches arrivent décalés ou inversés, ils s’effacent en partie et le son devient maigre.',
    },
    whyItMatters: {
      en: 'It explains why adding a second mic or layer can make a sound weaker.',
      fr: 'Ce mot explique pourquoi ajouter un second micro ou une couche peut affaiblir un son.',
    },
    symptoms: {
      en: ['sound gets thinner when layered', 'bass disappears on phone speaker', 'two mics sound hollow', 'voice vanishes in mono'],
      fr: ['le son maigrit quand on superpose', 'les graves disparaissent sur téléphone', 'deux micros sonnent creux', 'la voix disparaît en mono'],
    },
    vaguePrompt: {
      en: 'Why does my sound get weaker with two tracks?',
      fr: 'Pourquoi mon son s’affaiblit avec deux pistes ?',
    },
    promptTemplate: {
      en: 'Check phase between the two tracks in mono, align their waveforms or invert polarity on one, and keep the fuller result.',
      fr: 'Vérifie la phase entre les deux pistes en mono, aligne les formes d’onde ou inverse la polarité de l’une, puis garde le résultat le plus plein.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Why does my sound get weaker with two tracks?', fr: 'Pourquoi mon son s’affaiblit avec deux pistes ?' },
      precise: { en: 'Sum to mono, nudge or polarity-flip one track until the low end returns.', fr: 'Sommer en mono, décaler ou inverser une piste jusqu’au retour des graves.' },
      outcome: { en: 'The body of the sound comes back.', fr: 'Le son retrouve son corps.' },
    },
  },
  {
    id: 'haas-effect',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Haas Effect',
    localTerm: { fr: 'Effet Haas' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Delaying one side by a few tens of milliseconds so the ear hears a wider sound, not an echo.',
      fr: 'Retarder un côté de quelques dizaines de millisecondes pour que l’oreille perçoive un son plus large, sans écho distinct.',
    },
    whyItMatters: {
      en: 'It widens a mono sound with one precise setting, to check in mono afterwards.',
      fr: 'Ce mot élargit un son mono avec un réglage précis, à vérifier ensuite en mono.',
    },
    symptoms: {
      en: ['mono sound feels narrow', 'make the pad wider', 'stereo width without reverb', 'sound stuck in the middle'],
      fr: ['son mono trop étroit', 'élargir la nappe', 'largeur stéréo sans réverbération', 'son coincé au centre'],
    },
    vaguePrompt: {
      en: 'Make this sound wider.',
      fr: 'Élargis ce son.',
    },
    promptTemplate: {
      en: 'Apply a Haas delay of 15 ms to the right channel only, then check mono compatibility.',
      fr: 'Applique un retard Haas de 15 ms sur le canal droit seulement, puis vérifie la compatibilité mono.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this sound wider.', fr: 'Élargis ce son.' },
      precise: { en: 'Delay one channel by 15 ms, keep it under 30 ms, verify in mono.', fr: 'Retarder un canal de 15 ms, rester sous 30 ms, vérifier en mono.' },
      outcome: { en: 'The sound opens up in headphones without an audible echo.', fr: 'Le son s’ouvre au casque sans écho audible.' },
    },
  },
  {
    id: 'convolution-reverb',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Convolution Reverb',
    localTerm: { fr: 'Réverbération à convolution' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A reverb built from a recording of a real space, so a sound seems to be inside that exact place.',
      fr: 'Une réverbération construite à partir d’un enregistrement d’un lieu réel, pour que le son semble s’y trouver.',
    },
    whyItMatters: {
      en: 'It asks for a believable place, such as a church or a car, rather than a generic echo.',
      fr: 'Ce mot demande un lieu crédible, église ou voiture, plutôt qu’un écho générique.',
    },
    symptoms: {
      en: ['voice should sound inside a cave', 'match the room of the scene', 'fake echo sounds cheap', 'realistic church ambience'],
      fr: ['la voix doit sonner dans une grotte', 'coller à la pièce de la scène', 'l’écho fait toc', 'ambiance d’église réaliste'],
    },
    vaguePrompt: {
      en: 'Make it sound like we are in a church.',
      fr: 'Fais comme si on était dans une église.',
    },
    promptTemplate: {
      en: 'Use a convolution reverb with a stone church impulse response, 2.8s tail, 20 percent wet, 30 ms pre-delay.',
      fr: 'Utilise une réverbération à convolution avec une réponse impulsionnelle d’église en pierre, queue de 2,8 s, 20 pour cent de signal traité, pré-délai de 30 ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it sound like we are in a church.', fr: 'Fais comme si on était dans une église.' },
      precise: { en: 'Stone church impulse response, 20 percent wet, 30 ms pre-delay.', fr: 'Réponse impulsionnelle d’église en pierre, 20 pour cent traité, pré-délai de 30 ms.' },
      outcome: { en: 'The listener places the voice in a real space.', fr: 'L’auditeur situe la voix dans un vrai lieu.' },
    },
  },
  {
    id: 'plate-reverb',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Plate Reverb',
    localTerm: { fr: 'Réverbération à plaque' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A bright, dense reverb modeled on a vibrating metal plate, classic on vocals and snares.',
      fr: 'Une réverbération brillante et dense inspirée d’une plaque de métal vibrante, classique sur les voix et la caisse claire.',
    },
    whyItMatters: {
      en: 'It gives shine and length without suggesting a specific room.',
      fr: 'Ce mot donne de l’éclat et de la longueur sans évoquer une pièce précise.',
    },
    symptoms: {
      en: ['vocal sounds too dry', 'studio polish on singing', 'shiny reverb tail', 'snare needs length'],
      fr: ['voix trop sèche', 'finition studio sur le chant', 'queue de réverb brillante', 'la caisse claire manque de longueur'],
    },
    vaguePrompt: {
      en: 'Make the singing sound professional.',
      fr: 'Rends le chant professionnel.',
    },
    promptTemplate: {
      en: 'Add a plate reverb on a send: 1.8s decay, 40 ms pre-delay, high-pass the return at 300 Hz.',
      fr: 'Ajoute une réverbération à plaque en départ auxiliaire : 1,8 s de décroissance, 40 ms de pré-délai, passe-haut à 300 Hz sur le retour.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the singing sound professional.', fr: 'Rends le chant professionnel.' },
      precise: { en: 'Plate on a send, 1.8s decay, filtered return.', fr: 'Plaque en auxiliaire, 1,8 s de décroissance, retour filtré.' },
      outcome: { en: 'The vocal shines and stays intelligible.', fr: 'La voix brille et reste intelligible.' },
    },
  },
  {
    id: 'spring-reverb',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Spring Reverb',
    localTerm: { fr: 'Réverbération à ressort' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A boingy, vintage reverb made by springs, typical of old guitar amps and surf or dub music.',
      fr: 'Une réverbération vintage et rebondissante produite par des ressorts, typique des vieux amplis, du surf et du dub.',
    },
    whyItMatters: {
      en: 'It points to a retro color that a normal room reverb does not give.',
      fr: 'Ce mot désigne une couleur rétro qu’une réverbération de pièce ne donne pas.',
    },
    symptoms: {
      en: ['surf guitar sound', 'vintage amp echo', 'boingy metallic tail', 'dub style snare'],
      fr: ['son de guitare surf', 'écho de vieil ampli', 'queue métallique rebondissante', 'caisse claire façon dub'],
    },
    vaguePrompt: {
      en: 'Give the guitar an old-school echo.',
      fr: 'Donne un écho à l’ancienne à la guitare.',
    },
    promptTemplate: {
      en: 'Add a spring reverb to the guitar, medium dwell, 25 percent mix, with its characteristic splash on hard notes.',
      fr: 'Ajoute une réverbération à ressort à la guitare, attaque moyenne, mix à 25 pour cent, avec son éclaboussure sur les notes fortes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the guitar an old-school echo.', fr: 'Donne un écho à l’ancienne à la guitare.' },
      precise: { en: 'Spring reverb at 25 percent, medium decay, bright splash.', fr: 'Réverbération à ressort à 25 pour cent, décroissance moyenne, éclat brillant.' },
      outcome: { en: 'The guitar sounds like a sixties surf record.', fr: 'La guitare sonne comme un disque surf des années 60.' },
    },
  },
  {
    id: 'shimmer-reverb',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Shimmer Reverb',
    localTerm: { fr: 'Réverbération scintillante' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A long reverb whose tail is shifted up an octave, creating a glowing, choir-like halo.',
      fr: 'Une longue réverbération dont la queue est transposée d’une octave vers le haut, créant un halo proche d’un chœur.',
    },
    whyItMatters: {
      en: 'It names the dreamy sound used in intros and emotional documentary moments.',
      fr: 'Ce mot nomme le son rêveur des intros et des moments émouvants de documentaire.',
    },
    symptoms: {
      en: ['dreamy heavenly pad', 'magical reveal sound', 'ethereal piano tail', 'angelic atmosphere'],
      fr: ['nappe céleste et rêveuse', 'son de révélation magique', 'queue de piano éthérée', 'atmosphère angélique'],
    },
    vaguePrompt: {
      en: 'Make the piano sound magical.',
      fr: 'Rends le piano magique.',
    },
    promptTemplate: {
      en: 'Shimmer reverb on the piano: 6s decay, +12 semitone pitch in the feedback, 35 percent wet, low cut at 400 Hz.',
      fr: 'Réverbération scintillante sur le piano : 6 s de décroissance, +12 demi-tons dans la boucle, 35 pour cent traité, coupe des graves à 400 Hz.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 440, detune: 1200 },
  },
  {
    id: 'slapback-vs-tape-delay',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Slapback vs Tape Delay',
    localTerm: { fr: 'Slapback ou délai à bande' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Slapback is one very short repeat (80 to 140 ms); tape delay is several warmer repeats that fade and wobble.',
      fr: 'Le slapback est une seule répétition très courte (80 à 140 ms) ; le délai à bande donne plusieurs répétitions plus chaudes qui s’éteignent en ondulant.',
    },
    whyItMatters: {
      en: 'It picks the right echo character instead of asking for some delay.',
      fr: 'Ce mot choisit le bon caractère d’écho au lieu de demander un peu de délai.',
    },
    symptoms: {
      en: ['rockabilly voice echo', 'one quick double', 'warm vintage repeats', 'delay sounds too digital'],
      fr: ['écho de voix rockabilly', 'un doublement rapide', 'répétitions chaudes et vintage', 'délai trop numérique'],
    },
    vaguePrompt: {
      en: 'Add a little echo on the voice.',
      fr: 'Ajoute un petit écho sur la voix.',
    },
    promptTemplate: {
      en: 'Add a slapback: a single repeat at 110 ms, -12 dB, no feedback. For the outro, switch to a tape delay with 3 darkening repeats.',
      fr: 'Ajoute un slapback : une seule répétition à 110 ms, -12 dB, sans réinjection. Pour la fin, passe à un délai à bande avec 3 répétitions de plus en plus sombres.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a little echo on the voice.', fr: 'Ajoute un petit écho sur la voix.' },
      precise: { en: 'One repeat at 110 ms for the verse, tape delay with 3 repeats for the outro.', fr: 'Une répétition à 110 ms sur le couplet, délai à bande à 3 répétitions à la fin.' },
      outcome: { en: 'Punchy doubling first, then a warm trail.', fr: 'Doublement percutant puis traîne chaleureuse.' },
    },
  },
  {
    id: 'ping-pong-delay',
    domain: 'audio',
    subCategory: { en: 'Space', fr: 'Espace sonore' },
    term: 'Ping-Pong Delay',
    localTerm: { fr: 'Délai ping-pong' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A delay whose repeats alternate between the left and right speakers.',
      fr: 'Un délai dont les répétitions alternent entre l’enceinte gauche et l’enceinte droite.',
    },
    whyItMatters: {
      en: 'It adds movement and width in time with the music.',
      fr: 'Ce mot ajoute du mouvement et de la largeur en rythme avec la musique.',
    },
    symptoms: {
      en: ['echo bouncing left and right', 'more movement in headphones', 'rhythmic vocal throws', 'wide echo on synth'],
      fr: ['écho qui rebondit de gauche à droite', 'plus de mouvement au casque', 'échos de voix rythmés', 'écho large sur le synthé'],
    },
    vaguePrompt: {
      en: 'Make the echo move around.',
      fr: 'Fais bouger l’écho.',
    },
    promptTemplate: {
      en: 'Ping-pong delay on the synth lead: dotted eighth synced to tempo, 4 repeats, alternating left and right, filtered highs.',
      fr: 'Délai ping-pong sur le synthé : croche pointée calée sur le tempo, 4 répétitions alternées gauche droite, aigus filtrés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the echo move around.', fr: 'Fais bouger l’écho.' },
      precise: { en: 'Tempo-synced dotted eighth, 4 alternating repeats.', fr: 'Croche pointée synchronisée, 4 répétitions alternées.' },
      outcome: { en: 'Echoes bounce across the stereo field in time.', fr: 'Les échos rebondissent dans l’espace stéréo en mesure.' },
    },
  },
  {
    id: 'bitcrusher',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Bitcrusher',
    localTerm: { fr: 'Réducteur de bits' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An effect that lowers digital resolution and sample rate for a gritty 8-bit or broken sound.',
      fr: 'Un effet qui réduit la résolution et la fréquence d’échantillonnage pour un son 8 bits ou abîmé.',
    },
    whyItMatters: {
      en: 'It gets a retro console or glitch color without searching for old sound banks.',
      fr: 'Ce mot obtient une couleur console rétro ou glitch sans chercher de vieilles banques de sons.',
    },
    symptoms: {
      en: ['retro video game sound', 'robot glitch voice', 'crunchy digital noise', '8 bit effect'],
      fr: ['son de jeu rétro', 'voix de robot qui glitche', 'grain numérique rugueux', 'effet 8 bits'],
    },
    vaguePrompt: {
      en: 'Make it sound like an old video game.',
      fr: 'Fais un son de vieux jeu vidéo.',
    },
    promptTemplate: {
      en: 'Bitcrush the jump sound to 8 bits and an 11 kHz sample rate, with 60 percent wet so it stays readable.',
      fr: 'Passe le son de saut au bitcrusher à 8 bits et 11 kHz d’échantillonnage, à 60 pour cent pour rester lisible.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 16000, freqAfter: 3500, noteHz: 880 },
  },
  {
    id: 'lofi-vinyl-crackle',
    domain: 'audio',
    subCategory: { en: 'Ambience', fr: 'Ambiance' },
    term: 'Lo-Fi Vinyl Crackle',
    localTerm: { fr: 'Craquements de vinyle lo-fi' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A light layer of record crackle and dust that gives audio a warm, nostalgic feel.',
      fr: 'Une légère couche de craquements et de poussière de disque qui donne au son une ambiance chaude et nostalgique.',
    },
    whyItMatters: {
      en: 'It sets a mood in one instruction, especially for study beats or memories.',
      fr: 'Ce mot installe une ambiance en une consigne, surtout pour les beats calmes et les souvenirs.',
    },
    symptoms: {
      en: ['nostalgic flashback sound', 'study beats vibe', 'too clean and digital', 'old record feeling'],
      fr: ['son de souvenir nostalgique', 'ambiance beats pour réviser', 'trop propre et numérique', 'sensation de vieux disque'],
    },
    vaguePrompt: {
      en: 'Make the music feel old and cozy.',
      fr: 'Rends la musique ancienne et douillette.',
    },
    promptTemplate: {
      en: 'Lo-fi hip hop, 75 BPM, soft piano, vinyl crackle at -28 dB, low-pass at 9 kHz, instrumental.',
      fr: 'Hip-hop lo-fi, 75 BPM, piano doux, craquements de vinyle à -28 dB, passe-bas à 9 kHz, instrumental.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 18000, freqAfter: 4000, noteHz: 330 },
  },
  {
    id: 'tape-wow-flutter',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Tape Wow & Flutter',
    localTerm: { fr: 'Pleurage et scintillement de bande' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Slow (wow) and fast (flutter) pitch wobbles caused by an imperfect tape machine.',
      fr: 'Des variations de hauteur lentes (pleurage) et rapides (scintillement) dues à un magnétophone imparfait.',
    },
    whyItMatters: {
      en: 'It sells an old recording, which crackle alone cannot do.',
      fr: 'Ce mot rend crédible un vieil enregistrement, ce que les craquements seuls ne font pas.',
    },
    symptoms: {
      en: ['warped cassette feeling', 'pitch wobbles like memory', 'old home video audio', 'dreamy unstable chords'],
      fr: ['impression de cassette voilée', 'hauteur qui ondule comme un souvenir', 'son de vieille vidéo de famille', 'accords instables et rêveurs'],
    },
    vaguePrompt: {
      en: 'Make it sound like an old tape.',
      fr: 'Fais comme une vieille cassette.',
    },
    promptTemplate: {
      en: 'Add tape wow at 0.8 Hz and flutter at 8 Hz, depth 12 cents, plus gentle saturation on the flashback music.',
      fr: 'Ajoute du pleurage à 0,8 Hz et du scintillement à 8 Hz, profondeur 12 cents, avec une saturation douce sur la musique du flashback.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 440, detune: 25 },
  },
  {
    id: 'sub-drop-impact',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Sub-Drop Impact',
    localTerm: { fr: 'Chute de sub à l’impact' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A very low tone that falls in pitch, felt in the chest, used to mark a big moment.',
      fr: 'Une note très grave qui descend en hauteur, ressentie dans la poitrine, pour marquer un grand moment.',
    },
    whyItMatters: {
      en: 'It adds weight to a reveal or a title without making it louder.',
      fr: 'Ce mot donne du poids à une révélation ou un titre sans monter le volume.',
    },
    symptoms: {
      en: ['title needs weight', 'cinematic low thud', 'reveal feels weak', 'deep falling boom'],
      fr: ['le titre manque de poids', 'coup grave cinématographique', 'la révélation est faible', 'boum profond qui descend'],
    },
    vaguePrompt: {
      en: 'Add a big deep sound on the title.',
      fr: 'Ajoute un gros son grave sur le titre.',
    },
    promptTemplate: {
      en: 'Sub-drop on the title reveal: sine falling from 80 Hz to 35 Hz over 1.5s, fast attack, with a light click layer for small speakers.',
      fr: 'Chute de sub sur le titre : sinusoïde de 80 à 35 Hz en 1,5 s, attaque rapide, avec une couche de clic pour les petites enceintes.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 160, freqAfter: 55 },
  },
  {
    id: 'braaam-horn-hit',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Braaam / Horn Hit',
    localTerm: { fr: 'Coup de cuivres « braaam »' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A huge distorted brass blast, the trademark sound of blockbuster trailers.',
      fr: 'Une énorme salve de cuivres saturés, signature sonore des bandes-annonces à grand spectacle.',
    },
    whyItMatters: {
      en: 'It gets the trailer-style threat in one word that sound generators understand.',
      fr: 'Ce mot obtient la menace façon bande-annonce, comprise par les générateurs de sons.',
    },
    symptoms: {
      en: ['trailer style horn', 'ominous giant blast', 'inception sound', 'dramatic warning hit'],
      fr: ['cuivres façon bande-annonce', 'salve géante et menaçante', 'son à la Inception', 'coup d’alerte dramatique'],
    },
    vaguePrompt: {
      en: 'I want that movie trailer sound.',
      fr: 'Je veux le son des bandes-annonces.',
    },
    promptTemplate: {
      en: 'Trailer braaam: low brass cluster in D, distorted, 2.5s swell and hard cut, layered with a sub hit.',
      fr: 'Braaam de bande-annonce : grappe de cuivres graves en ré, saturée, montée de 2,5 s puis coupure nette, doublée d’un coup de sub.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 73, detune: 15 },
  },
  {
    id: 'boom-hit-layering',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Boom / Hit Layering',
    localTerm: { fr: 'Superposition d’impacts' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Building one impact from several sounds: a low boom for weight, a mid crack for punch and a tail for space.',
      fr: 'Construire un impact avec plusieurs sons : un boum grave pour le poids, un claquement médium pour l’attaque et une traîne pour l’espace.',
    },
    whyItMatters: {
      en: 'It explains why a single downloaded sound feels thin and how to fix it.',
      fr: 'Ce mot explique pourquoi un son unique paraît maigre et comment l’épaissir.',
    },
    symptoms: {
      en: ['impact sounds thin', 'punch needs more body', 'game hit feels fake', 'cinematic collision'],
      fr: ['impact trop maigre', 'le coup de poing manque de corps', 'le choc du jeu fait faux', 'collision cinématographique'],
    },
    vaguePrompt: {
      en: 'Make the hit sound more powerful.',
      fr: 'Rends le coup plus puissant.',
    },
    promptTemplate: {
      en: 'Layer the hit: sub boom at 50 Hz, wood crack in the mids, debris tail, aligned on the same transient, then limit.',
      fr: 'Superpose l’impact : boum de sub à 50 Hz, craquement de bois dans les médiums, traîne de débris, alignés sur la même attaque, puis limite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the hit sound more powerful.', fr: 'Rends le coup plus puissant.' },
      precise: { en: 'Three layers aligned on the transient, each with its own frequency range.', fr: 'Trois couches alignées sur l’attaque, chacune dans sa plage de fréquences.' },
      outcome: { en: 'One big believable impact.', fr: 'Un seul impact massif et crédible.' },
    },
  },
  {
    id: 'ui-click-micro-sfx',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'UI Click / Micro-SFX',
    localTerm: { fr: 'Clic d’interface / micro-son' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A very short, discreet sound that confirms a tap, toggle or hover in an interface.',
      fr: 'Un son très court et discret qui confirme un appui, un interrupteur ou un survol dans une interface.',
    },
    whyItMatters: {
      en: 'It specifies length and softness so buttons do not sound annoying.',
      fr: 'Ce mot précise la durée et la douceur pour que les boutons ne deviennent pas agaçants.',
    },
    symptoms: {
      en: ['buttons feel dead', 'app needs tactile feedback', 'click sound too harsh', 'subtle tap in demo video'],
      fr: ['boutons sans vie', 'l’app a besoin d’un retour tactile', 'clic trop agressif', 'petit tap dans une vidéo démo'],
    },
    vaguePrompt: {
      en: 'Add sounds to my buttons.',
      fr: 'Ajoute des sons à mes boutons.',
    },
    promptTemplate: {
      en: 'Create a UI click under 60 ms, soft wooden tick around 2 kHz, -18 dB, with 3 slight pitch variations.',
      fr: 'Crée un clic d’interface de moins de 60 ms, petit tic de bois vers 2 kHz, -18 dB, avec 3 légères variantes de hauteur.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 500, freqAfter: 2000 },
  },
  {
    id: 'earcon-audio-cue',
    domain: 'audio',
    subCategory: { en: 'Sound effects', fr: 'Bruitages et effets' },
    term: 'Earcon / Audio Cue',
    localTerm: { fr: 'Earcon / signal sonore' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short musical signature that carries a meaning, such as success, error or new message.',
      fr: 'Une courte signature musicale porteuse d’un sens, comme réussite, erreur ou nouveau message.',
    },
    whyItMatters: {
      en: 'It asks for a coherent sound family instead of random effects.',
      fr: 'Ce mot demande une famille de sons cohérente plutôt que des effets au hasard.',
    },
    symptoms: {
      en: ['success and error sound alike', 'notification sound for my app', 'brand sound for actions', 'users miss the alert'],
      fr: ['réussite et erreur se ressemblent', 'son de notification pour mon app', 'signature sonore des actions', 'les utilisateurs ratent l’alerte'],
    },
    vaguePrompt: {
      en: 'Add a sound when it works.',
      fr: 'Ajoute un son quand ça marche.',
    },
    promptTemplate: {
      en: 'Design two earcons with the same marimba timbre: success rises a major third, error falls a minor second, each under 400 ms.',
      fr: 'Crée deux earcons au même timbre de marimba : la réussite monte d’une tierce majeure, l’erreur descend d’une seconde mineure, moins de 400 ms chacun.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 523, freqAfter: 659 },
  },
  {
    id: 'leitmotif',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Leitmotif',
    localTerm: { fr: 'Leitmotiv' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short musical idea tied to a character, place or theme that returns each time it appears.',
      fr: 'Une courte idée musicale liée à un personnage, un lieu ou un thème, qui revient à chaque apparition.',
    },
    whyItMatters: {
      en: 'It keeps a series or game coherent across many generated tracks.',
      fr: 'Ce mot garde une série ou un jeu cohérent d’un morceau généré à l’autre.',
    },
    symptoms: {
      en: ['recurring theme for my channel', 'villain needs a tune', 'episodes sound unrelated', 'memorable musical signature'],
      fr: ['thème récurrent pour ma chaîne', 'le méchant a besoin d’un air', 'des épisodes sans lien sonore', 'signature musicale mémorable'],
    },
    vaguePrompt: {
      en: 'Give my character their own music.',
      fr: 'Donne sa propre musique à mon personnage.',
    },
    promptTemplate: {
      en: 'Write a 4-note leitmotif in D minor on solo cello, then reuse it: slow on piano for sad scenes, brass for victory.',
      fr: 'Écris un leitmotiv de 4 notes en ré mineur au violoncelle seul, puis réutilise-le : lent au piano pour les scènes tristes, aux cuivres pour la victoire.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give my character their own music.', fr: 'Donne sa propre musique à mon personnage.' },
      precise: { en: 'One 4-note motif, three arrangements depending on the scene.', fr: 'Un motif de 4 notes, trois arrangements selon la scène.' },
      outcome: { en: 'The audience recognizes the character by ear.', fr: 'Le public reconnaît le personnage à l’oreille.' },
    },
  },
  {
    id: 'stinger-bumper',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Stinger / Bumper',
    localTerm: { fr: 'Virgule sonore / jingle court' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A musical phrase of a few seconds that punctuates a transition, a joke or a new section.',
      fr: 'Une phrase musicale de quelques secondes qui ponctue une transition, une blague ou une nouvelle partie.',
    },
    whyItMatters: {
      en: 'It gets a short piece with a clear ending, not a full song.',
      fr: 'Ce mot obtient un morceau court avec une vraie fin, pas une chanson entière.',
    },
    symptoms: {
      en: ['sound between chapters', 'short intro jingle', 'punctuate the punchline', 'recurring segment music'],
      fr: ['son entre les chapitres', 'petit jingle d’intro', 'ponctuer la chute', 'musique de rubrique'],
    },
    vaguePrompt: {
      en: 'I need a little music between sections.',
      fr: 'Il me faut une petite musique entre les parties.',
    },
    promptTemplate: {
      en: '3-second stinger, plucked synth and one snare hit, ending on a clean final chord, same key as the main theme.',
      fr: 'Virgule de 3 secondes, synthé pincé et un coup de caisse claire, avec un accord final net, dans la tonalité du thème principal.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I need a little music between sections.', fr: 'Il me faut une petite musique entre les parties.' },
      precise: { en: '3 seconds, clear ending, in the key of the channel theme.', fr: '3 secondes, fin nette, dans la tonalité du thème de la chaîne.' },
      outcome: { en: 'Sections are separated without breaking the flow.', fr: 'Les parties se séparent sans casser le rythme.' },
    },
  },
  {
    id: 'crossfade-loop',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Loop Seam / Crossfade Loop',
    localTerm: { fr: 'Raccord de boucle en fondu enchaîné' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Blending the end of a loop into its beginning so the repeat point cannot be heard.',
      fr: 'Fondre la fin d’une boucle dans son début pour que le point de répétition soit inaudible.',
    },
    whyItMatters: {
      en: 'It prevents the click or gap that gives away a looping track in a game or app.',
      fr: 'Ce mot évite le clic ou le trou qui trahit une boucle dans un jeu ou une app.',
    },
    symptoms: {
      en: ['click when music restarts', 'gap at the loop point', 'ambience repeats badly', 'seamless background music'],
      fr: ['clic quand la musique repart', 'trou au point de boucle', 'l’ambiance se répète mal', 'musique de fond sans coupure'],
    },
    vaguePrompt: {
      en: 'Make this loop without a cut.',
      fr: 'Fais boucler ça sans coupure.',
    },
    promptTemplate: {
      en: 'Make a seamless loop: cut on a bar line, crossfade 50 ms from the tail into the head, keep the reverb tail wrapped around.',
      fr: 'Crée une boucle sans couture : coupe sur une barre de mesure, fondu enchaîné de 50 ms de la fin vers le début, avec la queue de réverbération reportée au début.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this loop without a cut.', fr: 'Fais boucler ça sans coupure.' },
      precise: { en: 'Cut on the bar, 50 ms crossfade, wrap the reverb tail.', fr: 'Couper sur la mesure, fondu de 50 ms, replier la queue de réverbération.' },
      outcome: { en: 'The music repeats endlessly without a seam.', fr: 'La musique tourne sans fin sans raccord audible.' },
    },
  },
  {
    id: 'adaptive-music-layer',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Adaptive Music Layer',
    localTerm: { fr: 'Couche de musique adaptative' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Game music split into layers that fade in or out depending on what happens.',
      fr: 'Une musique de jeu découpée en couches qui apparaissent ou disparaissent selon l’action.',
    },
    whyItMatters: {
      en: 'It asks for separate synchronized tracks, not one fixed song.',
      fr: 'Ce mot demande des pistes séparées et synchronisées, pas une chanson figée.',
    },
    symptoms: {
      en: ['music should react to danger', 'combat feels musically flat', 'intensity follows the player', 'switching tracks is abrupt'],
      fr: ['la musique doit réagir au danger', 'le combat manque de tension sonore', 'l’intensité suit le joueur', 'le changement de piste est brutal'],
    },
    vaguePrompt: {
      en: 'Make the game music change in fights.',
      fr: 'Fais changer la musique pendant les combats.',
    },
    promptTemplate: {
      en: 'Export three synced 16-bar layers (pads, percussion, brass) and fade percussion and brass in over 1 bar when enemies appear.',
      fr: 'Exporte trois couches synchronisées de 16 mesures (nappes, percussions, cuivres) et fais entrer percussions et cuivres sur 1 mesure à l’arrivée des ennemis.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the game music change in fights.', fr: 'Fais changer la musique pendant les combats.' },
      precise: { en: 'Three synced layers controlled by a tension value.', fr: 'Trois couches synchronisées pilotées par une valeur de tension.' },
      outcome: { en: 'Music swells with danger without restarting.', fr: 'La musique monte avec le danger sans redémarrer.' },
    },
  },
  {
    id: 'vertical-remixing',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Vertical Remixing',
    localTerm: { fr: 'Remixage vertical' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An adaptive music method that keeps one timeline and changes which instrument stems are audible.',
      fr: 'Une méthode de musique adaptative qui garde une seule chronologie et change les pistes d’instruments audibles.',
    },
    whyItMatters: {
      en: 'It specifies that every stem must share tempo, key and length.',
      fr: 'Ce mot précise que toutes les pistes doivent partager tempo, tonalité et durée.',
    },
    symptoms: {
      en: ['add drums when the chase starts', 'mute melody during dialogue', 'same song different intensity', 'stems drift out of sync'],
      fr: ['ajouter la batterie quand la poursuite commence', 'couper la mélodie pendant les dialogues', 'même morceau, intensité variable', 'les pistes se désynchronisent'],
    },
    vaguePrompt: {
      en: 'Make the music more or less intense.',
      fr: 'Rends la musique plus ou moins intense.',
    },
    promptTemplate: {
      en: 'Start all stems together, control only their volume with 500 ms ramps: drums above 50 percent tension, melody off during dialogue.',
      fr: 'Lance toutes les pistes ensemble et pilote seulement leur volume avec des rampes de 500 ms : batterie au-delà de 50 pour cent de tension, mélodie coupée pendant les dialogues.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the music more or less intense.', fr: 'Rends la musique plus ou moins intense.' },
      precise: { en: 'Same timeline, stems muted or unmuted by game state.', fr: 'Même chronologie, pistes activées selon l’état du jeu.' },
      outcome: { en: 'Intensity changes instantly and stays in time.', fr: 'L’intensité change aussitôt sans perdre la mesure.' },
    },
  },
  {
    id: 'horizontal-resequencing',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Horizontal Resequencing',
    localTerm: { fr: 'Réagencement horizontal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An adaptive method that jumps between musical sections, such as explore and boss, at musical boundaries.',
      fr: 'Une méthode adaptative qui passe d’une section musicale à une autre, exploration puis boss, sur des frontières musicales.',
    },
    whyItMatters: {
      en: 'It asks for transitions on the next bar instead of an abrupt switch.',
      fr: 'Ce mot demande un passage à la mesure suivante plutôt qu’une coupure brutale.',
    },
    symptoms: {
      en: ['boss music starts mid beat', 'switch sections cleanly', 'level zones need different music', 'transition jingle between states'],
      fr: ['la musique du boss tombe à contretemps', 'changer de section proprement', 'chaque zone a sa musique', 'pont musical entre deux états'],
    },
    vaguePrompt: {
      en: 'Change the music when the boss arrives.',
      fr: 'Change la musique à l’arrivée du boss.',
    },
    promptTemplate: {
      en: 'Queue the boss section and switch on the next bar line, with a one-bar drum fill as the bridge.',
      fr: 'Mets la section boss en attente et bascule à la prochaine barre de mesure, avec un fill de batterie d’une mesure en pont.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Change the music when the boss arrives.', fr: 'Change la musique à l’arrivée du boss.' },
      precise: { en: 'Quantize the switch to the next bar, add a one-bar transition.', fr: 'Caler la bascule sur la mesure suivante, ajouter un pont d’une mesure.' },
      outcome: { en: 'The change sounds composed, not triggered.', fr: 'Le changement sonne composé, pas déclenché.' },
    },
  },
  {
    id: 'adsr-envelope',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'ADSR Envelope',
    localTerm: { fr: 'Enveloppe ADSR' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Four settings that shape a note over time: attack, decay, sustain and release.',
      fr: 'Quatre réglages qui façonnent une note dans le temps : attaque, déclin, maintien et relâchement.',
    },
    whyItMatters: {
      en: 'It turns a vague feeling like softer or snappier into four numbers.',
      fr: 'Ce mot traduit un ressenti comme plus doux ou plus sec en quatre chiffres.',
    },
    symptoms: {
      en: ['note starts too hard', 'sound stops too abruptly', 'make it plucky', 'slow swelling pad'],
      fr: ['la note attaque trop fort', 'le son s’arrête net', 'rendre le son pincé', 'nappe qui gonfle lentement'],
    },
    vaguePrompt: {
      en: 'Make the synth sound softer.',
      fr: 'Adoucis le son du synthé.',
    },
    promptTemplate: {
      en: 'Set the synth ADSR: attack 400 ms, decay 200 ms, sustain 70 percent, release 1.2s for a soft swelling pad.',
      fr: 'Règle l’ADSR du synthé : attaque 400 ms, déclin 200 ms, maintien 70 pour cent, relâchement 1,2 s pour une nappe douce qui gonfle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the synth sound softer.', fr: 'Adoucis le son du synthé.' },
      precise: { en: 'Attack 400 ms, decay 200 ms, sustain 70 percent, release 1.2s.', fr: 'Attaque 400 ms, déclin 200 ms, maintien 70 pour cent, relâchement 1,2 s.' },
      outcome: { en: 'Notes bloom and fade instead of clicking on and off.', fr: 'Les notes éclosent et s’éteignent au lieu de s’allumer d’un coup.' },
    },
  },
  {
    id: 'portamento-glide',
    domain: 'audio',
    subCategory: { en: 'Tone and color', fr: 'Couleur du son' },
    term: 'Portamento / Glide',
    localTerm: { fr: 'Portamento / glissé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A smooth slide in pitch from one note to the next instead of a jump.',
      fr: 'Un glissement continu de hauteur d’une note à la suivante au lieu d’un saut.',
    },
    whyItMatters: {
      en: 'It gets the sliding lead or 808 bass typical of many modern genres.',
      fr: 'Ce mot obtient le synthé ou la basse 808 glissante de nombreux styles actuels.',
    },
    symptoms: {
      en: ['sliding 808 bass', 'notes should glide', 'liquid synth lead', 'trap style slide'],
      fr: ['basse 808 qui glisse', 'les notes doivent couler', 'synthé liquide', 'glissé façon trap'],
    },
    vaguePrompt: {
      en: 'Make the bass slide between notes.',
      fr: 'Fais glisser la basse entre les notes.',
    },
    promptTemplate: {
      en: 'Add 120 ms portamento on the 808 bass, legato mode only, sliding up an octave at the end of bar 4.',
      fr: 'Ajoute un portamento de 120 ms à la basse 808, en mode legato seulement, avec un glissé d’une octave à la fin de la mesure 4.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 55, freqAfter: 110 },
  },
  {
    id: 'arpeggio',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Arpeggio',
    localTerm: { fr: 'Arpège' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The notes of a chord played one after another instead of together.',
      fr: 'Les notes d’un accord jouées l’une après l’autre plutôt qu’ensemble.',
    },
    whyItMatters: {
      en: 'It adds motion and a sense of progress without adding instruments.',
      fr: 'Ce mot ajoute du mouvement et une sensation d’avancée sans ajouter d’instrument.',
    },
    symptoms: {
      en: ['music feels static', 'tech explainer pulse', 'rolling notes under narration', 'retro synth pattern'],
      fr: ['musique figée', 'pulsation de vidéo tech', 'notes qui roulent sous la narration', 'motif de synthé rétro'],
    },
    vaguePrompt: {
      en: 'Make the music feel like it is moving forward.',
      fr: 'Donne à la musique une impression d’avancée.',
    },
    promptTemplate: {
      en: 'Soft synth arpeggio in A minor, sixteenth notes going up, 100 BPM, low volume under voice-over.',
      fr: 'Arpège de synthé doux en la mineur, doubles croches ascendantes, 100 BPM, discret sous la voix off.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the music feel like it is moving forward.', fr: 'Donne à la musique une impression d’avancée.' },
      precise: { en: 'Chord notes in rising sixteenths at 100 BPM.', fr: 'Notes de l’accord en doubles croches montantes à 100 BPM.' },
      outcome: { en: 'The scene gains momentum without clutter.', fr: 'La scène prend de l’élan sans s’encombrer.' },
    },
  },
  {
    id: 'ostinato',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Ostinato',
    localTerm: { fr: 'Ostinato' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short musical pattern repeated stubbornly while other elements change around it.',
      fr: 'Un court motif musical répété obstinément pendant que le reste évolue autour.',
    },
    whyItMatters: {
      en: 'It builds tension in documentaries while leaving room for the voice.',
      fr: 'Ce mot construit la tension d’un documentaire tout en laissant la place à la voix.',
    },
    symptoms: {
      en: ['ticking suspense music', 'investigation mood', 'repeating string pattern', 'tension builds slowly'],
      fr: ['musique à suspense qui martèle', 'ambiance d’enquête', 'motif de cordes répété', 'la tension monte lentement'],
    },
    vaguePrompt: {
      en: 'Add suspense music.',
      fr: 'Ajoute une musique à suspense.',
    },
    promptTemplate: {
      en: 'Staccato string ostinato in C minor at 90 BPM, same 1-bar figure, adding low layers every 8 bars.',
      fr: 'Ostinato de cordes en staccato en do mineur à 90 BPM, même figure d’une mesure, avec une couche grave ajoutée toutes les 8 mesures.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add suspense music.', fr: 'Ajoute une musique à suspense.' },
      precise: { en: 'One repeated bar, layers added every 8 bars.', fr: 'Une mesure répétée, des couches ajoutées toutes les 8 mesures.' },
      outcome: { en: 'Tension rises while the narration stays readable.', fr: 'La tension monte et la narration reste lisible.' },
    },
  },
  {
    id: 'drone-pad-bed',
    domain: 'audio',
    subCategory: { en: 'Ambience', fr: 'Ambiance' },
    term: 'Drone / Pad Bed',
    localTerm: { fr: 'Bourdon / nappe de fond' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A long sustained tone or soft chord that sits under a scene to set a mood.',
      fr: 'Une note tenue ou un accord doux qui reste sous une scène pour poser une ambiance.',
    },
    whyItMatters: {
      en: 'It fills silence without competing with speech through melody or rhythm.',
      fr: 'Ce mot remplit le silence sans concurrencer la parole par une mélodie ou un rythme.',
    },
    symptoms: {
      en: ['silence feels empty', 'mysterious low background', 'music distracts from voice', 'calm atmosphere under text'],
      fr: ['le silence sonne vide', 'fond grave et mystérieux', 'la musique distrait de la voix', 'atmosphère calme sous le texte'],
    },
    vaguePrompt: {
      en: 'Put something quiet behind my voice.',
      fr: 'Mets quelque chose de discret derrière ma voix.',
    },
    promptTemplate: {
      en: 'Dark ambient drone in D, slowly evolving, no drums, no melody, -24 LUFS under the narration.',
      fr: 'Bourdon ambiant sombre en ré, qui évolue lentement, sans batterie ni mélodie, à -24 LUFS sous la narration.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 4000, freqAfter: 500, noteHz: 110 },
  },
  {
    id: 'syncopation',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Syncopation',
    localTerm: { fr: 'Syncope' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Accents placed off the expected beat, which creates bounce and surprise.',
      fr: 'Des accents placés hors des temps attendus, ce qui crée du rebond et de la surprise.',
    },
    whyItMatters: {
      en: 'It makes a generated groove lively instead of marching straight.',
      fr: 'Ce mot rend un groove généré vivant au lieu de marcher tout droit.',
    },
    symptoms: {
      en: ['beat feels stiff', 'add more groove', 'everything lands on the beat', 'funkier rhythm'],
      fr: ['rythme raide', 'ajouter du groove', 'tout tombe sur le temps', 'rythme plus funky'],
    },
    vaguePrompt: {
      en: 'Make the beat groove more.',
      fr: 'Donne plus de groove au rythme.',
    },
    promptTemplate: {
      en: 'Funk drums at 105 BPM with syncopated kick on the off-beats and ghost notes on the snare.',
      fr: 'Batterie funk à 105 BPM avec grosse caisse syncopée sur les contretemps et ghost notes à la caisse claire.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the beat groove more.', fr: 'Donne plus de groove au rythme.' },
      precise: { en: 'Off-beat kicks and ghost notes over a steady hi-hat.', fr: 'Grosses caisses en contretemps et ghost notes sur un charleston régulier.' },
      outcome: { en: 'The beat bounces and invites movement.', fr: 'Le rythme rebondit et donne envie de bouger.' },
    },
  },
  {
    id: 'polyrhythm',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Polyrhythm',
    localTerm: { fr: 'Polyrythmie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two different rhythmic divisions played at once, such as three notes against two.',
      fr: 'Deux divisions rythmiques différentes jouées en même temps, par exemple trois notes contre deux.',
    },
    whyItMatters: {
      en: 'It names a hypnotic, complex texture that a prompt cannot describe otherwise.',
      fr: 'Ce mot nomme une texture hypnotique et complexe difficile à décrire autrement.',
    },
    symptoms: {
      en: ['afrobeat feeling', 'hypnotic interlocking drums', 'rhythm too simple', 'three against two'],
      fr: ['ambiance afrobeat', 'percussions imbriquées et hypnotiques', 'rythme trop simple', 'trois contre deux'],
    },
    vaguePrompt: {
      en: 'Make the percussion more interesting.',
      fr: 'Rends les percussions plus intéressantes.',
    },
    promptTemplate: {
      en: 'Percussion with a 3 against 2 polyrhythm: shaker in triplets over a kick in straight eighths, 110 BPM.',
      fr: 'Percussions en polyrythmie 3 contre 2 : shaker en triolets sur une grosse caisse en croches droites, 110 BPM.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the percussion more interesting.', fr: 'Rends les percussions plus intéressantes.' },
      precise: { en: 'Triplet shaker over straight-eighth kick.', fr: 'Shaker en triolets sur grosse caisse en croches.' },
      outcome: { en: 'A hypnotic interlocking groove.', fr: 'Un groove hypnotique et imbriqué.' },
    },
  },
  {
    id: 'key-modulation',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Key Modulation',
    localTerm: { fr: 'Modulation de tonalité' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Changing the home key during a piece, often upward to lift the emotion.',
      fr: 'Changer de tonalité en cours de morceau, souvent vers le haut pour relever l’émotion.',
    },
    whyItMatters: {
      en: 'It asks for a lift in the last chorus without changing the song.',
      fr: 'Ce mot demande un élan dans le dernier refrain sans changer de chanson.',
    },
    symptoms: {
      en: ['last chorus needs a lift', 'song feels repetitive', 'emotional final section', 'make the ending soar'],
      fr: ['le dernier refrain manque d’élan', 'morceau répétitif', 'final plus émouvant', 'faire décoller la fin'],
    },
    vaguePrompt: {
      en: 'Make the ending more emotional.',
      fr: 'Rends la fin plus émouvante.',
    },
    promptTemplate: {
      en: 'Modulate up a whole step for the final chorus, prepared by a one-bar drum fill.',
      fr: 'Module d’un ton vers le haut pour le dernier refrain, préparé par un fill de batterie d’une mesure.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 494 },
  },
  {
    id: 'vocal-doubling',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Vocal Doubling',
    localTerm: { fr: 'Doublage de voix' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Layering a second take or copy of a vocal to make it thicker and wider.',
      fr: 'Superposer une seconde prise ou copie d’une voix pour l’épaissir et l’élargir.',
    },
    whyItMatters: {
      en: 'It strengthens a chorus or a key line without raising the volume.',
      fr: 'Ce mot renforce un refrain ou une phrase clé sans monter le volume.',
    },
    symptoms: {
      en: ['chorus voice sounds small', 'thicker singing', 'emphasize one sentence', 'lead vocal too thin'],
      fr: ['voix du refrain trop petite', 'chant plus épais', 'appuyer une phrase', 'voix principale trop mince'],
    },
    vaguePrompt: {
      en: 'Make the chorus voice bigger.',
      fr: 'Donne plus d’ampleur à la voix du refrain.',
    },
    promptTemplate: {
      en: 'Double the lead vocal in the chorus only: two takes panned 40 percent left and right, -9 dB under the lead.',
      fr: 'Double la voix principale au refrain seulement : deux prises à 40 pour cent à gauche et à droite, 9 dB sous la voix principale.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 330, freqAfter: 330, detune: 12 },
  },
  {
    id: 'whisper-track',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Whisper Track',
    localTerm: { fr: 'Piste chuchotée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A whispered copy of a line layered quietly under the main voice for intimacy or menace.',
      fr: 'Une version chuchotée d’une réplique placée discrètement sous la voix principale, pour l’intimité ou la menace.',
    },
    whyItMatters: {
      en: 'It creates the eerie or confidential texture used in teasers and horror games.',
      fr: 'Ce mot crée la texture troublante ou confidentielle des teasers et des jeux d’horreur.',
    },
    symptoms: {
      en: ['creepy narrator voice', 'secret confidential tone', 'voice needs mystery', 'horror game dialogue'],
      fr: ['voix de narrateur inquiétante', 'ton de confidence', 'la voix manque de mystère', 'dialogue de jeu d’horreur'],
    },
    vaguePrompt: {
      en: 'Make the voice creepy.',
      fr: 'Rends la voix inquiétante.',
    },
    promptTemplate: {
      en: 'Record a whispered double of the line, high-pass at 400 Hz, -12 dB under the main voice, slightly delayed by 30 ms.',
      fr: 'Enregistre un double chuchoté de la phrase, passe-haut à 400 Hz, 12 dB sous la voix principale, retardé de 30 ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the voice creepy.', fr: 'Rends la voix inquiétante.' },
      precise: { en: 'Whisper layer under the lead, filtered and slightly late.', fr: 'Couche chuchotée sous la voix, filtrée et légèrement en retard.' },
      outcome: { en: 'The line feels secretive and unsettling.', fr: 'La réplique devient secrète et troublante.' },
    },
  },
]
