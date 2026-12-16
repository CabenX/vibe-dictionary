import type { TermEntry } from '../../types/dictionary.ts'

export const AUDIO_EXTRA_2_TERMS: TermEntry[] = [
  {
    id: 'voiceover-eq-curve',
    domain: 'audio',
    subCategory: { en: 'Voice mixing', fr: 'Mixage voix' },
    term: 'Voiceover EQ Curve',
    localTerm: { fr: 'Courbe d’EQ voix off' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A starting equalizer shape for spoken voice: rumble removed, a little less low-mid and a gentle lift for intelligibility.',
      fr: 'Une forme d’égalisation de départ pour la voix parlée : grondement retiré, un peu moins de bas-médiums et léger gain pour l’intelligibilité.',
    },
    whyItMatters: {
      en: 'It turns "make my voice clear" into a repeatable chain with frequencies.',
      fr: 'Ce terme transforme « rends ma voix claire » en réglages précis et répétables.',
    },
    symptoms: {
      en: ['voice sounds muffled', 'narration lacks clarity', 'my voice sounds amateur', 'words are hard to catch'],
      fr: ['voix étouffée', 'narration peu claire', 'ma voix fait amateur', 'on saisit mal les mots'],
    },
    vaguePrompt: {
      en: 'Make my voiceover sound pro.',
      fr: 'Fais sonner ma voix off comme un pro.',
    },
    promptTemplate: {
      en: 'Apply a voiceover EQ curve: high-pass at 80 Hz, -3 dB around 300 Hz, +2 dB around 4 kHz, then compare at equal loudness.',
      fr: 'Applique une courbe voix off : passe-haut à 80 Hz, -3 dB vers 300 Hz, +2 dB vers 4 kHz, puis compare à volume égal.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 4000, freqAfter: 4000, gainDb: 8, noteHz: 1000 },
  },
  {
    id: 'proximity-effect',
    domain: 'audio',
    subCategory: { en: 'Recording', fr: 'Prise de son' },
    term: 'Proximity Effect',
    localTerm: { fr: 'Effet de proximité' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The bass boost a directional microphone adds when the mouth gets very close to it.',
      fr: 'Le renfort de graves qu’ajoute un micro directionnel quand la bouche s’en approche beaucoup.',
    },
    whyItMatters: {
      en: 'It tells you to move back or cut lows instead of adding more processing.',
      fr: 'Il indique qu’il faut reculer ou couper les graves plutôt qu’empiler des traitements.',
    },
    symptoms: {
      en: ['voice too boomy', 'bass changes when I move', 'muddy close mic', 'radio voice gone too far'],
      fr: ['voix trop grondante', 'les graves changent quand je bouge', 'micro proche et brouillon', 'voix radio exagérée'],
    },
    vaguePrompt: {
      en: 'My voice is way too bassy.',
      fr: 'Ma voix a beaucoup trop de basses.',
    },
    promptTemplate: {
      en: 'This take has proximity effect: cut -4 dB below 150 Hz with a low shelf, and note to record 15 cm from the mic next time.',
      fr: 'Cette prise souffre d’effet de proximité : coupe -4 dB sous 150 Hz avec un plateau grave, et note d’enregistrer à 15 cm du micro la prochaine fois.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'highpass', freqBefore: 40, freqAfter: 220, noteHz: 110 },
  },
  {
    id: 'mic-bleed',
    domain: 'audio',
    subCategory: { en: 'Recording', fr: 'Prise de son' },
    term: 'Mic Bleed',
    localTerm: { fr: 'Repisse micro' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sound from another source, such as a second speaker or headphones, leaking into a microphone.',
      fr: 'Le son d’une autre source, un second intervenant ou un casque, qui entre dans un micro.',
    },
    whyItMatters: {
      en: 'It names a multi-track problem that a plain noise reducer will not solve.',
      fr: 'Ce terme nomme un problème multipiste qu’un simple réducteur de bruit ne règle pas.',
    },
    symptoms: {
      en: ['I hear the other host on my track', 'headphone leak', 'echo between two mics', 'cannot mute one speaker cleanly'],
      fr: ['on entend l’autre animateur sur ma piste', 'le casque fuit', 'écho entre deux micros', 'impossible de couper proprement une voix'],
    },
    vaguePrompt: {
      en: 'There is another voice on my track.',
      fr: 'Il y a une autre voix sur ma piste.',
    },
    promptTemplate: {
      en: 'Reduce mic bleed between the two podcast tracks: gate each track, automate muting when that host is silent, and do not damage word endings.',
      fr: 'Réduis la repisse entre les deux pistes du podcast : noise gate par piste, coupure automatisée quand la personne se tait, sans rogner les fins de mots.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'There is another voice on my track.', fr: 'Il y a une autre voix sur ma piste.' },
      precise: { en: 'Gate and automate each podcast track to mute it when its speaker is silent, keeping word tails.', fr: 'Gate et automatise chaque piste pour la couper quand son intervenant se tait, en gardant les fins de mots.' },
      outcome: { en: 'Each voice stays focused and the hollow double sound disappears.', fr: 'Chaque voix reste nette et le doublon creux disparaît.' },
    },
  },
  {
    id: 'comb-filtering',
    domain: 'audio',
    subCategory: { en: 'Acoustics', fr: 'Acoustique' },
    term: 'Room Reflections / Comb Filtering',
    localTerm: { fr: 'Réflexions de salle / filtrage en peigne' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Early echoes from walls or a desk mix with the direct sound and carve regular notches, giving a hollow tone.',
      fr: 'Les premiers échos des murs ou du bureau se mélangent au son direct et creusent des trous réguliers, d’où un timbre caverneux.',
    },
    whyItMatters: {
      en: 'It points to mic placement and surfaces rather than to EQ.',
      fr: 'Il oriente vers le placement du micro et les surfaces plutôt que vers l’égaliseur.',
    },
    symptoms: {
      en: ['voice sounds hollow', 'tube-like tone', 'sound changes when I lean in', 'boxy desk recording'],
      fr: ['voix creuse', 'timbre de tuyau', 'le son change quand je me penche', 'enregistrement de bureau caverneux'],
    },
    vaguePrompt: {
      en: 'My voice sounds like it is in a box.',
      fr: 'On dirait que ma voix est dans une boîte.',
    },
    promptTemplate: {
      en: 'Diagnose comb filtering on this recording and list physical fixes: mic closer to mouth, towel on the desk, soft surfaces behind and beside me.',
      fr: 'Diagnostique le filtrage en peigne de cet enregistrement et liste les corrections physiques : micro plus près, tissu sur le bureau, surfaces molles derrière et sur les côtés.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'bandpass', freqBefore: 2000, freqAfter: 500, noteHz: 250 },
  },
  {
    id: 'acoustic-treatment-vs-de-reverb',
    domain: 'audio',
    subCategory: { en: 'Acoustics', fr: 'Acoustique' },
    term: 'Acoustic Treatment vs De-Reverb',
    localTerm: { fr: 'Traitement acoustique ou de-reverb' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Treatment stops reflections at the source; de-reverb tries to remove them after recording, with some artifacts.',
      fr: 'Le traitement acoustique stoppe les réflexions à la source ; le de-reverb tente de les retirer après la prise, avec des artefacts.',
    },
    whyItMatters: {
      en: 'It helps decide whether to fix the room or the file.',
      fr: 'Il aide à choisir entre corriger la pièce ou le fichier.',
    },
    symptoms: {
      en: ['echo in my recordings', 'de-reverb sounds robotic', 'should I buy foam', 'room sound ruins takes'],
      fr: ['écho dans mes prises', 'le de-reverb sonne robotique', 'faut-il acheter de la mousse', 'la pièce gâche mes prises'],
    },
    vaguePrompt: {
      en: 'Remove the echo from my room.',
      fr: 'Enlève l’écho de ma pièce.',
    },
    promptTemplate: {
      en: 'Compare two plans for my echoey voice: cheap acoustic treatment for future takes, and light de-reverb (under 50%) for the existing file.',
      fr: 'Compare deux plans pour ma voix réverbérée : traitement acoustique économique pour les prochaines prises, et de-reverb léger (moins de 50 %) pour le fichier existant.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove the echo from my room.', fr: 'Enlève l’écho de ma pièce.' },
      precise: { en: 'Treat first reflections with soft material; use light de-reverb only on takes already recorded.', fr: 'Traite les premières réflexions avec des matières molles ; de-reverb léger seulement sur les prises déjà faites.' },
      outcome: { en: 'New takes sound dry and old ones improve without robotic artifacts.', fr: 'Les nouvelles prises sont sèches et les anciennes s’améliorent sans effet robot.' },
    },
  },
  {
    id: 'subtractive-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Subtractive EQ',
    localTerm: { fr: 'Égalisation soustractive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Fixing a sound by cutting problem frequencies before boosting anything.',
      fr: 'Corriger un son en coupant les fréquences gênantes avant de monter quoi que ce soit.',
    },
    whyItMatters: {
      en: 'It keeps headroom and avoids piling up boosts.',
      fr: 'Elle préserve la marge et évite d’empiler les gains.',
    },
    symptoms: {
      en: ['mix feels crowded', 'boosting makes it worse', 'harsh or boxy spots', 'everything gets louder but not clearer'],
      fr: ['mix encombré', 'monter empire les choses', 'zones agressives ou boîteuses', 'plus fort mais pas plus clair'],
    },
    vaguePrompt: {
      en: 'Clean up the sound with EQ.',
      fr: 'Nettoie le son à l’égaliseur.',
    },
    promptTemplate: {
      en: 'Use subtractive EQ only: find the worst resonance by sweeping, cut it 3 to 5 dB with a narrow Q, then stop.',
      fr: 'Fais uniquement de l’égalisation soustractive : trouve la pire résonance par balayage, coupe de 3 à 5 dB avec un Q étroit, puis arrête.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 500, freqAfter: 500, gainDb: -12, noteHz: 250 },
  },
  {
    id: 'additive-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Additive EQ',
    localTerm: { fr: 'Égalisation additive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Boosting chosen frequencies to bring out character such as presence, warmth or air.',
      fr: 'Monter des fréquences choisies pour faire ressortir la présence, la chaleur ou l’air.',
    },
    whyItMatters: {
      en: 'It asks for enhancement, with a risk of extra level to compensate.',
      fr: 'Elle demande un embellissement, avec un surplus de niveau à compenser.',
    },
    symptoms: {
      en: ['sound lacks sparkle', 'voice needs more body', 'instrument disappears', 'tone feels flat'],
      fr: ['son sans éclat', 'voix sans corps', 'instrument qui disparaît', 'timbre plat'],
    },
    vaguePrompt: {
      en: 'Make it shine more.',
      fr: 'Fais-le briller davantage.',
    },
    promptTemplate: {
      en: 'Add a wide +2 dB boost at 5 kHz for presence, then lower the output so the comparison is level matched.',
      fr: 'Ajoute un gain large de +2 dB à 5 kHz pour la présence, puis baisse la sortie pour comparer à volume égal.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 2000, freqAfter: 2000, gainDb: 9, noteHz: 500 },
  },
  {
    id: 'dynamic-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Dynamic EQ',
    localTerm: { fr: 'Égaliseur dynamique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An EQ band that only cuts or boosts when the signal crosses a level at that frequency.',
      fr: 'Une bande d’égalisation qui n’agit que lorsque le niveau dépasse un seuil à cette fréquence.',
    },
    whyItMatters: {
      en: 'It fixes occasional harshness without dulling the whole take.',
      fr: 'Il corrige une agressivité ponctuelle sans ternir toute la prise.',
    },
    symptoms: {
      en: ['harsh only on loud words', 'boom on some syllables', 'static EQ dulls everything', 'resonance comes and goes'],
      fr: ['agressif seulement sur les mots forts', 'boum sur certaines syllabes', 'l’EQ fixe ternit tout', 'résonance intermittente'],
    },
    vaguePrompt: {
      en: 'Fix the harsh parts only.',
      fr: 'Corrige seulement les passages agressifs.',
    },
    promptTemplate: {
      en: 'Add a dynamic EQ band at 3 kHz that cuts up to 4 dB only when that area gets loud, with fast attack and 100 ms release.',
      fr: 'Ajoute une bande d’EQ dynamique à 3 kHz qui coupe jusqu’à 4 dB seulement quand cette zone monte, attaque rapide et relâchement de 100 ms.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 3000, freqAfter: 3000, gainDb: -10, noteHz: 750 },
  },
  {
    id: 'tilt-eq',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Tilt EQ',
    localTerm: { fr: 'EQ à bascule' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One control that tilts the whole spectrum around a pivot, raising highs as lows drop, or the reverse.',
      fr: 'Un seul réglage qui bascule tout le spectre autour d’un pivot : les aigus montent quand les graves baissent, ou l’inverse.',
    },
    whyItMatters: {
      en: 'It is the simplest way to ask for a darker or brighter balance.',
      fr: 'C’est la façon la plus simple de demander un équilibre plus sombre ou plus clair.',
    },
    symptoms: {
      en: ['overall too dark', 'overall too thin', 'quick tone match', 'two clips sound different'],
      fr: ['globalement trop sombre', 'globalement trop maigre', 'accorder vite deux timbres', 'deux extraits sonnent différemment'],
    },
    vaguePrompt: {
      en: 'Make the whole thing a bit brighter.',
      fr: 'Rends l’ensemble un peu plus clair.',
    },
    promptTemplate: {
      en: 'Use a tilt EQ with pivot at 1 kHz and +1.5 dB toward the highs to match clip B to clip A.',
      fr: 'Utilise un EQ à bascule avec pivot à 1 kHz et +1,5 dB vers les aigus pour accorder le clip B au clip A.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'highpass', freqBefore: 80, freqAfter: 600, noteHz: 220 },
  },
  {
    id: 'high-shelf-air-boost',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'High-Shelf Air Boost',
    localTerm: { fr: 'Boost d’air en plateau aigu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A gentle high shelf from about 10 kHz that adds openness and breathiness.',
      fr: 'Un plateau aigu doux à partir d’environ 10 kHz qui ajoute de l’ouverture et du souffle.',
    },
    whyItMatters: {
      en: 'It asks for airiness without boosting the harsh presence zone.',
      fr: 'Il demande de l’air sans pousser la zone de présence agressive.',
    },
    symptoms: {
      en: ['voice lacks sheen', 'dull condenser take', 'not premium enough', 'highs feel closed'],
      fr: ['voix sans brillance', 'prise terne', 'pas assez haut de gamme', 'aigus fermés'],
    },
    vaguePrompt: {
      en: 'Give it that airy sound.',
      fr: 'Donne-lui ce son aérien.',
    },
    promptTemplate: {
      en: 'Add a +2 dB high shelf from 10 kHz, then check sibilance and de-ess if S sounds jump out.',
      fr: 'Ajoute un plateau aigu de +2 dB dès 10 kHz, puis vérifie les sifflantes et applique un de-esser si les S ressortent.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 8000, freqAfter: 8000, gainDb: 8, noteHz: 2000 },
  },
  {
    id: 'low-shelf-warmth',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Low-Shelf Warmth',
    localTerm: { fr: 'Chaleur par plateau grave' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A broad low-frequency shelf boost that makes a thin source feel fuller.',
      fr: 'Un gain large des graves en plateau qui étoffe une source maigre.',
    },
    whyItMatters: {
      en: 'It adds body on purpose while keeping an eye on mud.',
      fr: 'Il ajoute du corps volontairement tout en surveillant la boue sonore.',
    },
    symptoms: {
      en: ['voice sounds thin', 'cold narration', 'laptop mic feel', 'no body'],
      fr: ['voix maigre', 'narration froide', 'effet micro d’ordinateur', 'sans corps'],
    },
    vaguePrompt: {
      en: 'Make my voice warmer.',
      fr: 'Rends ma voix plus chaude.',
    },
    promptTemplate: {
      en: 'Add a +2 dB low shelf below 180 Hz after a high-pass at 70 Hz, and stop if words start to blur.',
      fr: 'Ajoute un plateau grave de +2 dB sous 180 Hz après un passe-haut à 70 Hz, et arrête si les mots se brouillent.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 150, freqAfter: 150, gainDb: 8, noteHz: 150 },
  },
  {
    id: 'bell-curve-q-factor',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Bell Curve / Q Factor',
    localTerm: { fr: 'Courbe en cloche / facteur Q' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A bell band boosts or cuts around one frequency; Q sets how narrow that area is.',
      fr: 'Une bande en cloche monte ou coupe autour d’une fréquence ; le Q fixe la largeur de la zone.',
    },
    whyItMatters: {
      en: 'Giving Q prevents a fix that is far wider or thinner than intended.',
      fr: 'Préciser le Q évite une correction bien plus large ou fine que voulu.',
    },
    symptoms: {
      en: ['EQ affects too much', 'surgical cut needed', 'boost sounds unnatural', 'what is Q'],
      fr: ['l’EQ touche trop large', 'coupe chirurgicale nécessaire', 'gain qui sonne faux', 'c’est quoi le Q'],
    },
    vaguePrompt: {
      en: 'Cut that frequency but not the rest.',
      fr: 'Coupe cette fréquence sans toucher au reste.',
    },
    promptTemplate: {
      en: 'Cut 4 dB at 450 Hz with a bell, Q 4 for surgery, then show the same cut at Q 0.7 for comparison.',
      fr: 'Coupe 4 dB à 450 Hz avec une cloche, Q 4 en chirurgical, puis montre la même coupe à Q 0,7 pour comparer.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 450, freqAfter: 900, gainDb: 12, noteHz: 450 },
  },
  {
    id: 'resonance-peak',
    domain: 'audio',
    subCategory: { en: 'Equalization', fr: 'Égalisation' },
    term: 'Resonance Peak',
    localTerm: { fr: 'Pic de résonance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A narrow frequency that sticks out because a room, mic or instrument reinforces it.',
      fr: 'Une fréquence étroite qui ressort parce qu’une pièce, un micro ou un instrument la renforce.',
    },
    whyItMatters: {
      en: 'It names a single target for a narrow cut.',
      fr: 'Il désigne une cible unique pour une coupe étroite.',
    },
    symptoms: {
      en: ['one note rings', 'whistling tone', 'same pitch hurts', 'booming on one frequency'],
      fr: ['une note qui sonne trop', 'sifflement tonal', 'la même hauteur fait mal', 'une fréquence qui gronde'],
    },
    vaguePrompt: {
      en: 'There is an annoying ringing sound.',
      fr: 'Il y a une résonance agaçante.',
    },
    promptTemplate: {
      en: 'Find the resonance peak with a +10 dB narrow sweep, then cut that exact frequency by 4 to 6 dB.',
      fr: 'Trouve le pic de résonance avec un balayage étroit à +10 dB, puis coupe cette fréquence de 4 à 6 dB.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'peaking', freqBefore: 1200, freqAfter: 1200, gainDb: 14, noteHz: 600 },
  },
  {
    id: 'brickwall-limiter',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Brickwall Limiter',
    localTerm: { fr: 'Limiteur brickwall' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A limiter with a ceiling the signal never passes, used as the last safety stage.',
      fr: 'Un limiteur avec un plafond jamais dépassé, placé en dernière sécurité.',
    },
    whyItMatters: {
      en: 'It sets a hard ceiling in the export request.',
      fr: 'Il impose un plafond strict à l’export.',
    },
    symptoms: {
      en: ['peaks clip on export', 'random loud hits', 'need a safety ceiling', 'upload distorts'],
      fr: ['les crêtes saturent à l’export', 'pics soudains', 'besoin d’un plafond de sécurité', 'l’upload distord'],
    },
    vaguePrompt: {
      en: 'Stop my audio from peaking.',
      fr: 'Empêche mon son de saturer.',
    },
    promptTemplate: {
      en: 'Put a brickwall limiter last on the master, ceiling -1 dBTP, no more than 3 dB of gain reduction.',
      fr: 'Place un limiteur brickwall en fin de master, plafond -1 dBTP, pas plus de 3 dB de réduction.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop my audio from peaking.', fr: 'Empêche mon son de saturer.' },
      precise: { en: 'Brickwall limiter last in chain, ceiling -1 dBTP, maximum 3 dB of reduction.', fr: 'Limiteur brickwall en fin de chaîne, plafond -1 dBTP, 3 dB de réduction maximum.' },
      outcome: { en: 'Peaks are caught without crushing the voice.', fr: 'Les crêtes sont retenues sans écraser la voix.' },
    },
  },
  {
    id: 'soft-clipping',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Soft Clipping',
    localTerm: { fr: 'Écrêtage doux' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Peaks are rounded off gradually, adding mild harmonics instead of harsh breaks.',
      fr: 'Les crêtes sont arrondies progressivement, avec des harmoniques légères au lieu de cassures dures.',
    },
    whyItMatters: {
      en: 'It tames short peaks while keeping perceived punch.',
      fr: 'Il calme les pics brefs en gardant l’impact perçu.',
    },
    symptoms: {
      en: ['drums peak too high', 'limiter kills punch', 'want loud but not harsh', 'warm edge needed'],
      fr: ['batterie qui dépasse', 'le limiteur tue l’impact', 'fort sans agressivité', 'besoin d’un grain chaud'],
    },
    vaguePrompt: {
      en: 'Make drums louder without distortion.',
      fr: 'Monte la batterie sans distorsion.',
    },
    promptTemplate: {
      en: 'Soft clip the drum bus to shave 2 dB of peaks before the limiter, and compare at matched loudness.',
      fr: 'Écrête en douceur le bus batterie pour raboter 2 dB de crêtes avant le limiteur, et compare à volume égal.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 220, detune: 8 },
  },
  {
    id: 'hard-clipping',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Hard Clipping',
    localTerm: { fr: 'Écrêtage dur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Everything above the ceiling is chopped flat, producing harsh distortion.',
      fr: 'Tout ce qui dépasse le plafond est tranché net, ce qui produit une distorsion dure.',
    },
    whyItMatters: {
      en: 'It distinguishes a damaged recording from a deliberate aggressive effect.',
      fr: 'Il distingue une prise abîmée d’un effet agressif voulu.',
    },
    symptoms: {
      en: ['crackly loud words', 'flat-topped waveform', 'recording distorted', 'digital crunch'],
      fr: ['mots forts qui crachent', 'forme d’onde aplatie', 'prise distordue', 'craquement numérique'],
    },
    vaguePrompt: {
      en: 'My audio is crackling on loud parts.',
      fr: 'Mon son crépite sur les passages forts.',
    },
    promptTemplate: {
      en: 'Detect hard clipping in this take, run a de-clip repair on the flat peaks, and recommend an input level peaking near -12 dBFS.',
      fr: 'Repère l’écrêtage dur de cette prise, répare les crêtes plates avec un de-clip et recommande un niveau d’entrée avec des pics vers -12 dBFS.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 440 },
  },
  {
    id: 'gain-staging',
    describedAs: {
      en: [
        'mic level too low', 'recording barely audible', 'weak sound at source', 'turn up the input',
        'signal gets louder at every step', 'recording too hot', 'my mic is quiet even at max', 'sound distorts before export',
      ],
      fr: [
        'micro trop bas', 'enregistrement à peine audible', 'son faible à la source', 'monter le niveau d’entrée',
        'signal plus fort à chaque étape', 'prise beaucoup trop forte', 'micro faible même à fond', 'son déformé avant export',
      ],
    },
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Gain Staging',
    localTerm: { fr: 'Structure de gain' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Setting a sensible level at each step of the chain so nothing clips or drowns in noise.',
      fr: 'Régler un niveau cohérent à chaque étape de la chaîne pour éviter saturation et bruit.',
    },
    whyItMatters: {
      en: 'It fixes plugin behaviour that depends on input level.',
      fr: 'Il corrige des plugins dont le comportement dépend du niveau d’entrée.',
    },
    symptoms: {
      en: ['compressor reacts wildly', 'master clips', 'levels jump between plugins', 'faders near the bottom'],
      fr: ['compresseur imprévisible', 'master qui sature', 'niveaux qui sautent entre plugins', 'faders tout en bas'],
    },
    vaguePrompt: {
      en: 'My mix levels are a mess.',
      fr: 'Mes niveaux sont n’importe quoi.',
    },
    promptTemplate: {
      en: 'Gain stage the session: clips averaging around -18 dBFS, each plugin output level matched, master peaks near -6 dBFS before mastering.',
      fr: 'Structure le gain : clips autour de -18 dBFS en moyenne, sortie de chaque plugin compensée, crêtes du master vers -6 dBFS avant mastering.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My mix levels are a mess.', fr: 'Mes niveaux sont n’importe quoi.' },
      precise: { en: 'Average each clip near -18 dBFS, match plugin output, keep master peaks around -6 dBFS.', fr: 'Clips vers -18 dBFS de moyenne, sorties compensées, crêtes du master vers -6 dBFS.' },
      outcome: { en: 'Plugins behave predictably and the master has room.', fr: 'Les plugins réagissent de façon prévisible et le master respire.' },
    },
  },
  {
    id: 'headroom-minus-6-dbfs',
    domain: 'audio',
    subCategory: { en: 'Loudness', fr: 'Niveau sonore' },
    term: 'Headroom (-6 dBFS)',
    localTerm: { fr: 'Marge de sécurité (-6 dBFS)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The space left between the loudest peak and digital maximum, often about 6 dB before mastering.',
      fr: 'L’espace entre la crête la plus forte et le maximum numérique, souvent environ 6 dB avant mastering.',
    },
    whyItMatters: {
      en: 'It gives a measurable export target.',
      fr: 'Il donne une cible d’export mesurable.',
    },
    symptoms: {
      en: ['no room for mastering', 'peaks hit zero', 'mix clips when summed', 'engineer asks for headroom'],
      fr: ['pas de place pour le mastering', 'crêtes à zéro', 'le mix sature à la somme', 'on me demande de la marge'],
    },
    vaguePrompt: {
      en: 'Leave some room in the export.',
      fr: 'Laisse de la place à l’export.',
    },
    promptTemplate: {
      en: 'Export the premaster with peaks at -6 dBFS, no limiter on the master, 24-bit WAV.',
      fr: 'Exporte le prémaster avec des crêtes à -6 dBFS, sans limiteur sur le master, en WAV 24 bits.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Leave some room in the export.', fr: 'Laisse de la place à l’export.' },
      precise: { en: 'Premaster peaks at -6 dBFS, limiter bypassed, 24-bit WAV.', fr: 'Crêtes du prémaster à -6 dBFS, limiteur désactivé, WAV 24 bits.' },
      outcome: { en: 'Mastering can raise level without fighting clipped peaks.', fr: 'Le mastering peut monter le niveau sans crêtes écrêtées.' },
    },
  },
  {
    id: 'noise-floor',
    domain: 'audio',
    subCategory: { en: 'Audio repair', fr: 'Restauration audio' },
    term: 'Noise Floor',
    localTerm: { fr: 'Plancher de bruit' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The level of constant background noise heard when nobody speaks.',
      fr: 'Le niveau du bruit de fond constant quand personne ne parle.',
    },
    whyItMatters: {
      en: 'It gives a number to judge whether a recording is usable.',
      fr: 'Il fournit un chiffre pour juger si une prise est exploitable.',
    },
    symptoms: {
      en: ['hiss in silences', 'compression raises noise', 'fan audible', 'quiet parts are dirty'],
      fr: ['souffle dans les silences', 'la compression remonte le bruit', 'ventilateur audible', 'passages calmes sales'],
    },
    vaguePrompt: {
      en: 'There is noise behind my voice.',
      fr: 'Il y a du bruit derrière ma voix.',
    },
    promptTemplate: {
      en: 'Measure the noise floor on 3 s of silence; if it is above -55 dBFS, apply light noise reduction before compression.',
      fr: 'Mesure le plancher de bruit sur 3 s de silence ; au-dessus de -55 dBFS, applique une réduction légère avant la compression.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 8000, freqAfter: 2500, noteHz: 440 },
  },
  {
    id: 'hum-removal-50-60-hz',
    domain: 'audio',
    subCategory: { en: 'Audio repair', fr: 'Restauration audio' },
    term: 'Hum Removal (50/60 Hz)',
    localTerm: { fr: 'Suppression de ronflette (50/60 Hz)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Removing mains hum at 50 Hz (Europe) or 60 Hz (US) and its multiples.',
      fr: 'Retirer la ronflette secteur à 50 Hz (Europe) ou 60 Hz (États-Unis) et ses multiples.',
    },
    whyItMatters: {
      en: 'The exact frequency and harmonics matter more than general noise reduction.',
      fr: 'La fréquence exacte et ses harmoniques comptent plus qu’une réduction de bruit générale.',
    },
    symptoms: {
      en: ['low constant buzz', 'electrical drone', 'ground loop noise', 'humming under dialogue'],
      fr: ['bourdonnement grave constant', 'ronronnement électrique', 'bruit de boucle de masse', 'ronflement sous le dialogue'],
    },
    vaguePrompt: {
      en: 'Remove the buzzing noise.',
      fr: 'Enlève le bourdonnement.',
    },
    promptTemplate: {
      en: 'Remove 50 Hz hum with narrow notches at 50, 100, 150 and 200 Hz, then check that the voice is not thinned.',
      fr: 'Retire la ronflette à 50 Hz avec des notchs étroits à 50, 100, 150 et 200 Hz, puis vérifie que la voix n’est pas amaigrie.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'highpass', freqBefore: 30, freqAfter: 120, noteHz: 50 },
  },
  {
    id: 'auto-leveler-rider',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Auto-Leveler / Vocal Rider',
    localTerm: { fr: 'Nivellement automatique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A tool that rides the fader for you, keeping speech at a steady level before compression.',
      fr: 'Un outil qui bouge le fader à ta place pour garder la parole stable avant compression.',
    },
    whyItMatters: {
      en: 'It evens out a voice without the squashed sound of heavy compression.',
      fr: 'Il égalise une voix sans le son écrasé d’une forte compression.',
    },
    symptoms: {
      en: ['I move away from the mic', 'guest is quieter', 'some sentences disappear', 'manual volume automation takes forever'],
      fr: ['je m’éloigne du micro', 'invité plus faible', 'des phrases disparaissent', 'automatiser à la main prend des heures'],
    },
    vaguePrompt: {
      en: 'Keep my volume consistent.',
      fr: 'Garde mon volume constant.',
    },
    promptTemplate: {
      en: 'Level the voice with an auto-leveler targeting -18 LUFS short-term, maximum correction 6 dB, breaths excluded.',
      fr: 'Nivelle la voix avec un auto-leveler visant -18 LUFS à court terme, correction maximale 6 dB, respirations exclues.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep my volume consistent.', fr: 'Garde mon volume constant.' },
      precise: { en: 'Ride the voice toward -18 LUFS short-term, at most 6 dB, without lifting breaths.', fr: 'Ramène la voix vers -18 LUFS à court terme, 6 dB maximum, sans remonter les respirations.' },
      outcome: { en: 'Every sentence lands at a similar level and stays natural.', fr: 'Chaque phrase arrive au même niveau et reste naturelle.' },
    },
  },
  {
    id: 'vocal-compression-ratio',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Vocal Compression Ratio (3:1)',
    localTerm: { fr: 'Ratio de compression voix (3:1)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'At 3:1, every 3 dB above the threshold comes out as only 1 dB above it.',
      fr: 'À 3:1, chaque 3 dB au-dessus du seuil ne ressort qu’à 1 dB au-dessus.',
    },
    whyItMatters: {
      en: 'It sets how firmly the compressor holds a voice.',
      fr: 'Il fixe la fermeté avec laquelle le compresseur tient la voix.',
    },
    symptoms: {
      en: ['voice too dynamic', 'what ratio should I use', 'sounds squashed', 'shouting jumps out'],
      fr: ['voix trop inégale', 'quel ratio choisir', 'son écrasé', 'les cris ressortent'],
    },
    vaguePrompt: {
      en: 'Compress my voice properly.',
      fr: 'Compresse bien ma voix.',
    },
    promptTemplate: {
      en: 'Compress the voice at 3:1, threshold set for 4 to 6 dB of gain reduction, 10 ms attack, 80 ms release.',
      fr: 'Compresse la voix à 3:1, seuil réglé pour 4 à 6 dB de réduction, attaque 10 ms, relâchement 80 ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Compress my voice properly.', fr: 'Compresse bien ma voix.' },
      precise: { en: 'Ratio 3:1, 4 to 6 dB reduction, 10 ms attack, 80 ms release.', fr: 'Ratio 3:1, 4 à 6 dB de réduction, attaque 10 ms, relâchement 80 ms.' },
      outcome: { en: 'The voice is steady and still sounds human.', fr: 'La voix est stable et reste vivante.' },
    },
  },
  {
    id: 'fast-vs-slow-attack',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Fast Attack vs Slow Attack',
    localTerm: { fr: 'Attaque rapide ou lente' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Fast attack catches transients immediately; slow attack lets the initial hit through before compressing.',
      fr: 'L’attaque rapide saisit les transitoires aussitôt ; l’attaque lente laisse passer le choc avant de compresser.',
    },
    whyItMatters: {
      en: 'It decides whether punch is kept or smoothed.',
      fr: 'Elle décide si l’impact est conservé ou lissé.',
    },
    symptoms: {
      en: ['drums lost punch', 'peaks still spike', 'consonants too sharp', 'compressor dulls attacks'],
      fr: ['batterie sans impact', 'des pics passent encore', 'consonnes trop vives', 'le compresseur émousse les attaques'],
    },
    vaguePrompt: {
      en: 'Keep the punch when compressing.',
      fr: 'Garde l’impact en compressant.',
    },
    promptTemplate: {
      en: 'Compare the compressor at 1 ms and at 30 ms attack on the drum bus, matched in loudness, and keep the one that preserves the hit.',
      fr: 'Compare le compresseur à 1 ms et à 30 ms d’attaque sur le bus batterie, à volume égal, et garde celui qui préserve la frappe.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep the punch when compressing.', fr: 'Garde l’impact en compressant.' },
      precise: { en: 'Set 30 ms attack to keep transients, 100 ms release, 3 dB of reduction.', fr: 'Attaque à 30 ms pour garder les transitoires, relâchement 100 ms, 3 dB de réduction.' },
      outcome: { en: 'The hit cracks through while the tail is controlled.', fr: 'La frappe claque et la queue reste maîtrisée.' },
    },
  },
  {
    id: 'auto-release',
    domain: 'audio',
    subCategory: { en: 'Dynamics', fr: 'Dynamique' },
    term: 'Auto-Release',
    localTerm: { fr: 'Relâchement automatique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A release time the compressor adapts to the material: quick after short peaks, slower after sustained ones.',
      fr: 'Un temps de relâchement que le compresseur adapte : court après les pics brefs, plus long après les passages soutenus.',
    },
    whyItMatters: {
      en: 'It reduces pumping when the material changes a lot.',
      fr: 'Il réduit le pompage quand la matière varie beaucoup.',
    },
    symptoms: {
      en: ['compressor pumps', 'release is hard to set', 'mix breathes oddly', 'fast parts sound choppy'],
      fr: ['le compresseur pompe', 'relâchement difficile à régler', 'le mix respire bizarrement', 'passages rapides hachés'],
    },
    vaguePrompt: {
      en: 'Stop the compressor from pumping.',
      fr: 'Empêche le compresseur de pomper.',
    },
    promptTemplate: {
      en: 'Switch the mix-bus compressor to auto-release, 2:1, 30 ms attack, maximum 2 dB of reduction.',
      fr: 'Passe le compresseur de bus en auto-release, 2:1, attaque 30 ms, 2 dB de réduction maximum.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop the compressor from pumping.', fr: 'Empêche le compresseur de pomper.' },
      precise: { en: 'Auto-release on, 2:1, 30 ms attack, 2 dB maximum reduction.', fr: 'Auto-release activé, 2:1, attaque 30 ms, 2 dB de réduction maximum.' },
      outcome: { en: 'Level recovers naturally without audible breathing.', fr: 'Le niveau remonte naturellement sans respiration audible.' },
    },
  },
  {
    id: 'bus-compression-glue',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Bus Compression / Glue',
    localTerm: { fr: 'Compression de bus / glue' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Light compression on a group of tracks so they move together and feel like one.',
      fr: 'Une compression légère sur un groupe de pistes pour qu’elles bougent ensemble et forment un tout.',
    },
    whyItMatters: {
      en: 'It asks for cohesion, not loudness.',
      fr: 'Elle demande de la cohésion, pas du volume.',
    },
    symptoms: {
      en: ['elements feel separate', 'mix lacks unity', 'drums sound like samples', 'layers do not blend'],
      fr: ['éléments détachés', 'mix sans unité', 'batterie qui sonne en samples', 'couches qui ne se mélangent pas'],
    },
    vaguePrompt: {
      en: 'Make the mix feel glued.',
      fr: 'Donne de la cohésion au mix.',
    },
    promptTemplate: {
      en: 'Add glue compression on the music bus: 2:1, 30 ms attack, auto release, only 1 to 2 dB of reduction.',
      fr: 'Ajoute une glue sur le bus musique : 2:1, attaque 30 ms, relâchement auto, 1 à 2 dB de réduction seulement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the mix feel glued.', fr: 'Donne de la cohésion au mix.' },
      precise: { en: 'Bus compressor 2:1, slow attack, auto release, 1 to 2 dB reduction.', fr: 'Compresseur de bus 2:1, attaque lente, relâchement auto, 1 à 2 dB de réduction.' },
      outcome: { en: 'The parts feel like one performance.', fr: 'Les parties sonnent comme une seule interprétation.' },
    },
  },
  {
    id: 'aux-send-return',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Aux Send / Return',
    localTerm: { fr: 'Envoi et retour auxiliaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A copy of a track is sent to a shared effect channel, then returned and blended into the mix.',
      fr: 'Une copie de la piste part vers un canal d’effet partagé, puis revient se mélanger au mix.',
    },
    whyItMatters: {
      en: 'One reverb serves many tracks and places them in the same space.',
      fr: 'Une seule réverbe sert plusieurs pistes et les place dans le même espace.',
    },
    symptoms: {
      en: ['too many reverb plugins', 'voices feel in different rooms', 'CPU overload', 'cannot control effect amount'],
      fr: ['trop de réverbes', 'voix dans des pièces différentes', 'processeur saturé', 'dosage de l’effet impossible'],
    },
    vaguePrompt: {
      en: 'Add the same reverb to everything.',
      fr: 'Mets la même réverbe partout.',
    },
    promptTemplate: {
      en: 'Create one reverb return set to 100% wet and send dialogue and foley to it at different amounts.',
      fr: 'Crée un retour de réverbe à 100 % wet et envoie-y dialogue et bruitages avec des niveaux différents.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add the same reverb to everything.', fr: 'Mets la même réverbe partout.' },
      precise: { en: 'One 100% wet reverb return, sends tuned per track.', fr: 'Un retour de réverbe 100 % wet, envois dosés piste par piste.' },
      outcome: { en: 'All sources share one room and the CPU stays light.', fr: 'Toutes les sources partagent la même pièce avec peu de processeur.' },
    },
  },
  {
    id: 'wet-dry-mix-knob',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Wet/Dry Mix',
    localTerm: { fr: 'Dosage wet/dry' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The balance between the processed signal (wet) and the original (dry).',
      fr: 'L’équilibre entre le signal traité (wet) et l’original (dry).',
    },
    whyItMatters: {
      en: 'It lets you reduce an effect without changing its settings.',
      fr: 'Il permet d’atténuer un effet sans toucher à ses réglages.',
    },
    symptoms: {
      en: ['effect too obvious', 'reverb drowns voice', 'want a hint only', 'plugin is all or nothing'],
      fr: ['effet trop visible', 'la réverbe noie la voix', 'juste une touche', 'plugin tout ou rien'],
    },
    vaguePrompt: {
      en: 'Use less of that effect.',
      fr: 'Mets moins de cet effet.',
    },
    promptTemplate: {
      en: 'Keep the effect settings and lower the mix to 15% wet on the voice insert.',
      fr: 'Garde les réglages de l’effet et baisse le mix à 15 % wet sur l’insert voix.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Use less of that effect.', fr: 'Mets moins de cet effet.' },
      precise: { en: 'Same effect, mix at 15% wet, 85% dry.', fr: 'Même effet, mix à 15 % wet et 85 % dry.' },
      outcome: { en: 'The color is felt while words stay upfront.', fr: 'La couleur se sent et les mots restent devant.' },
    },
  },
  {
    id: 'pre-fader-vs-post-fader',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Pre-Fader vs Post-Fader',
    localTerm: { fr: 'Pré-fader ou post-fader' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A pre-fader send ignores the channel fader; a post-fader send follows it.',
      fr: 'Un envoi pré-fader ignore le fader de la piste ; un envoi post-fader le suit.',
    },
    whyItMatters: {
      en: 'It explains why an effect stays after a track is turned down.',
      fr: 'Il explique pourquoi un effet reste quand on baisse la piste.',
    },
    symptoms: {
      en: ['reverb remains after muting', 'headphone mix changes', 'send does not follow volume', 'fade leaves echo'],
      fr: ['la réverbe reste après coupure', 'le retour casque change', 'l’envoi ignore le volume', 'le fondu laisse l’écho'],
    },
    vaguePrompt: {
      en: 'The echo stays when I lower the track.',
      fr: 'L’écho reste quand je baisse la piste.',
    },
    promptTemplate: {
      en: 'Set the reverb and delay sends to post-fader, and keep the headphone cue send pre-fader.',
      fr: 'Passe les envois réverbe et délai en post-fader, et garde le retour casque en pré-fader.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The echo stays when I lower the track.', fr: 'L’écho reste quand je baisse la piste.' },
      precise: { en: 'Effects sends post-fader, headphone send pre-fader.', fr: 'Envois d’effets en post-fader, envoi casque en pré-fader.' },
      outcome: { en: 'Fades take their effects with them.', fr: 'Les fondus emportent leurs effets.' },
    },
  },
  {
    id: 'ducking-threshold',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Ducking Threshold',
    localTerm: { fr: 'Seuil de ducking' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The voice level at which the music starts to be turned down.',
      fr: 'Le niveau de voix à partir duquel la musique commence à baisser.',
    },
    whyItMatters: {
      en: 'It stops breaths from triggering the dip while keeping quiet words.',
      fr: 'Il évite que les respirations déclenchent la baisse tout en captant les mots faibles.',
    },
    symptoms: {
      en: ['music dips on breaths', 'ducking misses soft words', 'random volume drops', 'trigger too sensitive'],
      fr: ['la musique baisse sur les respirations', 'les mots faibles sont ignorés', 'baisses aléatoires', 'déclenchement trop sensible'],
    },
    vaguePrompt: {
      en: 'Music drops even when I am not talking.',
      fr: 'La musique baisse même quand je ne parle pas.',
    },
    promptTemplate: {
      en: 'Set the ducking threshold just above the breath level, about -35 dBFS, with 300 ms hold.',
      fr: 'Règle le seuil de ducking juste au-dessus des respirations, vers -35 dBFS, avec un maintien de 300 ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Music drops even when I am not talking.', fr: 'La musique baisse même quand je ne parle pas.' },
      precise: { en: 'Threshold near -35 dBFS, above breaths, 300 ms hold.', fr: 'Seuil vers -35 dBFS, au-dessus des respirations, maintien de 300 ms.' },
      outcome: { en: 'Music only moves when real speech happens.', fr: 'La musique ne bouge que sur la vraie parole.' },
    },
  },
  {
    id: 'sidechain-trigger-filter',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Sidechain Trigger Filter',
    localTerm: { fr: 'Filtre du déclencheur sidechain' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A filter on the detector signal so only chosen frequencies trigger compression.',
      fr: 'Un filtre sur le signal de détection pour que seules certaines fréquences déclenchent la compression.',
    },
    whyItMatters: {
      en: 'It keeps thumps or rumble from pulling the level down.',
      fr: 'Il empêche les chocs ou le grondement de faire chuter le niveau.',
    },
    symptoms: {
      en: ['bass makes everything pump', 'plosives trigger ducking', 'compressor reacts to rumble', 'wrong sound triggers'],
      fr: ['la basse fait tout pomper', 'les plosives déclenchent le ducking', 'le compresseur réagit au grondement', 'mauvais déclencheur'],
    },
    vaguePrompt: {
      en: 'The bass makes my mix pump.',
      fr: 'La basse fait pomper mon mix.',
    },
    promptTemplate: {
      en: 'High-pass the compressor detector at 150 Hz so low end no longer triggers it, without filtering the audible signal.',
      fr: 'Filtre le détecteur du compresseur en passe-haut à 150 Hz pour que les graves ne le déclenchent plus, sans filtrer le son entendu.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'highpass', freqBefore: 20, freqAfter: 150, noteHz: 80 },
  },
  {
    id: 'sound-design-layering',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Sound Design Layering (Sub + Mid + Air)',
    localTerm: { fr: 'Superposition sub, médium et air' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Building one effect from separate layers: low weight, readable body and high detail.',
      fr: 'Construire un effet avec des couches distinctes : poids grave, corps lisible et détail aigu.',
    },
    whyItMatters: {
      en: 'It describes each layer\'s job so they do not mask each other.',
      fr: 'Chaque couche a un rôle, ce qui évite le masquage mutuel.',
    },
    symptoms: {
      en: ['impact sounds small', 'effect disappears on phones', 'sfx is muddy', 'one sample is not enough'],
      fr: ['impact riquiqui', 'effet absent sur téléphone', 'effet brouillon', 'un seul sample ne suffit pas'],
    },
    vaguePrompt: {
      en: 'Make this hit sound huge.',
      fr: 'Fais sonner ce choc énorme.',
    },
    promptTemplate: {
      en: 'Layer the impact: sub at 40 to 80 Hz, mid crack at 500 Hz to 2 kHz, airy tail above 6 kHz, each filtered to its own range.',
      fr: 'Superpose l’impact : sub de 40 à 80 Hz, claquement médium de 500 Hz à 2 kHz, queue aérienne au-dessus de 6 kHz, chacun filtré sur sa plage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this hit sound huge.', fr: 'Fais sonner ce choc énorme.' },
      precise: { en: 'Three filtered layers: sub 40-80 Hz, mid crack, airy tail above 6 kHz.', fr: 'Trois couches filtrées : sub 40-80 Hz, claquement médium, queue au-dessus de 6 kHz.' },
      outcome: { en: 'The hit feels big and still reads on small speakers.', fr: 'Le choc paraît énorme et reste lisible sur petits haut-parleurs.' },
    },
  },
  {
    id: 'reverse-cymbal-pre-verb',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Reverse Cymbal / Pre-Verb',
    localTerm: { fr: 'Cymbale inversée / pré-réverbe' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A reversed cymbal or reverb tail that swells up into a cut or a word.',
      fr: 'Une cymbale ou une queue de réverbe inversée qui monte jusqu’à une coupe ou un mot.',
    },
    whyItMatters: {
      en: 'It announces a moment just before it happens.',
      fr: 'Elle annonce un moment juste avant qu’il arrive.',
    },
    symptoms: {
      en: ['transition feels abrupt', 'need anticipation', 'reveal lands flat', 'word should be pulled in'],
      fr: ['transition brutale', 'besoin d’anticipation', 'révélation plate', 'aspirer vers un mot'],
    },
    vaguePrompt: {
      en: 'Add a sucking-in sound before the reveal.',
      fr: 'Ajoute un son d’aspiration avant la révélation.',
    },
    promptTemplate: {
      en: 'Add a 1.5 s reverse cymbal ending exactly on the reveal frame, cut dead on the hit.',
      fr: 'Ajoute une cymbale inversée de 1,5 s finissant pile sur l’image de révélation, coupée net à l’impact.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 200, freqAfter: 800 },
  },
  {
    id: 'impact-sub-hit',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Impact Sub-Hit',
    localTerm: { fr: 'Coup de sub' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short deep thump that gives physical weight to a title or a cut.',
      fr: 'Un coup grave et court qui donne un poids physique à un titre ou une coupe.',
    },
    whyItMatters: {
      en: 'It asks for low-end punch rather than a loud effect.',
      fr: 'Il demande du poids dans les graves plutôt qu’un effet fort.',
    },
    symptoms: {
      en: ['title card lacks weight', 'transition feels light', 'need a thud', 'no punch on reveal'],
      fr: ['carton sans poids', 'transition légère', 'besoin d’un coup sourd', 'révélation sans impact'],
    },
    vaguePrompt: {
      en: 'Add a deep boom on the title.',
      fr: 'Ajoute un boum grave sur le titre.',
    },
    promptTemplate: {
      en: 'Place a sub-hit at 50 Hz, 600 ms decay, on the title frame, with a quiet click on top for small speakers.',
      fr: 'Place un coup de sub à 50 Hz, déclin de 600 ms, sur l’image du titre, avec un léger clic pour les petits haut-parleurs.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 200, freqAfter: 50 },
  },
  {
    id: 'glitch-stutter-edit',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Glitch / Stutter Edit',
    localTerm: { fr: 'Glitch / répétition hachée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tiny slices of audio repeated or scrambled in rhythm for a digital hiccup.',
      fr: 'De minuscules tranches de son répétées ou mélangées en rythme, comme un hoquet numérique.',
    },
    whyItMatters: {
      en: 'It specifies a rhythmic edit, not random distortion.',
      fr: 'Il précise un montage rythmique, pas une distorsion au hasard.',
    },
    symptoms: {
      en: ['need a digital error feel', 'transition too smooth', 'emphasize a word', 'tech moment'],
      fr: ['effet bug numérique', 'transition trop lisse', 'appuyer un mot', 'moment technologique'],
    },
    vaguePrompt: {
      en: 'Make it sound glitchy.',
      fr: 'Donne un effet bug.',
    },
    promptTemplate: {
      en: 'Stutter the last syllable in 1/16 slices for half a beat, then cut clean into the next section.',
      fr: 'Répète la dernière syllabe en tranches de 1/16 pendant un demi-temps, puis coupe net vers la suite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it sound glitchy.', fr: 'Donne un effet bug.' },
      precise: { en: 'Repeat the last syllable in 1/16 slices for half a beat, then hard cut.', fr: 'Répète la dernière syllabe en 1/16 sur un demi-temps, puis coupe franche.' },
      outcome: { en: 'The listener feels a controlled, rhythmic malfunction.', fr: 'On perçoit un bug rythmé et maîtrisé.' },
    },
  },
  {
    id: 'pitch-envelope-drop',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'Pitch Envelope Drop',
    localTerm: { fr: 'Chute d’enveloppe de hauteur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A pitch that falls quickly or slowly after the note starts.',
      fr: 'Une hauteur qui chute, vite ou lentement, après le début de la note.',
    },
    whyItMatters: {
      en: 'It shapes kicks, lasers and tape-stop effects with one idea.',
      fr: 'Elle façonne kicks, lasers et effets d’arrêt de bande.',
    },
    symptoms: {
      en: ['kick lacks punch', 'need a falling laser', 'power-down sound', 'bass drop into silence'],
      fr: ['kick mou', 'laser descendant', 'bruit d’extinction', 'basse qui chute vers le silence'],
    },
    vaguePrompt: {
      en: 'Make the sound fall down in pitch.',
      fr: 'Fais descendre la hauteur du son.',
    },
    promptTemplate: {
      en: 'Apply a pitch envelope falling two octaves over 80 ms on a sine wave to build a punchy kick.',
      fr: 'Applique une enveloppe qui descend de deux octaves en 80 ms sur une sinusoïde pour un kick percutant.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 110 },
  },
  {
    id: 'granular-texture',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'Granular Texture',
    localTerm: { fr: 'Texture granulaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sound rebuilt from thousands of tiny grains of a sample, creating clouds and shimmering textures.',
      fr: 'Un son reconstruit à partir de milliers de minuscules grains d’un échantillon, en nuages scintillants.',
    },
    whyItMatters: {
      en: 'It names the method behind frozen, evolving atmospheres.',
      fr: 'Il nomme la méthode des ambiances figées et mouvantes.',
    },
    symptoms: {
      en: ['need an otherworldly bed', 'freeze a moment', 'sample into a pad', 'evolving shimmer'],
      fr: ['nappe d’un autre monde', 'figer un instant', 'transformer un sample en nappe', 'scintillement évolutif'],
    },
    vaguePrompt: {
      en: 'Turn this sound into a dreamy cloud.',
      fr: 'Transforme ce son en nuage rêveur.',
    },
    promptTemplate: {
      en: 'Granulate the vocal sample: 80 ms grains, high density, random position 10%, slow pitch spread, long reverb.',
      fr: 'Granule l’échantillon vocal : grains de 80 ms, forte densité, position aléatoire 10 %, légère dispersion de hauteur, longue réverbe.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 440, detune: 25 },
  },
  {
    id: 'fm-metallic-tone',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'FM Metallic Tone',
    localTerm: { fr: 'Timbre métallique FM' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One oscillator modulates another\'s frequency, producing bell-like or metallic partials.',
      fr: 'Un oscillateur module la fréquence d’un autre et produit des partiels de cloche ou métalliques.',
    },
    whyItMatters: {
      en: 'It asks for metal through synthesis instead of hunting samples.',
      fr: 'Il obtient du métal par synthèse sans chercher de samples.',
    },
    symptoms: {
      en: ['need a bell sound', 'robotic clang', 'digital metallic ping', 'glassy keys'],
      fr: ['besoin d’une cloche', 'clang robotique', 'ping métallique', 'clavier cristallin'],
    },
    vaguePrompt: {
      en: 'Make a metallic robot sound.',
      fr: 'Crée un son métallique de robot.',
    },
    promptTemplate: {
      en: 'Build an FM patch with a non-integer ratio 1:1.41, fast decay, index falling over 300 ms.',
      fr: 'Crée un patch FM au ratio non entier 1:1,41, déclin rapide, indice qui retombe en 300 ms.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 440, freqAfter: 620 },
  },
  {
    id: 'additive-pad',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'Additive Pad',
    localTerm: { fr: 'Nappe additive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sustained chord sound built by stacking sine-wave partials with separate levels.',
      fr: 'Un son tenu construit en empilant des partiels sinusoïdaux au niveau réglable.',
    },
    whyItMatters: {
      en: 'It gives precise, clean control of brightness over time.',
      fr: 'Elle offre un contrôle précis et propre de la brillance dans le temps.',
    },
    symptoms: {
      en: ['pad is too buzzy', 'need a pure ambient bed', 'organ-like warmth', 'smooth evolving harmonics'],
      fr: ['nappe trop bourdonnante', 'fond ambiant pur', 'chaleur d’orgue', 'harmoniques qui évoluent'],
    },
    vaguePrompt: {
      en: 'Make a soft background pad.',
      fr: 'Fais une nappe douce en fond.',
    },
    promptTemplate: {
      en: 'Design an additive pad: partials 1, 2, 3, 5 with decreasing levels, 2 s attack, upper partials fading in slowly.',
      fr: 'Conçois une nappe additive : partiels 1, 2, 3, 5 à niveaux décroissants, attaque de 2 s, partiels aigus en entrée lente.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 220, detune: 12 },
  },
  {
    id: 'noise-sweep-filter',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Noise Sweep Filter',
    localTerm: { fr: 'Balayage de bruit filtré' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'White noise passed through a moving filter to create a rising or falling whoosh.',
      fr: 'Du bruit blanc traversant un filtre mobile pour créer un souffle montant ou descendant.',
    },
    whyItMatters: {
      en: 'It gives a custom transition timed exactly to the cut.',
      fr: 'Il donne une transition sur mesure, calée sur la coupe.',
    },
    symptoms: {
      en: ['need a riser', 'transition has no motion', 'stock whoosh does not fit', 'build up to the drop'],
      fr: ['besoin d’un riser', 'transition sans mouvement', 'le whoosh de banque ne colle pas', 'montée vers le drop'],
    },
    vaguePrompt: {
      en: 'Add a rising wind sound.',
      fr: 'Ajoute un souffle qui monte.',
    },
    promptTemplate: {
      en: 'Sweep white noise with a low-pass from 300 Hz to 12 kHz over 4 bars, resonance 30%, cut on the downbeat.',
      fr: 'Balaie du bruit blanc avec un passe-bas de 300 Hz à 12 kHz sur 4 mesures, résonance 30 %, coupe au premier temps.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 300, freqAfter: 8000, noteHz: 220 },
  },
  {
    id: 'lfo-modulation',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'LFO Modulation',
    localTerm: { fr: 'Modulation par LFO' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A slow oscillator, below hearing range, that moves a parameter such as volume, pitch or filter.',
      fr: 'Un oscillateur lent, sous le seuil d’audition, qui fait bouger volume, hauteur ou filtre.',
    },
    whyItMatters: {
      en: 'It states what moves, how fast and how deep.',
      fr: 'Il précise ce qui bouge, à quelle vitesse et avec quelle amplitude.',
    },
    symptoms: {
      en: ['sound is static', 'want a wobble', 'tremolo feel', 'pad needs movement'],
      fr: ['son figé', 'effet wobble', 'sensation de trémolo', 'nappe sans mouvement'],
    },
    vaguePrompt: {
      en: 'Make the sound wobble.',
      fr: 'Fais onduler le son.',
    },
    promptTemplate: {
      en: 'Route an LFO to filter cutoff, synced to 1/8 notes, sine shape, moderate depth.',
      fr: 'Envoie un LFO sur la coupure du filtre, calé à la croche, forme sinus, amplitude modérée.',
    },
    demoSpec: { kind: 'audio-preset', freqBefore: 220, freqAfter: 220, detune: 20 },
  },
  {
    id: 'envelope-follower',
    domain: 'audio',
    subCategory: { en: 'Synthesis', fr: 'Synthèse' },
    term: 'Envelope Follower',
    localTerm: { fr: 'Suiveur d’enveloppe' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A detector that turns the loudness of one sound into a control signal for another parameter.',
      fr: 'Un détecteur qui transforme le niveau d’un son en signal de contrôle pour un autre réglage.',
    },
    whyItMatters: {
      en: 'It makes effects react to the performance.',
      fr: 'Il fait réagir les effets au jeu.',
    },
    symptoms: {
      en: ['auto-wah effect', 'make visuals or filter follow voice', 'effect should react', 'dynamic filtering'],
      fr: ['effet auto-wah', 'filtre qui suit la voix', 'effet réactif', 'filtrage dynamique'],
    },
    vaguePrompt: {
      en: 'Make the filter follow my voice.',
      fr: 'Fais suivre ma voix par le filtre.',
    },
    promptTemplate: {
      en: 'Use an envelope follower on the drum loop to open the synth filter: fast attack, 150 ms release, range 400 Hz to 4 kHz.',
      fr: 'Utilise un suiveur d’enveloppe sur la boucle de batterie pour ouvrir le filtre du synthé : attaque rapide, relâchement 150 ms, plage 400 Hz à 4 kHz.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 400, freqAfter: 4000, noteHz: 220 },
  },
  {
    id: 'sample-rate-44-1-vs-48-khz',
    domain: 'audio',
    subCategory: { en: 'Formats', fr: 'Formats' },
    term: 'Sample Rate (44.1 vs 48 kHz)',
    localTerm: { fr: 'Fréquence d’échantillonnage (44,1 ou 48 kHz)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How many samples per second are stored: 44.1 kHz is the music standard, 48 kHz the video one.',
      fr: 'Le nombre d’échantillons par seconde : 44,1 kHz est la norme musique, 48 kHz la norme vidéo.',
    },
    whyItMatters: {
      en: 'Matching the project rate avoids drift and resampling surprises.',
      fr: 'Accorder la fréquence du projet évite décalages et rééchantillonnages.',
    },
    symptoms: {
      en: ['audio drifts from video', 'wrong speed or pitch', 'which export setting', 'crackles after import'],
      fr: ['le son se décale de l’image', 'vitesse ou hauteur fausse', 'quel réglage d’export', 'craquements après import'],
    },
    vaguePrompt: {
      en: 'What audio setting should I use?',
      fr: 'Quel réglage audio utiliser ?',
    },
    promptTemplate: {
      en: 'Set the whole video project to 48 kHz and convert the 44.1 kHz music files with high-quality resampling before editing.',
      fr: 'Passe tout le projet vidéo en 48 kHz et convertis les musiques 44,1 kHz avec un rééchantillonnage de qualité avant montage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'What audio setting should I use?', fr: 'Quel réglage audio utiliser ?' },
      precise: { en: 'Project and export at 48 kHz, convert 44.1 kHz sources first.', fr: 'Projet et export en 48 kHz, sources 44,1 kHz converties d’abord.' },
      outcome: { en: 'Sound stays locked to picture.', fr: 'Le son reste calé sur l’image.' },
    },
  },
  {
    id: 'bit-depth-16-vs-24',
    domain: 'audio',
    subCategory: { en: 'Formats', fr: 'Formats' },
    term: 'Bit Depth (16 vs 24-bit)',
    localTerm: { fr: 'Résolution (16 ou 24 bits)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The precision of each sample: more bits mean a lower digital noise floor.',
      fr: 'La précision de chaque échantillon : plus de bits donnent un bruit numérique plus bas.',
    },
    whyItMatters: {
      en: 'Recording in 24-bit allows lower input levels without penalty.',
      fr: 'Enregistrer en 24 bits permet des niveaux d’entrée plus bas sans pénalité.',
    },
    symptoms: {
      en: ['afraid of clipping', 'quiet take is noisy', 'which recording format', 'editing headroom'],
      fr: ['peur de saturer', 'prise faible et bruitée', 'quel format d’enregistrement', 'marge au montage'],
    },
    vaguePrompt: {
      en: 'Record in the best quality.',
      fr: 'Enregistre en meilleure qualité.',
    },
    promptTemplate: {
      en: 'Record 24-bit WAV with peaks around -12 dBFS; deliver 16-bit only if the platform asks, with dither.',
      fr: 'Enregistre en WAV 24 bits avec des pics vers -12 dBFS ; livre en 16 bits seulement si on le demande, avec dither.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Record in the best quality.', fr: 'Enregistre en meilleure qualité.' },
      precise: { en: 'Capture 24-bit, peaks near -12 dBFS, dither when exporting 16-bit.', fr: 'Capture en 24 bits, pics vers -12 dBFS, dither à l’export 16 bits.' },
      outcome: { en: 'Safe levels with no audible noise cost.', fr: 'Des niveaux sûrs sans bruit audible en plus.' },
    },
  },
  {
    id: 'lossless-wav-vs-mp3-aac',
    domain: 'audio',
    subCategory: { en: 'Formats', fr: 'Formats' },
    term: 'Lossless WAV vs MP3/AAC',
    localTerm: { fr: 'WAV sans perte ou MP3/AAC' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'WAV keeps every sample; MP3 and AAC discard data to shrink files.',
      fr: 'Le WAV garde tous les échantillons ; MP3 et AAC jettent des données pour réduire le poids.',
    },
    whyItMatters: {
      en: 'Lossy files should be the last step, not the working material.',
      fr: 'Le format compressé doit être la dernière étape, pas la matière de travail.',
    },
    symptoms: {
      en: ['artifacts after several exports', 'swirly highs', 'file too big', 'which format to send'],
      fr: ['artefacts après plusieurs exports', 'aigus qui gazouillent', 'fichier trop lourd', 'quel format envoyer'],
    },
    vaguePrompt: {
      en: 'Export it in good quality.',
      fr: 'Exporte en bonne qualité.',
    },
    promptTemplate: {
      en: 'Keep a 24-bit WAV master, then encode one AAC 320 kbps copy for upload, never re-encoding a lossy file.',
      fr: 'Garde un master WAV 24 bits, puis encode une copie AAC 320 kbps pour l’envoi, sans jamais réencoder un fichier compressé.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 12000, freqAfter: 3000, noteHz: 1000 },
  },
  {
    id: 'loudness-penalty',
    domain: 'audio',
    subCategory: { en: 'Loudness', fr: 'Niveau sonore' },
    term: 'Loudness Penalty (YouTube/Spotify)',
    localTerm: { fr: 'Pénalité de volume (YouTube/Spotify)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The volume reduction a platform applies when a file is louder than its playback reference, around -14 LUFS.',
      fr: 'La baisse de volume appliquée par une plateforme quand un fichier dépasse sa référence, autour de -14 LUFS.',
    },
    whyItMatters: {
      en: 'Crushing a master to be louder then gains nothing.',
      fr: 'Écraser un master pour gagner du volume ne sert alors à rien.',
    },
    symptoms: {
      en: ['my video plays quieter', 'loud master sounds flat online', 'platform turned it down', 'which LUFS target'],
      fr: ['ma vidéo est moins forte en ligne', 'master écrasé qui sonne plat', 'la plateforme a baissé le son', 'quelle cible LUFS'],
    },
    vaguePrompt: {
      en: 'Make it as loud as possible for YouTube.',
      fr: 'Mets le son au maximum pour YouTube.',
    },
    promptTemplate: {
      en: 'Master to about -14 LUFS integrated with -1 dBTP, and tell me the estimated turn-down for my current file.',
      fr: 'Masterise vers -14 LUFS intégré avec -1 dBTP, et indique la baisse estimée de mon fichier actuel.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make it as loud as possible for YouTube.', fr: 'Mets le son au maximum pour YouTube.' },
      precise: { en: 'Target -14 LUFS integrated, -1 dBTP, keep dynamics.', fr: 'Cible -14 LUFS intégré, -1 dBTP, dynamique préservée.' },
      outcome: { en: 'Playback level is close to other content and punch is preserved.', fr: 'Le niveau est proche des autres contenus et le punch reste.' },
    },
  },
  {
    id: 'stem-separation',
    domain: 'audio',
    subCategory: { en: 'AI music', fr: 'Musique IA' },
    term: 'Stem Separation',
    localTerm: { fr: 'Séparation de stems' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Splitting a finished song into vocals, drums, bass and other parts, usually with AI.',
      fr: 'Découper un morceau fini en voix, batterie, basse et reste, généralement avec une IA.',
    },
    whyItMatters: {
      en: 'It lets you remix or clear the voice range without the original session.',
      fr: 'Elle permet de remixer ou libérer la place de la voix sans le projet d’origine.',
    },
    symptoms: {
      en: ['remove vocals from a song', 'AI music vocals too loud', 'need only the drums', 'music fights narration'],
      fr: ['retirer le chant', 'chant d’une musique IA trop fort', 'garder la batterie', 'musique contre narration'],
    },
    vaguePrompt: {
      en: 'Take the singer out of this song.',
      fr: 'Enlève le chant de ce morceau.',
    },
    promptTemplate: {
      en: 'Separate this licensed track into vocals, drums, bass and other; mute vocals and check for watery artifacts.',
      fr: 'Sépare ce morceau sous licence en voix, batterie, basse et reste ; coupe la voix et vérifie les artefacts liquides.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Take the singer out of this song.', fr: 'Enlève le chant de ce morceau.' },
      precise: { en: 'Split into four stems, mute vocals, check for bleed and watery artifacts.', fr: 'Quatre stems, voix coupée, contrôle des fuites et artefacts liquides.' },
      outcome: { en: 'You get a clean bed under the narration.', fr: 'Tu obtiens un fond propre sous la narration.' },
    },
  },
  {
    id: 'tempo-map-grid',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Tempo Map / Grid',
    localTerm: { fr: 'Carte de tempo / grille' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The timeline of beats and tempo changes that edits and notes snap to.',
      fr: 'La ligne des temps et changements de tempo sur laquelle se calent coupes et notes.',
    },
    whyItMatters: {
      en: 'It lets cuts land on beats instead of near them.',
      fr: 'Elle permet de couper sur le temps et non à côté.',
    },
    symptoms: {
      en: ['cuts miss the beat', 'loop drifts', 'song speeds up', 'cannot sync edits'],
      fr: ['coupes hors rythme', 'boucle qui dérive', 'le morceau accélère', 'synchro impossible'],
    },
    vaguePrompt: {
      en: 'Sync my edit with the music.',
      fr: 'Cale mon montage sur la musique.',
    },
    promptTemplate: {
      en: 'Detect the tempo, set the grid with beat 1 on the first downbeat, and give me timestamps every 4 bars for cuts.',
      fr: 'Détecte le tempo, pose la grille avec le temps 1 sur le premier temps fort, et donne les repères toutes les 4 mesures pour couper.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Sync my edit with the music.', fr: 'Cale mon montage sur la musique.' },
      precise: { en: 'Detect BPM, align bar 1, list cut points every 4 bars.', fr: 'Détecte le BPM, cale la mesure 1, liste les coupes toutes les 4 mesures.' },
      outcome: { en: 'Cuts and accents hit on the beat.', fr: 'Coupes et accents tombent sur le temps.' },
    },
  },
  {
    id: 'swing-groove-quantize',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Swing / Groove Quantize',
    localTerm: { fr: 'Quantification swing / groove' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Snapping notes to a grid where offbeats are slightly delayed to create feel.',
      fr: 'Caler les notes sur une grille où les contretemps sont légèrement retardés.',
    },
    whyItMatters: {
      en: 'It separates a human groove from a mechanical loop.',
      fr: 'Il distingue un groove humain d’une boucle mécanique.',
    },
    symptoms: {
      en: ['beat sounds robotic', 'hip-hop feel needed', 'too straight', 'drums lack bounce'],
      fr: ['rythme robotique', 'feeling hip-hop', 'trop raide', 'batterie sans rebond'],
    },
    vaguePrompt: {
      en: 'Make the beat feel less robotic.',
      fr: 'Rends le rythme moins robotique.',
    },
    promptTemplate: {
      en: 'Quantize hi-hats to 1/16 with 57% swing and 80% strength, keeping kick and snare on the grid.',
      fr: 'Quantifie les charlestons en 1/16 avec 57 % de swing et 80 % de force, kick et caisse claire restant sur la grille.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.6,0,0.4,1], durationMs: 1200 },
  },
  {
    id: 'call-and-response',
    domain: 'audio',
    subCategory: { en: 'AI music', fr: 'Musique IA' },
    term: 'Call-and-Response Melody',
    localTerm: { fr: 'Mélodie question-réponse' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short musical phrase answered by a second one.',
      fr: 'Une courte phrase musicale à laquelle une seconde répond.',
    },
    whyItMatters: {
      en: 'It gives a generator a clear melodic structure instead of wandering notes.',
      fr: 'Elle donne au générateur une structure claire au lieu de notes errantes.',
    },
    symptoms: {
      en: ['melody wanders', 'hook not memorable', 'need dialogue between instruments', 'AI song lacks structure'],
      fr: ['mélodie qui erre', 'refrain oubliable', 'dialogue entre instruments', 'morceau IA sans structure'],
    },
    vaguePrompt: {
      en: 'Write a catchy melody.',
      fr: 'Écris une mélodie accrocheuse.',
    },
    promptTemplate: {
      en: 'Music prompt: 2-bar synth call answered by a 2-bar bass reply, same rhythm, reply ending on the root note.',
      fr: 'Prompt musique : appel synthé de 2 mesures, réponse basse de 2 mesures, même rythme, réponse finissant sur la tonique.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Write a catchy melody.', fr: 'Écris une mélodie accrocheuse.' },
      precise: { en: 'Two-bar lead call, two-bar bass answer ending on the root.', fr: 'Appel de 2 mesures au lead, réponse de 2 mesures à la basse finissant sur la tonique.' },
      outcome: { en: 'The hook is easy to remember.', fr: 'Le motif se retient facilement.' },
    },
  },
  {
    id: 'tension-and-release',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Tension-and-Release Cadence',
    localTerm: { fr: 'Cadence tension-détente' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Building unstable harmony or energy, then resolving it.',
      fr: 'Construire une harmonie ou une énergie instable, puis la résoudre.',
    },
    whyItMatters: {
      en: 'It tells the music where to create suspense and where to relax.',
      fr: 'Elle indique à la musique où créer le suspense et où relâcher.',
    },
    symptoms: {
      en: ['music has no payoff', 'constant energy', 'reveal needs resolution', 'score feels flat'],
      fr: ['musique sans aboutissement', 'énergie constante', 'révélation sans résolution', 'musique plate'],
    },
    vaguePrompt: {
      en: 'Make the music more emotional.',
      fr: 'Rends la musique plus émouvante.',
    },
    promptTemplate: {
      en: 'Hold a suspended chord with rising pulse for 8 bars, then resolve to the tonic exactly on the reveal at 0:42.',
      fr: 'Tiens un accord suspendu avec une pulsation qui monte sur 8 mesures, puis résous sur la tonique à la révélation à 0:42.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the music more emotional.', fr: 'Rends la musique plus émouvante.' },
      precise: { en: 'Eight bars of suspended build, resolution to tonic on the reveal.', fr: 'Huit mesures de montée suspendue, résolution sur la tonique à la révélation.' },
      outcome: { en: 'The viewer feels relief at the key moment.', fr: 'Le spectateur ressent la détente au bon moment.' },
    },
  },
  {
    id: 'bridge-pre-chorus',
    domain: 'audio',
    subCategory: { en: 'AI music', fr: 'Musique IA' },
    term: 'Bridge / Pre-Chorus',
    localTerm: { fr: 'Pont / pré-refrain' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A pre-chorus builds into the chorus; a bridge is a contrasting section, often late in the song.',
      fr: 'Le pré-refrain prépare le refrain ; le pont est une section contrastée, souvent vers la fin.',
    },
    whyItMatters: {
      en: 'Section names steer AI song generators.',
      fr: 'Les noms de sections guident les générateurs de chansons.',
    },
    symptoms: {
      en: ['song repeats too much', 'chorus arrives abruptly', 'need a change late in the track', 'AI lyrics loop'],
      fr: ['chanson répétitive', 'refrain brutal', 'changement vers la fin', 'paroles IA en boucle'],
    },
    vaguePrompt: {
      en: 'Make the song less repetitive.',
      fr: 'Rends la chanson moins répétitive.',
    },
    promptTemplate: {
      en: 'Structure: [Verse][Pre-Chorus, rising][Chorus][Verse][Chorus][Bridge, stripped back, new chords][Chorus].',
      fr: 'Structure : [Verse][Pre-Chorus, montée][Chorus][Verse][Chorus][Bridge, dépouillé, nouveaux accords][Chorus].',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the song less repetitive.', fr: 'Rends la chanson moins répétitive.' },
      precise: { en: 'Tag sections: pre-chorus rising, bridge stripped back with new chords.', fr: 'Sections balisées : pré-refrain en montée, pont dépouillé avec nouveaux accords.' },
      outcome: { en: 'The song develops and the last chorus feels bigger.', fr: 'La chanson évolue et le dernier refrain paraît plus grand.' },
    },
  },
  {
    id: 'outro-fade-out',
    domain: 'audio',
    subCategory: { en: 'Music structure', fr: 'Structure musicale' },
    term: 'Outro Fade-Out',
    localTerm: { fr: 'Fondu de sortie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The music gradually lowers to silence during the ending.',
      fr: 'La musique descend progressivement jusqu’au silence à la fin.',
    },
    whyItMatters: {
      en: 'It gives a length and a finish instead of an abrupt stop.',
      fr: 'Il fixe une durée et une fin propre au lieu d’un arrêt brusque.',
    },
    symptoms: {
      en: ['music stops suddenly', 'end screen feels cut', 'video ends awkwardly', 'track longer than video'],
      fr: ['la musique s’arrête net', 'écran de fin coupé', 'fin de vidéo gênante', 'morceau plus long que la vidéo'],
    },
    vaguePrompt: {
      en: 'End the music nicely.',
      fr: 'Termine joliment la musique.',
    },
    promptTemplate: {
      en: 'Fade the music out over the last 4 s with an exponential curve, after the final sentence ends.',
      fr: 'Fais un fondu de sortie sur les 4 dernières secondes, courbe exponentielle, après la dernière phrase.',
    },
    demoSpec: { kind: 'easing', beforeBezier: [0,0,1,1], afterBezier: [0.4,0,1,1], durationMs: 2500 },
  },
  {
    id: 'foley-footsteps-sync',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Foley Footsteps Sync',
    localTerm: { fr: 'Synchro des bruits de pas' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Placing each footstep sound on the exact frame where a foot lands, matching the surface.',
      fr: 'Poser chaque bruit de pas sur l’image exacte du contact, selon la surface.',
    },
    whyItMatters: {
      en: 'It makes movement believable, especially in generated video.',
      fr: 'Elle rend le mouvement crédible, surtout sur une vidéo générée.',
    },
    symptoms: {
      en: ['walking feels silent or fake', 'steps out of sync', 'wrong floor sound', 'AI clip has no sound'],
      fr: ['marche muette ou fausse', 'pas décalés', 'mauvais sol', 'clip IA sans son'],
    },
    vaguePrompt: {
      en: 'Add footstep sounds.',
      fr: 'Ajoute des bruits de pas.',
    },
    promptTemplate: {
      en: 'Sync footsteps to each heel contact, gravel surface, vary 4 samples, softer as the person walks away.',
      fr: 'Cale un pas sur chaque contact du talon, sol gravier, 4 échantillons alternés, plus faible quand la personne s’éloigne.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add footstep sounds.', fr: 'Ajoute des bruits de pas.' },
      precise: { en: 'One varied gravel step per heel contact, fading with distance.', fr: 'Un pas sur gravier varié à chaque contact, atténué avec la distance.' },
      outcome: { en: 'The walk feels physically present.', fr: 'La marche devient physiquement présente.' },
    },
  },
  {
    id: 'ambience-crossfade-bed',
    domain: 'audio',
    subCategory: { en: 'Sound design', fr: 'Design sonore' },
    term: 'Ambience Crossfade Bed',
    localTerm: { fr: 'Fond d’ambiance en fondu croisé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A continuous background sound that blends smoothly from one location to the next.',
      fr: 'Un fond sonore continu qui glisse en douceur d’un lieu au suivant.',
    },
    whyItMatters: {
      en: 'It hides picture cuts and keeps silence from feeling broken.',
      fr: 'Il masque les coupes et évite les trous de silence.',
    },
    symptoms: {
      en: ['background jumps at cuts', 'scene change sounds abrupt', 'dead silence between clips', 'location sound mismatch'],
      fr: ['fond qui saute aux coupes', 'changement de lieu brutal', 'silence mort entre clips', 'ambiances incohérentes'],
    },
    vaguePrompt: {
      en: 'Smooth the background between scenes.',
      fr: 'Adoucis le fond entre les scènes.',
    },
    promptTemplate: {
      en: 'Lay ambience beds under each location and crossfade them over 1.5 s, starting before the picture cut.',
      fr: 'Pose une ambiance par lieu et fais un fondu croisé de 1,5 s qui commence avant la coupe image.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Smooth the background between scenes.', fr: 'Adoucis le fond entre les scènes.' },
      precise: { en: '1.5 s ambience crossfade starting just before each scene cut.', fr: 'Fondu croisé d’ambiance de 1,5 s démarrant avant chaque coupe.' },
      outcome: { en: 'Scene changes flow without holes.', fr: 'Les changements de scène s’enchaînent sans trou.' },
    },
  },
  {
    id: 'spatial-reverb-distance',
    domain: 'audio',
    subCategory: { en: 'Mixing', fr: 'Mixage' },
    term: 'Spatial Reverb Distance',
    localTerm: { fr: 'Distance par réverbération' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Placing a source near or far with reverb amount, pre-delay, level and high-frequency loss.',
      fr: 'Placer une source près ou loin avec la réverbe, le pré-délai, le niveau et la perte d’aigus.',
    },
    whyItMatters: {
      en: 'It describes depth, which panning alone cannot.',
      fr: 'Il décrit la profondeur, ce que le panoramique seul ne fait pas.',
    },
    symptoms: {
      en: ['everything sounds equally close', 'distant shout needed', 'no depth in the scene', 'off-screen voice'],
      fr: ['tout sonne aussi proche', 'cri lointain', 'scène sans profondeur', 'voix hors champ'],
    },
    vaguePrompt: {
      en: 'Make that voice sound far away.',
      fr: 'Fais sonner cette voix au loin.',
    },
    promptTemplate: {
      en: 'Push the voice back: -8 dB, low-pass at 5 kHz, more reverb, shorter pre-delay than the foreground.',
      fr: 'Éloigne la voix : -8 dB, passe-bas à 5 kHz, plus de réverbe, pré-délai plus court qu’au premier plan.',
    },
    demoSpec: { kind: 'audio-preset', filterType: 'lowpass', freqBefore: 12000, freqAfter: 2500, noteHz: 440 },
  },
]
