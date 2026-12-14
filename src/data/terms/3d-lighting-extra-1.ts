import type { TermEntry } from '../../types/dictionary.ts'

export const LIGHTING_3D_EXTRA_1_TERMS: TermEntry[] = [
  {
    id: 'hemisphere-light',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Hemisphere Light',
    localTerm: { fr: 'Lumière hémisphérique (ciel / sol)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An ambient two-color light source that blends a sky color from above into a ground bounce color from below across surface normals.',
      fr: 'Une source ambiante bicolore qui fond une teinte de ciel venant du haut vers une teinte de rebond du sol venant du bas selon l’orientation des faces.',
    },
    whyItMatters: {
      en: 'Unlike flat single-color AmbientLight that washes out all 3D form, HemisphereLight preserves top-vs-bottom volume at almost zero GPU cost.',
      fr: 'Contrairement à une AmbientLight monochrome qui écrase les volumes, la HemisphereLight conserve le relief haut/bas pour un coût GPU quasi nul.',
    },
    symptoms: {
      en: ['AmbientLight makes 3D model look completely flat', 'cheap outdoor sky and ground fill in Three.js', 'underside of mesh looks identical to top', 'lightweight mobile ambient fill'],
      fr: ['AmbientLight écrase complètement le relief du modèle 3D', 'remplissage extérieur ciel et sol léger dans Three.js', 'le dessous de l’objet a la même couleur que le dessus', 'éclairage ambiant léger pour mobile'],
    },
    vaguePrompt: {
      en: 'Add soft outdoor ambient light so shadows are not black without making the 3D object look flat.',
      fr: 'Ajoute une lumière ambiante extérieure douce pour déboucher les ombres sans aplatir l’objet 3D.',
    },
    promptTemplate: {
      en: 'Replace flat AmbientLight with a Three.js HemisphereLight(0xdbeafe, 0x4a3b2c, 0.65) so upward normals catch cool sky blue while downward faces pick up warm earth bounce.',
      fr: 'Remplace l’AmbientLight uniforme par une HemisphereLight(0xdbeafe, 0x4a3b2c, 0.65) dans Three.js afin que les faces tournées vers le haut prennent le bleu du ciel et le dessous un rebond chaud du sol.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#2b2118', '#5c4633', '#7f8fa6', '#b8d4f5', '#e8f3ff'],
      bgBefore: '#6e737b',
      fgBefore: '#cfd4dc',
      bgAfter: '#2b2118',
      fgAfter: '#cfe6ff',
      sample: {
        en: 'Cool sky zenith blends into warm ground bounce',
        fr: 'Le bleu zénithal du ciel fond vers le rebond chaud du sol',
      },
    },
  },
  {
    id: 'area-light-softbox',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Area Light / Softbox',
    localTerm: { fr: 'Lumière surfacique (boîte à lumière)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A rectangular or disc emitter with real physical width and height that wraps soft specular gradients and feathered shadows around a subject.',
      fr: 'Une source rectangulaire ou circulaire dotée d’une vraie largeur physique qui enveloppe le sujet de reflets dégradés et d’ombres très douces.',
    },
    whyItMatters: {
      en: 'Point lights create tiny pinprick glare and razor-harsh shadows; large area lights are the secret behind luxury product photography and studio portraits.',
      fr: 'Une lampe ponctuelle produit un point blanc agressif et des ombres dures ; une large boîte à lumière est la clé des rendus produits haut de gamme.',
    },
    symptoms: {
      en: ['tiny harsh white dot reflection on glossy product', 'luxury studio packshot soft reflection strip', 'RectAreaLight in Three.js', 'shadows are too sharp for indoor portrait'],
      fr: ['petit point blanc agressif sur un objet brillant', 'long bandeau de reflet doux style studio photo', 'RectAreaLight dans Three.js', 'ombres trop dures pour un portrait ou packshot'],
    },
    vaguePrompt: {
      en: 'Give this 3D phone render smooth studio reflections like an Apple product commercial.',
      fr: 'Donne à ce rendu 3D de téléphone de grands reflets doux de studio comme dans une pub Apple.',
    },
    promptTemplate: {
      en: 'Initialize RectAreaLightUniformsLib and place a large 2.4m x 1.2m RectAreaLight (intensity 6, 45 degrees camera-left, tilted toward the chassis) to cast a broad, soft specular ribbon across the anodized aluminum.',
      fr: 'Initialise RectAreaLightUniformsLib et place une grande RectAreaLight de 2,4 m x 1,2 m (intensité 6, à 45 degrés à gauche, inclinée vers le châssis) pour dessiner un large ruban spéculaire doux sur l’aluminium.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0d0f14', '#1d222d', '#546075', '#b9c7dc', '#f6f9ff'],
      bgBefore: '#14161c',
      fgBefore: '#ffffff',
      bgAfter: '#191e28',
      fgAfter: '#d9e4f5',
      sample: {
        en: 'Broad softbox emitter wraps a silky specular gradient',
        fr: 'Une large softbox étire un reflet satiné progressif',
      },
    },
  },
  {
    id: 'spot-light-cone-penumbra',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Spot Light Cone & Penumbra',
    localTerm: { fr: 'Cône et pénombre de projecteur (Spot)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A directional cone beam defined by its outer cutoff angle and a penumbra percentage that feathers the rim from bright center to darkness.',
      fr: 'Un faisceau conique défini par son angle d’ouverture maximal et un taux de pénombre qui adoucit la transition entre le cœur éclairé et le noir.',
    },
    whyItMatters: {
      en: 'Leaving penumbra at 0 produces a cartoonish cookie-cutter circle on the floor instead of a believable theatrical or architectural fixture.',
      fr: 'Laisser la pénombre à 0 découpe un cercle net caricatural au sol au lieu du dégradé naturel d’un projecteur de scène ou d’un spot architectural.',
    },
    symptoms: {
      en: ['spotlight makes an ugly hard circle on the floor', 'flashlight beam edge looks fake', 'museum artwork accent spotlight', 'stage lighting pool falloff'],
      fr: ['le spot trace un rond dur artificiel sur le sol', 'le bord du faisceau de lampe torche paraît faux', 'éclairage d’accentuation de galerie ou musée', 'fondu doux au bord d’un projecteur de scène'],
    },
    vaguePrompt: {
      en: 'Put a nice soft spotlight over the hero car on the showroom floor.',
      fr: 'Mets un beau projecteur doux au-dessus de la voiture au centre du showroom.',
    },
    promptTemplate: {
      en: 'Aim a SpotLight from 5m overhead at the car roof with angle = Math.PI / 5, penumbra = 0.72, and decay = 2 so the light pool feathers smoothly into the dark showroom floor.',
      fr: 'Oriente une SpotLight à 5 m au-dessus du toit avec angle = Math.PI / 5, penumbra = 0.72 et decay = 2 afin que le halo au sol fonde progressivement dans l’obscurité du showroom.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090a0d', '#1a1d26', '#4a4e5c', '#b7bcc9', '#f7f4eb'],
      bgBefore: '#0a0b0e',
      fgBefore: '#ffffff',
      bgAfter: '#161922',
      fgAfter: '#efe9d8',
      sample: {
        en: 'High penumbra feathers the spotlight cone boundary',
        fr: 'Une pénombre élevée adoucit le bord du cône lumineux',
      },
    },
  },
  {
    id: 'point-light-attenuation',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Point Light Attenuation (Inverse-Square)',
    localTerm: { fr: 'Atténuation en carré inverse (loi en 1/d²)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Omnidirectional light radiating from a single point whose intensity drops with the square of distance (`decay = 2`), brightly lighting nearby objects while fading fast afar.',
      fr: 'Une source omnidirectionnelle dont l’intensité diminue avec le carré de la distance (`decay = 2`), éclairant fort de près avant de s’éteindre vite au loin.',
    },
    whyItMatters: {
      en: 'Linear or zero decay makes a small candle illuminate walls 50 meters away, destroying spatial depth and local intimacy.',
      fr: 'Sans décroissance quadratique réaliste, une simple bougie éclaire un mur à 50 mètres et détruit toute sensation d’échelle et d’intimité.',
    },
    symptoms: {
      en: ['candle lights up the entire huge room', 'lamp burns objects close to it or fails to fade out', 'Three.js physical light decay 2 candela', 'cozy localized lantern falloff'],
      fr: ['une petite bougie éclaire toute la cathédrale', 'la lampe brûle le mur proche ou ne s’estompe pas au loin', 'unités physiques candela et decay 2 dans Three.js', 'halo localisé chaleureux autour d’une lanterne'],
    },
    vaguePrompt: {
      en: 'Make the bedside lamp only light up the nightstand area naturally instead of the whole bedroom.',
      fr: 'Fais en sorte que la lampe de chevet n’éclaire naturellement que le coin du lit et pas toute la chambre.',
    },
    promptTemplate: {
      en: 'Use physically correct inverse-square falloff (`decay: 2`, `distance: 0` uncapped, luminous power ~600 lumens at 2700K) on the PointLight so illumination drops rapidly beyond the nightstand.',
      fr: 'Configure une décroissance physique en carré inverse (`decay: 2`, `distance: 0` non tronquée, flux d’environ 600 lumens à 2700 K) sur la PointLight pour que la lueur retombe vite au-delà de la table de nuit.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0b0908', '#241912', '#6b4223', '#d68c45', '#ffe8c2'],
      bgBefore: '#6e5844',
      fgBefore: '#f5e2c8',
      bgAfter: '#1c140f',
      fgAfter: '#ffd394',
      sample: {
        en: 'Inverse-square falloff keeps lantern warmth local',
        fr: 'La loi en carré inverse garde la chaleur près de la source',
      },
    },
  },
  {
    id: 'directional-sun-light',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Directional Sun Light',
    localTerm: { fr: 'Lumière directionnelle (soleil à l’infini)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Parallel light rays arriving from an infinitely distant source so every object across the entire world casts shadows at the exact same angle without distance falloff.',
      fr: 'Des rayons parallèles provenant d’une source infiniment lointaine, projetant des ombres au même angle sur toute la scène sans perte d’intensité avec la distance.',
    },
    whyItMatters: {
      en: 'Using a PointLight for sun or moonlight causes diverging radial shadows and clipped illumination across large landscapes.',
      fr: 'Utiliser une PointLight en guise de soleil produit des ombres en éventail incohérentes sur un paysage extérieur.',
    },
    symptoms: {
      en: ['building shadows point in different directions outdoors', 'sunlight gets dimmer on one side of terrain', 'orthographic shadow camera frustum', 'sun elevation and azimuth angle'],
      fr: ['les ombres des arbres partent en éventail dehors', 'le soleil éclaire moins fort un bout du terrain', 'boîte orthographique de shadow camera', 'réglage d’élévation et d’azimut solaire'],
    },
    vaguePrompt: {
      en: 'Light the whole city block evenly with crisp afternoon sunlight.',
      fr: 'Éclaire tout le quartier de façon homogène avec un franc soleil d’après-midi.',
    },
    promptTemplate: {
      en: 'Use a DirectionalLight positioned at elevation 32 degrees and azimuth 135 degrees (warm tint #fff3dc, intensity 3.2) with an orthographic shadow camera tightly fitted (`left/right/top/bottom = ±40m`) to the visible block.',
      fr: 'Place une DirectionalLight à 32 degrés d’élévation et 135 degrés d’azimut (teinte chaude #fff3dc, intensité 3.2) avec une caméra d’ombre orthographique ajustée au plus juste (`±40 m`) autour du quartier visible.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1d2432', '#475569', '#94a3b8', '#f5d491', '#fff8e6'],
      bgBefore: '#363c45',
      fgBefore: '#b8bec7',
      bgAfter: '#222b3a',
      fgAfter: '#fff1cc',
      sample: {
        en: 'Parallel solar rays cast uniform crisp shadows',
        fr: 'Des rayons solaires parallèles alignent toutes les ombres',
      },
    },
  },
  {
    id: 'volumetric-light-shafts',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and effects', fr: 'Atmosphère et effets' },
    term: 'Volumetric Light Shafts',
    localTerm: { fr: 'Faisceaux lumineux volumétriques' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Raymarched 3D cones or shadow-tested fog volumes where occluders slice visible beams of light and dark shadow lanes through dusty or misty air.',
      fr: 'Des volumes 3D traversés par la lumière où chaque obstacle découpe dans l’air brumeux ou poussiéreux une alternance tangible de faisceaux clairs et de couloirs d’ombre.',
    },
    whyItMatters: {
      en: 'Unlike 2D screen-space blur streaks, true 3D volumetric shafts stay visible even when you look perpendicular to the window or lamp.',
      fr: 'Contrairement à un flou radial 2D qui disparaît dès que le soleil sort du cadre, de vrais faisceaux volumétriques 3D restent visibles de profil.',
    },
    symptoms: {
      en: ['light beams vanish when camera turns away from window', 'visible stage concert searchlight cones in 3D', 'froxel volumetric scattering', 'shadowed stripes inside misty air'],
      fr: ['les rayons disparaissent dès que la fenêtre sort du champ', 'faisceaux de concert visibles de côté en 3D', 'diffusion volumétrique par grille froxel', 'couloirs d’ombre découpés dans la poussière'],
    },
    vaguePrompt: {
      en: 'Keep the dramatic stage spotlight beams visible in the smoky air from every camera angle.',
      fr: 'Garde les faisceaux des projecteurs de scène visibles dans la fumée sous tous les angles de caméra.',
    },
    promptTemplate: {
      en: 'Render froxel-based or additive raymarched volumetric spotlight cones (32 steps, Blue-Noise jittered start offset, shadow-map lookup per step, Mie phase g = 0.7) so beams hold from side angles.',
      fr: 'Rends des cônes volumétriques en raymarching 3D (32 pas décalés par bruit bleu, lecture de la shadow map à chaque pas, phase de Mie g = 0,7) afin que les faisceaux restent visibles même vus de profil.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090c14', '#162033', '#2e4a73', '#7ab3f5', '#e3f1ff'],
      bgBefore: '#0d1017',
      fgBefore: '#525b6b',
      bgAfter: '#101828',
      fgAfter: '#a3ceff',
      sample: {
        en: '3D scattered shafts hold volume from side views',
        fr: 'Les faisceaux 3D gardent leur densité même vus de profil',
      },
    },
  },
  {
    id: 'rim-separation',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Rim Separation (Kicker Light)',
    localTerm: { fr: 'Détachement par lumière de contour (Kicker)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Positioning a rear three-quarter accent light to graze cheek, shoulder, or chassis bevels so dark foreground materials never merge into dark scenery.',
      fr: 'Placer un projecteur arrière de trois-quarts rasant les biseaux ou les épaules pour empêcher un sujet sombre de se confondre avec un décor sombre.',
    },
    whyItMatters: {
      en: 'In low-key or night renders, tonal separation comes from grazing specular kickers rather than raising overall exposure.',
      fr: 'Dans une scène nocturne, la lisibilité vient d’un contre-jour rasant sur les arêtes plutôt que d’une hausse globale de la luminosité qui délaverait les noirs.',
    },
    symptoms: {
      en: ['matte black product disappears on charcoal backdrop', 'night scene character merges into shadows', 'three-quarter rear kicker highlight', 'bevel edge gleam on dark armor'],
      fr: ['le produit noir mat disparaît devant le fond anthracite', 'le personnage se perd dans la nuit sans liseré', 'projecteur kicker arrière trois-quarts', 'accroche lumineuse sur les chanfreins sombres'],
    },
    vaguePrompt: {
      en: 'Keep the dark carbon-fiber drone dark and moody, just make its shape readable against the night sky.',
      fr: 'Garde le drone en carbone sombre et dramatique, mais rends sa forme lisible devant le ciel nocturne.',
    },
    promptTemplate: {
      en: 'Keep ambient fill low (0.1) and place dual rear-quarter kicker strip lights (135 degrees and -135 degrees behind subject, cool slate #9ec5ff) to catch the carbon-fiber chamfers without lighting the front face.',
      fr: 'Maintiens le remplissage ambiant très bas (0,1) et place deux bandeaux kickers arrière à ±135 degrés (#9ec5ff) pour accrocher les chanfreins du carbone sans éclairer la face avant.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#07080c', '#12151f', '#28334a', '#7aa7e8', '#e6f0ff'],
      bgBefore: '#0d0f14',
      fgBefore: '#1b1f29',
      bgAfter: '#07080c',
      fgAfter: '#9cc2ff',
      sample: {
        en: 'Grazing rear kickers carve dark bevels out of shadow',
        fr: 'Deux kickers rasants découpent les chanfreins dans le noir',
      },
    },
  },
  {
    id: 'backlit-silhouette',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Backlit Silhouette',
    localTerm: { fr: 'Silhouette en contre-jour pur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Exposing purely for a bright background, fog wall, or sunset behind the subject while killing front fill so the figure reads as a stark graphic cutout.',
      fr: 'Exposer uniquement pour un fond lumineux, une nappe de brume ou un coucher de soleil derrière le sujet en coupant tout éclairage frontal pour obtenir une découpe graphique noire.',
    },
    whyItMatters: {
      en: 'AI image generators and 3D lighting setups add automatic front fill unless you explicitly forbid front key/fill lights and expose for the backlight.',
      fr: 'Les modèles IA et scènes 3D ajoutent spontanément un débouchage frontal si l’on ne demande pas explicitement zéro lumière face caméra.',
    },
    symptoms: {
      en: ['AI keeps lighting the character face when I want a dark silhouette', 'dramatic doorway fog cutout shot', 'zero front fill exposure for background', 'graphic shadow figure against bright sky'],
      fr: ['l’IA éclaire toujours le visage alors que je veux une ombre chinoise', 'silhouette découpée devant une porte embrumée', 'couper tout débouchage frontal au contre-jour', 'forme graphique sombre devant un horizon lumineux'],
    },
    vaguePrompt: {
      en: 'Show a mysterious warrior standing in front of a bright portal completely in shadow.',
      fr: 'Montre un guerrier mystérieux debout devant un portail lumineux, complètement dans l’ombre.',
    },
    promptTemplate: {
      en: 'Frame a pure backlit silhouette: zero front key or fill light, expose for the glowing amber portal fog behind the figure so the foreground subject reads as a near-black cutout with only thin translucent edge scatter.',
      fr: 'Compose une silhouette en contre-jour pur : zéro key light ni fill light frontale, exposition calée sur la brume ambrée du portail arrière afin que le sujet se découpe en masse noire bordée d’un fin halo.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#060608', '#1a1410', '#6e4219', '#e3963e', '#fff0cf'],
      bgBefore: '#4a433d',
      fgBefore: '#b8aca0',
      bgAfter: '#e3963e',
      fgAfter: '#09080a',
      sample: {
        en: 'Unlit foreground carves a graphic silhouette against glow',
        fr: 'L’avant-plan non éclairé découpe une silhouette franche',
      },
    },
  },
  {
    id: 'split-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Split Lighting',
    localTerm: { fr: 'Éclairage fendu (Split lighting à 90°)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Placing the key light exactly 90 degrees to the side of the face or object so one half is brightly lit and the other half plunges into deep shadow.',
      fr: 'Placer la source principale exactement à 90 degrés sur le côté du visage ou de l’objet afin d’éclairer une moitié franche et de plonger l’autre dans l’ombre.',
    },
    whyItMatters: {
      en: 'It instantly signals inner conflict, duality, or thriller tension far more reliably than asking for "dramatic portrait lighting".',
      fr: 'Ce placement exprime la dualité ou la tension d’un thriller bien plus sûrement qu’une consigne floue d’éclairage dramatique.',
    },
    symptoms: {
      en: ['half face in light half face in shadow', '90 degree side key light portrait', 'moral duality thriller lighting', 'harsh centerline shadow down nose'],
      fr: ['moitié du visage éclairée moitié dans le noir', 'portrait éclairé pile à 90 degrés de profil', 'ambiance thriller dualité dramatique', 'ligne d’ombre verticale passant par l’arête du nez'],
    },
    vaguePrompt: {
      en: 'Light the detective’s face dramatically to show he has a dark side.',
      fr: 'Éclaire le visage du détective de manière dramatique pour montrer sa part d’ombre.',
    },
    promptTemplate: {
      en: 'Use strict Split Lighting: key light at 90 degrees camera-right at eye level, negative black-flag fill on camera-left (4:1 or 8:1 contrast ratio) bisecting the face cleanly down the nasal bridge.',
      fr: 'Applique un Split Lighting franc : key light à 90 degrés côté droit à hauteur des yeux, drapeau noir négatif côté gauche (contraste 8:1) coupant le visage net le long de l’arête du nez.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#09090b', '#1c1b20', '#5e5248', '#c7a483', '#f7e5d0'],
      bgBefore: '#524942',
      fgBefore: '#e0cfc0',
      bgAfter: '#0b0b0e',
      fgAfter: '#f2d8bc',
      sample: {
        en: '90-degree side key bisects form into light and void',
        fr: 'Une source latérale à 90° partage le volume entre jour et nuit',
      },
    },
  },
  {
    id: 'rembrandt-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Rembrandt Lighting',
    localTerm: { fr: 'Éclairage Rembrandt (triangle sur la joue)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Classic 45-degree side-and-above portrait placement identified by a small inverted triangle of light falling on the shadowed cheek right below the eye.',
      fr: 'Le placement classique de portrait à 45 degrés de côté et en hauteur, reconnaissable au petit triangle lumineux inversé dessiné sous l’œil du côté ombragé.',
    },
    whyItMatters: {
      en: 'Named directly in cinema, Blender setups, and AI image models, it sculpts cheekbone depth while keeping both eyes alive with catchlights.',
      fr: 'Reconnu par tous les modèles IA et moteurs 3D, ce schéma sculpte le visage en profondeur tout en gardant un éclat vivant dans les deux yeux.',
    },
    symptoms: {
      en: ['triangle of light under eye on shadow cheek', 'painterly classical 3D character portrait', '45 degree high key light sculpting face', 'cinematic interview lighting'],
      fr: ['petit triangle de lumière sur la joue dans l’ombre', 'portrait 3D sculptural style peinture flamande', 'key light à 45 degrés en plongée douce', 'éclairage d’entretien cinématographique classique'],
    },
    vaguePrompt: {
      en: 'Light this character portrait like an expressive oil painting with nice shadow depth.',
      fr: 'Éclaire le portrait de ce personnage comme un tableau classique avec un beau modelé d’ombres.',
    },
    promptTemplate: {
      en: 'Set up Rembrandt Lighting: warm softbox key 45 degrees off-axis and 35 degrees above eye level so the nose shadow meets the cheek shadow, leaving a crisp illuminated triangle beneath the far eye.',
      fr: 'Mets en place un éclairage Rembrandt : softbox chaude à 45 degrés de côté et 35 degrés en hauteur pour joindre l’ombre du nez à celle de la joue en laissant un triangle éclairé sous l’œil opposé.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#140f0c', '#332319', '#6e4a31', '#c48d62', '#f7dfc6'],
      bgBefore: '#6e5e53',
      fgBefore: '#e5d5c8',
      bgAfter: '#1d140f',
      fgAfter: '#f2cfa8',
      sample: {
        en: 'Painterly 45-degree key sculpts the signature cheek triangle',
        fr: 'La source à 45° sculpte le triangle lumineux sur la joue',
      },
    },
  },
  {
    id: 'butterfly-paramount-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Butterfly / Paramount Lighting',
    localTerm: { fr: 'Éclairage Papillon (Paramount)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A beauty key light centered directly in front of and above the face, casting a symmetrical butterfly-shaped shadow right under the nose and hollowing the cheekbones.',
      fr: 'Une source placée face au visage en hauteur dans l’axe de la caméra, projetant une petite ombre symétrique en forme de papillon sous le nez et soulignant les pommettes.',
    },
    whyItMatters: {
      en: 'It produces glamorous, symmetrical editorial lighting for fashion, cosmetics, and stylized 3D avatars without uneven side shadows.',
      fr: 'C’est l’éclairage beauté symétrique par excellence pour la mode, la cosmétique ou un avatar 3D élégant sans ombres latérales disgracieuses.',
    },
    symptoms: {
      en: ['symmetrical beauty fashion portrait lighting', 'small butterfly shadow directly under nose', 'sculpted cheekbones editorial look', 'clamshell reflector fill below chin'],
      fr: ['éclairage beauté symétrique mode ou cosmétique', 'petite ombre symétrique juste sous le nez', 'pommettes sculptées style studio hollywoodien', 'réflecteur en coquille sous le menton'],
    },
    vaguePrompt: {
      en: 'Light the model’s face cleanly and symmetrically like a luxury perfume ad.',
      fr: 'Éclaire le visage de façon symétrique et flatteuse comme dans une campagne de parfum.',
    },
    promptTemplate: {
      en: 'Use Butterfly (Paramount) Lighting: beauty-dish key centered on the lens axis 40 degrees above eye level casting a short symmetrical nose shadow, paired with a silver bounce card below chin level (clamshell fill).',
      fr: 'Utilise un éclairage Papillon (Paramount) : bol beauté centré dans l’axe optique à 40 degrés en hauteur créant une courte ombre symétrique sous le nez, complété par un réflecteur bas sous le menton.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#231c1a', '#52413c', '#997b70', '#dfbFAf', '#fff3eb'],
      bgBefore: '#575250',
      fgBefore: '#c7c1be',
      bgAfter: '#2e2320',
      fgAfter: '#ffeadd',
      sample: {
        en: 'On-axis high beauty dish sculpts symmetrical cheekbones',
        fr: 'Un bol beauté centré en hauteur sculpte les pommettes',
      },
    },
  },
  {
    id: 'bounce-light-color-bleed',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Bounce Light / Color Bleed',
    localTerm: { fr: 'Lumière rebondie et transfert chromatique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Reflected diffuse light carrying the pigment of the surface it hit (such as warm terracotta floor tinting white plaster walls) into neighboring shadow zones.',
      fr: 'La lumière diffuse renvoyée par une surface éclairée qui transporte sa teinte (comme un sol en terre cuite réchauffant un mur blanc) jusque dans les ombres voisines.',
    },
    whyItMatters: {
      en: 'Color bleed glues separate 3D props into a single shared environment instead of looking composited from unrelated renders.',
      fr: 'Ce transfert de couleur lie visuellement les objets 3D à leur décor au lieu de donner l’impression d’éléments collés séparément.',
    },
    symptoms: {
      en: ['white walls look sterile gray next to warm wood floor', 'props look pasted into the room without color harmony', 'radiosity indirect tint transfer', 'reflector bounce fill'],
      fr: ['les murs blancs restent gris froid au-dessus d’un parquet chaud', 'les objets semblent collés sans prendre la teinte ambiante', 'transfert coloré de radiosité indirecte', 'débouchage par rebond sur panneau coloré'],
    },
    vaguePrompt: {
      en: 'Make the white sofa pick up some of the warm terracotta courtyard warmth naturally.',
      fr: 'Fais en sorte que le canapé blanc prenne naturellement un peu de la chaleur du sol en terre cuite.',
    },
    promptTemplate: {
      en: 'Allow 2-bounce diffuse GI (or place a low soft bounce area light tinted #d87a4a rising from floor level at intensity 0.4) so sunlight hitting the terracotta tiles bleeds warm ochre into the lower shadow folds of the white linen sofa.',
      fr: 'Active 2 rebonds diffus de GI (ou place une lumière surfacique basse teintée #d87a4a montant du sol à intensité 0,4) pour que le soleil sur la terre cuite teinte d’ocre doux le bas ombragé du canapé en lin blanc.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#361d12', '#8c4427', '#d47c52', '#edd2c0', '#fbf7f4'],
      bgBefore: '#7d8085',
      fgBefore: '#f2f4f7',
      bgAfter: '#7a452e',
      fgAfter: '#fae6d7',
      sample: {
        en: 'Sunlit terracotta bleeds warm ochre into nearby white folds',
        fr: 'La terre cuite au soleil teinte d’ocre doux le blanc voisin',
      },
    },
  },
  {
    id: 'high-key-vs-low-key-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'High-Key vs Low-Key Lighting',
    localTerm: { fr: 'Éclairage High-Key (clair) ou Low-Key (sombre)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'High-key floods the frame with bright tones and low contrast (1.5:1 ratio) for airy optimism; low-key keeps most of the frame in deep shadow with high contrast (8:1+) for mystery and luxury.',
      fr: 'Le High-Key baigne le cadre de tons clairs à faible contraste (ratio 1,5:1) pour un rendu aérien ; le Low-Key garde l’essentiel de l’image dans l’ombre à fort contraste (8:1+) pour le mystère ou le luxe.',
    },
    whyItMatters: {
      en: 'Naming the key regime sets the histogram distribution and key-to-fill ratio before choosing individual lamp colors.',
      fr: 'Nommer le régime High-Key ou Low-Key fixe d’emblée la répartition des tonalités et le ratio d’éclairage avant même de choisir les couleurs.',
    },
    symptoms: {
      en: ['clean bright medical or SaaS 3D hero scene', 'moody dark luxury watch commercial look', 'key-to-fill contrast ratio 2:1 vs 8:1', 'histogram skewed bright vs dark'],
      fr: ['scène 3D lumineuse épurée pour site SaaS ou cosmétique', 'ambiance sombre feutrée de haute horlogerie', 'ratio contraste key/fill doux ou marqué', 'dominante claire aérienne contre dominante sombre'],
    },
    vaguePrompt: {
      en: 'Make our ceramic skincare jar render feel super airy, clean, and optimistic.',
      fr: 'Rends le visuel 3D de notre pot de crème très aérien, pur et lumineux.',
    },
    promptTemplate: {
      en: 'Light in High-Key (key-to-fill ratio 1.8:1): wraparound white cyclorama backdrop at EV +1, large overhead diffusion scrim, and soft bounce fill eliminating deep black shadows while preserving crisp specular highlights.',
      fr: 'Éclaire en High-Key (ratio key/fill de 1,8:1) : cyclorama blanc enveloppant à +1 IL, grand diffuseur zénithal et rebond latéral éliminant les ombres noires tout en gardant des reflets nets.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0c0e12', '#262b36', '#8d96a6', '#e6ebf2', '#fbfdff'],
      bgBefore: '#0e1015',
      fgBefore: '#9aa4b5',
      bgAfter: '#eef2f7',
      fgAfter: '#1e2430',
      sample: {
        en: 'Low-key shadow drama vs airy high-key tonal wrap',
        fr: 'Drame feutré du Low-Key ou clarté enveloppante du High-Key',
      },
    },
  },
  {
    id: 'motivated-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Motivated Lighting',
    localTerm: { fr: 'Éclairage motivé (justifié par le décor)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Designing off-screen studio or 3D lights so their direction, color temperature, and softness appear to come naturally from a plausible source in the world (a window, fire, or streetlamp).',
      fr: 'Régler la direction, la température et la douceur des sources 3D hors champ pour qu’elles semblent provenir logiquement d’un élément réel de la scène (fenêtre, feu, réverbère).',
    },
    whyItMatters: {
      en: 'Unmotivated floating lights break immersion immediately because viewers subconsciously notice shadows pointing toward empty walls.',
      fr: 'Des lumières flottantes non justifiées brisent l’immersion dès que l’œil remarque des ombres pointant à l’opposé des fenêtres ou des lampes.',
    },
    symptoms: {
      en: ['lighting feels artificial and gamey', 'shadows point toward the window instead of away from it', 'boost practical lamp reach invisibly', 'cinematic naturalism in 3D interior'],
      fr: ['l’éclairage intérieur fait jeu vidéo artificiel', 'les ombres partent vers la fenêtre au lieu d’en venir', 'renforcer la portée d’une lampe visible de façon crédible', 'naturalisme cinématographique en intérieur 3D'],
    },
    vaguePrompt: {
      en: 'Light the cabin interior so it feels cozy and believable at night with the fireplace on.',
      fr: 'Éclaire l’intérieur du chalet de nuit pour qu’il paraisse chaleureux et crédible autour de la cheminée.',
    },
    promptTemplate: {
      en: 'Use strictly Motivated Lighting: boost the fireplace practical with a warm flickering AreaLight (2100K) aligned to the hearth opening, and motivate a cool 6500K rim fill strictly through the snow-lit window opposite.',
      fr: 'Applique un éclairage strictement motivé : prolonge le foyer par une AreaLight chaude (2100 K) alignée sur l’âtre, et justifie un contre-jour froid (6500 K) uniquement par la fenêtre donnant sur la neige.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#121824', '#2c3d59', '#6b4728', '#e08234', '#ffd8a8'],
      bgBefore: '#4a4a4a',
      fgBefore: '#d4d4d4',
      bgAfter: '#1a1518',
      fgAfter: '#ffb978',
      sample: {
        en: 'Every light vector traces back to hearth or window',
        fr: 'Chaque faisceau est justifié par l’âtre ou la fenêtre',
      },
    },
  },
  {
    id: 'practical-neon-glow',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Practical Neon Glow',
    localTerm: { fr: 'Lueur néon diégétique (Practical neon)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pairing an emissive glass tube mesh visible in frame with matching area/rect lights and wet-surface specular bounce so cyberpunk or retail signage actually illuminates nearby faces and walls.',
      fr: 'Associer un tube émissif visible à l’image à de vraies sources surfaciques et des reflets sur sols humides pour qu’une enseigne néon éclaire réellement les murs et visages voisins.',
    },
    whyItMatters: {
      en: 'In raster engines like Three.js, `emissive` materials only paint pixels bright + trigger bloom; they cast zero light onto neighboring geometry unless paired with an analytic light or GI.',
      fr: 'En temps réel (Three.js), une texture `emissive` brille à l’écran via le bloom mais n’éclaire aucun mur voisin si on ne lui couple pas une RectAreaLight ou de la GI.',
    },
    symptoms: {
      en: ['emissive neon sign glows with bloom but wall behind it stays black', 'cyberpunk wet alley neon reflection', 'Three.js emissive mesh does not cast light', 'colored tube light wrap on wet asphalt'],
      fr: ['le néon a du bloom mais le mur juste derrière reste tout noir', 'ruelle cyberpunk mouillée éclairée par les enseignes', 'un matériau émissif Three.js n’éclaire pas autour de lui', 'reflet magenta et cyan sur le bitume humide'],
    },
    vaguePrompt: {
      en: 'Make the pink neon sign on the brick wall actually light up the alley and wet pavement.',
      fr: 'Fais en sorte que l’enseigne néon rose éclaire vraiment le mur de briques et le trottoir mouillé.',
    },
    promptTemplate: {
      en: 'Combine an HDR emissive tube mesh (`emissive: #ff2a85`, `emissiveIntensity: 4.5` for bloom) with a co-located `RectAreaLight` (`#ff2a85`, intensity 8) grazing the normal-mapped brick wall and low-roughness (0.12) wet asphalt puddles.',
      fr: 'Combine le tube émissif HDR (`emissive: #ff2a85`, `emissiveIntensity: 4.5` pour le bloom) avec une `RectAreaLight` superposée (`#ff2a85`, intensité 8) rasant le mur de briques et les flaques à faible rugosité (0,12).',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090712', '#26102e', '#7d1956', '#ff2a85', '#ffd6ea'],
      bgBefore: '#141418',
      fgBefore: '#c73e78',
      bgAfter: '#14081c',
      fgAfter: '#ff69ad',
      sample: {
        en: 'Paired RectAreaLight bathes nearby brick and puddles in magenta',
        fr: 'Une RectAreaLight couplée baigne briques et flaques de magenta',
      },
    },
  },
  {
    id: 'emissive-material',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Emissive Material',
    localTerm: { fr: 'Matériau auto-émissif (Emissive)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shader channel (`emissive` + `emissiveMap` + `emissiveIntensity`) that outputs self-lit radiance independent of external lamps, used for screens, lava veins, LEDs, and sci-fi trims.',
      fr: 'Un canal de matériau (`emissive`, `emissiveMap`, `emissiveIntensity`) qui émet sa propre luminance indépendamment de l’éclairage externe, utilisé pour écrans, LED ou lave.',
    },
    whyItMatters: {
      en: 'Using an emissive mask lets tiny indicator LEDs or OLED screens stay crisp and bright in pitch darkness while the surrounding plastic housing reacts normally to shadows.',
      fr: 'Un masque émissif permet aux voyants LED ou écrans OLED de briller dans le noir complet tandis que la coque autour reste normalement soumise aux ombres.',
    },
    symptoms: {
      en: ['laptop screen goes dark when room lights dim', 'glowing sci-fi armor cracks and status LEDs', 'emissiveMap sRGB color space', 'unlit glowing parts on PBR mesh'],
      fr: ['l’écran de l’ordinateur 3D s’éteint quand on baisse la lumière', 'fissures de lave ou voyants lumineux sur une coque PBR', 'carte emissiveMap en sRGB', 'zones lumineuses autonomes sur un objet ombragé'],
    },
    vaguePrompt: {
      en: 'Keep the smartwatch screen and power LED bright even when the watch rotates into shadow.',
      fr: 'Garde l’écran de la montre connectée et sa petite LED bien lumineux même du côté à l’ombre.',
    },
    promptTemplate: {
      en: 'Author an sRGB `emissiveMap` masking only the OLED display and status LED (black elsewhere), set `emissive: 0xffffff`, and drive `emissiveIntensity: 2.2` on `MeshStandardMaterial` so the bezel stays shaded while pixels self-illuminate.',
      fr: 'Crée une `emissiveMap` sRGB masquant uniquement l’écran OLED et la LED (noir partout ailleurs), règle `emissive: 0xffffff` et `emissiveIntensity: 2.2` sur `MeshStandardMaterial` pour auto-éclairer l’affichage sans toucher au boîtier.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0b0d12', '#1b202b', '#0e7490', '#22d3ee', '#ecfeff'],
      bgBefore: '#181c24',
      fgBefore: '#475569',
      bgAfter: '#0b0d12',
      fgAfter: '#38e8ff',
      sample: {
        en: 'Emissive mask self-illuminates OLED pixels inside dark bezel',
        fr: 'Le masque émissif allume l’écran OLED au cœur du boîtier sombre',
      },
    },
  },
  {
    id: 'clearcoat-layer',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Clearcoat Layer',
    localTerm: { fr: 'Vernis transparent (couche Clearcoat)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A transparent glossy lacquer lobe layered over a rougher base material, producing a sharp mirror highlight on top of metallic car flakes, carbon fiber, or varnished wood.',
      fr: 'Une couche de vernis transparent brillant superposée à un matériau de base plus rugueux, créant un reflet net par-dessus une peinture métallisée, du carbone ou du bois verni.',
    },
    whyItMatters: {
      en: 'A single roughness value cannot draw both broad metallic flake shimmer and a razor-sharp lacquer reflection at once; `MeshPhysicalMaterial` clearcoat solves this.',
      fr: 'Une seule valeur de rugosité ne peut pas afficher simultanément le grain satiné de paillettes métallisées et le reflet miroir du vernis ; le paramètre `clearcoat` résout ce double niveau.',
    },
    symptoms: {
      en: ['car paint looks like flat metallic spray instead of deep lacquer', 'glossy resin over woven carbon fiber', 'wet coat over rough stone floor', 'MeshPhysicalMaterial clearcoatRoughness'],
      fr: ['la peinture auto ressemble à une bombe aérosol sans vernis profond', 'résine brillante par-dessus la trame de fibre de carbone', 'vernis marin sur un bois texturé', 'MeshPhysicalMaterial clearcoat dans Three.js'],
    },
    vaguePrompt: {
      en: 'Give the sports car body deep glossy automotive paint over metallic flakes.',
      fr: 'Donne à la carrosserie une vraie peinture automobile métallisée sous un vernis profond.',
    },
    promptTemplate: {
      en: 'Use `MeshPhysicalMaterial` with a metallic flake base (`color: #8b001a`, `metalness: 0.85`, `roughness: 0.38`, micro-flake normal map) topped by `clearcoat: 1.0` and `clearcoatRoughness: 0.04` using flat geometric coat normals.',
      fr: 'Utilise `MeshPhysicalMaterial` avec une base métallisée (`color: #8b001a`, `metalness: 0.85`, `roughness: 0.38`, normal map de paillettes) recouverte d’un vernis `clearcoat: 1.0` et `clearcoatRoughness: 0.04` aux normales lisses.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1f0409', '#590817', '#9e112a', '#e04f67', '#fff0f3'],
      bgBefore: '#6b1d2b',
      fgBefore: '#cfa3ab',
      bgAfter: '#3b0510',
      fgAfter: '#ffe8ed',
      sample: {
        en: 'Crisp clearcoat lacquer gleams over satin metallic base',
        fr: 'Un vernis miroir net brille par-dessus la base métallisée',
      },
    },
  },
  {
    id: 'anisotropic-reflection',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Anisotropic Reflection',
    localTerm: { fr: 'Réflexion anisotrope (métal brossé / soie)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Directional micro-grooves that stretch specular highlights into long ribbons perpendicular to the brushing direction, seen on brushed steel dials, vinyl records, hair, and silk.',
      fr: 'Des micro-stries orientées qui étirent les reflets spéculaires en longs faisceaux perpendiculaires au sens du brossage, typiques de l’acier brossé, des vinyles, de la soie ou des cheveux.',
    },
    whyItMatters: {
      en: 'Isotropic roughness always produces round highlights; radial brushed watch bezels or stainless appliances look fake without anisotropy.',
      fr: 'Une rugosité classique produit toujours un reflet rond ; un cadran de montre soleillé ou de l’inox brossé paraît faux sans anisotropie directionnelle.',
    },
    symptoms: {
      en: ['brushed stainless steel knob lacks radial light streak', 'watch dial sunburst reflection effect', 'silk fabric or hair band highlight', 'MeshPhysicalMaterial anisotropy rotation'],
      fr: ['le bouton en aluminium brossé n’a pas ses rayons lumineux en croix', 'effet soleillé radial sur un cadran de montre', 'reflet étiré sur de la soie ou une chevelure', 'anisotropy et direction de tangente PBR'],
    },
    vaguePrompt: {
      en: 'Make the volume knob look like radial brushed aluminum with those X-shaped light streaks.',
      fr: 'Donne au bouton de volume l’aspect de l’aluminium brossé circulaire avec ses reflets en rayons.',
    },
    promptTemplate: {
      en: 'Enable `anisotropy: 0.85` on `MeshPhysicalMaterial` (`metalness: 1.0`, `roughness: 0.28`) driven by a radial tangent `anisotropyMap` centered on the knob cap so highlights stretch into sunburst cones as it rotates.',
      fr: 'Active `anisotropy: 0.85` sur `MeshPhysicalMaterial` (`metalness: 1.0`, `roughness: 0.28`) piloté par une `anisotropyMap` tangentielle circulaire centrée sur le bouton pour étirer les reflets en rayons soleillés.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#24252a', '#44474a', '#81848a', '#c0c5cc', '#f0f3f6'],
      bgBefore: '#81848a',
      fgBefore: '#c0c5cc',
      bgAfter: '#24252a',
      fgAfter: '#f0f3f6',
      sample: { en: 'Elongated highlights on brushed metal', fr: 'Reflets étirés sur le métal brossé' },
    },
  },
  {
    id: 'iridescence-thin-film',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Iridescence / Thin-Film Interference',
    localTerm: { fr: 'Iridescence (interférence en couche mince)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rainbow hue shifts caused by light waves interfering across a nanometer-thin coating, seen on soap bubbles, oil slicks, camera lens coatings, titanium exhausts, and beetle shells.',
      fr: 'Un décalage chromatique irisé dû aux interférences lumineuses dans une pellicule nanométrique, visible sur les bulles de savon, le titane chauffé, les optiques traitées ou les élytres.',
    },
    whyItMatters: {
      en: 'Painting a static rainbow gradient onto baseColor looks dead when the camera orbits; physical thin-film thickness shifts hue dynamically by viewing angle.',
      fr: 'Peindre un arc-en-ciel fixe sur la texture reste figé quand la caméra tourne ; l’iridescence physique fait glisser les teintes dynamiquement selon l’angle de vue.',
    },
    symptoms: {
      en: ['soap bubble or holographic foil shader', 'heat-blued titanium exhaust color shift', 'anti-reflective purple-green camera lens tint', 'glTF KHR_materials_iridescence'],
      fr: ['shader de bulle de savon ou de film holographique', 'reflet bleuté-violet d’échappement en titane chauffé', 'traitement antireflet vert-magenta sur une lentille photo', 'iridescenceThicknessRange dans Three.js'],
    },
    vaguePrompt: {
      en: 'Give the sneaker visor that shifting pearlescent oil-slick color effect when you rotate it.',
      fr: 'Donne à la visière cet effet nacré irisé qui change de couleur quand on fait tourner l’objet.',
    },
    promptTemplate: {
      en: 'Configure `MeshPhysicalMaterial` with `iridescence: 1.0`, `iridescenceIOR: 1.33`, and `iridescenceThicknessRange: [180, 520]` nanometers modulated by a subtle noise `iridescenceThicknessMap` for angle-dependent chromatic shift.',
      fr: 'Configure `MeshPhysicalMaterial` avec `iridescence: 1.0`, `iridescenceIOR: 1.33` et `iridescenceThicknessRange: [180, 520]` nanomètres modulés par une `iridescenceThicknessMap` pour un virage chromatique selon l’angle.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#121324', '#2c4c7e', '#1f9d8b', '#c4519c', '#ffe3f7'],
      bgBefore: '#2a3342',
      fgBefore: '#94a3b8',
      bgAfter: '#14152b',
      fgAfter: '#7cf2df',
      sample: {
        en: 'Nanometer thin-film shifts cyan to magenta by grazing angle',
        fr: 'La couche mince vire du cyan au magenta selon l’angle rasant',
      },
    },
  },
  {
    id: 'transmission-glass-ior',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Transmission & Glass IOR',
    localTerm: { fr: 'Transmission optique et indice de réfraction (IOR)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Physical refraction through solid dielectrics (`transmission: 1`) governed by Index of Refraction (water 1.33, glass 1.5, crystal 2.0, diamond 2.42) and volume `thickness` rather than flat alpha opacity.',
      fr: 'La réfraction physique à travers un volume transparent (`transmission: 1`) régie par l’indice de réfraction (eau 1,33, verre 1,5, diamant 2,42) et l’épaisseur (`thickness`) plutôt qu’une simple transparence alpha.',
    },
    whyItMatters: {
      en: 'Lowering `opacity: 0.3` fades specular highlights too, turning glass into a faint ghost instead of bending background objects while keeping bright white reflections.',
      fr: 'Baisser `opacity: 0.3` efface aussi les reflets blancs et transforme un verre en fantôme terne, alors que `transmission` déforme l’arrière-plan tout en gardant un spéculaire éclatant.',
    },
    symptoms: {
      en: ['Three.js glass with opacity 0.2 looks like a faded ghost', 'frosted acrylic blur behind glass card', 'perfume bottle bends background refractions', 'attenuationColor tinted thick glass'],
      fr: ['un verre Three.js en opacity 0.2 ressemble à un fantôme délavé', 'verre dépoli qui floute les objets situés derrière', 'déformation de réfraction dans une carafe ou un cristal', 'absorption colorée dans l’épaisseur du verre'],
    },
    vaguePrompt: {
      en: 'Make the whiskey tumbler look like real heavy crystal glass instead of a transparent grey cylinder.',
      fr: 'Fais ressembler le verre à whisky à du vrai cristal épais au lieu d’un cylindre gris transparent.',
    },
    promptTemplate: {
      en: 'Use `MeshPhysicalMaterial` with `transmission: 1.0`, `opacity: 1.0` (never lower alpha), `ior: 1.54`, `roughness: 0.03`, `thickness: 1.2`, `attenuationColor: #fff7eb`, and an HDRI `scene.environment` for crisp Fresnel highlights.',
      fr: 'Utilise `MeshPhysicalMaterial` avec `transmission: 1.0`, `opacity: 1.0` (sans baisser l’alpha), `ior: 1.54`, `roughness: 0.03`, `thickness: 1.2`, `attenuationColor: #fff7eb` et un HDRI dans `scene.environment`.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#13212b', '#395262', '#7893a0', '#b9d1da', '#eef6fa'],
      bgBefore: '#7893a0',
      fgBefore: '#b9d1da',
      bgAfter: '#13212b',
      fgAfter: '#eef6fa',
      sample: { en: 'Cool tinted glass under studio lighting', fr: 'Verre légèrement bleuté sous un éclairage de studio' },
    },
  },
  {
    id: 'roughness-map',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Roughness Map',
    localTerm: { fr: 'Carte de rugosité (micro-patine)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A linear grayscale texture controlling micro-surface scatter per pixel (black 0.0 = wet mirror, white 1.0 = matte chalk), responsible for smudges, edge wear, and puddles.',
      fr: 'Une texture linéaire en niveaux de gris réglant la micro-diffusion pixel par pixel (noir 0.0 = miroir mouillé, blanc 1.0 = craie mate), qui dessine traces de doigts, usure et flaques.',
    },
    whyItMatters: {
      en: 'A single uniform roughness slider is why AI and beginner 3D surfaces look sterile; subtle roughness breakup sells photorealism even on a solid-color mesh.',
      fr: 'Une rugosité uniforme rend n’importe quel objet 3D stérile ; varier finement la carte de rugosité suffit à rendre crédible même une surface de couleur unie.',
    },
    symptoms: {
      en: ['3D table looks too clean and CG', 'fingerprints and smudges only show when light catches them', 'wet puddles on dry concrete shader', 'roughness texture looks wrong because of sRGB'],
      fr: ['la table 3D paraît trop propre et synthétique', 'traces d’usure visibles uniquement quand le reflet glisse dessus', 'flaques brillantes sur du béton mat', 'rugosité faussée par un décodage sRGB au lieu de linéaire'],
    },
    vaguePrompt: {
      en: 'Make the black matte laptop lid look slightly lived-in with subtle skin smudges in the light.',
      fr: 'Donne au capot noir de l’ordinateur un aspect vivant avec de légères traces visibles uniquement dans le reflet.',
    },
    promptTemplate: {
      en: 'Keep `color` clean and drive surface realism through a linear (`NoColorSpace`) `roughnessMap` remapped between 0.24 (oily smudge patches) and 0.46 (anodized matte base) so imperfections appear only inside grazing highlights.',
      fr: 'Garde la couleur `color` uniforme et pilote le réalisme via une `roughnessMap` linéaire (`NoColorSpace`) bornée entre 0,24 (légères traces lustrées) et 0,46 (base mate anodisée) visible uniquement dans les reflets rasants.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#252b2b', '#434d4c', '#778481', '#aebbb7', '#e4ecea'],
      bgBefore: '#778481',
      fgBefore: '#aebbb7',
      bgAfter: '#252b2b',
      fgAfter: '#e4ecea',
      sample: { en: 'Glossy marks on matte anodized metal', fr: 'Traces brillantes sur un métal anodisé mat' },
    },
  },
  {
    id: 'specular-map',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Specular Map (Dielectric F0)',
    localTerm: { fr: 'Carte spéculaire (réflectivité diélectrique F0)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A mask controlling baseline non-metallic reflectivity (`F0`, typically 2% to 8% on dielectrics) so deep pores, fabric cavities, or chalky dust suppress highlights without turning black.',
      fr: 'Une carte modulant la réflectivité de base des matériaux non métalliques (`F0`, de 2 % à 8 %) afin d’éteindre les reflets au fond des pores, coutures ou poussières sans noircir la couleur.',
    },
    whyItMatters: {
      en: 'Even at `roughness: 1.0`, standard PBR dielectrics keep 4% F0 Fresnel sheen; cavity specular occlusion prevents waxy white sheen on cloth, skin pores, and dusty rubber.',
      fr: 'Même avec `roughness: 1.0`, un isolant PBR conserve 4 % de reflet rasant F0 ; une carte spéculaire évite cet aspect cireux sur un tissu mat, des pores de peau ou du caoutchouc poussiéreux.',
    },
    symptoms: {
      en: ['matte cotton fabric still has a waxy plastic sheen at edges', 'skin pores shine where they should be occluded', 'Specular/Glossiness legacy asset conversion', 'specularIntensityMap in MeshPhysicalMaterial'],
      fr: ['le tissu en coton mat garde un reflet cireux sur les bords', 'les pores de la peau brillent au fond des creux', 'convertir un ancien asset Specular/Glossiness vers Metal/Rough', 'specularIntensityMap dans MeshPhysicalMaterial'],
    },
    vaguePrompt: {
      en: 'Stop the dusty matte rubber tire from having a weird plastic edge shine.',
      fr: 'Empêche le pneu en caoutchouc mat et poussiéreux d’avoir un reflet plastique bizarre sur les bords.',
    },
    promptTemplate: {
      en: 'On `MeshPhysicalMaterial`, feed cavity occlusion into `specularIntensityMap` (`specularIntensity: 0.45` in dusty grooves, `0.85` on clean tread rubber) so micro-cavities kill unwanted dielectric F0 grazing sheen.',
      fr: 'Sur `MeshPhysicalMaterial`, branche une carte de cavités dans `specularIntensityMap` (`specularIntensity: 0.45` dans les stries poussiéreuses, `0.85` sur la gomme nette) pour couper le reflet rasant F0 parasite.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#191819', '#393538', '#696162', '#a29a99', '#e9dfdb'],
      bgBefore: '#696162',
      fgBefore: '#a29a99',
      bgAfter: '#191819',
      fgAfter: '#e9dfdb',
      sample: { en: 'Subdued highlights in dusty grooves', fr: 'Reflets atténués dans les rainures poussiéreuses' },
    },
  },
  {
    id: 'occlusion-roughness-metallic-orm',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Occlusion-Roughness-Metallic (ORM)',
    localTerm: { fr: 'Texture packée ORM (AO / Roughness / Metallic)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The standard glTF channel-packed texture storing Ambient Occlusion in Red, Roughness in Green, and Metallic in Blue inside a single linear RGB image.',
      fr: 'La convention glTF regroupant l’Ambient Occlusion dans le canal Rouge, la Roughness dans le Vert et le Metallic dans le Bleu au sein d’une seule texture linéaire.',
    },
    whyItMatters: {
      en: 'Packing three grayscale maps into one linear texture cuts VRAM memory and texture sampler lookups by two-thirds across WebGL and game engines.',
      fr: 'Regrouper trois cartes grises dans une seule image linéaire divise par trois la mémoire VRAM et les lectures de textures en WebGL et temps réel.',
    },
    symptoms: {
      en: ['too many texture files slowing WebGL load', 'glTF metallicRoughnessTexture green and blue channels', 'weird pink-green-yellow PBR utility map', 'VRAM optimization channel packing'],
      fr: ['trop de fichiers textures qui alourdissent le chargement WebGL', 'canaux vert et bleu de metallicRoughnessTexture en glTF', 'texture technique jaune-vert-cyan étrange dans un pack PBR', 'optimisation VRAM par channel packing'],
    },
    vaguePrompt: {
      en: 'Cut down the texture memory of our 3D furniture catalog without lowering visual quality.',
      fr: 'Réduis la consommation mémoire des textures de notre catalogue mobilier 3D sans perdre en qualité.',
    },
    promptTemplate: {
      en: 'Channel-pack linear AO (R), Roughness (G), and Metallic (B) into one shared ORM texture (`NoColorSpace`), binding the same `Texture` instance to `aoMap`, `roughnessMap`, and `metalnessMap` in Three.js.',
      fr: 'Regroupe AO (canal R), Roughness (G) et Metallic (B) dans une unique texture ORM linéaire (`NoColorSpace`), puis assigne cette même instance `Texture` à `aoMap`, `roughnessMap` et `metalnessMap` dans Three.js.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#191a1c', '#55585c', '#bf665f', '#72a77a', '#93b6e4'],
      bgBefore: '#bf665f',
      fgBefore: '#72a77a',
      bgAfter: '#191a1c',
      fgAfter: '#93b6e4',
      sample: { en: 'Red occlusion, green roughness, blue metallic', fr: 'Occlusion en rouge, rugosité en vert, métallicité en bleu' },
    },
  },
  {
    id: 'alpha-cutout-vs-alpha-blend',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Alpha Cutout vs Alpha Blend',
    localTerm: { fr: 'Découpe franche (Alpha Test) ou fusion transparente (Alpha Blend)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Alpha Cutout (`alphaTest: 0.5`) discards pixels binary-style while writing cleanly to the depth buffer; Alpha Blend (`transparent: true`) composites semi-opacity smoothly but disables depth writing and suffers sorting glitches.',
      fr: 'L’Alpha Cutout (`alphaTest: 0.5`) découpe net chaque pixel en écrivant proprement dans le Z-buffer ; l’Alpha Blend (`transparent: true`) gère la semi-transparence douce mais souffre de bugs d’ordre d’affichage.',
    },
    whyItMatters: {
      en: 'Using `transparent: true` on tree leaves, grass, fences, or eyelashes causes back branches to pop weirdly in front of front branches whenever the camera rotates.',
      fr: 'Activer `transparent: true` sur du feuillage, de l’herbe ou un grillage fait passer les branches arrière devant les branches avant dès que la caméra tourne.',
    },
    symptoms: {
      en: ['tree leaves draw in the wrong front-to-back order', 'chainlink fence or grass cards flicker when rotating camera', 'foliage does not cast shaped shadows', 'alphaTest 0.5 vs transparent true in Three.js'],
      fr: ['les feuilles de l’arbre s’affichent dans le mauvais ordre de profondeur', 'clignotement d’inversion avant/arrière sur de l’herbe ou un grillage', 'le feuillage projette des ombres carrées au lieu de feuilles', 'choisir entre alphaTest et transparent dans Three.js'],
    },
    vaguePrompt: {
      en: 'Fix why the back leaves of the 3D tree keep drawing on top of the front leaves.',
      fr: 'Corrige le bug où les feuilles arrière de l’arbre 3D s’affichent par-dessus celles de devant.',
    },
    promptTemplate: {
      en: 'Switch foliage from Alpha Blend (`transparent: true` -> `false`) to Alpha Cutout (`alphaTest: 0.5`, `depthWrite: true`, plus MSAA alpha-to-coverage if supported) so every leaf writes depth accurately and casts cutout shadows.',
      fr: 'Passe le matériau du feuillage de l’Alpha Blend (`transparent: false`) à l’Alpha Cutout (`alphaTest: 0.5`, `depthWrite: true`, avec alpha-to-coverage si MSAA actif) pour écrire la profondeur exacte et projeter des ombres découpées.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use transparent: true on 2,000 overlapping leaf quads.',
        fr: 'Mettre transparent: true sur 2 000 plans de feuilles superposés.',
      },
      precise: {
        en: 'Set transparent: false, alphaTest: 0.5, and depthWrite: true for binary cutout depth testing.',
        fr: 'Régler transparent: false, alphaTest: 0.5 et depthWrite: true pour un test de profondeur franc.',
      },
      outcome: {
        en: 'Zero sorting artifacts, crisp shaped leaf shadows, and faster overdraw.',
        fr: 'Zéro inversion d’ordre entre les branches, ombres découpées justes et meilleur framerate.',
      },
    },
  },
  {
    id: 'backface-culling',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Backface Culling',
    localTerm: { fr: 'Élimination des faces arrière (Backface culling)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Skipping triangles whose vertex winding order faces away from the camera (`FrontSide`), halving fragment work on closed solids while revealing "invisible inside-out walls" if normals are flipped.',
      fr: 'Ignorer au rendu les triangles dont l’orientation tourne le dos à la caméra (`FrontSide`), divisant par deux le travail sur les volumes fermés mais rendant invisibles les faces aux normales inversées.',
    },
    whyItMatters: {
      en: 'Knowing backface culling tells you both how to fix "see-through inside-out Blender exports" (recalculate normals outward) and when single-sheet cloth/foliage genuinely needs `DoubleSide`.',
      fr: 'Comprendre ce mécanisme permet à la fois de réparer un export Blender « transparent de l’extérieur » (recalculer les normales) et d’activer `DoubleSide` uniquement sur les feuilles ou tissus sans épaisseur.',
    },
    symptoms: {
      en: ['imported Blender mesh looks inside-out or invisible from one side', 'back of cape or plant leaf disappears', 'Three.js DoubleSide vs FrontSide performance', 'flipped polygon winding order'],
      fr: ['le modèle importé de Blender semble retourné ou invisible d’un côté', 'l’envers de la cape ou des feuilles disparaît', 'coût GPU de DoubleSide par rapport à FrontSide dans Three.js', 'normales inversées au-dehors/dedans'],
    },
    vaguePrompt: {
      en: 'Part of my exported 3D building wall is invisible until I move the camera inside it.',
      fr: 'Une partie du mur de mon bâtiment 3D est invisible sauf quand je passe la caméra à l’intérieur.',
    },
    promptTemplate: {
      en: 'Keep `side: THREE.FrontSide` enabled on closed architectural solids and recalculate flipped face normals outward in Blender (`Shift+N`, verify zero negative scale transforms); reserve `THREE.DoubleSide` strictly for single-plane foliage and cloth.',
      fr: 'Conserve `side: THREE.FrontSide` sur les volumes fermés et recalcule les normales vers l’extérieur dans Blender (`Maj+N`, en appliquant les échelles négatives `Ctrl+A`) ; réserve `THREE.DoubleSide` aux plans sans épaisseur comme les feuilles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Slap side: THREE.DoubleSide onto every mesh in the scene to hide flipped normals.',
        fr: 'Forcer side: THREE.DoubleSide sur toute la scène pour masquer des normales inversées.',
      },
      precise: {
        en: 'Fix outward vertex winding / negative scales on solids (`FrontSide`) and use `DoubleSide` only on thin sheets.',
        fr: 'Corriger l’orientation des normales sur les solides (`FrontSide`) et limiter `DoubleSide` aux surfaces fines.',
      },
      outcome: {
        en: 'Correct lighting/shadow bias on solids without doubling fragment shader cost.',
        fr: 'Un ombrage juste sans doubler inutilement le nombre de faces rastérisées.',
      },
    },
  },
  {
    id: 'z-fighting',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Z-Fighting',
    localTerm: { fr: 'Conflit de profondeur (Z-fighting / scintillement coplanaire)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Jagged striped flickering when two coplanar triangles occupy the exact same 3D depth and tie randomly in floating-point depth-buffer precision.',
      fr: 'Un scintillement strié disgracieux lorsque deux surfaces coplanaires occupent exactement la même profondeur 3D et alternent aléatoirement lors de l’arrondi du Z-buffer.',
    },
    whyItMatters: {
      en: 'It happens constantly with floor decals, road markings, overlapping CAD faces, and overly small camera `near` clip planes (`0.0001`).',
      fr: 'Ce bug apparaît systématiquement sur les marquages au sol, les faces dupliquées ou dès que le plan `near` de la caméra est réglé trop bas (`0.0001`).',
    },
    symptoms: {
      en: ['flickering zebra stripes where two walls or decals overlap', 'road lines shimmer wildly when camera moves', 'camera near plane 0.001 ruins distant depth precision', 'polygonOffset decal fix'],
      fr: ['rayures zébrées qui clignotent là où deux surfaces se touchent', 'le marquage routier scintille dès que la caméra bouge', 'plan near à 0.001 qui détruit la précision au loin', 'réglage polygonOffset pour un sticker au sol'],
    },
    vaguePrompt: {
      en: 'Stop the rug and floor lines from glitching and flickering through each other when I orbit.',
      fr: 'Empêche le tapis et le parquet de clignoter en zébrures l’un à travers l’autre quand je tourne la caméra.',
    },
    promptTemplate: {
      en: 'Eliminate Z-fighting by raising PerspectiveCamera `near` from `0.001` to `0.1` (`far: 500`), offsetting floor decals physically by `+0.002m`, and enabling `polygonOffset: true`, `polygonOffsetFactor: -1`, `polygonOffsetUnits: -1` on decal materials.',
      fr: 'Supprime le Z-fighting en remontant le plan `near` de la caméra de `0.001` à `0.1` (`far: 500`), en décollant le marquage de `+0,002 m` et en activant `polygonOffset: true` (`polygonOffsetFactor: -1`) sur son matériau.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Leave coplanar decal at y = 0.000 with camera near = 0.0001 and far = 100000.',
        fr: 'Laisser le sticker à y = 0.000 pile sur le sol avec camera.near = 0.0001 et far = 100000.',
      },
      precise: {
        en: 'Tighten near/far ratio (0.1 to 500) and apply polygonOffsetFactor: -1 on decals.',
        fr: 'Resserrer le ratio near/far (0.1 à 500) et activer polygonOffsetFactor: -1 sur les décalcomanies.',
      },
      outcome: {
        en: 'Rock-solid decals and distant geometry with zero depth shimmer.',
        fr: 'Des marquages et façades parfaitement stables sans aucune zébrure au mouvement.',
      },
    },
  },
  {
    id: 'depth-buffer-z-buffer',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Depth Buffer / Z-Buffer',
    localTerm: { fr: 'Tampon de profondeur (Z-Buffer)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A per-pixel grayscale texture storing the closest camera distance drawn so far, used both to discard hidden surfaces and to drive intersection foam, soft particles, and post-process fog/DOF.',
      fr: 'Une texture stockant pour chaque pixel la distance de l’objet le plus proche déjà dessiné, servant à cacher les faces occultées comme à calculer l’écume de rivage, le brouillard ou le flou de profondeur.',
    },
    whyItMatters: {
      en: 'Reading the scene `DepthTexture` in custom shaders lets water foam appear automatically around rocks and stops smoke particles from clipping harshly into floors.',
      fr: 'Lire la `DepthTexture` de la scène dans un shader permet de générer automatiquement une ligne d’écume autour des rochers dans l’eau ou d’adoucir le contact des fumées avec le sol.',
    },
    symptoms: {
      en: ['water plane cuts through rocks with a harsh straight line', 'smoke sprite clips sharply into wall', 'logarithmicDepthBuffer for planet scale', 'reconstruct world position from depth texture'],
      fr: ['le plan d’eau coupe les rochers par une ligne sèche sans écume', 'les particules de fumée traversent durement le sol', 'logarithmicDepthBuffer pour scène spatiale ou terrestre', 'détecter la distance d’intersection dans un shader'],
    },
    vaguePrompt: {
      en: 'Add automatic white shoreline foam wherever rocks or boat hulls touch the water surface.',
      fr: 'Ajoute automatiquement une frange d’écume blanche partout où les rochers et la coque touchent l’eau.',
    },
    promptTemplate: {
      en: 'Render opaque geometry to a target with an attached `DepthTexture`, linearize `sceneDepth` vs `gl_FragCoord.z` using `cameraNear`/`cameraFar` in the water fragment shader, and blend shoreline foam where `sceneLinearZ - waterLinearZ < 0.35m`.',
      fr: 'Rends les objets opaques avec une `DepthTexture` attachée, linéarise `sceneDepth` et `gl_FragCoord.z` via `cameraNear`/`cameraFar` dans le shader de l’eau, puis affiche l’écume là où `sceneLinearZ - waterLinearZ < 0.35 m`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Hand-paint static foam rings onto the water texture around every rock.',
        fr: 'Peindre à la main des anneaux d’écume fixes sur la texture de l’eau autour de chaque rocher.',
      },
      precise: {
        en: 'Compare linearized scene DepthTexture against fragment depth to generate dynamic contact foam.',
        fr: 'Comparer la DepthTexture linéarisée de la scène à la profondeur du fragment d’eau.',
      },
      outcome: {
        en: 'Dynamic shoreline and hull contact foam that adapts automatically when objects move.',
        fr: 'Une écume de contact dynamique qui suit automatiquement tout objet entrant dans l’eau.',
      },
    },
  },
  {
    id: 'stencil-buffer',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Stencil Buffer',
    localTerm: { fr: 'Tampon de pochoir (Stencil buffer)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An 8-bit integer per-pixel mask on the GPU that stamps pixel regions during one draw pass so later passes only render inside (or outside) that exact screen silhouette.',
      fr: 'Un masque entier 8 bits par pixel sur le GPU qui marque une zone lors d’une première passe afin que les passes suivantes ne dessinent qu’à l’intérieur (ou à l’extérieur) de ce pochoir.',
    },
    whyItMatters: {
      en: 'It is the cleanest zero-blur way to build magic portal windows into other worlds, X-ray inspection lenses, CAD cross-section caps, and non-overlapping UI masks.',
      fr: 'C’est la technique idéale pour créer une fenêtre de portail vers un autre monde 3D, une loupe rayon-X ou le remplissage plein d’une coupe architecturale.',
    },
    symptoms: {
      en: ['render another 3D world visible only through a portal doorway', 'solid cap fill on clipped CAD cross-section plane', 'X-ray scanner window effect in Three.js', 'stencilWrite stencilRef EqualStencilFunc'],
      fr: ['voir un second univers 3D uniquement à travers l’arche d’un portail', 'boucher proprement la tranche pleine d’une coupe 3D architecturale', 'effet hublot rayon-X dans Three.js', 'réglage stencilRef et EqualStencilFunc'],
    },
    vaguePrompt: {
      en: 'Make an archway in the room that shows a completely different desert world when you look through it.',
      fr: 'Crée une arche au milieu de la pièce à travers laquelle on voit tout un autre monde désertique.',
    },
    promptTemplate: {
      en: 'Enable `{ stencil: true }` on the WebGLRenderer: draw the portal quad first with `colorWrite: false`, `stencilWrite: true`, `stencilRef: 1`, `stencilZPass: ReplaceStencilOp`, then render the desert meshes with `stencilFunc: EqualStencilFunc` (`stencilRef: 1`).',
      fr: 'Active `{ stencil: true }` sur le WebGLRenderer : dessine d’abord le plan du portail avec `colorWrite: false`, `stencilWrite: true`, `stencilRef: 1`, puis rends les objets du désert avec `stencilFunc: EqualStencilFunc` (`stencilRef: 1`).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Render the second world to a low-res texture and stretch it flat across the doorway.',
        fr: 'Rendre l’autre monde dans une texture basse définition plaquée à plat sur la porte.',
      },
      precise: {
        en: 'Stamp stencilRef = 1 on the portal mask and draw the second world directly with EqualStencilFunc at native resolution.',
        fr: 'Marquer stencilRef = 1 sur l’ouverture et dessiner le second décor en résolution native via EqualStencilFunc.',
      },
      outcome: {
        en: 'Razor-sharp native-MSAA portal parallax from every camera angle without extra render-target VRAM.',
        fr: 'Un portail à parallaxe 3D parfaitement net sous tous les angles sans texture intermédiaire floue.',
      },
    },
  },
  {
    id: 'render-pass-framebuffer',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Render Pass / Framebuffer (FBO)',
    localTerm: { fr: 'Passe de rendu hors écran (Framebuffer / RenderTarget)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Drawing a scene into an off-screen GPU texture (`WebGLRenderTarget`) instead of directly to the canvas so subsequent shader passes can sample color, normals, or depth.',
      fr: 'Dessiner une scène dans une texture GPU hors écran (`WebGLRenderTarget`) plutôt que directement sur le canevas afin que les shaders suivants puissent relire couleur, normales ou profondeur.',
    },
    whyItMatters: {
      en: 'Security camera monitors in a 3D room, refractive glass backdrops, ping-pong fluid sims, and post-processing pipelines all depend on off-screen FBO passes.',
      fr: 'Les écrans de vidéosurveillance dans un décor 3D, les simulations fluides ping-pong, les reflets planaires et toute pile de post-processing reposent sur des FBO hors écran.',
    },
    symptoms: {
      en: ['live CCTV monitor screen inside 3D scene', 'WebGLRenderTarget HalfFloatType HDR', 'ping-pong FBO GPU simulation', 'feedback loop error reading and writing same texture'],
      fr: ['écran de caméra de surveillance en direct dans le décor 3D', 'WebGLRenderTarget en HalfFloatType HDR', 'simulation GPU en double buffer ping-pong', 'erreur WebGL feedback loop lecture/écriture simultanée'],
    },
    vaguePrompt: {
      en: 'Show a live security feed from camera B on the control room TV screen.',
      fr: 'Affiche en direct la vue d’une seconde caméra de sécurité sur l’écran de contrôle de la salle 3D.',
    },
    promptTemplate: {
      en: 'Create a `WebGLRenderTarget(1024, 576, { type: HalfFloatType })`, hide the TV screen mesh (`tv.visible = false`) to avoid feedback loops, render the scene from `securityCam` into the target, restore `renderer.setRenderTarget(null)`, and bind `target.texture` to the TV `emissiveMap`.',
      fr: 'Crée un `WebGLRenderTarget(1024, 576, { type: HalfFloatType })`, masque l’écran TV (`tv.visible = false`) contre les boucles de rétroaction, rends la vue de `securityCam` dans la cible, remets `setRenderTarget(null)` et branche `target.texture` sur l’écran.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Mount a second overlapping HTML canvas element trying to track the 3D TV corners.',
        fr: 'Superposer un deuxième canvas HTML en essayant de suivre les coins de la télé 3D.',
      },
      precise: {
        en: 'Render the secondary camera into an off-screen WebGLRenderTarget FBO and map its texture onto the 3D screen mesh.',
        fr: 'Rendre la caméra secondaire dans un WebGLRenderTarget hors écran et plaquer sa texture sur le maillage TV.',
      },
      outcome: {
        en: 'Perspective-accurate in-world display with proper bloom, reflections, and occlusion.',
        fr: 'Un écran intégré en perspective exacte dans l’univers 3D avec reflets et occlusion naturels.',
      },
    },
  },
  {
    id: 'screen-space-reflections-ssr',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Screen-Space Reflections (SSR)',
    localTerm: { fr: 'Reflets en espace écran (SSR)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A post-process pass that marches rays through the already-rendered depth and color buffers to create real-time local reflections on glossy floors and puddles without hardware ray tracing.',
      fr: 'Une passe qui parcourt les tampons de couleur et de profondeur déjà affichés à l’écran pour générer en temps réel des reflets locaux sur les sols brillants et flaques sans ray tracing matériel.',
    },
    whyItMatters: {
      en: 'SSR adds dynamic moving contact reflections in WebGL/game engines, provided you fade screen edges gracefully into an HDRI/cubemap fallback where off-screen data is missing.',
      fr: 'Le SSR apporte des reflets dynamiques crédibles en WebGL, à condition d’estomper proprement les bords d’écran vers un cubemap/HDRI de secours là où l’information hors champ manque.',
    },
    symptoms: {
      en: ['wet floor does not reflect walking characters in Three.js', 'SSR reflections cut off abruptly at top edge of screen', 'real-time glossy floor reflection without RT', 'fade SSR to envMap fallback'],
      fr: ['le sol mouillé ne reflète pas les personnages qui marchent dans Three.js', 'le reflet se coupe brutalement près des bords de l’écran', 'reflets dynamiques au sol sans ray tracing matériel', 'fondre le SSR vers l’envMap en repli'],
    },
    vaguePrompt: {
      en: 'Make the polished marble museum floor reflect the sculptures and walking visitors in real time.',
      fr: 'Fais en sorte que le sol en marbre poli du musée reflète les sculptures et les visiteurs en temps réel.',
    },
    promptTemplate: {
      en: 'Add an SSR pass gated to surfaces with `roughness < 0.35` (maxDistance 6m, thickness 0.08m, temporal jitter + blur by roughness) and blend screen-edge UVvignette seamlessly into the room’s PMREM `envMap` fallback.',
      fr: 'Active une passe SSR limitée aux surfaces de `roughness < 0.35` (maxDistance 6 m, thickness 0,08 m, flou indexé sur la rugosité) avec un fondu progressif aux bords de l’écran vers l’`envMap` PMREM de secours.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use only a static baked HDRI envMap so moving characters cast zero floor reflection.',
        fr: 'Utiliser uniquement un HDRI statique où les personnages mobiles n’ont aucun reflet au sol.',
      },
      precise: {
        en: 'Layer roughness-gated SSR for dynamic local contacts with edge-faded envMap fallback.',
        fr: 'Combiner du SSR filtré par rugosité pour les contacts locaux avec un fondu vers l’envMap aux bords.',
      },
      outcome: {
        en: 'Grounded dynamic floor reflections without jarring black holes at screen borders.',
        fr: 'Des reflets dynamiques ancrés au sol sans coupures noires disgracieuses en bord de cadre.',
      },
    },
  },
  {
    id: 'planar-reflection',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Planar Reflection',
    localTerm: { fr: 'Réflexion planaire (miroir / sol plat exact)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rendering the scene a second time from a virtual camera mirrored across a flat plane (like a bathroom mirror, calm lake, or showroom stage) with an oblique clip plane.',
      fr: 'Rendre la scène une seconde fois depuis une caméra virtuelle symétrique par rapport à un plan plat (miroir mural, lac calme, podium) équipée d’un plan de coupe oblique.',
    },
    whyItMatters: {
      en: 'Unlike SSR, planar reflections never vanish when objects leave the main camera frame, making them unbeatable for one hero flat mirror or showroom floor in Three.js (`MeshReflectorMaterial`).',
      fr: 'Contrairement au SSR, une réflexion planaire ne disparaît jamais quand le haut d’un objet sort du cadre, ce qui la rend imbattable pour un miroir ou un podium de showroom (`MeshReflectorMaterial`).',
    },
    symptoms: {
      en: ['showroom car floor reflection in React Three Fiber', 'wall mirror in WebGL without missing off-screen parts', 'MeshReflectorMaterial blur and resolution', 'underwater geometry leaking into lake reflection'],
      fr: ['podium réfléchissant sous une voiture dans React Three Fiber', 'vrai miroir mural en WebGL sans trous hors champ', 'réglage blur et résolution de MeshReflectorMaterial', 'objets sous l’eau qui bavent dans le reflet du lac'],
    },
    vaguePrompt: {
      en: 'Put the 3D sneaker on a dark glossy studio floor with a soft realistic reflection underneath.',
      fr: 'Pose la sneaker 3D sur un sol de studio sombre avec un reflet doux et complet juste en dessous.',
    },
    promptTemplate: {
      en: 'Use `@react-three/drei` `MeshReflectorMaterial` (or a half-res mirrored-camera planar pass with oblique near-plane clipping) at `resolution={1024}`, `blur={[300, 100]}`, `mixBlur={0.85}`, `mirror={0.6}`, and `depthToBlurRatioBias={0.25}` so reflection sharpens at contact and blurs with distance.',
      fr: 'Utilise `MeshReflectorMaterial` de `@react-three/drei` (ou une passe planaire à caméra symétrique demi-résolution) avec `resolution={1024}`, `blur={[300, 100]}`, `mixBlur={0.85}` et `mirror={0.6}` pour un reflet net au contact qui s’adoucit en profondeur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Put the 3D sneaker on a dark glossy studio floor with a soft realistic reflection underneath.', fr: 'Pose la sneaker 3D sur un sol de studio sombre avec un reflet doux et complet juste en dessous.' },
      precise: { en: 'Use `@react-three/drei` `MeshReflectorMaterial` (or a half-res mirrored-camera planar pass with oblique near-plane clipping) at `resolution={1024}`, `blur={[300, 100]}`, `mixBlur={0.85}`, `mirror={0.6}`, and `depthToBlurRatioBias={0.25}` so reflection sharpens at contact and blurs with distance.', fr: 'Utilise `MeshReflectorMaterial` de `@react-three/drei` (ou une passe planaire à caméra symétrique demi-résolution) avec `resolution={1024}`, `blur={[300, 100]}`, `mixBlur={0.85}` et `mirror={0.6}` pour un reflet net au contact qui s’adoucit en profondeur.' },
      outcome: { en: 'Reflection geometry aligns with the polished floor.', fr: 'La géométrie réfléchie reste alignée avec le sol poli.' },
    },
  },
  {
    id: 'cubemap-reflection',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Cubemap Reflection (Box-Projected)',
    localTerm: { fr: 'Réflexion par Cubemap (6 faces / Box-projected)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Six square 90-degree renders forming a 360-degree cube around a point (`CubeCamera`), optionally parallax-corrected to room bounds so interior wall reflections align properly as you move.',
      fr: 'Six rendus carrés à 90 degrés formant un cube à 360 degrés autour d’un point (`CubeCamera`), avec correction de parallaxe sur la boîte de la pièce pour aligner les reflets des murs.',
    },
    whyItMatters: {
      en: 'Standard infinite-distance cubemaps make indoor window reflections slide weirdly across floors; box-projected cubemaps lock reflections to the room’s real walls at ultra-high FPS.',
      fr: 'Un cubemap standard considéré à l’infini fait glisser bizarrement le reflet des fenêtres sur le parquet ; la projection sur boîte (box-projection) ancre les reflets aux dimensions réelles de la pièce.',
    },
    symptoms: {
      en: ['indoor floor reflection slides unnaturally as camera walks', 'Three.js CubeCamera real-time chrome sphere', 'box-projected envMap parallax correction', '6-face environment capture'],
      fr: ['le reflet des fenêtres sur le parquet glisse anormalement quand on avance', 'sphère chromée temps réel avec CubeCamera dans Three.js', 'correction de parallaxe box-projected cubemap', 'capture d’environnement à 6 faces'],
    },
    vaguePrompt: {
      en: 'Fix why the window reflections on the apartment floor don’t line up with the actual windows.',
      fr: 'Corrige le fait que le reflet des fenêtres sur le parquet ne s’aligne pas avec la vraie position des murs.',
    },
    promptTemplate: {
      en: 'Capture a `CubeCamera` at room center once on load and apply box-projected parallax correction in the envMap lookup using the room AABB (`boxMin`, `boxMax`, `probePos`) so window reflections lock spatially to the walls.',
      fr: 'Capture une `CubeCamera` au centre de la pièce au chargement et applique une correction de parallaxe box-projected dans la lecture d’`envMap` selon la boîte AABB de la pièce (`boxMin`, `boxMax`, `probePos`).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Sample an infinite-distance cubemap inside a small 4m x 5m interior room.',
        fr: 'Échantillonner un cubemap supposé à l’infini dans un petit salon de 4 m sur 5 m.',
      },
      precise: {
        en: 'Intersect the reflection vector with the room AABB (box-projected cubemap) before sampling.',
        fr: 'Calculer l’intersection du rayon réfléchi avec les dimensions AABB de la pièce avant lecture.',
      },
      outcome: {
        en: 'Spatially locked window and wall reflections at negligible mobile GPU cost.',
        fr: 'Des reflets de murs et fenêtres géométriquement alignés pour un coût GPU minime.',
      },
    },
  },
  {
    id: 'bloom-threshold-radius',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Bloom Threshold & Radius',
    localTerm: { fr: 'Seuil de luminance et rayon de diffusion du Bloom' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The two critical bloom controls: Threshold sets the minimum HDR brightness (`> 1.0`) required to emit glow, while Radius controls how wide the multi-mip Gaussian halo spreads across screen space.',
      fr: 'Les deux réglages clés du bloom : le seuil (`threshold > 1.0`) filtre seuls les pixels HDR ultra-lumineux, tandis que le rayon (`radius`) dose l’étalement du halo flou multi-échelle.',
    },
    whyItMatters: {
      en: 'Setting `threshold < 0.9` is the classic soap-opera mistake that makes white shirts, paper, and UI labels glow like radioactive vaseline.',
      fr: 'Un seuil trop bas (`< 0.9`) est l’erreur classique qui fait baver les chemises blanches et les textes comme à travers un objectif graisseux.',
    },
    symptoms: {
      en: ['white walls and shirts glow unnaturally with bloom', 'UnrealBloomPass makes whole image hazy', 'tight crisp LED halo vs wide atmospheric glow', 'mip-chain bloom knee'],
      fr: ['les murs blancs et vêtements bavent dans un halo laiteux', 'UnrealBloomPass rend toute la scène brumeuse', 'régler un halo serré sur les LED sans noyer l’image', 'seuil HDR au-dessus du blanc standard'],
    },
    vaguePrompt: {
      en: 'Keep the engine thrusters glowing brightly without making the white spaceship hull blurry.',
      fr: 'Fais rayonner les réacteurs sans faire baver la coque blanche du vaisseau.',
    },
    promptTemplate: {
      en: 'Disable built-in renderer tone mapping before post-processing, configure mipmap bloom with `luminanceThreshold: 1.15`, `luminanceSmoothing: 0.2`, `intensity: 0.5`, and `radius: 0.42`, keeping hull albedo <= 0.85 and thruster `emissiveIntensity: 6.0`.',
      fr: 'Place le bloom en espace HDR linéaire avant le tone mapping avec `luminanceThreshold: 1.15`, `luminanceSmoothing: 0.2`, `intensity: 0.5` et `radius: 0.42`, en gardant l’albédo blanc de la coque <= 0.85 et les réacteurs à `emissiveIntensity: 6.0`.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#080b12', '#17253d', '#2962a8', '#5cc3ff', '#f0fbff'],
      bgBefore: '#2c3545',
      fgBefore: '#d5e4f5',
      bgAfter: '#080b12',
      fgAfter: '#80d4ff',
      sample: {
        en: 'Threshold > 1.0 isolates HDR emitters from white surfaces',
        fr: 'Un seuil > 1.0 isole les sources HDR des simples surfaces blanches',
      },
    },
  },
  {
    id: 'vignette-post-process',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Vignette Post-Process',
    localTerm: { fr: 'Vignettage optique en post-traitement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Subtle radial peripheral darkening (`cos⁴(θ)` optical falloff) applied at the end of a 3D post-processing chain to pull the viewer’s eye toward the center subject.',
      fr: 'Un assombrissement radial progressif des coins de l’image (loi optique en `cos⁴(θ)`) appliqué en fin de chaîne 3D pour guider naturellement le regard vers le sujet central.',
    },
    whyItMatters: {
      en: 'Pinhole 3D cameras have zero optical peripheral falloff by default, making uniform edge-to-edge corners feel sterile until a subtle 10%–20% vignette frames the shot.',
      fr: 'Une caméra 3D virtuelle n’a aucune chute lumineuse naturelle dans les angles ; un vignettage subtil de 10 à 20 % referme le cadre sans paraître lourd.',
    },
    symptoms: {
      en: ['3D render corners pull attention away from center product', 'heavy black tunnel vignette looks amateur', 'natural cos4 lens falloff shader', 'pmndrs postprocessing Vignette'],
      fr: ['les coins trop clairs dispersent le regard hors du produit central', 'vignettage noir trop fort façon tunnel amateur', 'chute optique naturelle cos4 en bord d’objectif', 'passe Vignette subtile dans EffectComposer'],
    },
    vaguePrompt: {
      en: 'Frame the 3D watch slightly darker around the edges so your eye goes straight to the dial.',
      fr: 'Assombris très légèrement les bords du rendu pour que l’œil aille droit sur le cadran de la montre.',
    },
    promptTemplate: {
      en: 'Append a subtle optical Vignette pass after tone mapping (`offset: 0.35`, `darkness: 0.38`, aspect-ratio corrected smooth radial curve) so corner luminance drops ~18% without crushing midtones into a dark tunnel.',
      fr: 'Ajoute une passe Vignette optique après le tone mapping (`offset: 0.35`, `darkness: 0.38`, courbe radiale corrigée du ratio d’écran) pour abaisser la luminance des coins d’environ 18 % sans effet tunnel.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090a0d', '#161922', '#2d3344', '#7f8ba6', '#dce3f2'],
      bgBefore: '#2d3344',
      fgBefore: '#dce3f2',
      bgAfter: '#0e1017',
      fgAfter: '#eef3ff',
      sample: {
        en: 'Gentle peripheral falloff anchors focus on center subject',
        fr: 'Une chute douce dans les coins recentre l’œil sur le sujet',
      },
    },
  },
  {
    id: 'color-lookup-table-3d-lut',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Color Lookup Table (3D LUT)',
    localTerm: { fr: 'Table de correspondance couleur 3D (3D LUT .cube)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A 3D volume texture (typically 32³ or 64³ RGB lattice from a `.cube` file) that remaps every output RGB triplet in one hardware trilinear lookup for filmic color grading.',
      fr: 'Une texture volumique 3D (grille RVB 32³ ou 64³ issue d’un fichier `.cube`) qui recolore chaque triplet RVB final en une seule interpolation trilinéaire GPU pour l’étalonnage cinéma.',
    },
    whyItMatters: {
      en: 'A 3D LUT lets a colorist grade a screenshot in DaVinci Resolve and apply the exact non-linear split-toning and film stock emulation live at 120 FPS in Three.js.',
      fr: 'Une 3D LUT permet d’étalonner une capture dans DaVinci Resolve puis d’appliquer exactement la même émulsion cinéma en temps réel à 120 FPS dans Three.js.',
    },
    symptoms: {
      en: ['apply DaVinci Resolve .cube grade to Three.js scene', '3D render colors look raw and ungraded', 'LUT3dlLoader / LUTCubeLoader banding in shadows', 'Tetrahedral vs trilinear 3D texture LUT'],
      fr: ['appliquer un fichier .cube DaVinci Resolve dans Three.js', 'les couleurs du rendu WebGL manquent de patine cinéma', 'postérisation dans les ombres avec une LUT 16x16x16', 'étalonnage temps réel par texture 3D'],
    },
    vaguePrompt: {
      en: 'Give our real-time 3D configurator the exact warm Kodak film grade from our brand video.',
      fr: 'Donne à notre configurateur 3D temps réel exactement l’étalonnage pellicule Kodak de notre film de marque.',
    },
    promptTemplate: {
      en: 'Load a 33³ `.cube` LUT via `LUTCubeLoader` into a `Data3DTexture` (`LinearFilter`) and apply `LUT3DEffect` after AgX/ACES tone mapping in sRGB display space (`blendOpacity: 0.85`, tetrahedral interpolation to prevent shadow banding).',
      fr: 'Charge une LUT `.cube` 33³ via `LUTCubeLoader` dans une `Data3DTexture` (`LinearFilter`) et applique `LUT3DEffect` après le tone mapping en espace d’affichage sRGB (`blendOpacity: 0.85`, interpolation tétraédrique sans postérisation).',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#111c24', '#23424d', '#7d6b57', '#d99b66', '#f7e4c8'],
      bgBefore: '#26292e',
      fgBefore: '#d8dce3',
      bgAfter: '#132029',
      fgAfter: '#f2cfa0',
      sample: {
        en: '33³ volume LUT remaps neutral CG into warm cinema stock',
        fr: 'Une LUT 3D 33³ transpose un rendu brut en pellicule cinéma',
      },
    },
  },
  {
    id: 'film-grain-overlay',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Film Grain Overlay (Anti-Banding)',
    localTerm: { fr: 'Grain pellicule et dithering anti-postérisation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Luminance-weighted animated micro-noise added as the final post-process step both to impart organic 35mm texture and to break 8-bit color banding across smooth sky or fog gradients.',
      fr: 'Un micro-bruit animé pondéré par la luminance en toute fin de pipeline, qui apporte une texture organique 35 mm tout en éliminant les stries de postérisation 8 bits dans les dégradés de brume ou de ciel.',
    },
    whyItMatters: {
      en: 'Smooth 3D studio backdrops and volumetric fog suffer ugly concentric 8-bit Mach bands on standard monitors unless dithered with fine luminance-weighted grain.',
      fr: 'Les fonds studio dégradés et brouillards 3D affichent des auréoles d’escalier sur les écrans 8 bits si un grain fin ou un dithering ne casse pas la quantification.',
    },
    symptoms: {
      en: ['ugly concentric color rings on dark studio gradient background', '8-bit sky and fog banding in WebGL', '3D render feels too clinical and digital', 'luminance-weighted film grain shader'],
      fr: ['auréoles concentriques disgracieuses sur le fond dégradé sombre du studio', 'effet d’escalier 8 bits dans le ciel ou la brume WebGL', 'rendu 3D trop clinique et lisse', 'grain pondéré plus discret dans les hautes lumières'],
    },
    vaguePrompt: {
      en: 'Get rid of those ugly color rings on the dark gradient background behind our 3D headphones.',
      fr: 'Supprime les vilaines bandes de dégradé visibles sur le fond sombre derrière le casque 3D.',
    },
    promptTemplate: {
      en: 'Apply animated blue-noise dithering (`±1.5 / 255.0`) plus a subtle luminance-weighted 35mm film grain pass (`intensity: 0.035`, attenuated in pure blacks and bright whites) as the final sRGB output step to eliminate 8-bit gradient banding.',
      fr: 'Applique un dithering par bruit bleu (`±1,5 / 255`) doublé d’un grain pellicule pondéré par la luminance (`intensity: 0.035`, atténué dans les noirs purs et hautes lumières) en sortie finale sRGB pour supprimer toute postérisation.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Output smooth 8-bit dark studio vignette gradients directly to canvas without dithering.',
        fr: 'Sortir un dégradé sombre lisse directement en 8 bits sans dithering ni micro-grain.',
      },
      precise: {
        en: 'Add blue-noise dithering + subtle luminance-masked film grain (0.035) at the final output stage.',
        fr: 'Ajouter un dithering blue-noise et un grain fin pondéré (0,035) en dernière passe sRGB.',
      },
      outcome: {
        en: 'Silky-smooth dark backdrop gradients with tactile photographic character.',
        fr: 'Des dégradés sombres sans aucune strie avec une texture photographique subtile.',
      },
    },
  },
  {
    id: 'chromatic-dispersion',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Chromatic Dispersion (Abbe Number)',
    localTerm: { fr: 'Dispersion chromatique prismatique (nombre d’Abbe)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Wavelength-dependent refraction inside diamonds, prisms, and thick crystal where red, green, and blue rays bend at slightly different IORs, splitting white light into spectral fire.',
      fr: 'La réfraction dépendante de la longueur d’onde au cœur d’un diamant, d’un prisme ou d’un verre épais où les rayons rouge, vert et bleu dévient différemment et décomposent la lumière en feux spectraux.',
    },
    whyItMatters: {
      en: 'Unlike 2D screen-edge chromatic aberration (a camera lens flaw), 3D material `dispersion` happens physically inside faceted gems and glassware (`KHR_materials_dispersion`).',
      fr: 'À ne pas confondre avec l’aberration chromatique 2D en bord d’écran : la `dispersion` 3D se produit physiquement à l’intérieur des facettes d’un cristal ou d’un diamant.',
    },
    symptoms: {
      en: ['3D diamond looks like plain window glass without rainbow fire', 'prism spectral refraction in MeshPhysicalMaterial', 'glTF KHR_materials_dispersion', 'multi-sample RGB IOR offset'],
      fr: ['le diamant 3D ressemble à du simple verre à vitre sans feux colorés', 'réfraction prismatique dans MeshPhysicalMaterial', 'extension glTF KHR_materials_dispersion', 'décalage d’IOR RVB dans un cristal taillé'],
    },
    vaguePrompt: {
      en: 'Make the cut diamond ring sparkle with real rainbow prism colors inside the facets.',
      fr: 'Fais scintiller la pierre taillée avec de vrais feux prismatiques colorés à l’intérieur des facettes.',
    },
    promptTemplate: {
      en: 'Use `MeshPhysicalMaterial` with `transmission: 1.0`, `ior: 2.418`, `roughness: 0.0`, `dispersion: 0.44` (diamond Abbe dispersion, or sample 3–6 spectral IOR offsets across R/G/B in custom refraction) under a high-contrast studio HDRI.',
      fr: 'Configure `MeshPhysicalMaterial` avec `transmission: 1.0`, `ior: 2.418`, `roughness: 0.0` et `dispersion: 0.44` (dispersion du diamant, ou 3 à 6 lectures d’IOR décalées en R/V/B) sous un HDRI studio à forts points lumineux.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0c0e17', '#26355c', '#38bdf8', '#f472b6', '#ffffff'],
      bgBefore: '#1e222b',
      fgBefore: '#d0d7e3',
      bgAfter: '#0c0e17',
      fgAfter: '#99ecff',
      sample: {
        en: 'RGB wavelength IOR split ignites spectral fire inside crystal',
        fr: 'L’écart d’indice RVB allume des feux prismatiques dans le cristal',
      },
    },
  },
  {
    id: 'god-rays-crepuscular-rays',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'God Rays / Crepuscular Rays (Radial Pass)',
    localTerm: { fr: 'Rayons crépusculaires (passe radiale écran)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A fast screen-space radial blur pass originating from the sun’s projected 2D screen coordinate, streaking bright sky gaps outward across foreground tree branches or pillars.',
      fr: 'Une passe rapide de flou radial en espace écran partant de la position 2D projetée du soleil, étirant les percées lumineuses du ciel à travers les branches ou colonnes au premier plan.',
    },
    whyItMatters: {
      en: 'When full 3D raymarched froxel fog is too heavy for mobile WebGL, an occlusion-masked screen-space GodRays pass delivers dramatic sunbeams in under 0.4 ms.',
      fr: 'Lorsqu’un brouillard volumétrique 3D complet est trop lourd sur mobile, une passe radiale GodRays sur masque d’occlusion offre des rayons spectaculaires en moins de 0,4 ms.',
    },
    symptoms: {
      en: ['lightweight sunbeams through forest leaves on mobile WebGL', 'pmndrs GodRaysEffect sun mesh', 'radial occlusion blur pass', 'crepuscular rays sunset silhouette'],
      fr: ['rayons de soleil légers à travers le feuillage sur mobile WebGL', 'GodRaysEffect avec sphère solaire dans Three.js', 'flou radial sur masque d’occlusion céleste', 'rayons crépusculaires rasants au couchant'],
    },
    vaguePrompt: {
      en: 'Add fast sunbeams shining through the temple columns toward the camera without killing mobile FPS.',
      fr: 'Ajoute des rayons de soleil traversant les colonnes du temple face caméra sans faire chuter les FPS sur mobile.',
    },
    promptTemplate: {
      en: 'Place an unlit sun disc mesh aligned to the `DirectionalLight` vector and feed it into `GodRaysEffect` (`samples: 48`, `density: 0.94`, `decay: 0.93`, `weight: 0.35`, half-resolution occlusion buffer) with smooth fadeout as the sun nears screen borders.',
      fr: 'Place un disque solaire non éclairé aligné sur la `DirectionalLight` et branche-le dans `GodRaysEffect` (`samples: 48`, `density: 0.94`, `decay: 0.93`, `weight: 0.35`, buffer demi-résolution) avec extinction progressive hors cadre.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#141210', '#382c20', '#87633a', '#e8b364', '#fff4d4'],
      bgBefore: '#262320',
      fgBefore: '#9c9286',
      bgAfter: '#1c1610',
      fgAfter: '#ffd896',
      sample: {
        en: 'Screen-space radial occlusion streaks warm crepuscular beams',
        fr: 'L’occlusion radiale étire des rayons crépusculaires dorés',
      },
    },
  },
  {
    id: 'perlin-simplex-noise',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Perlin / Simplex Noise',
    localTerm: { fr: 'Bruit cohérent de Perlin / Simplex' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Smooth, continuous gradient noise in 2D/3D/4D space where neighboring coordinates return smoothly related values instead of chaotic TV static, forming the base of procedural terrain, clouds, and flames.',
      fr: 'Un bruit mathématique continu en 2D, 3D ou 4D dont les valeurs voisines évoluent en douceur au lieu d’une neige TV chaotique, servant de brique de base aux terrains, nuages et flammes procéduraux.',
    },
    whyItMatters: {
      en: 'Using `Math.random()` per vertex creates spiky white-noise porcupines; coherent 3D Simplex noise (`snoise(vec3(pos * freq + time))`) creates organic rolling waves and blobs.',
      fr: 'Appeler un aléatoire pur par sommet produit un hérisson chaotique ; un bruit Simplex 3D cohérent génère des ondulations organiques fluides sans couture.',
    },
    symptoms: {
      en: ['random vertex offset looks like spiky TV static', 'organic wobbling liquid blob shader in Three.js', '3D procedural marble or terrain height', 'Simplex vs Perlin directional grid artifacts'],
      fr: ['le déplacement aléatoire des sommets fait des pics chaotiques', 'sphère organique animée fluide en GLSL Three.js', 'relief de collines ou veines procédurales sans texture', 'éviter les alignements en grille avec Simplex 3D'],
    },
    vaguePrompt: {
      en: 'Animate this 3D sphere so it morphs smoothly like a living liquid droplet.',
      fr: 'Anime cette sphère 3D pour qu’elle ondule doucement comme une goutte liquide vivante.',
    },
    promptTemplate: {
      en: 'Displace icosahedron vertices along their normal in the vertex shader using 4D Simplex noise `snoise(vec4(position * 1.4, uTime * 0.35)) * 0.18`, and recompute perturbed surface normals via finite neighbor differences so specular highlights follow the ripples.',
      fr: 'Déplace les sommets de l’icosaèdre le long de leur normale via un bruit Simplex 4D `snoise(vec4(position * 1.4, uTime * 0.35)) * 0.18`, et recalcule les normales par différences finies voisines pour que les reflets suivent l’ondulation.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Displace vertices with white noise `fract(sin(dot(...)) * 43758.5)` causing jagged spikes.',
        fr: 'Déplacer chaque sommet avec un bruit blanc non corrélé qui crée des pointes hérissées.',
      },
      precise: {
        en: 'Evaluate continuous 4D Simplex noise over `(position * scale, uTime)` and update analytical/finite normals.',
        fr: 'Évaluer un bruit Simplex 4D continu sur `(position * scale, uTime)` avec mise à jour des normales.',
      },
      outcome: {
        en: 'Smooth organic blob undulations with accurate moving reflections.',
        fr: 'Des ondulations organiques continues aux reflets spéculaires parfaitement raccords.',
      },
    },
  },
  {
    id: 'voronoi-cellular-pattern',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Voronoi / Cellular Pattern (Worley Noise)',
    localTerm: { fr: 'Diagramme de Voronoï / bruit cellulaire de Worley' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Partitioning space around jittered feature points by measuring distance to the closest seed (`F1`) and second-closest seed (`F2 - F1`), generating cracked mud, Stylized water caustics, scales, and stained glass.',
      fr: 'Un découpage de l’espace autour de germes aléatoires en mesurant la distance au point le plus proche (`F1`) et à la frontière (`F2 - F1`), idéal pour les caustiques d’eau, la terre craquelée, les écailles ou la mousse.',
    },
    whyItMatters: {
      en: 'Perlin noise cannot draw sharp polygonal ridges or cell borders; `F2 - F1` Voronoi produces crisp organic cracks and pool caustics procedurally.',
      fr: 'Le bruit de Perlin ne sait faire que des collines rondes ; la différence `F2 - F1` d’un Voronoï trace instantanément des réseaux de fissures nettes ou des caustiques de piscine.',
    },
    symptoms: {
      en: ['procedural swimming pool caustics web shader', 'cracked desert earth or shattered stone ridges', 'biological cell membrane or dragon scales texture', 'Worley F2 minus F1 edge distance'],
      fr: ['shader procédural de caustiques au fond d’une piscine', 'fissures de terre sèche ou de lave refroidie', 'texture d’écailles de mousse ou de cellules organiques', 'distance aux arêtes Worley F2 moins F1'],
    },
    vaguePrompt: {
      en: 'Create animated stylized water caustics lines dancing across the pool floor.',
      fr: 'Crée un réseau lumineux animé de caustiques stylisées qui danse au fond de la piscine.',
    },
    promptTemplate: {
      en: 'Compute 3D Worley/Voronoi cellular distance (`F2 - F1`, jitter 0.85, animated along Z by `uTime * 0.4`) in the fragment shader and isolate bright caustic filaments using `1.0 - smoothstep(0.0, 0.09, f2 - f1)`.',
      fr: 'Calcule une distance cellulaire de Voronoï/Worley 3D (`F2 - F1`, jitter à 0,85, animée sur l’axe Z par `uTime * 0.4`) et isole les filaments lumineux des caustiques via `1.0 - smoothstep(0.0, 0.09, f2 - f1)`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Create animated stylized water caustics lines dancing across the pool floor.', fr: 'Crée un réseau lumineux animé de caustiques stylisées qui danse au fond de la piscine.' },
      precise: { en: 'Compute 3D Worley/Voronoi cellular distance (`F2 - F1`, jitter 0.85, animated along Z by `uTime * 0.4`) in the fragment shader and isolate bright caustic filaments using `1.0 - smoothstep(0.0, 0.09, f2 - f1)`.', fr: 'Calcule une distance cellulaire de Voronoï/Worley 3D (`F2 - F1`, jitter à 0,85, animée sur l’axe Z par `uTime * 0.4`) et isole les filaments lumineux des caustiques via `1.0 - smoothstep(0.0, 0.09, f2 - f1)`.' },
      outcome: { en: 'Thin caustic lines animate along procedural cell boundaries.', fr: 'De fines lignes caustiques s’animent sur les frontières des cellules procédurales.' },
    },
  },
  {
    id: 'fbm-fractal-brownian-motion',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'FBM (Fractal Brownian Motion)',
    localTerm: { fr: 'Mouvement brownien fractionnaire (octaves FBM)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Stacking multiple octaves of noise where each layer doubles frequency (`lacunarity ~ 2.0`) and halves amplitude (`gain / persistence ~ 0.5`), adding fine crags and micro-wisps atop broad hills or clouds.',
      fr: 'L’empilement de plusieurs octaves de bruit dont chaque couche double la fréquence (`lacunarity ~ 2.0`) et réduit de moitié l’amplitude (`gain ~ 0.5`), ajoutant crêtes fines et volutes sur de grandes formes.',
    },
    whyItMatters: {
      en: 'Single-octave Perlin noise always looks like smooth Play-Doh; 4 to 6 octaves of FBM (or domain-warped FBM) turn smooth blobs into realistic mountains, smoke plumes, and swirling marble.',
      fr: 'Une seule octave de bruit ressemble toujours à de la pâte à modeler lisse ; 4 à 6 octaves de FBM transforment ces bosses molles en montagnes rocheuses, volutes de fumée ou marbre veiné.',
    },
    symptoms: {
      en: ['procedural terrain looks like smooth rubber hills', 'clouds lack fine wispy edge detail', 'Inigo Quilez domain warping FBM', 'lacunarity and persistence octaves'],
      fr: ['le terrain procédural ressemble à des collines en plastique mou', 'les nuages manquent de petits détails effilochés sur les bords', 'volutes fluides par domain warping FBM', 'réglage d’octaves lacunarity et gain'],
    },
    vaguePrompt: {
      en: 'Make the procedural mountain terrain look rocky and detailed instead of smooth rolling blobs.',
      fr: 'Rends le terrain procédural rocheux et détaillé au lieu de grosses collines toutes lisses.',
    },
    promptTemplate: {
      en: 'Replace single-octave noise with a 6-octave ridged FBM loop (`octaves = 6`, `lacunarity = 2.05`, `gain = 0.48`, ridge fold `1.0 - abs(snoise(p))`) so broad mountain massifs carry medium spurs and sharp rocky crests.',
      fr: 'Remplace le bruit simple par une boucle FBM à crêtes sur 6 octaves (`octaves = 6`, `lacunarity = 2.05`, `gain = 0.48`, pli `1.0 - abs(snoise(p))`) pour superposer massifs larges, contreforts moyens et arêtes rocheuses.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use 1 octave of Perlin noise resulting in smooth rubbery hills.',
        fr: 'Utiliser une seule octave de bruit de Perlin qui donne des bosses rondes sans grain.',
      },
      precise: {
        en: 'Sum 5–6 octaves of FBM (`lacunarity: 2.0`, `gain: 0.5`) for multi-scale detail.',
        fr: 'Additionner 5 à 6 octaves de FBM (`lacunarity: 2.0`, `gain: 0.5`) pour un relief multi-échelle.',
      },
      outcome: {
        en: 'Natural self-similar detail across macro forms, mid-ridges, and fine grain.',
        fr: 'Une richesse naturelle à toutes les échelles, des grandes masses jusqu’au micro-relief.',
      },
    },
  },
  {
    id: 'uv-unwrapping-seams',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UV', fr: 'Géométrie et UV' },
    term: 'UV Unwrapping & Seams',
    localTerm: { fr: 'Dépliage UV, coutures (Seams) et densité de texels' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cutting strategic edge seams on a 3D mesh so its skin flattens onto a 2D `[0..1]` UV square with uniform texel density, minimal stretching, and island padding against mipmap bleed.',
      fr: 'Placer des lignes de coupe (seams) stratégiques sur un maillage 3D afin d’aplatir ses faces sur un carré 2D `[0..1]` avec une densité de pixels uniforme, sans étirement ni bavure aux jointures.',
    },
    whyItMatters: {
      en: 'Bad UVs cause stretched blurry wood grain on one side, visible dark seam lines at distance when mipmaps bleed background color, and broken normal/lightmap bakes.',
      fr: 'Un mauvais dépliage UV étire les textures sur certaines faces, fait apparaître des traits noirs au loin par bavure de mipmaps et ruine le précalcul des normal maps et lightmaps.',
    },
    symptoms: {
      en: ['texture is stretched into long streaks on vertical sides', 'thin black lines appear along 3D model seams from far away', 'checkerboard UV distortion test', 'texel density mismatch across parts'],
      fr: ['la texture est complètement étirée en stries sur les côtés verticaux', 'de fines lignes sombres apparaissent sur les coutures quand on recule', 'damier de contrôle d’échelle et de distorsion UV', 'écart de netteté flagrant entre deux pièces du même objet'],
    },
    vaguePrompt: {
      en: 'Fix the stretched fabric texture on the sofa arms and the dark seam lines when zooming out.',
      fr: 'Corrige le tissu étiré sur les accoudoirs du canapé et les traits noirs sur les coutures quand on dézoome.',
    },
    promptTemplate: {
      en: 'Mark UV seams along real upholstery piping folds, unwrap conformally with uniform texel density (10.24 px/cm across seat and arms), align islands to fabric grain, and bake/export textures with >= 8px UV island margin dilation to prevent mipmap seam bleed.',
      fr: 'Place les coutures UV le long des vrais passepoils du canapé, déplie à densité de texels constante (10,24 px/cm partout), aligne les îlots dans le droit-fil du tissu et laisse 8 px de marge dilatée (dilation/padding) contre les bavures de mipmaps.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Auto-project planar UVs from top view with 0px margin between islands.',
        fr: 'Projeter les UV à plat depuis le dessus avec zéro marge entre les îlots.',
      },
      precise: {
        en: 'Cut hidden seams, equalize texel density via UV checker, and pad islands by 8–16px.',
        fr: 'Placer les coutures dans les plis cachés, égaliser la densité de texels et dilater les bords de 8 à 16 px.',
      },
      outcome: {
        en: 'Even crisp weave everywhere and invisible seams at every zoom distance.',
        fr: 'Une trame nette sur toutes les faces et zéro ligne parasite au dézoom.',
      },
    },
  },
  {
    id: 'triplanar-mapping',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Triplanar Mapping',
    localTerm: { fr: 'Projection triplanaire sans UV (World-space triplanar)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Projecting a tileable texture along the X, Y, and Z world/object axes and blending the three samples by the surface normal (`abs(normal)^sharpness`), eliminating UV unwrapping and cliff stretching.',
      fr: 'Projeter une texture répétable selon les trois axes X, Y et Z de l’espace et fondre les trois lectures selon l’orientation de la normale (`abs(normal)^sharpness`), sans aucun dépliage UV ni étirement.',
    },
    whyItMatters: {
      en: 'Procedural voxel terrains, marching-cubes caves, CSG booleans, and steep mountain cliffs have no clean UVs; triplanar mapping textures them seamlessly at uniform scale.',
      fr: 'Les falaises abruptes d’une heightmap, les grottes voxel ou les découpes booléennes n’ont pas d’UV propres ; la projection triplanaire les habille sans couture à échelle constante.',
    },
    symptoms: {
      en: ['steep terrain cliff texture stretches vertically', 'texture procedural marching cubes or boolean mesh without UVs', 'consistent brick or concrete scale across arbitrary CAD objects', 'triplanar normal map blending'],
      fr: ['la texture d’herbe ou de roche s’étire verticalement sur les falaises', 'plaquer un matériau sur un maillage procédural sans UV', 'garder une échelle de béton identique sur n’importe quel bloc CAO', 'fusion triplanaire en GLSL'],
    },
    vaguePrompt: {
      en: 'Stop the rock texture from stretching into ugly vertical stripes on steep terrain cliffs.',
      fr: 'Empêche la texture de roche de s’étirer en longues bandes verticales sur les falaises du terrain.',
    },
    promptTemplate: {
      en: 'Sample rock albedo and normal maps using world-space Triplanar Mapping (`uvX = worldPos.zy`, `uvY = worldPos.xz`, `uvZ = worldPos.xy` at 0.25m scale) blended by `weights = pow(abs(worldNormal), vec3(6.0)); weights /= dot(weights, vec3(1.0));` with Reoriented Normal Mapping.',
      fr: 'Échantillonne la roche en Triplanar Mapping dans l’espace monde (`uvX = worldPos.zy`, `uvY = worldPos.xz`, `uvZ = worldPos.xy` à l’échelle 0,25 m) pondéré par `weights = pow(abs(worldNormal), vec3(6.0))` normalisé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Project top-down XZ UVs onto a terrain heightmap with 80-degree cliffs.',
        fr: 'Projeter des UV vus de dessus (XZ) sur un terrain comportant des falaises à 80 degrés.',
      },
      precise: {
        en: 'Blend X, Y, and Z world-space projections weighted by `pow(abs(worldNormal), 6.0)`.',
        fr: 'Fondre trois projections orthogonales X, Y et Z pondérées par `pow(abs(worldNormal), 6.0)`.',
      },
      outcome: {
        en: 'Crisp unstretched rock strata across vertical cliffs and overhangs with zero UV work.',
        fr: 'Une roche nette sans aucun étirement sur les parois verticales, sans dépliage UV.',
      },
    },
  },
  {
    id: 'vertex-displacement',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Vertex Displacement (GPU Shader)',
    localTerm: { fr: 'Déplacement de sommets sur GPU (Vertex displacement)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Offsetting mesh vertex positions dynamically on the GPU inside the vertex shader (via sine waves, Gerstner ocean waves, audio FFT textures, or heightmaps) without touching CPU JavaScript arrays.',
      fr: 'Décaler dynamiquement la position des sommets sur le GPU dans le vertex shader (ondes Gerstner d’océan, spectre audio, heightmap) sans jamais modifier ni renvoyer les tableaux depuis le CPU en JavaScript.',
    },
    whyItMatters: {
      en: 'Looping over `geometry.attributes.position` in JS every frame stalls at 20,000 vertices; a GPU vertex displacement shader animates 500,000 ocean vertices effortlessly at 120 FPS.',
      fr: 'Boucler chaque image en JavaScript sur `attributes.position` s’effondre dès 20 000 sommets ; un déplacement dans le vertex shader anime 500 000 sommets d’océan à 120 FPS.',
    },
    symptoms: {
      en: ['updating BufferGeometry positions in JS kills framerate', 'real-time Gerstner ocean waves in Three.js', 'audio-reactive 3D terrain or sphere mesh', 'customDepthMaterial shadow sync for displaced vertices'],
      fr: ['modifier les sommets en JavaScript à chaque frame fait ramer Three.js', 'vagues d’océan Gerstner temps réel fluides', 'maillage 3D réactif au son à 60 FPS', 'synchroniser les ombres avec customDepthMaterial'],
    },
    vaguePrompt: {
      en: 'Animate a dense 3D wave grid smoothly at 60 FPS without JavaScript lag.',
      fr: 'Anime une grille d’ondes 3D très dense à 60 FPS sans faire ramer le processeur JavaScript.',
    },
    promptTemplate: {
      en: 'Upload a static subdivided `PlaneGeometry(40, 40, 256, 256)` once and inject GPU vertex displacement via `Material.onBeforeCompile` (or `TSL` `positionLocal`), updating analytical surface normals and matching `mesh.customDepthMaterial` so cast shadows follow the waves.',
      fr: 'Envoie une seule fois une `PlaneGeometry(40, 40, 256, 256)` statique et applique le déplacement sur GPU via `onBeforeCompile` (ou TSL `positionLocal`), en recalculant les normales analytiques et un `customDepthMaterial` identique pour les ombres.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Mutate `position.array` in a JS `for` loop and set `position.needsUpdate = true` every frame.',
        fr: 'Modifier `position.array` dans une boucle JS et forcer `needsUpdate = true` à chaque image.',
      },
      precise: {
        en: 'Pass `uTime` uniform to a GPU vertex shader displacing vertices and recalculating normals.',
        fr: 'Passer un simple uniform `uTime` au vertex shader qui déplace les sommets et met à jour les normales sur GPU.',
      },
      outcome: {
        en: 'Zero CPU-to-GPU bus bandwidth per frame and locked 120 FPS on 250k+ vertices.',
        fr: 'Zéro transfert mémoire CPU->GPU par image et 120 FPS stables sur plus de 250 000 sommets.',
      },
    },
  },
  {
    id: 'billboarding-sprites',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Billboarding / Sprites',
    localTerm: { fr: 'Billboarding (plans orientés face caméra / Sprites)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rotating a lightweight 2-triangle textured quad in the vertex shader so it constantly faces the camera (spherical for sparks/flares, or Y-axis cylindrical for distant trees and crowds).',
      fr: 'Orienter automatiquement un simple rectangle texturé de 2 triangles dans le vertex shader pour qu’il fasse toujours face à la caméra (sphérique pour fumées/halos, ou cylindrique axe Y pour des arbres au loin).',
    },
    whyItMatters: {
      en: 'It lets scenes draw 50,000 distant forest trees, floating 3D labels, or volumetric-looking smoke puffs using two triangles apiece instead of full meshes.',
      fr: 'Cette astuce affiche 50 000 sapins lointains, des étiquettes 3D ou des nuages d’étincelles avec seulement deux triangles par élément.',
    },
    symptoms: {
      en: ['3D label or marker icon turns edge-on and disappears when orbiting', 'render 20,000 distant forest trees cheaply', 'Y-axis cylindrical billboard vs full spherical sprite', 'smoke particle quad flips weirdly when camera tilts straight down'],
      fr: ['l’étiquette ou icône 3D se retrouve de tranche quand on tourne la caméra', 'afficher une forêt lointaine de 20 000 arbres à 60 FPS', 'billboard cylindrique verrouillé sur Y contre sprite complet', 'particules de fumée ou halos toujours face à l’objectif'],
    },
    vaguePrompt: {
      en: 'Keep the hotspot pin icons and distant background pine trees always facing the viewer.',
      fr: 'Garde les marqueurs d’annotation et les sapins de l’arrière-plan toujours tournés face au spectateur.',
    },
    promptTemplate: {
      en: 'Use full spherical `THREE.Sprite` (or view-matrix right/up basis vectors in the vertex shader) for hotspot pins, and Y-axis-locked cylindrical billboarding (`atan2(camPos.x - pos.x, camPos.z - pos.z)`) on instanced distant pine quads so tree trunks stay vertical when tilting overhead.',
      fr: 'Utilise un `THREE.Sprite` sphérique pour les puces d’interface, et un billboarding cylindrique verrouillé sur l’axe Y (`atan2(camPos.x - pos.x, camPos.z - pos.z)`) sur les quads instanciés de sapins lointains pour que les troncs restent verticaux en plongée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Call `mesh.lookAt(camera.position)` on 15,000 individual tree Objects in JS every frame.',
        fr: 'Appeler `mesh.lookAt(camera.position)` en JS sur 15 000 objets chaque image (et pencher les troncs en plongée).',
      },
      precise: {
        en: 'Align instanced quads in the vertex shader (spherical for flares, Y-axis cylindrical for trees).',
        fr: 'Orienter les quads instanciés directement dans le vertex shader (sphérique pour halos, axe Y pour arbres).',
      },
      outcome: {
        en: '1 draw call for tens of thousands of camera-facing billboards with upright tree trunks.',
        fr: 'Un seul draw call pour des dizaines de milliers d’éléments face caméra aux troncs bien droits.',
      },
    },
  },
  {
    id: 'mesh-decimation-retopology',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UV', fr: 'Géométrie et UV' },
    term: 'Mesh Decimation & Retopology',
    localTerm: { fr: 'Décimation et retopologie de maillage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Decimation algorithmically collapses flat or redundant triangles on static scans/CAD exports; Retopology rebuilds clean quad edge loops over a sculpt so characters can deform smoothly at animated joints.',
      fr: 'La décimation réduit algorithmiquement les triangles superflus d’un scan ou export CAO fixe ; la retopologie reconstruit des boucles de quads propres sur un sculpt afin qu’un personnage plie sans pincement aux articulations.',
    },
    whyItMatters: {
      en: 'Raw photogrammetry scans, AI-generated 3D meshes (Meshy/Tripo/Rodin), and ZBrush sculpts ship with millions of messy triangles that crash mobile browsers until decimated or retopologized.',
      fr: 'Les scans 3D, exports CAO et modèles générés par IA sortent avec des millions de triangles anarchiques qui font planter un navigateur mobile tant qu’ils ne sont pas décimés ou retopologisés.',
    },
    symptoms: {
      en: ['AI-generated GLB model is 95 MB and lags browser', 'Photogrammetry scan has 4 million triangles', 'character elbow pinches horribly when rigged after decimation', 'gltfpack meshopt simplify ratio'],
      fr: ['le modèle GLB généré par IA pèse 95 Mo et fige la page web', 'scan photogrammétrique à 4 millions de triangles', 'le coude du personnage se déchire au pliage avec des triangles décimés', 'simplification gltfpack meshopt tout en gardant les UV'],
    },
    vaguePrompt: {
      en: 'Optimize this heavy 80 MB scanned statue GLB so it loads instantly on a landing page.',
      fr: 'Allège cette statue scannée de 80 Mo en GLB pour qu’elle se charge instantanément sur notre page web.',
    },
    promptTemplate: {
      en: 'For static props/scans, run UV-preserving quadric mesh decimation (`gltf-transform simplify --ratio 0.05 --error 0.001`) down to ~25k triangles after baking high-poly normals; for rigged characters, retopologize clean concentric quad loops around joints instead of decimating.',
      fr: 'Pour une statue fixe, applique une décimation quadratique préservant les UV (`gltf-transform simplify --ratio 0.05 --error 0.001`) vers ~25 000 triangles après cuisson de la normal map ; pour un personnage animé, fais une retopologie en boucles de quads aux articulations.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Load a raw 2.8M-triangle AI/photogrammetry mesh directly into a mobile Three.js hero canvas.',
        fr: 'Charger tel quel un maillage brut de 2,8 millions de triangles dans un canvas Three.js mobile.',
      },
      precise: {
        en: 'Bake surface detail to a 2K normal map and decimate/retopologize geometry to 20k–35k triangles.',
        fr: 'Transférer le relief dans une normal map 2K puis décimer ou retopologiser le maillage à 20–35 k triangles.',
      },
      outcome: {
        en: '95% smaller geometry payload with virtually identical silhouette and lighting fidelity.',
        fr: 'Un fichier géométrique 95 % plus léger pour une silhouette et un éclairage quasi identiques.',
      },
    },
  },
  {
    id: 'baking-high-to-low-poly',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UV', fr: 'Géométrie et UV' },
    term: 'Baking High-to-Low Poly',
    localTerm: { fr: 'Cuisson haute vers basse définition (High-to-Low bake)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Casting rays from a clean low-polygon game/web mesh (using an extruded cage) onto a million-polygon sculpt to transfer bevels, bolts, curvature, and cavity AO into 2D normal and AO maps.',
      fr: 'Projeter des rayons depuis une enveloppe (cage) autour d’un maillage léger vers un sculpt à plusieurs millions de polygones pour capturer chanfreins, vis et creux dans une normal map et une carte d’AO.',
    },
    whyItMatters: {
      en: 'Even a simple low-poly crate looks thrice as expensive once smoothly beveled high-poly edges are baked onto its normal map without adding bevel triangles.',
      fr: 'Même un objet très léger gagne un aspect haut de gamme dès que les chanfreins arrondis d’un modèle haute définition sont cuits dans sa normal map.',
    },
    symptoms: {
      en: ['low-poly hard 90-degree edges catch zero rim highlights', 'dark wavy artifacts along 90-degree edges after normal bake', 'cage ray distance extrusion in Substance/Blender', 'hard edges require split UV seams when baking'],
      fr: ['les arêtes vives à 90 degrés n’accrochent aucun reflet lumineux', 'artefacts noirs ondulés le long des angles droits après le bake', 'réglage de cage d’extrusion dans Blender ou Substance Painter', 'séparer les îlots UV sur toutes les arêtes dures (sharp edges)'],
    },
    vaguePrompt: {
      en: 'Give our low-poly WebGL audio interface nice rounded chamfered metal edges and panel screws without raising the triangle count.',
      fr: 'Donne à notre carte son 3D WebGL de beaux chanfreins métalliques arrondis et des vis en relief sans alourdir le nombre de triangles.',
    },
    promptTemplate: {
      en: 'Split UV islands wherever low-poly smoothing groups have hard edges (< 75 degrees) with padding, extrude a unified ray-cast cage slightly enclosing the beveled high-poly CAD mesh, and bake 16-bit MikkTSpace tangent normals + AO before downsampling to 8-bit.',
      fr: 'Sépare les îlots UV avec marge sur chaque arête dure (`sharp edge`) du low-poly, utilise une cage englobant le modèle haute définition chanfreiné et cuis une normal map MikkTSpace en 16 bits + AO avant export.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Leave razor-sharp 90-degree polygon edges that never catch specular bevel glints.',
        fr: 'Laisser des arêtes géométriques à angle droit pur qui n’accrochent aucun reflet sur la tranche.',
      },
      precise: {
        en: 'Split UVs on hard edges and cage-bake rounded high-poly bevels + screws into a MikkTSpace normal map.',
        fr: 'Couper les UV sur les arêtes vives et cuire avec cage les chanfreins et vis haute définition en normal map.',
      },
      outcome: {
        en: 'Lush specular edge highlights and recessed fasteners on a lightweight WebGL mesh.',
        fr: 'Des arêtes chanfreinées qui accrochent la lumière sur un maillage WebGL ultra-léger.',
      },
    },
  },
  {
    id: 'physically-based-camera',
    domain: '3d-lighting',
    subCategory: { en: 'Camera and optics', fr: 'Caméra et optique' },
    term: 'Physically Based Camera (ISO / Aperture / Shutter)',
    localTerm: { fr: 'Caméra physique (triangle d’exposition ISO / Ouverture / Obturation)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Calibrating 3D lights in real photometric units (lumens, lux, candela, nits) and exposing the virtual sensor through real photographic EV100 controls (`f-stop`, `shutter speed`, `ISO`), decoupling brightness from light authoring.',
      fr: 'Régler les sources 3D en vraies unités photométriques (lumens, lux, nits) et exposer le capteur virtuel via le triangle photo EV100 (`ouverture f/`, `vitesse`, `ISO`), comme avec un vrai boîtier.',
    },
    whyItMatters: {
      en: 'Arbitrary `intensity: 1.5` guesswork falls apart when moving an asset from sun (100,000 lux) to candle (12 lumens); EV100 physical camera settings keep light ratios authentic and link aperture directly to DOF blur.',
      fr: 'Bricoler des intensités arbitraires échoue dès qu’on passe du plein soleil (100 000 lux) à une lampe de salon (800 lumens) ; l’exposition EV100 garde la justesse physique et lie l’ouverture au flou de profondeur.',
    },
    symptoms: {
      en: ['sun and indoor bulb intensities make no sense together', 'Sunny 16 outdoor EV15 vs indoor EV6 exposure', 'link f-stop aperture to depth of field circle of confusion', 'Unreal / Blender / Filament physical camera EV100'],
      fr: ['impossible d’équilibrer le soleil extérieur et les lampes intérieures ensemble', 'exposition Sunny 16 extérieure EV15 contre intérieur EV6', 'lier l’ouverture f/2.8 au bokeh réel du capteur plein format', 'unités photométriques lux et lumens cohérentes'],
    },
    vaguePrompt: {
      en: 'Set up realistic outdoor daylight and camera exposure for our architectural villa render.',
      fr: 'Règle un vrai soleil de jour et une exposition photo réaliste pour le rendu extérieur de la villa.',
    },
    promptTemplate: {
      en: 'Author photometric lighting (sun ~95,000 lux at 5600K + sky dome ~15,000 lux) and expose through a 35mm full-frame physical camera set to Sunny-16 daylight baseline (`f/16`, `1/125s`, `ISO 100`, ~EV15) and use a gray card to compare the interior exposure against the exterior.',
      fr: 'Utilise des unités photométriques réelles (soleil à ~95 000 lux 5600 K + voûte céleste à ~15 000 lux) et expose via un capteur plein format 35 mm réglé sur `f/16`, `1/125 s`, `ISO 100` (environ 15 IL) pour une dynamique extérieure/intérieure fidèle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Guess random numbers like sun intensity = 2.0 and indoor bulb intensity = 1.8.',
        fr: 'Tâtonner avec des valeurs arbitraires comme soleil = 2.0 et ampoule de salon = 1.8.',
      },
      precise: {
        en: 'Use real lumens/lux on emitters and expose with physical camera EV100 (`f/8, 1/250s, ISO 100` outdoors; `f/2.8, 1/60s, ISO 400` indoors).',
        fr: 'Donner de vrais lumens/lux aux sources et adapter l’exposition EV100 de la caméra (`f/8` dehors, `f/2.8 ISO 400` dedans).',
      },
      outcome: {
        en: 'Consistent physically grounded light ratios and authentic optical depth of field.',
        fr: 'Des ratios lumineux physiquement justes et un flou optique cohérent avec l’ouverture.',
      },
    },
  },
  {
    id: 'focal-length-24mm-vs-85mm',
    domain: '3d-lighting',
    subCategory: { en: 'Camera and optics', fr: 'Caméra et optique' },
    term: 'Focal Length (24mm Wide vs 85mm Telephoto)',
    localTerm: { fr: 'Focale et compression de perspective (24 mm vs 85 mm)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A wide 24mm lens (`fov ~ 74°`) placed close exaggerates perspective depth and nose/corner distortion; an 85mm–105mm portrait/product lens (`fov ~ 20°–28°`) stepped back compresses proportions flatters geometry.',
      fr: 'Un grand-angle 24 mm (`fov ~ 74°`) placé près exagère la perspective et déforme les volumes ; une longue focale 85 à 105 mm (`fov ~ 20°–28°`) reculée compresse les plans et flatte portraits et produits.',
    },
    whyItMatters: {
      en: 'Three.js defaults to `fov = 75` (~21mm ultra-wide) or `50` (~40mm), which makes close-up 3D products and faces look bulbous and warped like a fisheye webcam until you switch to `fov = 25–32` and pull the camera back.',
      fr: 'Le `fov = 75` par défaut de Three.js équivaut à un ultra grand-angle de 21 mm qui déforme les produits et les visages de près façon webcam ; passer à `fov = 25–32` en reculant la caméra change instantanément la noblesse du rendu.',
    },
    symptoms: {
      en: ['3D product looks warped and bulbous in Three.js default camera', 'character nose looks huge in close-up portrait', 'PerspectiveCamera fov 75 fisheye distortion', 'luxury packshot 85mm or 105mm compression'],
      fr: ['le produit 3D paraît déformé et bombé avec la caméra Three.js par défaut', 'gros nez caricaturé sur un portrait 3D de près', 'distorsion grand-angle avec PerspectiveCamera(75)', 'compression flatteuse 85 mm ou 105 mm pour un packshot'],
    },
    vaguePrompt: {
      en: 'Why does my 3D watch look weirdly stretched and cheap compared to Blender studio renders?',
      fr: 'Pourquoi ma montre 3D a-t-elle des proportions déformées et bas de gamme par rapport aux rendus studio ?',
    },
    promptTemplate: {
      en: 'Replace `PerspectiveCamera(75, ...)` with an 85mm–100mm studio telephoto equivalent (`fov: 24`, or `camera.setFocalLength(90)` on a 35mm film gauge) and pull the camera distance back 2.8x so watch lugs and bezel proportions compress cleanly without wide-angle distortion.',
      fr: 'Remplace `PerspectiveCamera(75, ...)` par l’équivalent d’un téléobjectif studio 85–100 mm (`fov: 24`, ou `camera.setFocalLength(90)`) en reculant la caméra de 2,8x afin d’éliminer toute déformation grand-angle sur le boîtier.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Shoot a close-up product hero with Three.js default `PerspectiveCamera(75)` placed 1.2m away.',
        fr: 'Cadrer un produit de près avec la caméra Three.js par défaut `PerspectiveCamera(75)` à 1,2 m.',
      },
      precise: {
        en: 'Drop vertical FOV to `24`–`28` degrees (85–100mm studio lens) and pull camera distance back proportionally.',
        fr: 'Abaisser le FOV vertical à `24`–`28` degrés (focale studio 85–100 mm) et reculer la caméra d’autant.',
      },
      outcome: {
        en: 'Dignified, distortion-free studio proportions matching commercial photography.',
        fr: 'Des proportions nobles et équilibrées dignes d’une vraie prise de vue studio.',
      },
    },
  },
  {
    id: 'orthographic-vs-perspective-camera',
    domain: '3d-lighting',
    subCategory: { en: 'Camera and optics', fr: 'Caméra et optique' },
    term: 'Orthographic vs Perspective Camera',
    localTerm: { fr: 'Projection orthographique (isométrique) ou perspective' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Perspective converges parallel lines toward vanishing points so distant objects shrink; Orthographic projects parallel rays without foreshortening so parallel grid lines stay parallel and object scale stays constant across depth.',
      fr: 'La perspective fait converger les lignes parallèles vers un point de fuite et réduit les objets éloignés ; la projection orthographique conserve le parallélisme exact des lignes et une taille constante quelle que soit la profondeur.',
    },
    whyItMatters: {
      en: 'Isometric Dioramas, SaaS technical diagrams, CAD blueprints, and tactical grid games require an `OrthographicCamera` (often rotated 45° yaw, ~35.264° pitch for true isometric).',
      fr: 'Les dioramas isométriques, schémas techniques SaaS, vues d’architecte en élévation et jeux tactiques en grille exigent une `OrthographicCamera` (souvent orientée à 45° horizontal et 35,264° vertical).',
    },
    symptoms: {
      en: ['isometric 3D room diorama look', 'parallel grid lines should stay parallel without vanishing point', 'CAD architectural elevation view in Three.js', 'OrthographicCamera zoom frustum aspect resize'],
      fr: ['mini-chambre ou diorama 3D isométrique', 'garder les arêtes du cube strictement parallèles sans point de fuite', 'vue en plan ou élévation technique CAO dans Three.js', 'redimensionnement frustum aspect sur OrthographicCamera'],
    },
    vaguePrompt: {
      en: 'Render this little 3D server rack room in that clean isometric illustration style where all lines are parallel.',
      fr: 'Affiche cette mini-salle serveur 3D dans ce style isométrique propre où toutes les lignes restent parallèles.',
    },
    promptTemplate: {
      en: 'Switch to `THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 200)` positioned along the true isometric diagonal (`position.set(20, 20, 20)`, `lookAt(0, 0, 0)`) and update frustum bounds on window resize.',
      fr: 'Utilise une `THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 200)` placée sur la vraie diagonale isométrique (azimut 45°, inclinaison `35,264°`, orientée vers `(0, 0, 0)`) en mettant à jour les bornes `left/right` au redimensionnement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Tilt a 60-degree PerspectiveCamera down at 45 degrees where grid lines splay outward.',
        fr: 'Pencher une PerspectiveCamera à 60° de FOV où les lignes de la grille divergent vers les bords.',
      },
      precise: {
        en: 'Use an OrthographicCamera at 45° yaw and 35.264° pitch (`arctan(1 / sqrt(2))`) for true isometric projection.',
        fr: 'Utiliser une OrthographicCamera à 45° en rotation et 35,264° d’inclinaison pour une vraie isométrie.',
      },
      outcome: {
        en: 'Crisp parallel architectural lines and uniform grid scale across the entire diorama.',
        fr: 'Des arêtes architecturales strictement parallèles et une échelle uniforme sur tout le diorama.',
      },
    },
  },
]
