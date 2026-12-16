import type { TermEntry } from '../../types/dictionary.ts'

export const lighting3dTerms: TermEntry[] = [
  {
    id: 'global-illumination',
    media: {
      kind: 'link', creator: 'Epic Games', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine#lumen-global-illumination',
      caption: {
        en: 'Look for color from one surface bouncing onto the surfaces around it.',
        fr: 'Repère la couleur d’une surface qui se reflète sur les surfaces voisines.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Global Illumination (GI)',
    localTerm: { fr: 'Illumination globale (lumière rebondie)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Simulating how light bounces off walls, floors, and objects to softly illuminate shadowed areas and tint nearby surfaces.',
      fr: 'La simulation des rebonds de la lumière sur les murs, le sol et les objets pour éclairer doucement les zones d’ombre et teinter les surfaces voisines.',
    },
    whyItMatters: {
      en: 'Without bounced indirect light, every surface not hit directly by a lamp turns pitch-black and looks like early-2000s CGI.',
      fr: 'Sans lumière indirecte rebondie, toute face non touchée en ligne droite par une lampe reste noire et donne un rendu 3D artificiel.',
    },
    symptoms: {
      en: ['shadows are pitch black', 'room looks fake and unlit inside', 'sunlight hits floor but ceiling stays dark', 'color bleeding from red wall', 'indirect bounce light'],
      fr: ['les ombres sont noires comme de l’encre', 'la pièce paraît artificielle à l’intérieur', 'le soleil frappe le sol mais le plafond reste noir', 'rebond coloré d’un mur chaud', 'lumière indirecte naturelle'],
    },
    vaguePrompt: {
      en: 'Make the shadows inside the 3D living room look bright and natural like a real photo.',
      fr: 'Rends les ombres du salon 3D plus claires et naturelles comme sur une vraie photo.',
    },
    promptTemplate: {
      en: 'Enable Global Illumination with 3 diffuse bounces so warm sunlight hitting the oak floor fills the shadowed walls and ceiling naturally instead of adding fake floating point lights.',
      fr: 'Active la Global Illumination avec 3 rebonds diffus pour que le soleil frappant le parquet éclaire naturellement les murs à l’ombre et le plafond, sans ajouter de fausses lampes flottantes.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#09090b', '#2b1f18', '#7a5234', '#d9a16c', '#f7e6cf'],
      bgBefore: '#09090b',
      fgBefore: '#7c7f87',
      bgAfter: '#2c2018',
      fgAfter: '#f7e6cf',
      sample: {
        en: 'Warm indirect bounce fills the shadow side',
        fr: 'Le rebond chaud débouche la face à l’ombre',
      },
    },
  },
  {
    id: 'rim-light-backlight',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Rim Light (Backlight)',
    localTerm: { fr: 'Contre-jour de contour (Rim light)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A light placed behind the subject that traces a bright glowing outline along its edges, separating it cleanly from a dark background.',
      fr: 'Une source placée derrière le sujet qui dessine un liseré lumineux sur ses contours pour le détacher nettement d’un fond sombre.',
    },
    whyItMatters: {
      en: 'It pops a dark character or product out from the background instantly without flooding the front face with flat light.',
      fr: 'Ce mot détache immédiatement un sujet sombre de l’arrière-plan sans écraser sa face avant sous une lumière plate.',
    },
    symptoms: {
      en: ['dark character blends into dark background', 'glowing edge outline around silhouette', 'cinematic separation from backdrop', 'hair light behind actor', 'product shot edge highlight'],
      fr: ['le personnage sombre se fond dans le décor noir', 'liseré lumineux autour de la silhouette', 'détacher le sujet du fond', 'lumière arrière dans les cheveux', 'contour brillant sur un rendu produit'],
    },
    vaguePrompt: {
      en: 'Make the black headphones stand out better against the dark studio background.',
      fr: 'Fais mieux ressortir le casque noir devant le fond sombre du studio.',
    },
    promptTemplate: {
      en: 'Add a cool blue-white rim light behind and 35 degrees above the subject aimed toward the back edges so a crisp highlight separates the silhouette from the dark backdrop.',
      fr: 'Ajoute une rim light blanc-bleuté derrière le sujet à 35 degrés en hauteur pour tracer un contour net qui détache la silhouette du fond sombre.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0b0d13', '#131824', '#2c4268', '#7cc4ff', '#eef8ff'],
      bgBefore: '#111318',
      fgBefore: '#2a2f3a',
      bgAfter: '#0b0d13',
      fgAfter: '#9ad4ff',
      sample: {
        en: 'Crisp rim contour separates silhouette from void',
        fr: 'Un liseré net détache la silhouette du fond noir',
      },
    },
  },
  {
    id: 'volumetric-fog-god-rays',
    media: {
      kind: 'link', creator: 'Epic Games', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/volumetric-fog-in-unreal-engine#lights',
      caption: {
        en: 'Toggle the spotlight’s scattering to see its beam appear and disappear in the fog.',
        fr: 'Active puis désactive la diffusion du projecteur pour voir son faisceau apparaître et disparaître dans la brume.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and effects', fr: 'Atmosphère et effets' },
    term: 'Volumetric Fog / God Rays',
    localTerm: { fr: 'Brouillard volumétrique et rayons divins' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Suspended dust or mist in 3D space that scatters directional light beams, making visible shafts of sunlight cut through windows or trees.',
      fr: 'Une brume ou poussière suspendue dans l’espace 3D qui diffuse les faisceaux directionnels et rend visibles les rayons de lumière à travers fenêtres ou arbres.',
    },
    whyItMatters: {
      en: 'Light beams are invisible in empty vacuum; asking for volumetric scattering creates tangible air, scale, and shafts of light.',
      fr: 'Un faisceau lumineux reste invisible dans le vide ; demander du volumétrique matérialise l’air, l’échelle et les rais de lumière.',
    },
    symptoms: {
      en: ['sunbeams coming through cathedral window', 'spotlight cone is invisible in air', 'dusty cinema projector beam', 'forest light shafts', 'crepuscular rays'],
      fr: ['rayons de soleil à travers un vitrail', 'le cône du projecteur ne se voit pas dans l’air', 'faisceau poussiéreux dans l’obscurité', 'rais de lumière en forêt', 'rayons crépusculaires'],
    },
    vaguePrompt: {
      en: 'Show dramatic beams of morning sun shining through the warehouse windows.',
      fr: 'Montre de beaux faisceaux de soleil du matin qui traversent les fenêtres de l’entrepôt.',
    },
    promptTemplate: {
      en: 'Add low-density volumetric fog (anisotropy 0.65 for forward scattering) paired with a narrow directional sun casting shadow-mapped god rays through the window mullions.',
      fr: 'Ajoute un brouillard volumétrique de faible densité (anisotropie à 0,65) combiné à un soleil directionnel projetant des ombres à travers les meneaux pour découper des god rays.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#10151f', '#222b38', '#5b5644', '#d8a657', '#fff0c2'],
      bgBefore: '#151820',
      fgBefore: '#8e95a3',
      bgAfter: '#1b212c',
      fgAfter: '#ffd98a',
      sample: {
        en: 'Sun shafts scatter visibly through suspended haze',
        fr: 'Les faisceaux solaires accrochent la brume en suspension',
      },
    },
  },
  {
    id: 'ambient-occlusion-ssao',
    media: {
      kind: 'image', creator: 'Philip Rideout', url: 'https://commons.wikimedia.org/wiki/File:Ambient_Occlusion.PNG',
      src: '/media/ambient-occlusion.png', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      caption: {
        en: 'Soft shadows collect where surfaces meet and where the gaps get tighter.',
        fr: 'Les ombres douces se concentrent aux points de contact et dans les interstices.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Ambient Occlusion (AO / SSAO)',
    localTerm: { fr: 'Occlusion ambiante (ombres de contact)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Soft contact darkening inside corners, crevices, and where objects touch the floor because surrounding geometry blocks ambient sky light.',
      fr: 'Un assombrissement doux dans les recoins, les plis et au point de contact avec le sol là où la géométrie voisine bloque la lumière ambiante.',
    },
    whyItMatters: {
      en: 'Without contact occlusion, furniture and characters look like they are hovering a centimeter above the floor.',
      fr: 'Sans occlusion de contact, les meubles et personnages semblent flotter à un centimètre au-dessus du sol.',
    },
    symptoms: {
      en: ['objects look like they float above the floor', 'corners of walls look flat and seamless', 'no depth in crevices and folds', 'contact shadows missing', 'Three.js scene looks weightless'],
      fr: ['les objets ont l’air de flotter sur le sol', 'les coins des murs manquent de relief', 'aucun creux sombre dans les plis', 'ombres de contact absentes', 'scène Three.js sans poids'],
    },
    vaguePrompt: {
      en: 'Make the chair feet actually look planted on the wooden floor instead of pasted on top.',
      fr: 'Fais en sorte que les pieds de la chaise aient l’air posés sur le parquet au lieu d’être collés par-dessus.',
    },
    promptTemplate: {
      en: 'Enable Ground Truth or Screen-Space Ambient Occlusion (SSAO, radius 0.35m, subtle intensity 0.6) and bake an AO map into material crevices so floor contacts feel grounded.',
      fr: 'Active une occlusion ambiante écran (SSAO, rayon 0,35 m, intensité douce à 0,6) et intègre une texture AO dans les creux des matériaux pour ancrer les contacts au sol.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1c1d21', '#3b3e45', '#767a84', '#b8bcc4', '#eceef2'],
      bgBefore: '#b8bcc4',
      fgBefore: '#6e727a',
      bgAfter: '#d8dbe2',
      fgAfter: '#1c1d21',
      sample: {
        en: 'Contact creases anchor objects firmly to surfaces',
        fr: 'Les ombres de contact ancrent les volumes au sol',
      },
    },
  },
  {
    id: 'lightmaps-baked-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Lightmaps (Baked Lighting)',
    localTerm: { fr: 'Lightmaps (éclairage précalculé)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Precomputing expensive bounces and soft shadows offline into textures stored on static walls and floors so mobile or WebGL scenes run at 60 FPS.',
      fr: 'Précalculer hors ligne les rebonds lumineux et ombres douces dans des textures plaquées sur le décor fixe pour tourner à 60 FPS sur mobile ou WebGL.',
    },
    whyItMatters: {
      en: 'It gives browser and VR scenes offline-quality global illumination with near-zero per-frame GPU lighting cost.',
      fr: 'Cette méthode offre un éclairage réaliste digne d’un rendu hors ligne dans le navigateur sans coûter de calcul GPU à chaque image.',
    },
    symptoms: {
      en: ['real-time shadows kill WebGL framerate', 'photoreal architectural walkthrough on mobile', 'precompute Blender Cycles lighting for Three.js', 'UV2 lightmap channel', 'static room lighting fast'],
      fr: ['les ombres temps réel font chuter les FPS en WebGL', 'visite architecturale réaliste fluide sur mobile', 'exporter l’éclairage Cycles de Blender vers Three.js', 'second canal UV pour l’éclairage', 'décor statique ultra fluide'],
    },
    vaguePrompt: {
      en: 'Make this Three.js apartment look photorealistic like Blender Cycles and run smoothly on phones.',
      fr: 'Rends cet appartement Three.js photoréaliste comme dans Blender Cycles tout en restant fluide sur téléphone.',
    },
    promptTemplate: {
      en: 'Unwrap non-overlapping second-channel UVs (UV1 with 4px padding), bake indirect GI and soft shadows to 2K HDR lightmaps in Blender Cycles, and load them via lightMap in Three.js.',
      fr: 'Déplie un second canal UV sans chevauchement (UV1 avec marge de 4 px), précalcule la GI et les ombres douces en lightmaps 2K dans Blender Cycles, et charge-les dans lightMap sur Three.js.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add 14 dynamic shadow-casting point lights to a mobile WebGL room.',
        fr: 'Ajouter 14 lampes dynamiques avec ombres temps réel dans une scène WebGL mobile.',
      },
      precise: {
        en: 'Bake multi-bounce Cycles lighting into a UV2 lightmap texture and keep 1 dynamic light for moving props.',
        fr: 'Précalculer les rebonds Cycles dans une lightmap UV2 et ne garder qu’une lampe dynamique pour les objets mobiles.',
      },
      outcome: {
        en: 'Soft multi-bounce realism running at a locked 60 FPS on mobile GPUs.',
        fr: 'Un éclairage doux à rebonds multiples verrouillé à 60 FPS même sur mobile.',
      },
    },
  },
  {
    id: 'light-probes',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Light Probes',
    localTerm: { fr: 'Sondes d’éclairage (Light probes)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sample points scattered through a 3D space that record incoming light from all directions so moving characters match the baked lighting of the room.',
      fr: 'Des points de mesure répartis dans l’espace 3D qui enregistrent la lumière ambiante tout autour afin que les personnages mobiles s’accordent au décor précalculé.',
    },
    whyItMatters: {
      en: 'Baked lightmaps only work on static geometry; light probes stop moving players from glowing brightly inside dark hallways.',
      fr: 'Les lightmaps ne couvrent que les murs fixes ; les light probes évitent qu’un personnage mobile ne paraisse fluo dans un couloir sombre.',
    },
    symptoms: {
      en: ['moving character looks pasted onto baked room', 'player stays bright inside dark tunnel', 'match dynamic objects to baked GI', 'spherical harmonics lighting grid', 'irradiance volume'],
      fr: ['le personnage mobile paraît détouré dans le décor précalculé', 'le joueur reste tout éclairé dans un couloir sombre', 'accorder les objets mobiles aux lightmaps', 'grille d’irradiance 3D', 'éclairage harmoniques sphériques'],
    },
    vaguePrompt: {
      en: 'Fix why the walking character looks way too bright when entering the shadowed room.',
      fr: 'Corrige le fait que le personnage reste beaucoup trop clair quand il entre dans la pièce sombre.',
    },
    promptTemplate: {
      en: 'Place a 3D grid of light probes across doorways, lighting transitions, and character height (1.5m), bake spherical-harmonics irradiance, and sample them on all dynamic meshes.',
      fr: 'Place une grille de light probes aux passages de portes, zones de contraste et à hauteur de personnage (1,5 m), précalcule l’irradiance et applique-la sur tous les objets mobiles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Bake lightmaps on walls and leave moving characters lit by a constant ambient light.',
        fr: 'Précalculer les murs en lightmaps et laisser les personnages sous une lumière ambiante fixe.',
      },
      precise: {
        en: 'Bake a light probe volume through hallways so dynamic meshes interpolate local indirect light smoothly.',
        fr: 'Précalculer un volume de light probes dans les couloirs pour que les objets mobiles interpolent la lumière locale.',
      },
      outcome: {
        en: 'Moving characters darken and pick up warm wall bounce seamlessly as they walk.',
        fr: 'Les personnages s’assombrissent et prennent les teintes des murs naturellement en avançant.',
      },
    },
  },
  {
    id: 'pbr-rendering',
    media: {
      kind: 'link', creator: 'Epic Games', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/physically-based-materials-in-unreal-engine#roughness',
      caption: {
        en: 'Compare how rough and smooth materials reflect the same light.',
        fr: 'Compare la façon dont les surfaces rugueuses et lisses réfléchissent la même lumière.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'PBR (Physically Based Rendering)',
    localTerm: { fr: 'Rendu physiquement réaliste (PBR)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shading model rooted in energy conservation where materials react plausibly under any lighting condition, from noon sun to candlelit interiors.',
      fr: 'Un modèle de matériaux fondé sur la conservation de l’énergie afin qu’une surface réagisse de façon cohérente sous n’importe quel éclairage.',
    },
    whyItMatters: {
      en: 'Asking for PBR materials ensures assets look believable across daytime, night, and HDRI swaps instead of breaking whenever you move a lamp.',
      fr: 'Exiger un matériau PBR garantit qu’un objet reste crédible de jour comme de nuit au lieu de paraître faux dès qu’on déplace une lampe.',
    },
    symptoms: {
      en: ['3D model looks like shiny 1990s plastic', 'material looks okay in one room and broken outside', 'MeshStandardMaterial vs MeshPhongMaterial', 'energy-conserving shader', 'realistic metal wood leather'],
      fr: ['le modèle 3D ressemble à du plastique brillant des années 90', 'matériau correct dans une pièce mais cassé dehors', 'MeshStandardMaterial plutôt que Phong', 'conservation d’énergie lumineuse', 'rendu crédible du métal du bois ou du cuir'],
    },
    vaguePrompt: {
      en: 'Make the 3D watch materials look realistic instead of cheap shiny plastic.',
      fr: 'Rends les matériaux de la montre 3D réalistes au lieu d’un plastique brillant bas de gamme.',
    },
    promptTemplate: {
      en: 'Switch from Phong shading to a PBR material (MeshStandardMaterial / Principled BSDF) driven by baseColor (sRGB), normal, metallic, and roughness maps lit by an HDRI environment.',
      fr: 'Remplace le shader Phong par un matériau PBR (MeshStandardMaterial ou Principled BSDF) piloté par des textures baseColor (sRGB), normal, metallic et roughness éclairées par un HDRI.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use MeshPhongMaterial with hand-tweaked shininess under a single white point light.',
        fr: 'Utiliser MeshPhongMaterial avec une brillance réglée à l’œil sous une seule lampe blanche.',
      },
      precise: {
        en: 'Use energy-conserving PBR materials with linear roughness/metallic maps and an HDRI environment.',
        fr: 'Utiliser des matériaux PBR à conservation d’énergie avec maps roughness/metallic linéaires et un HDRI.',
      },
      outcome: {
        en: 'Metals, glass, and matte surfaces hold convincing highlights under every camera angle.',
        fr: 'Métaux, verres et surfaces mates gardent des reflets crédibles sous tous les angles.',
      },
    },
  },
  {
    id: 'metallic-roughness-workflow',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Metallic / Roughness Workflow',
    localTerm: { fr: 'Flux Métallicité / Rugosité' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The standard two-slider PBR setup: Metallic sets whether a surface is dielectric (0: wood, plastic, skin) or raw metal (1), and Roughness sets mirror-smooth (0) to chalk-matte (1).',
      fr: 'Le duo standard du PBR : Metallic indique si la surface est isolante (0 : bois, plastique, peau) ou métallique (1), et Roughness règle le poli du miroir (0) au mat crayeux (1).',
    },
    whyItMatters: {
      en: 'Setting fractional metallic values like 0.4 or forgetting linear color space on roughness maps is the #1 cause of muddy, fake-looking 3D assets.',
      fr: 'Mettre une métallicité bâtarde comme 0,4 ou oublier l’espace linéaire sur la carte roughness est la première cause de matériaux 3D ternes.',
    },
    symptoms: {
      en: ['gold metal looks gray and dull', 'painted metal looks weird at metallic 0.5', 'wet vs dry cobblestone look', 'smudges and fingerprints breakup', 'glTF ORM packed texture'],
      fr: ['le métal doré paraît gris et terne', 'métal peint bizarre avec metallic à 0,5', 'différence entre pierre sèche et mouillée', 'traces de doigts sur une surface brillante', 'texture ORM glTF'],
    },
    vaguePrompt: {
      en: 'Make the brass brushed and slightly worn, not a perfect chrome mirror.',
      fr: 'Rends le laiton brossé et légèrement patiné, pas comme un miroir chromé parfait.',
    },
    promptTemplate: {
      en: 'Configure a PBR metallic/roughness setup: baseColor #d4af37 (sRGB), metallic = 1.0 (binary 1 for bare metal, 0 for oxidized dirt), and a non-color roughness map varying between 0.22 and 0.48.',
      fr: 'Configure un matériau PBR metallic/roughness : baseColor #d4af37 (sRGB), metallic = 1.0 (1 franc sur le métal nu, 0 sur l’oxydation) et une carte roughness linéaire variant entre 0,22 et 0,48.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Set metallic: 0.45 and uniform roughness: 0.2 across the whole prop.',
        fr: 'Mettre metallic: 0.45 et une roughness uniforme de 0.2 sur tout l’objet.',
      },
      precise: {
        en: 'Keep metallic binary (0 or 1), mark roughness maps as linear/non-color, and vary roughness across wear.',
        fr: 'Garder metallic binaire (0 ou 1), charger roughness en linéaire et varier la rugosité selon l’usure.',
      },
      outcome: {
        en: 'Crisp physically plausible metals and tactile surface breakup.',
        fr: 'Des métaux francs et une patine de surface immédiatement palpable.',
      },
    },
  },
  {
    id: 'bloom-glow-3d',
    media: {
      kind: 'link', creator: 'Epic Games', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/bloom-in-unreal-engine#intensity',
      caption: {
        en: 'Compare bloom at three strengths and watch the halo spread around the bright areas.',
        fr: 'Compare trois intensités et observe le halo qui s’étend autour des zones lumineuses.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Bloom / Glow',
    localTerm: { fr: 'Halo lumineux (Bloom)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A post-processing halo that bleeds light softly around pixels brighter than an HDR threshold, making neon signs, sparks, and sun glints feel blindingly bright.',
      fr: 'Un halo de post-traitement qui diffuse la lumière autour des pixels dépassant un seuil HDR pour faire rayonner néons, étincelles et reflets intenses.',
    },
    whyItMatters: {
      en: 'Standard monitors cap out at pure white (#FFFFFF); selective HDR bloom is how bright emitters read as glowing instead of flat white paint.',
      fr: 'Un écran plafonne au blanc pur (#FFFFFF) ; seul un bloom HDR sélectif différencie une lampe incandescente d’une feuille de papier blanc.',
    },
    symptoms: {
      en: ['neon sign looks like flat colored paint', 'whole screen looks blurry and dreamy from bloom', 'glowing lightsaber or LED strip', 'Unreal Engine HDR emissive glow', 'selective luminance threshold'],
      fr: ['l’enseigne néon ressemble à de la peinture plate', 'toute l’image bave dans un flou laiteux', 'faire briller une bande LED ou des étincelles', 'matériau émissif qui rayonne vraiment', 'seuil HDR sélectif pour le halo'],
    },
    vaguePrompt: {
      en: 'Make the cyber-dashboard status LEDs actually glow without blurring all the white text.',
      fr: 'Fais briller les voyants LED du tableau de bord sans faire baver tout le texte blanc.',
    },
    promptTemplate: {
      en: 'Render in an HDR float buffer with luminanceThreshold: 1.1 on UnrealBloomPass (strength 0.45, radius 0.3), keep UI whites <= 1.0, and set LED emissiveIntensity to 3.5.',
      fr: 'Rends la scène dans un buffer HDR flottant avec luminanceThreshold: 1.1 sur UnrealBloomPass (force 0,45, rayon 0,3), garde les blancs ordinaires <= 1.0 et pousse emissiveIntensity à 3.5 sur les LED.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090d16', '#10263b', '#16689e', '#38bdf8', '#e0f7ff'],
      bgBefore: '#121824',
      fgBefore: '#4ea3c8',
      bgAfter: '#090d16',
      fgAfter: '#8ce6ff',
      sample: {
        en: 'HDR emitters bleed a soft luminous halo above 1.0',
        fr: 'Les sources HDR rayonnent au-dessus du seuil de blanc 1.0',
      },
    },
  },
  {
    id: 'ray-tracing',
    media: {
      kind: 'link', creator: 'NVIDIA', url: 'https://images.nvidia.com/geforce-com/international/comparisons/minecraft-with-rtx/minecraft-with-rtx-crystal-palace-interactive-comparison-001-on-vs-off-logos.html',
      caption: {
        en: 'Drag the divider across the Minecraft scene to compare lighting with RTX on and off.',
        fr: 'Déplace le curseur dans la scène Minecraft pour comparer l’éclairage avec et sans RTX.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Ray Tracing',
    localTerm: { fr: 'Lancer de rayons (Ray tracing)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tracing mathematical rays through a 3D scene to compute exact mirror reflections, refractions through glass, and sharp-to-soft area shadows.',
      fr: 'Tracer des rayons géométriques dans la scène 3D pour calculer avec exactitude les reflets sur les miroirs, la réfraction du verre et la pénombre des ombres.',
    },
    whyItMatters: {
      en: 'It solves off-screen reflections and accurate glass refraction where screen-space raster tricks break down.',
      fr: 'Cette technique résout les reflets d’objets hors champ et la réfraction du verre là où les astuces d’écran classiques échouent.',
    },
    symptoms: {
      en: ['mirror disappears when object leaves camera view', 'accurate glass refraction and chrome reflections', 'hybrid raster + RT reflections', 'shadows sharpen near contact and soften far away', 'hardware RT cores'],
      fr: ['le reflet disparaît dès que l’objet sort du cadre', 'réfraction juste dans le verre et reflets chromés', 'rendu hybride avec reflets ray-tracés', 'ombre nette au pied et douce au loin', 'accélération matérielle RT'],
    },
    vaguePrompt: {
      en: 'Make the puddle reflections show the neon sign behind the camera accurately.',
      fr: 'Fais en sorte que les flaques d’eau reflètent bien l’enseigne néon située derrière la caméra.',
    },
    promptTemplate: {
      en: 'Enable hardware ray-traced reflections (1 ray per pixel with spatial-temporal denoising, max roughness cutoff 0.55) so off-screen neon emitters reflect accurately in wet asphalt.',
      fr: 'Active les reflets en ray tracing matériel (1 rayon par pixel avec débruitage spatio-temporel, coupure au-delà de roughness 0,55) pour refléter les néons hors champ dans le bitume mouillé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Rely on Screen-Space Reflections (SSR) for mirrors reflecting objects behind the camera.',
        fr: 'Compter sur les reflets en espace écran (SSR) pour refléter des objets situés derrière la caméra.',
      },
      precise: {
        en: 'Use ray-traced reflections on low-roughness surfaces (roughness < 0.55) with fallback probes.',
        fr: 'Activer les reflets ray-tracés sur les surfaces brillantes (roughness < 0,55) avec sondes en repli.',
      },
      outcome: {
        en: 'Off-screen geometry and emitters stay visible in puddles, glass, and chrome.',
        fr: 'Les objets et lumières hors cadre restent visibles dans l’eau, le verre et le chrome.',
      },
    },
  },
  {
    id: 'path-tracing',
    domain: '3d-lighting',
    subCategory: { en: 'Rendering pipelines', fr: 'Moteurs de rendu' },
    term: 'Path Tracing',
    localTerm: { fr: 'Tracé de chemins Monte-Carlo (Path tracing)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An unbiased rendering method that fires hundreds of random bouncing light paths per pixel until noise converges into photograph-grade realism.',
      fr: 'Une méthode de rendu sans biais qui lance des centaines de chemins lumineux aléatoires par pixel jusqu’à faire converger le grain vers une qualité photographique.',
    },
    whyItMatters: {
      en: 'It is the gold standard for offline product shots (Blender Cycles, Arnold, Three.js GPU path tracer), trading render seconds for effortless physical truth.',
      fr: 'C’est la référence absolue des visuels produits fixes (Cycles, Arnold, path tracer GPU), échangeant quelques secondes de calcul contre une justesse physique totale.',
    },
    symptoms: {
      en: ['grainy fireflies in Blender Cycles render', 'photoreal jewelry or bottle packshot', 'progressive accumulation render when camera stops', 'Eevee vs Cycles choice', 'Monte Carlo denoising'],
      fr: ['points blancs parasites et grain dans Blender Cycles', 'visuel produit bijou ou flacon photoréaliste', 'rendu progressif qui s’affine quand la caméra s’arrête', 'choisir entre Eevee et Cycles', 'débruitage OptiX ou OpenImageDenoise'],
    },
    vaguePrompt: {
      en: 'Render our perfume bottle packshot with perfect glass, liquid, and studio bounces.',
      fr: 'Rends le visuel de notre flacon de parfum avec un verre, un liquide et des rebonds studio parfaits.',
    },
    promptTemplate: {
      en: 'Render with Path Tracing (512 samples, 8 transmission bounces, 4 diffuse bounces, indirect clamping at 10 to suppress fireflies, and OpenImageDenoise guided by albedo + normal passes).',
      fr: 'Lance un rendu Path Tracing (512 échantillons, 8 rebonds de transmission, 4 rebonds diffus, écrêtage indirect à 10 contre les points blancs et débruitage OpenImageDenoise guidé par albédo et normales).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fake layered perfume glass refraction and caustics in a basic rasterizer.',
        fr: 'Bricoler la double réfraction d’un flacon en verre épais dans un moteur temps réel basique.',
      },
      precise: {
        en: 'Use progressive GPU path tracing with 8 transmission bounces and albedo/normal-guided denoising.',
        fr: 'Utiliser un path tracing GPU progressif avec 8 rebonds de transmission et débruitage guidé.',
      },
      outcome: {
        en: 'True glass thickness, internal reflections, and soft studio light wraps.',
        fr: 'Une vraie épaisseur de verre, des reflets internes justes et des dégradés studio fidèles.',
      },
    },
  },
  {
    id: 'subsurface-scattering',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Subsurface Scattering (SSS)',
    localTerm: { fr: 'Diffusion sous la surface (SSS)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Light penetrating a translucent material (human skin, wax, jade, leaves, milk), scattering inside it, and exiting nearby with a warm internal glow.',
      fr: 'La pénétration de la lumière sous une surface translucide (peau, cire, jade, feuille, lait), où elle diffuse à l’intérieur avant de ressortir en halo coloré.',
    },
    whyItMatters: {
      en: 'Without subsurface scattering, human ears, noses, candles, and fruit look like dead painted plaster or mannequin plastic.',
      fr: 'Sans diffusion sous-cutanée, la peau humaine, les oreilles à contre-jour, la cire ou les fruits ressemblent à du plâtre peint ou du plastique.',
    },
    symptoms: {
      en: ['3D human skin looks like wax mannequin or clay', 'red glow through backlit ears and fingers', 'candle wax looks opaque like chalk', 'translucent jade or marble', 'soft shadow terminator on face'],
      fr: ['la peau 3D ressemble à un mannequin en plastique ou en argile', 'lueur rouge à travers les oreilles à contre-jour', 'bougie opaque comme de la craie', 'jade marbre ou lait translucide', 'transition d’ombre douce sur un visage'],
    },
    vaguePrompt: {
      en: 'Make the character’s skin look alive and warm instead of gray plastic.',
      fr: 'Rends la peau du personnage vivante et chaleureuse au lieu d’un plastique grisâtre.',
    },
    promptTemplate: {
      en: 'Enable Subsurface Scattering on the skin shader with per-channel RGB scatter radii (R: 1.0, G: 0.35, B: 0.2 at millimeter scale) and a thickness map driving ear/nostril backlighting.',
      fr: 'Active le Subsurface Scattering sur le matériau de peau avec des rayons de diffusion RVB différenciés (R : 1.0, V : 0.35, B : 0.2 à l’échelle millimétrique) et une carte d’épaisseur sur les oreilles et narines.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#2a1d1b', '#6d312a', '#b8503c', '#e59a7d', '#fae1d2'],
      bgBefore: '#565250',
      fgBefore: '#c8c3bf',
      bgAfter: '#52221d',
      fgAfter: '#ffd5c2',
      sample: {
        en: 'Red-biased internal scatter warms skin shadow edges',
        fr: 'La diffusion interne réchauffe la lisière d’ombre de la peau',
      },
    },
  },
  {
    id: 'normal-map',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Normal Map',
    localTerm: { fr: 'Carte de normales (Normal map)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A purple-blue RGB texture encoding per-pixel X/Y/Z surface tilt angles so a low-polygon mesh catches directional light like fine pores, fabric weave, or rivets.',
      fr: 'Une texture bleu-violet codant l’inclinaison X/Y/Z de chaque pixel afin qu’un maillage léger accroche la lumière comme s’il avait pores, coutures ou rivets.',
    },
    whyItMatters: {
      en: 'It fakes millions of fine lighting details at zero extra triangle cost, provided you load it in linear space and match OpenGL (+Y) vs DirectX (-Y) handedness.',
      fr: 'Elle simule un relief fin sans ajouter un seul triangle, à condition de la charger en linéaire et d’accorder la convention OpenGL (+Y) ou DirectX (-Y).',
    },
    symptoms: {
      en: ['surface details look lit from the wrong upside-down direction', 'purple-blue relief texture', 'add leather grain without adding polygons', 'OpenGL vs DirectX green channel flip', 'bake high-poly sculpt onto low-poly'],
      fr: ['les creux semblent éclairés à l’envers comme des bosses', 'texture bleu-violet de relief', 'ajouter du grain de cuir sans alourdir le maillage', 'inverser le canal vert OpenGL ou DirectX', 'transférer les détails d’un sculpt haute définition'],
    },
    vaguePrompt: {
      en: 'Add tiny fabric threads and scratches to the jacket without making the 3D file 200 MB.',
      fr: 'Ajoute la trame du tissu et des micro-rayures sur la veste sans faire monter le fichier 3D à 200 Mo.',
    },
    promptTemplate: {
      en: 'Bake a tangent-space normal map from the high-poly sculpt (MikkTSpace, OpenGL +Y green channel for Three.js/Blender), load it with NoColorSpace (linear), and keep normalScale at (1, 1).',
      fr: 'Génère une normal map en espace tangent depuis le modèle haute définition (MikkTSpace, convention OpenGL +Y pour Three.js et Blender), charge-la en espace linéaire (NoColorSpace) avec normalScale à (1, 1).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Subdivide the mesh to 4 million triangles or load a DirectX normal map as sRGB.',
        fr: 'Subdiviser l’objet à 4 millions de triangles ou charger une normal map DirectX en sRGB.',
      },
      precise: {
        en: 'Use a linear tangent-space normal map with matching OpenGL (+Y) green channel orientation.',
        fr: 'Utiliser une normal map linéaire en espace tangent avec le canal vert orienté en OpenGL (+Y).',
      },
      outcome: {
        en: 'Crisp micro-surface highlights at minimal polygon cost without inverted dents.',
        fr: 'Un micro-relief net à faible coût géométrique sans creux éclairés à l’envers.',
      },
    },
  },
  {
    id: 'bump-vs-displacement-map',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Bump Map vs Displacement Map',
    localTerm: { fr: 'Carte de relief simulé ou déplacement réel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A bump (or normal) map only fakes shading inside a flat silhouette; a displacement map physically pushes vertices outward along a heightmap, changing the outer silhouette.',
      fr: 'Une bump map ne fait que simuler l’ombrage sur une surface restée plate ; une displacement map déplace réellement les sommets du maillage et découpe la silhouette extérieure.',
    },
    whyItMatters: {
      en: 'Close-up brick walls or rocky cliffs give themselves away instantly at grazing angles if their outer profile stays razor-straight.',
      fr: 'Un mur en pierre vu de profil trahit immédiatement l’illusion si son bord extérieur reste tiré à la règle.',
    },
    symptoms: {
      en: ['brick wall looks flat along the corner edge', 'heightmap does not change object outline', 'real 3D terrain elevation from grayscale texture', 'displacement tore holes at UV seams', 'when to use normal vs displacement'],
      fr: ['le mur de briques reste tout plat vu sur l’arête du coin', 'la heightmap ne change pas la silhouette de l’objet', 'créer un vrai relief de roche depuis une texture grise', 'le déplacement déchire les arêtes du cube', 'choisir entre normal map et displacement'],
    },
    vaguePrompt: {
      en: 'Make the stone pillar rough so the stones actually stick out along the sides.',
      fr: 'Rends le pilier en pierre rugueux pour que les pierres dépassent vraiment sur les bords.',
    },
    promptTemplate: {
      en: 'Use adaptive subdivision + true displacement (16-bit linear heightmap, midlevel 0.5, scale 0.08m, welded smooth normals to avoid split corners) for big stone silhouettes, and a normal map for fine pores.',
      fr: 'Applique une subdivision adaptative avec vrai displacement (heightmap linéaire 16 bits, niveau médian 0,5, échelle 0,08 m, normales soudées pour ne pas ouvrir les coins) pour le gros relief, et une normal map pour le grain fin.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Crank normalScale to 5.0 hoping the stone wall silhouette looks bumpy.',
        fr: 'Pousser normalScale à 5.0 en espérant bosseler la silhouette extérieure du mur.',
      },
      precise: {
        en: 'Displace subdivided vertices with a 16-bit heightmap for silhouette, and layer a normal map for micro-grain.',
        fr: 'Déplacer les sommets subdivisés via une heightmap 16 bits pour la silhouette, et garder la normal map pour le grain.',
      },
      outcome: {
        en: 'True rocky silhouette occlusion at edges without artifacts.',
        fr: 'Une vraie silhouette rocheuse découpée sur les bords sans artefacts d’ombrage.',
      },
    },
  },
  {
    id: 'cel-shading-toon',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Cel Shading (Toon Shader)',
    localTerm: { fr: 'Ombrage celluloïd (Toon shader)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A non-photorealistic shader that snaps smooth lighting gradients into two or three crisp color bands, often paired with an ink outline.',
      fr: 'Un shader stylisé qui découpe les dégradés d’ombre continus en deux ou trois aplats nets façon dessin animé, souvent doublé d’un contour encré.',
    },
    whyItMatters: {
      en: 'Naming cel shading with stepped ramp thresholds and inverted-hull outlines prevents muddy grey shadows that ruin anime or comic aesthetics.',
      fr: 'Demander du cel shading avec paliers francs et teinte d’ombre colorée évite les dégradés grisâtres qui gâchent un style BD ou anime.',
    },
    symptoms: {
      en: ['Zelda Breath of the Wild or anime 3D look', 'stepped flat shadow bands instead of gradient', 'comic book ink outline on 3D mesh', '3D toon shadows look dirty gray', 'stylized NPR rendering'],
      fr: ['rendu 3D façon Zelda ou film d’animation japonais', 'aplats d’ombre francs au lieu d’un dégradé mou', 'contour encré BD autour d’un modèle 3D', 'ombres toon grises et sales', 'rendu 3D illustré non photoréaliste'],
    },
    vaguePrompt: {
      en: 'Make this 3D character look like a hand-drawn 2D anime illustration.',
      fr: 'Fais ressembler ce personnage 3D à un dessin animé 2D dessiné à la main.',
    },
    promptTemplate: {
      en: 'Write a 3-band cel shader: quantize N·L with smoothstep(0.0, 0.03) into warm lit albedo, hue-shifted cool shadow tint (never multiply by black), a crisp stepped rim light, and a back-face extruded ink outline.',
      fr: 'Écris un cel shader à 3 paliers : découpe N·L via smoothstep(0.0, 0.03) entre couleur éclairée chaude, teinte d’ombre décalée vers le froid (sans multiplier par du noir), rim light franche et contour encré par extrusion des faces arrière.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1d1830', '#5a4b8c', '#d95b5b', '#ff9e6d', '#fff3d6'],
      bgBefore: '#6a6568',
      fgBefore: '#b8b2b4',
      bgAfter: '#5a4b8c',
      fgAfter: '#fff3d6',
      sample: {
        en: 'Crisp quantized bands with hue-shifted cool shadows',
        fr: 'Aplats francs avec ombre teintée au lieu d’un gris sale',
      },
    },
  },
  {
    id: 'fresnel-effect',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Fresnel Effect',
    localTerm: { fr: 'Effet Fresnel (reflet rasant)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The physical rule that surfaces reflect little when viewed straight-on (like looking straight down into clear water) and become mirror-like at grazing edge angles.',
      fr: 'La loi optique selon laquelle une surface reflète peu vue de face (on voit le fond de l’eau à ses pieds) mais devient presque un miroir sous un angle rasant.',
    },
    whyItMatters: {
      en: 'Both realistic glass/water/car-paint shaders and stylized hologram/energy-shield edge glows rely directly on `pow(1.0 - dot(N, V), p)`.',
      fr: 'Autant le réalisme de l’eau, du verre ou d’un vernis automobile que les halos d’hologrammes reposent directement sur `pow(1.0 - dot(N, V), p)`.',
    },
    symptoms: {
      en: ['glass sphere looks like a flat transparent circle', 'hologram or force-field glowing edges shader', 'lake reflects sky at horizon but is clear near shore', 'car paint edge sheen', 'grazing angle reflectivity'],
      fr: ['une sphère de verre ressemble à un disque plat transparent', 'shader d’hologramme ou bouclier brillant sur les bords', 'lac transparent au bord mais miroir vers l’horizon', 'reflet rasant sur une carrosserie', 'brillance accrue sur les contours courbes'],
    },
    vaguePrompt: {
      en: 'Make the sci-fi energy sphere transparent in the middle and glowing bright cyan on its outer edges.',
      fr: 'Rends la sphère d’énergie transparente au centre et lumineuse en cyan sur tout son bord extérieur.',
    },
    promptTemplate: {
      en: 'Compute a Fresnel factor `float f = pow(1.0 - clamp(dot(normalView, viewDir), 0.0, 1.0), 3.5);` in the fragment shader to drive both edge emission intensity and alpha opacity.',
      fr: 'Calcule un facteur Fresnel `float f = pow(1.0 - clamp(dot(normalView, viewDir), 0.0, 1.0), 3.5);` dans le fragment shader pour piloter à la fois l’émission cyan des bords et l’opacité alpha.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#07131c', '#0e2c40', '#186487', '#35c9f7', '#d8f8ff'],
      bgBefore: '#144459',
      fgBefore: '#5399b5',
      bgAfter: '#07131c',
      fgAfter: '#7be3ff',
      sample: {
        en: 'Grazing angles brighten while center stays clear',
        fr: 'Les angles rasants brillent tandis que le centre reste limpide',
      },
    },
  },
  {
    id: 'specular-highlight',
    domain: '3d-lighting',
    subCategory: { en: 'Materials and textures', fr: 'Matériaux et textures' },
    term: 'Specular Highlight',
    localTerm: { fr: 'Reflet spéculaire (point de brillance)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The bright direct reflection of a light source bouncing off a glossy or wet surface into the camera lens, such as the catchlight in an eye.',
      fr: 'Le point lumineux vif formé par le reflet direct d’une source sur une surface lisse ou humide, comme l’étincelle blanche dans une pupille.',
    },
    whyItMatters: {
      en: 'Controlling the size, softness, and shape of specular highlights is what tells the human eye whether an object is wet ceramic, satin aluminum, or dry clay.',
      fr: 'Régler la taille, la netteté et la forme du reflet spéculaire suffit à faire percevoir à l’œil de la céramique humide, de l’alu satiné ou de la terre sèche.',
    },
    symptoms: {
      en: ['character eyes look dead and lifeless', 'ceramic mug looks chalky and dry', 'harsh tiny white dot from point light', 'softbox reflection strip on product bottle', 'catchlight in eyes'],
      fr: ['les yeux du personnage paraissent éteints et sans vie', 'la tasse en céramique semble sèche et crayeuse', 'petit point blanc dur disgracieux sur l’objet', 'beau reflet de boîte à lumière sur une bouteille', 'étincelle de vie dans le regard'],
    },
    vaguePrompt: {
      en: 'Make the ceramic vase look glossy like a studio photo without an ugly tiny white dot.',
      fr: 'Rends le vase en céramique bien brillant comme en studio sans un petit point blanc moche.',
    },
    promptTemplate: {
      en: 'Replace the zero-radius point light with a tall rectangular area light (0.6m x 1.8m) and set clearcoat: 1.0, clearcoatRoughness: 0.06 so the vase catches a long, clean specular highlight.',
      fr: 'Remplace la lampe ponctuelle par une grande area light rectangulaire (0,6 m x 1,8 m) et règle clearcoat: 1.0, clearcoatRoughness: 0.06 pour dessiner un long reflet spéculaire net sur la céramique.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#151a21', '#2c3645', '#5d6e87', '#c2d3eb', '#ffffff'],
      bgBefore: '#38414f',
      fgBefore: '#8d99ab',
      bgAfter: '#151a21',
      fgAfter: '#ffffff',
      sample: {
        en: 'Area-light catchlight reads immediately as glossy glaze',
        fr: 'Un reflet de boîte à lumière signe l’émail brillant',
      },
    },
  },
  {
    id: 'golden-hour-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Golden Hour Lighting',
    localTerm: { fr: 'Lumière d’heure dorée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Low-angle sun near sunrise or sunset (around 5 to 12 degrees elevation, 3000K-3500K) casting long shadows filled by a cool blue sky dome.',
      fr: 'Un soleil rasant près du lever ou du coucher (5 à 12 degrés sur l’horizon, 3000 K à 3500 K) étirant de longues ombres débouchées par le bleu froid du ciel.',
    },
    whyItMatters: {
      en: 'It gives exterior scenes instant warmth, long architectural shadow geometry, and natural warm-vs-cool color contrast.',
      fr: 'Ce réglage offre instantanément de la chaleur, de longues ombres découpées et un contraste complémentaire naturel chaud/froid.',
    },
    symptoms: {
      en: ['noon outdoor render looks harsh flat and clinical', 'warm sunset movie mood', 'long dramatic building shadows', 'amber sunlight with blue shadows', 'magic hour exterior'],
      fr: ['rendu extérieur de midi dur plat et clinique', 'ambiance chaude de fin d’après-midi', 'longues ombres portées sur une façade', 'soleil ambré et ombres bleutées', 'lumière dorée cinéma'],
    },
    vaguePrompt: {
      en: 'Make the 3D house exterior look warm, cozy, and cinematic instead of harsh midday white.',
      fr: 'Rends l’extérieur de la maison 3D chaleureux et cinématographique au lieu d’un blanc dur de midi.',
    },
    promptTemplate: {
      en: 'Set Golden Hour lighting: sun elevation 8 degrees, azimuth raking 65 degrees across the facade, sun color temperature 3200K (#ffb066), and a physical sky dome providing cool 7500K (#6e93c9) ambient shadow fill.',
      fr: 'Règle un éclairage Golden Hour : élévation solaire à 8 degrés, azimut rasant la façade à 65 degrés, température du soleil à 3200 K (#ffb066) et dôme céleste apportant un débouchage froid à 7500 K (#6e93c9) dans les ombres.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1d2b44', '#3f5a82', '#b86835', '#f5a352', '#ffe3b3'],
      bgBefore: '#c7ccd1',
      fgBefore: '#43484f',
      bgAfter: '#1d2b44',
      fgAfter: '#ffbe73',
      sample: {
        en: '3200K raking sun against 7500K cool sky shadows',
        fr: 'Soleil rasant à 3200 K face aux ombres bleues du ciel',
      },
    },
  },
  {
    id: 'chiaroscuro-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Chiaroscuro',
    localTerm: { fr: 'Clair-obscur (Chiaroscuro)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Bold high-contrast lighting inspired by Caravaggio and Rembrandt where a single directional pool of light sculpts the subject out of deep surrounding darkness.',
      fr: 'Un éclairage très contrasté inspiré du Caravage et de Rembrandt où un faisceau directionnel unique sculpte le sujet au milieu d’ombres profondes.',
    },
    whyItMatters: {
      en: 'Generative models and default 3D scenes flood everything evenly unless you explicitly demand high key-to-fill ratio and negative fill.',
      fr: 'Les générateurs et scènes 3D par défaut éclairent tout uniformément tant qu’on n’exige pas un clair-obscur franc avec très peu de débouchage.',
    },
    symptoms: {
      en: ['everything in the scene is evenly lit and boring', 'Caravaggio or Rembrandt dramatic portrait', 'high contrast moody dark studio', 'single shaft of light in dark room', 'film noir shadow ratio'],
      fr: ['toute la scène est éclairée pareil et manque de mystère', 'portrait dramatique façon Caravage ou Rembrandt', 'studio sombre très contrasté', 'sujet sculpté qui émerge du noir', 'contraste fort type film noir'],
    },
    vaguePrompt: {
      en: 'Make the portrait lighting super dramatic, moody, and artistic.',
      fr: 'Rends l’éclairage du portrait très dramatique, intense et artistique.',
    },
    promptTemplate: {
      en: 'Light the portrait in chiaroscuro: a single soft directional key at 45 degrees side/above creating a Rembrandt cheek triangle, an 8:1 key-to-fill contrast ratio, black negative fill on the shadow side, and unlit dark background falloff.',
      fr: 'Éclaire le portrait en clair-obscur (chiaroscuro) : une seule key light douce à 45 degrés dessinant le triangle de Rembrandt sur la joue, un ratio de contraste de 8:1, un drapeau noir (negative fill) côté ombre et un fond laissé dans la pénombre.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#070606', '#1c1410', '#593b25', '#c99362', '#f7e4c8'],
      bgBefore: '#6e6a66',
      fgBefore: '#d4cfc9',
      bgAfter: '#0a0807',
      fgAfter: '#f5dfc0',
      sample: {
        en: '8:1 contrast carves warm form out of deep shadow',
        fr: 'Un ratio 8:1 sculpte le volume chaud hors de l’ombre noire',
      },
    },
  },
  {
    id: 'three-point-lighting',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Three-Point Lighting (Key / Fill / Back)',
    localTerm: { fr: 'Éclairage trois points (Key, Fill, Back)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The classic studio rig of three complementary lights: a strong Key to shape form, a softer opposite Fill to control shadow darkness, and a Back/Rim light for edge separation.',
      fr: 'Le dispositif studio classique à trois sources : une Key principale qui modèle, une Fill opposée plus douce qui dose les ombres, et une Back light arrière qui détache les contours.',
    },
    whyItMatters: {
      en: 'It replaces random floating lamps or flat default ambient light with a clean, controllable hierarchy for any 3D product or character showcase.',
      fr: 'Ce standard remplace l’éclairage ambiant plat ou les lampes posées au hasard par une hiérarchie nette pour tout personnage ou objet 3D.',
    },
    symptoms: {
      en: ['Three.js model looks flat under AmbientLight', 'standard studio product lighting setup', 'interview or character showcase rig', 'multiple shadows crossing everywhere', 'clean 3D viewer lighting'],
      fr: ['le modèle Three.js paraît plat sous une simple AmbientLight', 'éclairage studio propre pour un configurateur produit', 'mettre en valeur un personnage 3D', 'ombres multiples confuses dans tous les sens', 'hiérarchie claire entre les lampes'],
    },
    vaguePrompt: {
      en: 'Light this 3D sneaker viewer nicely like a professional studio.',
      fr: 'Éclaire proprement cette visionneuse 3D de basket comme dans un vrai studio pro.',
    },
    promptTemplate: {
      en: 'Set up three-point lighting: warm Key light at 45° left / 35° high (intensity 2.4, shadow-casting), wide cool Fill at 45° right (intensity 0.7, no shadows), and a crisp Back rim light behind at 135° (intensity 1.6, no shadows).',
      fr: 'Monte un éclairage trois points : Key light chaude à 45° gauche et 35° haut (intensité 2,4, avec ombres), large Fill froide à 45° droite (intensité 0,7, sans ombres) et Back light arrière à 135° (intensité 1,6, sans ombres).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Drop an AmbientLight(0xffffff, 1.5) into the Three.js scene.',
        fr: 'Poser une simple AmbientLight(0xffffff, 1.5) dans la scène Three.js.',
      },
      precise: {
        en: 'Rig a 3-point setup: shadow-casting 45° Key, non-shadowing 3:1 opposite Fill, and rear Rim light.',
        fr: 'Monter un trois-points : Key à 45° avec ombre, Fill opposée à 3:1 sans ombre et Rim arrière.',
      },
      outcome: {
        en: 'Clear 3D volume, readable shadow detail, and crisp background separation without double shadows.',
        fr: 'Volume lisible, ombres débouchées sans doublons et silhouette détachée du fond.',
      },
    },
  },
  {
    id: 'key-light',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Key Light',
    localTerm: { fr: 'Lumière principale (Key light)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The dominant directional light source in a scene that establishes the primary highlights, main cast shadow direction, and emotional tone.',
      fr: 'La source directionnelle dominante d’une scène qui fixe les hautes lumières principales, la direction de l’ombre portée unique et l’ambiance.',
    },
    whyItMatters: {
      en: 'A scene with two equal lights from opposite sides destroys volume; naming one unmistakable key light restores depth immediately.',
      fr: 'Deux lampes de même force face à face écrasent tout relief ; désigner une seule key light franche redonne aussitôt de la profondeur.',
    },
    symptoms: {
      en: ['two crossing shadows make the face look flat', 'unclear where light is coming from', 'main studio softbox placement', 'sculpt 3D shape with one primary source', 'frontal camera light looks like flash photo'],
      fr: ['deux ombres croisées écrasent le visage', 'on ne comprend pas d’où vient la lumière', 'placer la boîte à lumière principale', 'sculpter le volume avec une source maîtresse', 'lumière collée à la caméra façon flash plat'],
    },
    vaguePrompt: {
      en: 'Put lights on both sides so we can see the whole product clearly.',
      fr: 'Mets des lampes fortes des deux côtés pour qu’on voie bien tout le produit.',
    },
    promptTemplate: {
      en: 'Establish a single dominant key light off-axis (40 degrees right of camera, 30 degrees up, soft area size 1.2m) as the sole primary shadow caster, keeping all secondary lights at least 1.5 stops lower.',
      fr: 'Établis une seule key light dominante décalée de l’axe caméra (40 degrés à droite, 30 degrés en hauteur, taille douce de 1,2 m) comme unique source d’ombre principale, en gardant les autres sources au moins 1,5 diaph en dessous.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#18191f', '#36322f', '#826b54', '#dfa974', '#fff2df'],
      bgBefore: '#7d8087',
      fgBefore: '#cfd2d9',
      bgAfter: '#221f1e',
      fgAfter: '#ffe6c4',
      sample: {
        en: 'One off-axis key defines form and shadow direction',
        fr: 'Une seule key décalée sculpte la forme et l’ombre',
      },
    },
  },
  {
    id: 'fill-light',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Fill Light',
    localTerm: { fr: 'Lumière d’appoint (Fill light)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A broad, soft secondary light (or bounce card) placed on the shadow side to lift dark areas without casting a competing second shadow.',
      fr: 'Une source secondaire large et douce (ou un réflecteur) placée côté ombre pour déboucher les détails sombres sans créer de seconde ombre portée.',
    },
    whyItMatters: {
      en: 'Adjusting the key-to-fill ratio dials mood directly from bright e-commerce clarity (2:1) to moody thriller drama (8:1).',
      fr: 'Régler le ratio entre key et fill dose directement l’ambiance, du catalogue lumineux (2:1) au drame sombre (8:1).',
    },
    symptoms: {
      en: ['shadow half of product hides all texture details', 'second light created ugly double nose shadow', 'bounce card soft lift', 'control contrast ratio 2:1 vs 8:1', 'too dark on unlit side'],
      fr: ['la moitié à l’ombre cache tous les détails de matière', 'la deuxième lampe a créé une vilaine double ombre', 'réflecteur blanc pour déboucher en douceur', 'doser le contraste entre 2:1 et 8:1', 'côté non éclairé bouché'],
    },
    vaguePrompt: {
      en: 'Brighten the dark half of the face without losing the nice side lighting.',
      fr: 'Éclaircis le côté sombre du visage sans perdre le bel éclairage latéral.',
    },
    promptTemplate: {
      en: 'Add a wide, non-shadow-casting fill light (or white bounce plane) opposite the key at a 3:1 key-to-fill ratio, tinted slightly cooler so shadow details stay legible without flattening the form.',
      fr: 'Ajoute une large fill light sans projection d’ombre (ou un panneau réflecteur blanc) à l’opposé de la key avec un ratio de 3:1 et une teinte légèrement plus fraîche pour lire les détails dans l’ombre sans aplatir.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090a0d', '#242c3b', '#4d5d75', '#8fa3bf', '#e6ecf5'],
      bgBefore: '#08090b',
      fgBefore: '#1f2229',
      bgAfter: '#263040',
      fgAfter: '#c8d7eb',
      sample: {
        en: 'Soft fill lifts shadow detail without double shadows',
        fr: 'Un appoint doux révèle l’ombre sans créer d’ombre double',
      },
    },
  },
  {
    id: 'practical-light',
    domain: '3d-lighting',
    subCategory: { en: 'Cinematic lighting', fr: 'Éclairage cinématographique' },
    term: 'Practical Light',
    localTerm: { fr: 'Source diégétique visible (Practical light)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An actual visible light fixture inside the frame, such as a desk lamp, candle, TV screen, or neon sign, that motivates the illumination in the room.',
      fr: 'Un luminaire réellement visible dans le cadre (lampe de bureau, bougie, écran allumé, néon) qui justifie visuellement l’éclairage de la scène.',
    },
    whyItMatters: {
      en: 'Motivating your hidden 3D area lights from visible practical lamps makes interiors feel inhabited and believable instantly.',
      fr: 'Appuyer tes sources 3D sur des luminaires visibles dans l’image rend un intérieur habité et crédible au premier coup d’œil.',
    },
    symptoms: {
      en: ['room is lit from nowhere with no lamps visible', 'cozy night bedroom with warm desk lamp', 'motivate key light from TV or neon sign', 'lampshade glows while lighting nearby desk', 'cinematic interior realism'],
      fr: ['la pièce est éclairée de nulle part sans lampe visible', 'chambre de nuit chaleureuse avec lampe de chevet', 'justifier la lumière par un écran ou un néon', 'abat-jour translucide qui éclaire le bureau', 'réalisme cinéma en intérieur'],
    },
    vaguePrompt: {
      en: 'Make the night office scene feel atmospheric and believable instead of artificially lit.',
      fr: 'Rends le bureau de nuit chaleureux et crédible au lieu d’un éclairage artificiel uniforme.',
    },
    promptTemplate: {
      en: 'Anchor the night interior around practical lights: a 2700K tungsten desk lamp with a translucent emissive shade + paired inverse-square point light for the warm pool, set against cool 6500K moonlight through the blinds.',
      fr: 'Construis l’intérieur de nuit autour de practical lights : une lampe de bureau tungstène 2700 K avec abat-jour translucide émissif doublé d’une lampe locale à atténuation quadratique, face au clair de lune froid 6500 K filtrant par les stores.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#0d1321', '#1a2740', '#6b4423', '#f29f4b', '#ffe5bd'],
      bgBefore: '#525760',
      fgBefore: '#c7ccd4',
      bgAfter: '#101829',
      fgAfter: '#ffb869',
      sample: {
        en: '2700K desk lamp pool against cool night ambient',
        fr: 'Halo chaud 2700 K d’une lampe visible dans la nuit froide',
      },
    },
  },
  {
    id: 'depth-of-field-3d',
    media: {
      kind: 'link', creator: 'Epic Games', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/cinematic-depth-of-field-in-unreal-engine#focallength',
      caption: {
        en: 'Compare focal lengths and see how much of the foreground and background stays sharp.',
        fr: 'Compare les focales et regarde quelle partie du premier plan et de l’arrière-plan reste nette.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Camera and optics', fr: 'Caméra et optique' },
    term: 'Depth of Field (DoF)',
    localTerm: { fr: 'Profondeur de champ (DoF)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The zone of sharp focus around the target distance, while foreground and background objects blur progressively according to lens aperture and focal length.',
      fr: 'La zone de netteté autour de la distance de mise au point, tandis que l’avant-plan et l’arrière-plan se floutent progressivement selon l’ouverture de l’objectif.',
    },
    whyItMatters: {
      en: 'Infinite sharpness everywhere makes CGI look sterile, while overdone DoF on a tiny focal distance shrinks a city into a toy miniature (tilt-shift).',
      fr: 'Une netteté infinie partout rend la 3D froide, mais une profondeur de champ exagérée donne à un immeuble l’air d’une maquette miniature.',
    },
    symptoms: {
      en: ['everything in 3D scene is razor-sharp front to back', 'city render accidentally looks like a tiny Lego miniature', 'blur distracting background behind hero prop', 'f-stop aperture f/1.8 vs f/11', 'focus distance camera rig'],
      fr: ['tout est chirurgicalement net du premier au dernier plan', 'mon immeuble 3D ressemble par erreur à une maquette', 'flouter un arrière-plan chargé derrière le sujet', 'ouverture f/1.8 contre f/11', 'distance de mise au point caméra'],
    },
    vaguePrompt: {
      en: 'Blur the background behind our 3D character like a real cinema lens.',
      fr: 'Floute l’arrière-plan derrière notre personnage 3D comme avec une vraie optique cinéma.',
    },
    promptTemplate: {
      en: 'Use physical camera units at real-world meter scale: 85mm focal length, aperture f/2.2, and focusDistance locked to the character’s eyes (2.4m) so background clutter falls softly out of focus without a toy-miniature look.',
      fr: 'Utilise une caméra physique à l’échelle réelle en mètres : focale 85 mm, ouverture f/2.2 et focusDistance verrouillée sur les yeux du personnage (2,4 m) pour détacher le fond en douceur sans effet maquette.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Crank post-process DoF blur to max on a huge building scene.',
        fr: 'Pousser le flou de profondeur de champ au maximum sur un grand plan d’architecture.',
      },
      precise: {
        en: 'Match real-world meter scale with an 85mm f/2.2 portrait lens or 28mm f/8 architectural aperture.',
        fr: 'Respecter l’échelle métrique réelle avec un 85 mm f/2.2 en portrait ou un 28 mm f/8 en architecture.',
      },
      outcome: {
        en: 'Believable optical subject isolation that preserves true physical scale.',
        fr: 'Une séparation optique crédible du sujet qui respecte l’échelle réelle de la scène.',
      },
    },
  },
  {
    id: 'bokeh-blur',
    domain: '3d-lighting',
    subCategory: { en: 'Camera and optics', fr: 'Caméra et optique' },
    term: 'Bokeh',
    localTerm: { fr: 'Bokeh (disques de flou optique)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The distinct circular or polygonal discs formed when small out-of-focus lights and specular glints expand into the shape of the camera’s aperture blades.',
      fr: 'Les disques lumineux ronds ou polygonaux que forment les petites sources et reflets hors mise au point en épousant l’ouverture du diaphragme.',
    },
    whyItMatters: {
      en: 'A cheap Gaussian blur smears bright background lights into dim gray mush, whereas true bokeh preserves HDR energy into crisp luminous discs.',
      fr: 'Un simple flou gaussien étale les lumières du fond en taches grises ternes, alors qu’un vrai bokeh préserve l’énergie HDR en disques lumineux.',
    },
    symptoms: {
      en: ['blurred background street lights look dull and muddy', 'creamy circular light orbs behind night portrait', 'hexagonal or anamorphic oval aperture discs', 'Gaussian blur vs physical lens blur', 'out-of-focus fairy lights'],
      fr: ['les lampadaires floutés au fond deviennent gris et ternes', 'beaux disques lumineux ronds en arrière-plan de nuit', 'bokeh hexagonal ou ovale anamorphique', 'différence entre flou gaussien et flou optique', 'guirlandes lumineuses floues en fond'],
    },
    vaguePrompt: {
      en: 'Put a nice blurry night city with glowing circles behind the product.',
      fr: 'Mets une jolie ville de nuit floue avec des ronds lumineux derrière le produit.',
    },
    promptTemplate: {
      en: 'Render Depth of Field in linear HDR space before tone mapping with a 7-blade circular aperture kernel (maxBlur 0.015) so out-of-focus specular pinpoints bloom into bright bokeh discs instead of grey smudges.',
      fr: 'Calcule la profondeur de champ en espace HDR linéaire avant le tone mapping avec un diaphragme circulaire à 7 lamelles (maxBlur 0,015) afin que les points lumineux hors focus forment de vrais disques de bokeh vifs.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Apply a CSS filter: blur(12px) or 8-bit sRGB Gaussian blur over the background.',
        fr: 'Appliquer un simple flou gaussien 8 bits après écrêtage des couleurs.',
      },
      precise: {
        en: 'Run an aperture-shaped bokeh DoF pass on linear HDR values prior to tone mapping.',
        fr: 'Exécuter une passe de bokeh optique sur le buffer HDR linéaire juste avant le tone mapping.',
      },
      outcome: {
        en: 'Out-of-focus highlights hold bright, crisp-edged optical discs.',
        fr: 'Les hautes lumières floues dessinent des disques lumineux francs et riches.',
      },
    },
  },
  {
    id: 'tone-mapping-aces',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Tone Mapping (ACES / Filmic)',
    localTerm: { fr: 'Mappage tonal (ACES / AgX / Filmic)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Compressing a 3D renderer’s wide HDR light intensities into displayable screen colors with a film-like highlight rolloff instead of harsh clipping.',
      fr: 'Convertir la grande plage lumineuse HDR d’un moteur 3D vers l’écran avec un amorti progressif des hautes lumières façon pellicule plutôt qu’une coupure brutale.',
    },
    whyItMatters: {
      en: 'Without filmic/AgX/ACES tone mapping, intense colored lights clip harshly to ugly radioactive yellow or cyan bands around highlights.',
      fr: 'Sans tone mapping filmique (AgX ou ACES), une lumière vive sature brutalement en aplats jaune ou cyan fluo autour des zones brûlées.',
    },
    symptoms: {
      en: ['bright highlights clip to ugly neon yellow streaks', 'Three.js colors look blown-out and harsh', 'ACESFilmicToneMapping vs AgX', 'cinema highlight rolloff', 'linear HDR to sRGB display'],
      fr: ['les zones très éclairées virent au jaune fluo brûlé', 'les hautes lumières Three.js cassent brutalement', 'choisir ACESFilmic ou AgX dans Blender et Three.js', 'amorti doux des blancs façon cinéma', 'conversion HDR linéaire vers sRGB'],
    },
    vaguePrompt: {
      en: 'Stop the bright orange firelight from turning into weird neon yellow blotches on the face.',
      fr: 'Empêche la lueur vive du feu de faire des taches jaune fluo bizarres sur le visage.',
    },
    promptTemplate: {
      en: 'Enable AgX or ACESFilmicToneMapping on the WebGLRenderer (toneMappingExposure = 1.0, outputColorSpace = SRGBColorSpace) so intense HDR highlights desaturate smoothly toward soft white like film stock.',
      fr: 'Active AgX ou ACESFilmicToneMapping sur le WebGLRenderer (toneMappingExposure = 1.0, outputColorSpace = SRGBColorSpace) pour que les hautes lumières HDR désaturent progressivement vers un blanc doux.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1a0f0a', '#5e2814', '#b85423', '#e89c62', '#faeee3'],
      bgBefore: '#ffea00',
      fgBefore: '#ff3300',
      bgAfter: '#2b160d',
      fgAfter: '#f7e4d0',
      sample: {
        en: 'Filmic rolloff desaturates intense highs smoothly',
        fr: 'L’amorti filmique adoucit les hautes lumières sans saturation fluo',
      },
    },
  },
  {
    id: 'uv-mapping',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UVs', fr: 'Géométrie et dépliage UV' },
    term: 'UV Mapping',
    localTerm: { fr: 'Dépliage UV' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Unfolding the 3D surface of a mesh onto a flat 2D coordinate square (U horizontal, V vertical) so 2D image textures wrap around it without stretching.',
      fr: 'Déplier l’enveloppe d’un objet 3D à plat sur un carré 2D (axes U et V) comme un patron de couture afin d’y plaquer une texture sans déformation.',
    },
    whyItMatters: {
      en: 'Stretched textures, visible seam cuts across a character’s forehead, and broken baked lightmaps all trace back to bad UV seams or uneven texel density.',
      fr: 'Une texture étirée, une coupure visible en plein visage ou une lightmap baveuse viennent presque toujours de coutures UV mal placées.',
    },
    symptoms: {
      en: ['wood texture stretches weirdly on the sides of the box', 'ugly seam line visible across model', 'checkerboard UV distortion test', 'texel density mismatch between parts', 'overlapping UVs broke baking'],
      fr: ['la texture bois s’étire bizarrement sur les côtés de l’objet', 'vilaine ligne de raccord visible en plein milieu', 'grille damier de contrôle de déformation', 'résolution de texture inégale entre deux pièces', 'UV superposés qui cassent le baking'],
    },
    vaguePrompt: {
      en: 'Fix why the brick texture looks squished on one wall and giant on the roof.',
      fr: 'Corrige le fait que les briques paraissent écrasées sur un mur et géantes sur le toit.',
    },
    promptTemplate: {
      en: 'Apply object scale transforms first, place UV seams along hidden structural edges, unwrap with conformal/angle-based projection, normalize uniform texel density (512 px/m) verified with a UV checker grid, and leave 8px island padding.',
      fr: 'Applique d’abord l’échelle de l’objet, place les coutures UV sur les arêtes cachées, déplie sans distorsion vérifiée sur damier de contrôle, égalise la densité de texels (512 px/m) et garde 8 px de marge entre îlots.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Slap a 2D image texture onto an un-unwrapped mesh with unapplied non-uniform scale.',
        fr: 'Plaquer une texture sur un maillage non déplié dont l’échelle n’a pas été appliquée.',
      },
      precise: {
        en: 'Apply scale, cut hidden UV seams, equalize texel density on a checker grid, and pad UV islands.',
        fr: 'Appliquer l’échelle, placer les coutures cachées, unifier la densité sur damier et espacer les îlots.',
      },
      outcome: {
        en: 'Crisp, distortion-free textures and clean mipmap borders at every distance.',
        fr: 'Des textures nettes sans étirement ni bavure aux raccords quelle que soit la distance.',
      },
    },
  },
  {
    id: 'texture-atlasing',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Texture Atlasing',
    localTerm: { fr: 'Atlas de textures' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Packing textures for many small props into one shared image sheet so dozens of objects can share a single material and render together fast.',
      fr: 'Regrouper les textures de nombreux petits accessoires sur une seule planche commune afin qu’ils partagent un même matériau et s’affichent en bloc.',
    },
    whyItMatters: {
      en: 'Forty market-stall props with forty separate 1K material sets stall WebGL draw calls and texture binds; one 4K atlas renders them in a single batch.',
      fr: 'Quarante petits objets avec quarante matériaux séparés saturent les appels de rendu WebGL ; un seul atlas permet de les afficher en un lot.',
    },
    symptoms: {
      en: ['too many separate texture PNG downloads in Three.js', '120 small props cause 120 draw calls', 'combine materials into one texture sheet', 'trim sheet environment art', 'bleeding edges when zooming out on atlas'],
      fr: ['trop de fichiers PNG téléchargés séparément en WebGL', '120 petits objets créent 120 matériaux distincts', 'regrouper plusieurs textures sur une seule planche', 'planche trim sheet pour décor', 'bavures entre cases de l’atlas de loin'],
    },
    vaguePrompt: {
      en: 'Speed up loading and rendering for our 60 tabletop props in the browser.',
      fr: 'Accélère le chargement et l’affichage de nos 60 petits accessoires de table dans le navigateur.',
    },
    promptTemplate: {
      en: 'Pack the 60 prop textures into a single 4K KTX2/Basis PBR texture atlas (baseColor, normal, ORM) with 16px dilated island padding to prevent mipmap bleeding, and assign one shared material.',
      fr: 'Regroupe les textures des 60 objets dans un seul atlas PBR 4K compressé en KTX2/Basis (baseColor, normal, ORM) avec 16 px de dilatation autour des îlots contre les bavures de mipmaps, sur un matériau unique.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Ship 60 separate 1024x1024 PNG material sets for tiny background props.',
        fr: 'Servir 60 jeux de textures PNG 1024x1024 séparés pour de petits objets de décor.',
      },
      precise: {
        en: 'Pack all 60 props into one KTX2 texture atlas with 16px mip-safe padding and one shared material.',
        fr: 'Empaqueter les 60 objets dans un seul atlas KTX2 avec marge de 16 px et un matériau partagé.',
      },
      outcome: {
        en: 'Fewer HTTP requests, lower VRAM footprint, and batchable single-material rendering.',
        fr: 'Moins de requêtes réseau, moins de mémoire vidéo et un rendu groupé ultra rapide.',
      },
    },
  },
  {
    id: 'level-of-detail-lod',
    media: {
      kind: 'link', creator: 'three.js contributors', url: 'https://threejs.org/examples/webgl_lod.html',
      caption: {
        en: 'Move through the scene and watch the meshes simplify as they get farther away.',
        fr: 'Déplace-toi dans la scène et vois les maillages se simplifier à mesure qu’ils s’éloignent.',
      },
    },
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'LOD (Level of Detail)',
    localTerm: { fr: 'Niveaux de détail (LOD)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Swapping a complex 3D mesh automatically for lighter, lower-polygon versions (LOD1, LOD2, billboard) as it moves farther away from the camera.',
      fr: 'Remplacer automatiquement un maillage 3D détaillé par des versions allégées (LOD1, LOD2, imposteur plat) à mesure qu’il s’éloigne de la caméra.',
    },
    whyItMatters: {
      en: 'Rendering 80,000 triangles on a tree that covers 12 pixels on the horizon wastes GPU vertex throughput and triggers sub-pixel shimmering.',
      fr: 'Dessiner 80 000 triangles pour un arbre qui n’occupe que 12 pixels à l’horizon gaspille le GPU et provoque du scintillement.',
    },
    symptoms: {
      en: ['FPS drops when zooming out over whole city or forest', 'distant trees have 50k triangles each', 'visible pop when mesh swaps at distance', 'THREE.LOD thresholds', 'gltfpack mesh decimation'],
      fr: ['les FPS s’effondrent en vue d’ensemble sur la ville ou la forêt', 'des arbres lointains à 50k triangles chacun', 'saut visuel quand le modèle change au loin', 'paliers de distance THREE.LOD', 'décimation progressive du maillage'],
    },
    vaguePrompt: {
      en: 'Keep our 3D campus map smooth when the camera zooms out to see every building.',
      fr: 'Garde notre carte 3D du campus fluide quand on dézoome pour voir tous les bâtiments.',
    },
    promptTemplate: {
      en: 'Generate 3 LOD tiers per building (LOD0: 100% < 25m, LOD1: 30% < 80m, LOD2: 8% silhouette > 80m) preserving UV borders and outer silhouettes, and wire them via THREE.LOD.',
      fr: 'Génère 3 paliers de LOD par bâtiment (LOD0 : 100 % sous 25 m, LOD1 : 30 % sous 80 m, LOD2 : 8 % au-delà de 80 m) en préservant les bordures UV et la silhouette externe via THREE.LOD.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Render full 60k-triangle hero meshes for objects 300 meters away.',
        fr: 'Dessiner des modèles complets de 60k triangles pour des objets situés à 300 mètres.',
      },
      precise: {
        en: 'Swap automatically through silhouette-preserving LOD0 / LOD1 / LOD2 tiers by screen coverage.',
        fr: 'Basculer automatiquement entre les paliers LOD0, LOD1 et LOD2 selon la distance caméra.',
      },
      outcome: {
        en: 'Up to 10x fewer active triangles in wide shots with no close-up detail loss.',
        fr: 'Jusqu’à 10 fois moins de triangles en plan large sans rien perdre de près.',
      },
    },
  },
  {
    id: 'frustum-culling',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Frustum Culling',
    localTerm: { fr: 'Élimination hors champ caméra (Frustum culling)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Skipping draw submission for any 3D object whose bounding sphere or box lies completely outside the camera’s pyramid-shaped viewing cone (the frustum).',
      fr: 'Ne pas envoyer au GPU les objets 3D dont la boîte englobante se trouve entièrement hors de la pyramide de vision de la caméra (le frustum).',
    },
    whyItMatters: {
      en: 'Merging an entire city into one giant mesh or displacing vertices in a shader without updating bounding boxes accidentally breaks frustum culling.',
      fr: 'Fusionner toute une carte en un seul maillage géant ou déplacer des sommets en shader sans mettre à jour la boîte englobante casse ou trompe ce tri.',
    },
    symptoms: {
      en: ['animated vertex shader object disappears near screen edge', 'merged giant city mesh renders even behind camera', 'frustumCulled = false workaround', 'recompute boundingSphere', 'camera clip planes near/far'],
      fr: ['un objet animé par shader disparaît brusquement au bord de l’écran', 'un décor fusionné en un seul bloc est calculé même derrière la caméra', 'objet coupé trop tôt sur les côtés', 'recalculer la boundingSphere', 'plans de coupe near et far'],
    },
    vaguePrompt: {
      en: 'Fix why my waving flag shader randomly vanishes whenever I turn the camera halfway away.',
      fr: 'Corrige pourquoi mon drapeau animé en shader disparaît d’un coup dès que je tourne un peu la caméra.',
    },
    promptTemplate: {
      en: 'Expand geometry.boundingSphere and boundingBox to cover the maximum vertex-shader displacement amplitude (instead of setting frustumCulled = false globally), and split huge static maps into spatial chunks so off-screen sectors cull cleanly.',
      fr: 'Élargis geometry.boundingSphere et boundingBox pour englober l’amplitude maximale du déplacement en vertex shader (au lieu de désactiver frustumCulled partout), et découpe la grande carte en secteurs spatiaux.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Merge all 2,000 world chunks into 1 mesh or disable frustumCulled everywhere.',
        fr: 'Fusionner les 2 000 blocs du monde en un seul maillage ou désactiver frustumCulled partout.',
      },
      precise: {
        en: 'Chunk world geometry spatially and size bounding spheres accurately around vertex displacements.',
        fr: 'Découper le monde en secteurs spatiaux et ajuster les sphères englobantes à l’amplitude des shaders.',
      },
      outcome: {
        en: 'Off-camera sectors cost zero GPU draw work and animated meshes never pop out early.',
        fr: 'Ce qui est hors champ ne coûte rien au GPU et aucun objet animé ne disparaît trop tôt.',
      },
    },
  },
  {
    id: 'draw-calls',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Draw Calls',
    localTerm: { fr: 'Appels de dessin CPU->GPU (Draw calls)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Individual commands sent each frame by the CPU instructing the GPU to render a mesh with a specific material state.',
      fr: 'Les ordres individuels envoyés à chaque image par le processeur (CPU) au GPU pour dessiner un maillage avec un matériau donné.',
    },
    whyItMatters: {
      en: 'A scene with only 50,000 total triangles can still stutter at 18 FPS if split across 3,000 separate draw calls stalling the CPU driver.',
      fr: 'Une scène légère de 50 000 triangles peut quand même ramer à 18 FPS si elle est émiettée en 3 000 draw calls qui saturent le CPU.',
    },
    symptoms: {
      en: ['low polygon count but awful FPS in Three.js', 'renderer.info.render.calls is over 1500', 'CPU bottlenecked 3D web scene', 'too many separate meshes and materials', 'batch static geometry'],
      fr: ['peu de polygones mais FPS catastrophiques dans Three.js', 'renderer.info.render.calls dépasse 1500', 'goulot d’étranglement CPU en 3D web', 'trop de petits objets et matériaux séparés', 'regrouper les géométries statiques'],
    },
    vaguePrompt: {
      en: 'My Three.js warehouse only has simple boxes, why is it lagging at 20 FPS?',
      fr: 'Mon entrepôt Three.js n’a que des cartons tout simples, pourquoi il rame à 20 FPS ?',
    },
    promptTemplate: {
      en: 'Inspect `renderer.info.render.calls` and bring draw calls under 150 per frame: share materials via texture atlasing, use InstancedMesh for repeated cartons/racks, and use BatchedMesh or merged chunks for static architecture.',
      fr: 'Vérifie `renderer.info.render.calls` et ramène les draw calls sous 150 par image : partage les matériaux via un atlas, passe les cartons et étagères répétés en InstancedMesh, et regroupe le bâti fixe en BatchedMesh.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Create 2,500 individual THREE.Mesh instances each with its own cloned MeshStandardMaterial.',
        fr: 'Créer 2 500 THREE.Mesh distincts ayant chacun leur propre MeshStandardMaterial cloné.',
      },
      precise: {
        en: 'Share materials, batch static sectors, and instance repeated props to keep draw calls < 150.',
        fr: 'Partager les matériaux, regrouper le décor fixe et instancier les doublons pour rester sous 150 draw calls.',
      },
      outcome: {
        en: 'CPU submission overhead drops from 35ms to under 2ms per frame.',
        fr: 'Le temps CPU d’envoi des commandes tombe de 35 ms à moins de 2 ms par image.',
      },
    },
  },
  {
    id: 'gpu-instancing',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Instancing',
    localTerm: { fr: 'Instanciation GPU' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Uploading one mesh and material once to the GPU and drawing thousands of copies in a single draw call using a compact buffer of per-instance transform matrices and colors.',
      fr: 'Envoyer un seul maillage et son matériau au GPU puis en dessiner des milliers d’exemplaires en un unique draw call grâce à un tableau de matrices et couleurs par instance.',
    },
    whyItMatters: {
      en: 'It is how forests of 50,000 grass blades, stadium seats, voxel grids, or asteroid belts render at 60 FPS in WebGL/WebGPU.',
      fr: 'C’est la clé pour afficher 50 000 brins d’herbe, sièges de stade, voxels ou astéroïdes à 60 FPS dans un navigateur.',
    },
    symptoms: {
      en: ['render 20,000 blades of grass or trees at 60fps', 'stadium seats lag browser', 'repeated bolts chairs voxels', 'THREE.InstancedMesh', 'per-instance color variation'],
      fr: ['afficher 20 000 brins d’herbe ou arbres à 60 FPS', 'les sièges du stade font ramer le navigateur', 'répéter des milliers de boulons chaises ou cubes', 'utiliser THREE.InstancedMesh', 'varier la couleur de chaque copie sans dupliquer le matériau'],
    },
    vaguePrompt: {
      en: 'Loop 10,000 times and scene.add(treeMesh.clone()) to build our pine forest.',
      fr: 'Fais une boucle de 10 000 tours avec scene.add(treeMesh.clone()) pour créer la forêt de pins.',
    },
    promptTemplate: {
      en: 'Replace cloned meshes with `new THREE.InstancedMesh(geometry, material, 10000)`: populate per-instance position/rotation/scale via `setMatrixAt`, add subtle hue variation via `setColorAt`, and mark `instanceMatrix.needsUpdate = true`.',
      fr: 'Remplace les clones par `new THREE.InstancedMesh(geometry, material, 10000)` : remplis position, rotation et échelle via `setMatrixAt`, varie légèrement la teinte avec `setColorAt` et valide `instanceMatrix.needsUpdate = true`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Call `scene.add(mesh.clone())` 10,000 times -> 10,000 draw calls.',
        fr: 'Appeler `scene.add(mesh.clone())` 10 000 fois -> 10 000 draw calls.',
      },
      precise: {
        en: 'Use one `InstancedMesh` with 10,000 4x4 transform matrices and an instanceColor buffer -> 1 draw call.',
        fr: 'Utiliser un seul `InstancedMesh` avec 10 000 matrices 4x4 et un buffer instanceColor -> 1 seul draw call.',
      },
      outcome: {
        en: 'Ten thousand varied props render in 1 GPU call at a locked 60+ FPS.',
        fr: 'Dix mille objets variés s’affichent en un seul appel GPU à 60 FPS constants.',
      },
    },
  },
  {
    id: 'vertex-vs-fragment-shader',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Shader (Vertex vs Fragment)',
    localTerm: { fr: 'Shader de sommets vs shader de pixels' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Small GPU programs running massively in parallel: the Vertex Shader positions each mesh corner in 3D space, and the Fragment (Pixel) Shader computes the final color of every covered screen pixel.',
      fr: 'De petits programmes exécutés en parallèle sur le GPU : le Vertex Shader place et déforme les sommets 3D, tandis que le Fragment Shader calcule la couleur finale de chaque pixel à l’écran.',
    },
    whyItMatters: {
      en: 'Knowing which stage does what tells you to animate ocean waves in the vertex shader on the GPU (not CPU JavaScript loops) and compute patterns/lighting per pixel in the fragment shader.',
      fr: 'Distinguer les deux étapes conduit à animer des vagues directement dans le vertex shader sur GPU (et non en JavaScript CPU) et à calculer motifs et reflets par pixel dans le fragment shader.',
    },
    symptoms: {
      en: ['animating mesh vertices in JS requestAnimationFrame is super slow', 'where do waves vs colors go in custom shader', 'varying pass data from vertex to pixel', 'Book of Shaders fragment art', 'ShaderMaterial vs onBeforeCompile'],
      fr: ['animer les sommets en JavaScript à chaque image rame énormément', 'quoi mettre dans le vertex shader ou le fragment shader', 'passer une variable varying du sommet au pixel', 'dessin procédural type Book of Shaders', 'étendre un matériau avec onBeforeCompile'],
    },
    vaguePrompt: {
      en: 'Loop over all 40,000 water vertices in JavaScript every frame to animate ocean waves.',
      fr: 'Parcours les 40 000 sommets de l’eau en JavaScript à chaque image pour animer des vagues.',
    },
    promptTemplate: {
      en: 'Move wave deformation to the GPU: pass a `uTime` uniform, displace vertex elevation and recompute analytical normals in the vertex shader, and pass foam height via a `varying` to blend crest foam and Fresnel reflections in the fragment shader.',
      fr: 'Déplace l’animation des vagues sur le GPU : passe un uniform `uTime`, calcule l’élévation et les normales dans le vertex shader, puis transmets la hauteur par un `varying` au fragment shader pour mélanger écume et reflet Fresnel.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Mutate `geometry.attributes.position` in a CPU JavaScript loop and re-upload every frame.',
        fr: 'Modifier `geometry.attributes.position` en boucle JavaScript CPU et renvoyer le buffer à chaque image.',
      },
      precise: {
        en: 'Displace positions via `uTime` in the vertex shader and shade foam/Fresnel in the fragment shader.',
        fr: 'Déformer les sommets avec `uTime` dans le vertex shader et colorer l’écume dans le fragment shader.',
      },
      outcome: {
        en: 'Zero CPU buffer uploads per frame and silky-smooth GPU-parallel wave motion.',
        fr: 'Zéro transfert de géométrie par image et une animation fluide massivement parallèle sur GPU.',
      },
    },
  },
  {
    id: 'glsl-wgsl',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'GLSL / WGSL',
    localTerm: { fr: 'Langages de shaders WebGL (GLSL) et WebGPU (WGSL)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The GPU shading languages of the web: C-like GLSL powers WebGL shaders, while modern Rust-inspired WGSL (and Three.js TSL node shaders) powers WebGPU render and compute pipelines.',
      fr: 'Les langages de shaders du web : GLSL (proche du C) propulse WebGL, tandis que WGSL (inspiré de Rust, ou TSL dans Three.js) pilote le rendu et les compute shaders de WebGPU.',
    },
    whyItMatters: {
      en: 'Naming the exact shading language and version (`GLSL ES 3.00` vs `WGSL` vs Three.js `TSL`) prevents syntax errors like mixing `gl_FragColor` with `@fragment fn`.',
      fr: 'Préciser le langage et sa version exacte (`GLSL ES 3.00`, `WGSL` ou `TSL` Three.js) évite que l’agent ne mélange syntaxes incompatibles.',
    },
    symptoms: {
      en: ['gl_FragColor deprecated error in WebGL2', 'port Shadertoy GLSL to WebGPU WGSL', 'Three.js TSL node material', 'compute shader in browser', 'vec3 vs vec3<f32> syntax'],
      fr: ['erreur gl_FragColor obsolète en WebGL2', 'convertir un shader GLSL Shadertoy vers WebGPU WGSL', 'matériau TSL compatible WebGL et WebGPU', 'écrire un compute shader dans le navigateur', 'différence entre vec3 et vec3<f32>'],
    },
    vaguePrompt: {
      en: 'Write a custom browser shader for our new WebGPU Three.js renderer.',
      fr: 'Écris un shader personnalisé pour notre nouveau moteur Three.js en WebGPU.',
    },
    promptTemplate: {
      en: 'Author the effect in Three.js TSL (`three/tsl` MeshStandardNodeMaterial) so it compiles cleanly to both WGSL on WebGPU and GLSL ES 3.00 on WebGL2 fallback without duplicate shader files.',
      fr: 'Écris l’effet en TSL Three.js (`three/tsl` sur MeshStandardNodeMaterial) afin qu’il compile proprement à la fois en WGSL sur WebGPU et en GLSL ES 3.00 en repli WebGL2 sans dupliquer le code.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write legacy WebGL1 `gl_FragColor` GLSL when targeting WebGL2 or WebGPU.',
        fr: 'Écrire du vieux GLSL WebGL1 avec `gl_FragColor` sur un projet WebGL2 ou WebGPU.',
      },
      precise: {
        en: 'Specify exact target (`GLSL ES 3.00`, raw `WGSL`, or cross-backend Three.js `TSL`).',
        fr: 'Spécifier la cible exacte (`GLSL ES 3.00`, `WGSL` natif ou `TSL` multi-moteur Three.js).',
      },
      outcome: {
        en: 'Shaders compile cleanly on first run without legacy version mismatches.',
        fr: 'Les shaders compilent dès le premier essai sans erreur de version ou de syntaxe.',
      },
    },
  },
  {
    id: 'signed-distance-field-sdf',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'SDF (Signed Distance Field)',
    localTerm: { fr: 'Champ de distance signée (SDF)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Representing a 2D or 3D shape as a mathematical function returning the shortest distance from any point to its boundary (negative inside, zero on the edge, positive outside).',
      fr: 'Représenter une forme 2D ou 3D par une fonction donnant la distance minimale entre n’importe quel point et sa bordure (négative dedans, zéro sur le bord, positive dehors).',
    },
    whyItMatters: {
      en: 'SDFs enable infinitely sharp scalable 3D text, buttery-smooth liquid boolean blends (`smin`) between shapes, and zero-polygon procedural geometry.',
      fr: 'Les SDF permettent un texte 3D infiniment net à tout niveau de zoom, des fusions organiques fluides (`smin`) entre volumes et des formes procédurales sans polygones.',
    },
    symptoms: {
      en: ['3D canvas text looks blurry when zooming in close', 'metaball liquid blobs merging smoothly together', 'Inigo Quilez procedural shapes', 'rounded box and boolean subtraction in shader', 'MSDF crisp font rendering'],
      fr: ['le texte dans la scène 3D devient flou quand on zoome dessus', 'gouttes ou formes qui fusionnent comme un liquide', 'primitives mathématiques Inigo Quilez', 'opérations booléennes souples dans un shader', 'texte MSDF ultra net en WebGL'],
    },
    vaguePrompt: {
      en: 'Make two 3D spheres melt together smoothly like liquid mercury when they get close.',
      fr: 'Fais fondre deux sphères 3D l’une dans l’autre comme du mercure liquide quand elles s’approchent.',
    },
    promptTemplate: {
      en: 'Model the blobs as a 3D Signed Distance Field combining sphere SDF primitives with a polynomial smooth-minimum (`smin(d1, d2, k = 0.35)`), and compute analytical surface normals from the SDF gradient.',
      fr: 'Modélise les volumes via un Signed Distance Field 3D combinant les SDF des sphères avec un minimum lissé polynomial (`smin(d1, d2, k = 0.35)`), et déduis les normales du gradient du SDF.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Rebuild and re-triangulate boolean mesh intersections on the CPU every frame.',
        fr: 'Recalculer des fusions booléennes de maillages polygonaux sur le CPU à chaque image.',
      },
      precise: {
        en: 'Blend analytical SDF primitives with smooth-min (`smin`) directly on the GPU.',
        fr: 'Fusionner des primitives SDF analytiques avec `smin` directement sur le GPU.',
      },
      outcome: {
        en: 'Seamless organic morphing and razor-sharp curvature with zero polygon artifacts.',
        fr: 'Des fusions organiques continues et des courbes parfaites sans aucun artefact de maillage.',
      },
    },
  },
  {
    id: 'raymarching',
    domain: '3d-lighting',
    subCategory: { en: 'Shaders and stylization', fr: 'Shaders et stylisation' },
    term: 'Raymarching',
    localTerm: { fr: 'Raymarching (marche sur rayon)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Stepping forward along a camera ray inside a fragment shader (using an SDF’s safe distance or fixed volume steps) to render procedural 3D worlds, clouds, or fractals on a single fullscreen quad.',
      fr: 'Avancer pas à pas le long du rayon de chaque pixel dans un fragment shader (guidé par un SDF ou à pas réguliers) pour afficher mondes procéduraux, nuages ou fractales sur un simple rectangle plein écran.',
    },
    whyItMatters: {
      en: 'Sphere-assisted raymarching renders infinite fractals, volumetric clouds, and morphing SDF sculptures that cannot be built out of triangle meshes.',
      fr: 'Le raymarching permet de rendre nuages volumétriques, fractales infinies et sculptures SDF mouvantes impossibles à représenter en triangles.',
    },
    symptoms: {
      en: ['Shadertoy full 3D world in one fragment shader', 'volumetric fluffy 3D clouds', 'morphing procedural sculpture hero background', 'sphere tracing SDF steps', 'infinite repeating 3D geometry'],
      fr: ['scène 3D complète type Shadertoy dans un seul fragment shader', 'nuages 3D volumétriques traversables', 'sculpture abstraite organique en fond de landing page', 'sphere tracing sur champ de distance', 'géométrie 3D répétée à l’infini'],
    },
    vaguePrompt: {
      en: 'Build a Shadertoy-style morphing 3D liquid sculpture on a fullscreen WebGL canvas.',
      fr: 'Crée une sculpture 3D liquide évolutive façon Shadertoy sur un canvas WebGL plein écran.',
    },
    promptTemplate: {
      en: 'Render a fullscreen triangle with sphere-tracing raymarching: cap at MAX_STEPS = 80, hit threshold SURF_DIST = 0.001, far bailout MAX_DIST = 40.0, central-difference tetrahedron normals, and soft SDF penumbra shadows.',
      fr: 'Affiche un triangle plein écran en raymarching (sphere tracing) : plafonne MAX_STEPS = 80, seuil d’impact SURF_DIST = 0.001, sortie lointaine MAX_DIST = 40.0, normales par tétraèdre à 4 échantillons et ombres douces SDF.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'March fixed tiny 0.005 steps across empty space with 2,000 loop iterations per pixel.',
        fr: 'Avancer à tout petits pas fixes de 0,005 dans le vide sur 2 000 tours par pixel.',
      },
      precise: {
        en: 'Use SDF sphere-tracing step jumps capped at 80 steps with early hit and far-plane bailouts.',
        fr: 'Sauter de la distance sûre du SDF en plafonnant à 80 pas avec sortie anticipée.',
      },
      outcome: {
        en: 'Smooth 60 FPS procedural 3D worlds and soft shadows on a single fullscreen draw call.',
        fr: 'Un univers 3D procédural fluide à 60 FPS en un seul appel de dessin plein écran.',
      },
    },
  },
  {
    id: 'post-processing-stack',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Post-Processing Stack',
    localTerm: { fr: 'Chaîne de post-traitement (Post-processing)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An ordered pipeline of fullscreen image passes applied to the rendered frame buffer, such as SSAO, DoF, HDR Bloom, Tone Mapping, Color Grading, and Anti-Aliasing.',
      fr: 'Une chaîne ordonnée de filtres plein écran appliqués à l’image 3D calculée : SSAO, profondeur de champ, Bloom HDR, Tone Mapping, étalonnage et anticrénelage.',
    },
    whyItMatters: {
      en: 'Pass order and merged effect passes make or break both image quality and FPS: bloom and DoF MUST run in linear HDR before tone mapping and sRGB conversion.',
      fr: 'L’ordre et la fusion des passes décident à la fois de la qualité et des FPS : Bloom et DoF doivent impérativement tourner en HDR linéaire avant le tone mapping.',
    },
    symptoms: {
      en: ['adding EffectComposer dropped FPS in half and darkened colors', 'wrong order of bloom and tone mapping', 'merge passes with pmndrs postprocessing', 'double sRGB gamma washed out image', 'vignette grain LUT pipeline'],
      fr: ['ajouter EffectComposer a divisé les FPS par deux et faussé les couleurs', 'mauvais ordre entre bloom et tone mapping', 'fusionner les passes avec pmndrs/postprocessing', 'image délavée par une double conversion sRGB', 'pipeline vignette grain et LUT'],
    },
    vaguePrompt: {
      en: 'Add SSAO, bloom, color grading, and anti-aliasing to Three.js without tanking performance or washing out colors.',
      fr: 'Ajoute SSAO, bloom, étalonnage et anticrénelage à Three.js sans plomber les FPS ni délaver les couleurs.',
    },
    promptTemplate: {
      en: 'Use `pmndrs/postprocessing` with a HalfFloatType HDR frame buffer and merged EffectPass in strict optical order: 1) SSAO, 2) Depth of Field, 3) Selective HDR Bloom, 4) AgX/ACES Tone Mapping + LUT in one pass, 5) SMAA, disabling renderer-level toneMapping to avoid double transforms.',
      fr: 'Utilise `pmndrs/postprocessing` avec un buffer HDR HalfFloatType et des passes fusionnées dans l’ordre optique strict : 1) SSAO, 2) DoF, 3) Bloom HDR, 4) Tone Mapping AgX/ACES + LUT, 5) SMAA, en coupant le toneMapping du renderer pour éviter un double traitement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Chain 6 separate 8-bit passes and apply tone mapping twice (on renderer and composer).',
        fr: 'Empiler 6 passes 8 bits séparées et appliquer le tone mapping deux fois.',
      },
      precise: {
        en: 'Run HDR passes (SSAO -> DoF -> Bloom) in HalfFloat linear space, then ToneMap + sRGB once at the end.',
        fr: 'Exécuter les passes HDR en linéaire HalfFloat, puis appliquer ToneMap + sRGB une seule fois en fin de chaîne.',
      },
      outcome: {
        en: 'Accurate HDR color fidelity and half the GPU memory bandwidth cost.',
        fr: 'Des couleurs HDR fidèles et deux fois moins d’allers-retours mémoire sur le GPU.',
      },
    },
  },
  {
    id: 'anti-aliasing-msaa-taa',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing', fr: 'Post-traitement' },
    term: 'Anti-Aliasing (MSAA / TAA)',
    localTerm: { fr: 'Anticrénelage (MSAA / SMAA / TAA)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Techniques that eliminate jagged stair-step pixel edges and shimmering thin lines: MSAA supersamples geometric edges, SMAA filters post-process edges, and TAA blends jittered frames over time.',
      fr: 'Les techniques qui lissent les effets d’escalier et le scintillement des lignes fines : MSAA sur les bords géométriques, SMAA en post-traitement et TAA par cumul temporel d’images.',
    },
    whyItMatters: {
      en: 'Enabling `antialias: true` on a WebGLRenderer is silently bypassed as soon as you render through a default post-processing EffectComposer unless you configure MSAA targets or SMAA/TAA.',
      fr: 'L’option `antialias: true` du WebGLRenderer est ignorée dès qu’on passe par un EffectComposer classique si l’on n’active pas le multisampling sur le buffer ou une passe SMAA/TAA.',
    },
    symptoms: {
      en: ['jagged stair-step edges appeared after adding bloom', 'thin wires and fences shimmer and flicker when camera moves', 'antialias: true stopped working with EffectComposer', 'blurry ghosting trails from TAA', 'devicePixelRatio retina sharpness'],
      fr: ['des bords en escalier sont apparus dès qu’on a ajouté le bloom', 'les lignes fines et grilles scintillent dès que la caméra bouge', 'antialias: true ne marche plus avec EffectComposer', 'traînées fantômes floues liées au TAA', 'netteté sur écran Retina'],
    },
    vaguePrompt: {
      en: 'Get rid of the jagged edges and flickering thin metal bars in our 3D configurator.',
      fr: 'Supprime les bords en escalier et le scintillement des fines barres métalliques dans notre configurateur 3D.',
    },
    promptTemplate: {
      en: 'Cap pixelRatio at `Math.min(window.devicePixelRatio, 2)`, enable `multisampling: 4` (WebGL2 MSAA) on the HDR EffectComposer plus SMAA for shader edges, and enable specular geometric roughness anti-aliasing to stop thin metallic highlights from shimmering.',
      fr: 'Plafonne pixelRatio à `Math.min(window.devicePixelRatio, 2)`, active `multisampling: 4` (MSAA WebGL2) sur l’EffectComposer HDR complété de SMAA, et active l’anticrénelage spéculaire sur la rugosité pour stopper le scintillement des arêtes métalliques.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Set `antialias: true` on WebGLRenderer while rendering into a 0-sample EffectComposer.',
        fr: 'Mettre `antialias: true` sur le WebGLRenderer tout en passant par un EffectComposer sans multisampling.',
      },
      precise: {
        en: 'Enable 4x MSAA on the WebGL2 render target + SMAA post-pass and capped 2x DPR.',
        fr: 'Activer MSAA 4x sur le render target WebGL2 + passe SMAA avec un DPR plafonné à 2.',
      },
      outcome: {
        en: 'Clean diagonal silhouettes and stable thin highlights even with post-processing active.',
        fr: 'Des diagonales lisses et des reflets fins stables même avec le post-traitement actif.',
      },
    },
  },
  {
    id: 'shadow-map-soft-shadows',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Shadow Map / Soft Shadows',
    localTerm: { fr: 'Shadow map et ombres douces (PCF / PCSS)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rendering depth from a light’s viewpoint into a texture to test what sits in shadow, filtered via PCF or contact-hardening PCSS so shadow edges soften naturally with distance.',
      fr: 'Calculer une carte de profondeur vue depuis la lampe pour déterminer les zones d’ombre, filtrée en PCF ou PCSS afin que les bords s’adoucissent avec la distance.',
    },
    whyItMatters: {
      en: 'Blocky pixelated shadows, ugly striped "shadow acne" across walls, and floating detached "Peter Panning" feet all come from loose shadow frustum bounds and bad bias values.',
      fr: 'Les ombres pixellisées en escalier, les rayures parasites (shadow acne) et l’ombre décollée des pieds (Peter Panning) viennent toutes d’un frustum d’ombre trop large ou d’un mauvais bias.',
    },
    symptoms: {
      en: ['shadows look blocky and pixelated in Three.js', 'striped moiré lines all over lit walls (shadow acne)', 'shadow detached from character feet (Peter Panning)', 'shadows get cut off outside a square box', 'contact-hardening soft shadows PCSS'],
      fr: ['ombres pixellisées en gros carrés dans Three.js', 'rayures noires parasites sur les murs éclairés (shadow acne)', 'l’ombre ne touche pas les pieds du personnage', 'les ombres sont coupées net au-delà d’un carré', 'ombre nette au contact et floue plus loin (PCSS)'],
    },
    vaguePrompt: {
      en: 'Fix the ugly pixelated shadows and weird striped artifacts on our 3D floor.',
      fr: 'Répare les ombres pixellisées moches et les rayures bizarres sur notre sol 3D.',
    },
    promptTemplate: {
      en: 'Tighten the DirectionalLight shadow camera orthographic bounds (`left/right/top/bottom` and `near/far`) tightly around the active scene, use a 2048x2048 shadow map with `PCFSoftShadowMap` (or PCSS), set `shadow.normalBias = 0.02` and `shadow.bias = -0.0003` to cure acne without detaching contacts.',
      fr: 'Resserre au plus juste les bornes orthographiques (`left/right/top/bottom` et `near/far`) de la caméra d’ombre autour de la scène utile, passe la shadow map en 2048x2048 avec `PCFSoftShadowMap` (ou PCSS), et règle `shadow.normalBias = 0.02` et `shadow.bias = -0.0003`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Crank shadow map to 8192x8192 while leaving the shadow camera box 500m wide on a 3m table.',
        fr: 'Monter la shadow map en 8192x8192 en laissant une boîte d’ombre large de 500 m pour une table de 3 m.',
      },
      precise: {
        en: 'Fit the shadow frustum tightly to the 3m bounds at 2048px with PCFSoft/PCSS and tuned normalBias.',
        fr: 'Ajuster le frustum d’ombre pile aux 3 m en 2048 px avec PCFSoft/PCSS et un normalBias calibré.',
      },
      outcome: {
        en: 'Smooth, grounded shadows with zero striped acne and minimal VRAM waste.',
        fr: 'Des ombres douces, bien collées aux pieds, sans rayures parasites ni gaspillage mémoire.',
      },
    },
  },
  {
    id: 'environment-map-hdri',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Environment Map (HDRI)',
    localTerm: { fr: 'Carte d’environnement HDRI (IBL)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A 360-degree high-dynamic-range panorama (.hdr / .exr) wrapped around a scene that provides both realistic ambient lighting (Image-Based Lighting) and real-world reflections on glossy surfaces.',
      fr: 'Un panorama 360 degrés à grande plage dynamique (.hdr ou .exr) entourant la scène pour fournir à la fois un éclairage ambiant réaliste et de vrais reflets sur les matériaux brillants.',
    },
    whyItMatters: {
      en: 'Chrome, glass, jewelry, and glossy paint look completely dead black without an environment map because metallic PBR surfaces derive almost 100% of their appearance from what they reflect.',
      fr: 'Le chrome, le verre, les bijoux et un vernis brillant paraissent noirs et morts sans HDRI, car un métal PBR tire presque tout son aspect de ce qu’il reflète.',
    },
    symptoms: {
      en: ['chrome and gold look pitch black in Three.js', 'metallic glTF model looks dark after loading', 'Image-Based Lighting IBL', 'PMREMGenerator studio reflection', 'light scene without visible HDRI background'],
      fr: ['mon métal chromé ou doré ressort tout noir dans Three.js', 'le modèle glTF paraît sombre et terne une fois importé', 'éclairage basé sur une image 360 (IBL)', 'reflets de studio réalistes sur une voiture ou une montre', 'éclairer par HDRI tout en gardant un fond uni'],
    },
    vaguePrompt: {
      en: 'My imported gold ring glTF model is completely dark black in Three.js, fix the lighting.',
      fr: 'Ma bague en or glTF importée dans Three.js ressort presque toute noire, répare l’éclairage.',
    },
    promptTemplate: {
      en: 'Load a studio `.hdr` panorama via `RGBELoader` (or compressed UltraHDR/EXR), prefilter roughness mipmaps through `PMREMGenerator`, assign it to `scene.environment` (leaving `scene.background` solid or blurred separately), and set `environmentIntensity = 1.0`.',
      fr: 'Charge un panorama studio `.hdr` avec `RGBELoader`, préfiltre ses niveaux de rugosité via `PMREMGenerator`, assigne-le à `scene.environment` (tout en gardant `scene.background` uni si souhaité) et règle `environmentIntensity = 1.0`.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#141821', '#3b495e', '#8fa3bf', '#e6c28b', '#fff8eb'],
      bgBefore: '#121316',
      fgBefore: '#38342a',
      bgAfter: '#1e2430',
      fgAfter: '#f5d28c',
      sample: {
        en: '360° HDRI reflections bring PBR metals to life',
        fr: 'Les reflets 360° d’un HDRI révèlent instantanément les métaux PBR',
      },
    },
  },
  {
    id: 'skybox-3d',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and effects', fr: 'Atmosphère et effets' },
    term: 'Skybox',
    localTerm: { fr: 'Boîte céleste (Skybox / Dôme de ciel)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An infinitely distant background cube, equirectangular sphere, or procedural atmospheric shader surrounding the world so the horizon and sky never show an empty void.',
      fr: 'Un cube panoramique, une sphère 360 ou un shader atmosphérique placé à distance infinie autour de la scène pour dessiner le ciel et l’horizon sous tous les angles.',
    },
    whyItMatters: {
      en: 'Syncing your skybox sun direction and horizon color with directional shadows and distance fog binds foreground geometry seamlessly into the world.',
      fr: 'Synchroniser la position du soleil et la teinte d’horizon de la skybox avec les ombres et le brouillard soude le premier plan au lointain.',
    },
    symptoms: {
      en: ['empty black void around outdoor 3D terrain', 'procedural sky shader with moving sun', '6-sided cubemap background', 'horizon seam between ground plane and sky', 'day-to-night sky transition'],
      fr: ['vide noir autour du terrain extérieur 3D', 'ciel procédural avec soleil qui bouge selon l’heure', 'cubemap 6 faces en arrière-plan', 'coupure brutale à l’horizon entre le sol et le ciel', 'cycle jour-nuit dynamique'],
    },
    vaguePrompt: {
      en: 'Add a realistic sky behind our 3D island that changes smoothly from noon to sunset.',
      fr: 'Ajoute un ciel réaliste derrière notre île 3D qui passe doucement de midi au coucher du soleil.',
    },
    promptTemplate: {
      en: 'Use a Preetham/Hosek procedural Sky shader dome driven by sun elevation and turbidity uniforms, couple the DirectionalLight vector to the exact same sun position, regenerate the PMREM environment map on sun updates, and match horizon fog color to the lower sky gradient.',
      fr: 'Utilise un dôme de ciel procédural piloté par l’élévation solaire et la turbidité, aligne le vecteur de la DirectionalLight sur la même position du soleil, mets à jour la carte d’environnement PMREM et cale la couleur du brouillard sur la teinte basse de l’horizon.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#101d38', '#2a4b7c', '#6389b5', '#e3a576', '#ffe3c4'],
      bgBefore: '#222428',
      fgBefore: '#7d828c',
      bgAfter: '#233f6b',
      fgAfter: '#ffe0bd',
      sample: {
        en: 'Synced sky dome unifies sun angle, IBL, and horizon',
        fr: 'Un dôme céleste synchronisé unifie soleil, reflets et horizon',
      },
    },
  },
  {
    id: 'reflection-probe',
    domain: '3d-lighting',
    subCategory: { en: 'Real-time optimization', fr: 'Optimisation temps réel' },
    term: 'Reflection Probe',
    localTerm: { fr: 'Sonde de réflexion locale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A local 360-degree cubemap camera placed inside a specific room or corridor so mirrors, tiles, and metals reflect that actual room instead of the outdoor sky HDRI.',
      fr: 'Une capture 360 degrés locale placée au cœur d’une pièce ou d’un couloir afin que carrelages, vitres et métaux reflètent cette pièce précise et non le ciel extérieur.',
    },
    whyItMatters: {
      en: 'Without local box-projected reflection probes, a chrome faucet inside a windowless bathroom awkwardly reflects blue outdoor clouds.',
      fr: 'Sans reflection probe locale projetée en boîte, un robinet chromé dans une salle de bain sans fenêtre reflète bizarrement les nuages dehors.',
    },
    symptoms: {
      en: ['indoor chrome reflects outdoor blue sky through walls', 'marble floor reflection misaligned with room walls', 'box-projected cubemap parallax correction', 'CubeCamera local capture in Three.js', 'room-by-room specular reflections'],
      fr: ['le chrome à l’intérieur reflète le ciel bleu à travers le plafond', 'le reflet sur le sol en marbre ne s’aligne pas avec les murs', 'cubemap locale avec correction de parallaxe (box projection)', 'capture locale CubeCamera dans Three.js', 'reflets propres à chaque pièce'],
    },
    vaguePrompt: {
      en: 'Stop the shiny kitchen counter from reflecting the outdoor sunny sky.',
      fr: 'Empêche le plan de travail brillant de la cuisine de refléter le grand ciel bleu extérieur.',
    },
    promptTemplate: {
      en: 'Bake a local 512px HDR reflection probe at the center of the kitchen using `CubeCamera` + `PMREMGenerator`, and apply box-projected parallax correction matched to the room’s bounding dimensions so wall reflections align with floor geometry.',
      fr: 'Capture une reflection probe HDR locale de 512 px au centre de la cuisine via `CubeCamera` et `PMREMGenerator`, avec une projection en boîte (box-projected cubemap) calée sur les dimensions exactes des murs pour aligner les reflets.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use one global outdoor sky HDRI for metallic props inside enclosed rooms.',
        fr: 'Utiliser un seul HDRI de ciel extérieur global pour des objets métalliques enfermés dans une pièce.',
      },
      precise: {
        en: 'Capture per-room reflection probes with box-projected parallax bounds.',
        fr: 'Capturer une reflection probe par pièce avec correction de parallaxe calée sur ses murs.',
      },
      outcome: {
        en: 'Indoor floors, glass, and faucets reflect the actual surrounding walls and lamps.',
        fr: 'Sols, vitres et métaux intérieurs reflètent enfin les vrais murs et lampes qui les entourent.',
      },
    },
  },
  {
    id: 'wireframe-mesh',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UVs', fr: 'Géométrie et dépliage UV' },
    term: 'Wireframe',
    localTerm: { fr: 'Fil de fer (maillage wireframe)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rendering only the edges connecting a 3D model’s polygons as visible lines, used both to inspect mesh topology and for technical blueprint aesthetics.',
      fr: 'Afficher uniquement les arêtes reliant les polygones d’un modèle 3D sous forme de lignes, que ce soit pour contrôler la topologie ou pour un style plan technique.',
    },
    whyItMatters: {
      en: 'Standard `material.wireframe = true` draws messy diagonal triangle splits and stuck 1px lines; naming `EdgesGeometry` or barycentric wireframes yields clean quad/CAD lines with controllable thickness.',
      fr: 'Le simple `material.wireframe = true` affiche toutes les diagonales de triangles en 1 px ; demander `EdgesGeometry` ou des coordonnées barycentriques donne un tracé CAO propre d’épaisseur réglable.',
    },
    symptoms: {
      en: ['wireframe shows ugly diagonal lines across flat squares', 'WebGL lineWidth above 1px does not work', 'CAD blueprint technical line overlay', 'inspect polygon density debug toggle', 'EdgesGeometry threshold angle'],
      fr: ['le mode wireframe trace des diagonales moches sur toutes les faces carrées', 'impossible d’épaissir lineWidth au-dessus de 1 px en WebGL', 'rendu technique style plan d’architecte ou hologramme', 'bouton debug pour inspecter la densité du maillage', 'arêtes franches avec EdgesGeometry'],
    },
    vaguePrompt: {
      en: 'Draw clean 2px technical blueprint lines along the outer edges of our 3D machine part without messy triangles.',
      fr: 'Trace des lignes techniques propres de 2 px sur les arêtes de notre pièce mécanique 3D sans diagonales partout.',
    },
    promptTemplate: {
      en: 'Extract feature edges with `new THREE.EdgesGeometry(mesh.geometry, 20)` (hiding coplanar triangle diagonals below 20 degrees) and render them via `LineSegments2` / `LineMaterial` (`linewidth: 2` in screen pixels) layered with slight `polygonOffset` over a matte base mesh.',
      fr: 'Extrais uniquement les arêtes vives avec `new THREE.EdgesGeometry(mesh.geometry, 20)` (masquant les diagonales planes sous 20 degrés) et affiche-les avec `LineSegments2` et `LineMaterial` (`linewidth: 2` en pixels) par-dessus un volume mat avec léger `polygonOffset`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Set `material.wireframe = true` and `wireframeLinewidth = 3` (ignored by WebGL drivers).',
        fr: 'Activer `material.wireframe = true` et `wireframeLinewidth = 3` (ignoré par WebGL).',
      },
      precise: {
        en: 'Use `EdgesGeometry` (angle threshold 20°) with `LineSegments2` for crisp screen-space line thickness.',
        fr: 'Utiliser `EdgesGeometry` (seuil de 20°) avec `LineSegments2` pour des arêtes nettes d’épaisseur maîtrisée.',
      },
      outcome: {
        en: 'Clean architectural/CAD feature lines without internal triangulation clutter.',
        fr: 'Un dessin technique CAO lisible sans encombrement de triangles internes.',
      },
    },
  },
  {
    id: 'polygon-budget-low-poly',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UVs', fr: 'Géométrie et dépliage UV' },
    term: 'Polygon Budget / Low-Poly',
    localTerm: { fr: 'Budget de polygones et style Low-poly' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A target triangle ceiling set for an asset or full scene (for performance), or an intentional faceted aesthetic built from clean, sparse geometric planes.',
      fr: 'Un plafond de triangles fixé par objet ou pour toute la scène (pour la performance), ou un style artistique volontairement facetté en plans géométriques.',
    },
    whyItMatters: {
      en: 'An unoptimized CAD export or AI-generated 3D scan often packs 1.8 million triangles into one chair, freezing mobile browsers instantly without a polygon budget.',
      fr: 'Un export CAO brut ou un modèle généré par IA pèse vite 1,8 million de triangles pour une simple chaise, bloquant les navigateurs mobiles sans budget fixé.',
    },
    symptoms: {
      en: ['85 MB glb file crashes iPhone Safari', 'how many triangles for Three.js landing page', 'faceted stylized low-poly island art', 'decimate CAD or AI-generated 3D mesh', 'gltf-transform simplify'],
      fr: ['un fichier .glb de 85 Mo fait planter Safari sur iPhone', 'combien de triangles viser pour un site web 3D', 'style low-poly facetté minimaliste', 'alléger un export CAO ou un modèle 3D généré par IA', 'compression Draco ou Meshopt'],
    },
    vaguePrompt: {
      en: 'Put this raw 90 MB CAD machine model onto our marketing homepage so it loads instantly on phones.',
      fr: 'Intègre ce fichier CAO brut de 90 Mo sur notre page d’accueil pour qu’il charge instantanément sur mobile.',
    },
    promptTemplate: {
      en: 'Enforce a mobile WebGL polygon budget (< 120k total visible triangles, < 5 MB GLB): retopologize/decimate dense fillets while baking micro-bevels to a 2K normal map, and compress geometry + textures with `gltf-transform` (`meshopt` + `ktx2`).',
      fr: 'Impose un budget mobile WebGL (< 120k triangles visibles au total, fichier GLB < 5 Mo) : décime les congés trop denses en transférant les micro-chanfreins dans une normal map 2K, puis compresse géométrie et textures via `gltf-transform` (`meshopt` + `ktx2`).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Embed a raw 1.8M-triangle, 85 MB CAD export directly in a hero section.',
        fr: 'Intégrer tel quel un export CAO de 1,8 million de triangles et 85 Mo en haut de page.',
      },
      precise: {
        en: 'Target a 60k-triangle budget with baked normal details and Meshopt/KTX2 compression (< 3 MB GLB).',
        fr: 'Cibler un budget de 60k triangles avec détails en normal map et compression Meshopt/KTX2 (< 3 Mo).',
      },
      outcome: {
        en: 'Sub-second mobile load times and zero browser VRAM crashes.',
        fr: 'Chargement en moins d’une seconde sur mobile et aucun plantage mémoire.',
      },
    },
  },
  {
    id: 'subdivision-surface',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and UVs', fr: 'Géométrie et dépliage UV' },
    term: 'Subdivision Surface',
    localTerm: { fr: 'Surface de subdivision (Subsurf / Catmull-Clark)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A non-destructive modifier (Catmull-Clark) that recursively splits and smooths a coarse quad cage into sleek, continuous organic or industrial curves.',
      fr: 'Un modificateur non destructif (Catmull-Clark) qui divise et lisse une cage grossière en quadrilatères pour produire des courbes organiques ou industrielles continues.',
    },
    whyItMatters: {
      en: 'Clean quad topology with holding support loops (or edge creases) lets you edit 200 control points easily while rendering seamless automotive-grade curvature.',
      fr: 'Une cage propre en quads dotée de boucles de maintien (support loops) permet d’éditer 200 points facilement tout en obtenant un galbe parfait.',
    },
    symptoms: {
      en: ['curved 3D bottle shows flat segmented polygon edges', 'Catmull-Clark melted my sharp cube into a blob', 'pinching artifacts from triangles and n-gons', 'holding support edge loops', 'Blender Subdivision Surface modifier'],
      fr: ['le bord courbe du flacon laisse voir des facettes cassées', 'le Subsurf a fait fondre mon objet anguleux en galet mou', 'pincements bizarres sur les reflets brillants', 'boucles de soutien (support loops) pour garder une arête vive', 'modificateur Subdivision Surface Blender'],
    },
    vaguePrompt: {
      en: 'Smooth out the faceted edges of this 3D phone body without melting the sharp screen bezel.',
      fr: 'Lisse les arrondis facettés de ce boîtier de téléphone 3D sans faire fondre le bord net de l’écran.',
    },
    promptTemplate: {
      en: 'Build an all-quad control cage with tightening support loops (or crease weights) flanking the screen bezel, apply 2 levels of Catmull-Clark Subdivision Surface with weighted normals, and avoid triangles/n-gons on curved reflective panels.',
      fr: 'Construis une cage 100 % quads avec des boucles de maintien (support loops) encadrant l’arête vive de l’écran, applique 2 niveaux de Subdivision Surface Catmull-Clark et évite tout triangle ou n-gone sur les surfaces courbes brillantes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Apply Catmull-Clark subdivision to a messy triangle/n-gon mesh with no support loops.',
        fr: 'Appliquer une subdivision Catmull-Clark sur un maillage plein de triangles sans boucles de maintien.',
      },
      precise: {
        en: 'Use clean quad topology with holding edge loops around crisp bevels before subdividing.',
        fr: 'Utiliser une topologie propre en quads avec boucles de maintien sur les chanfreins avant de subdiviser.',
      },
      outcome: {
        en: 'Pinch-free glossy reflections and controlled transitions between soft curves and crisp bevels.',
        fr: 'Des reflets continus sans pincement et des chanfreins précis entre courbes et arêtes.',
      },
    },
  },
  {
    id: 'rigging-and-skinning',
    domain: '3d-lighting',
    subCategory: { en: 'Animation and deformation', fr: 'Animation et déformation' },
    term: 'Rigging & Skinning',
    localTerm: { fr: 'Squelettage (Rigging) et pondération (Skinning)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Rigging builds an articulated skeleton of bones and control handles inside a model; skinning (weight painting) assigns how strongly each mesh vertex follows up to four nearby bones.',
      fr: 'Le rigging construit un squelette articulé d’os et de contrôleurs dans le modèle ; le skinning (peinture de poids) définit dans quelle proportion chaque sommet suit les os voisins.',
    },
    whyItMatters: {
      en: 'Collapsed candy-wrapper elbows, shoulders clipping into chests, and stray vertices pinned to the floor during glTF playback are all skinning weight problems.',
      fr: 'Un coude qui s’écrase en papier de bonbon ou un point du personnage qui reste accroché au sol viennent d’une mauvaise pondération des poids.',
    },
    symptoms: {
      en: ['character elbow collapses flat like a bent straw', 'one stray vertex stretches back to world origin (0,0,0)', 'animate static 3D character mesh', 'weight painting bone influences', 'SkinnedMesh glTF export'],
      fr: ['le coude du personnage s’aplatit comme une paille pliée', 'un sommet isolé reste étiré vers l’origine (0,0,0)', 'articuler un modèle 3D statique', 'peinture de poids d’influence des os', 'export glTF SkinnedMesh'],
    },
    vaguePrompt: {
      en: 'Fix why my animated glTF character’s jacket tears and stretches to the floor when walking.',
      fr: 'Corrige pourquoi la veste de mon personnage glTF s’étire jusqu’au sol dès qu’il marche.',
    },
    promptTemplate: {
      en: 'Normalize all vertex skin weights to sum to 1.0, limit influences to max 4 bones per vertex (glTF/WebGL hardware standard), assign zero-weight stray jacket vertices to the spine/hip bones, and add corrective twist bones on forearms to prevent candy-wrapper collapse.',
      fr: 'Normalise tous les poids de skinning pour que leur somme vaille 1.0, limite les influences à 4 os maximum par sommet (standard WebGL/glTF), rattache les sommets oubliés de la veste aux os du bassin/torse et ajoute un os de torsion sur l’avant-bras.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Export unnormalized auto-weights with 8 bone influences and unskinned accessory vertices.',
        fr: 'Exporter des poids automatiques non normalisés à 8 os par sommet avec des pièces oubliées.',
      },
      precise: {
        en: 'Clamp to <= 4 normalized bone weights per vertex and paint smooth joint deformation falloffs.',
        fr: 'Plafonner à 4 poids normalisés par sommet et lisser les transitions aux articulations.',
      },
      outcome: {
        en: 'Clean glTF SkinnedMesh playback in WebGL with natural joint volume and zero stray spikes.',
        fr: 'Une lecture SkinnedMesh propre en WebGL avec des articulations naturelles sans pointes étirées.',
      },
    },
  },
  {
    id: 'inverse-kinematics-ik',
    domain: '3d-lighting',
    subCategory: { en: 'Animation and deformation', fr: 'Animation et déformation' },
    term: 'Inverse Kinematics (IK)',
    localTerm: { fr: 'Cinématique inverse (IK)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Solving joint angles backward from a target hand or foot goal (place the hand on a doorknob and the solver bends wrist, elbow, and shoulder automatically) as opposed to rotating parent-to-child (Forward Kinematics).',
      fr: 'Calculer automatiquement les angles du coude et de l’épaule à partir de la position cible de la main ou du pied, à l’inverse de la rotation manuelle parent vers enfant (FK).',
    },
    whyItMatters: {
      en: 'Without IK, feet slide across uneven stairs and robot arms cannot reach dynamic world targets smoothly at runtime.',
      fr: 'Sans cinématique inverse, les pieds glissent sur un escalier et un bras robotisé ne peut pas saisir un objet déplacé en temps réel.',
    },
    symptoms: {
      en: ['character feet slide and clip through uneven stairs', 'robot arm needs to grab mouse-clicked 3D point', 'elbow bends backward the wrong way', 'CCDIKSolver or FABRIK', 'foot locking on terrain'],
      fr: ['les pieds glissent ou traversent les marches d’un terrain en pente', 'faire pointer un bras robotisé vers l’endroit cliqué en 3D', 'le genou ou le coude plie à l’envers', 'solveur analytique 2 os ou FABRIK', 'verrouiller les pieds au sol'],
    },
    vaguePrompt: {
      en: 'Make the 3D robot arm smoothly reach whatever part the user clicks in the configurator.',
      fr: 'Fais en sorte que le bras robotisé 3D aille toucher fluidement la pièce sur laquelle l’utilisateur clique.',
    },
    promptTemplate: {
      en: 'Use a two-bone analytical IK (or damped FABRIK/CCD) solver targeting the raycast click point, add a pole-target vector so the elbow always bends outward naturally, and clamp joint hinge angle limits.',
      fr: 'Utilise un solveur IK analytique à 2 segments (ou FABRIK amorti) ciblant le point d’impact du clic 3D, ajoute un vecteur pole target pour orienter le pli du coude du bon côté et borne les angles articulaires.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Guess shoulder and elbow Euler rotations manually to touch a moving 3D target.',
        fr: 'Tenter de deviner à la main les rotations d’épaule et de coude pour toucher une cible mobile.',
      },
      precise: {
        en: 'Solve shoulder/elbow angles from the end-effector target with an IK solver, pole vector, and angle limits.',
        fr: 'Calculer les angles depuis la cible finale via un solveur IK muni d’un pole vector et de butées.',
      },
      outcome: {
        en: 'Exact target contact and planted feet with natural, non-flipping joint bends.',
        fr: 'Un contact exact sur la cible et des pieds ancrés sans retournement brutal du coude.',
      },
    },
  },
  {
    id: 'gpu-particle-system',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and effects', fr: 'Atmosphère et effets' },
    term: 'Particle System (GPU)',
    localTerm: { fr: 'Système de particules GPU' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Simulating and rendering tens of thousands of tiny sprites or instanced quads (sparks, dust motes, rain, fireflies, curl-noise trails) entirely on the GPU via ping-pong textures or WebGPU compute shaders.',
      fr: 'Simuler et afficher des dizaines de milliers de petits éléments (étincelles, poussières, pluie, flux tourbillonnaires) entièrement sur le GPU via textures ping-pong ou compute shaders WebGPU.',
    },
    whyItMatters: {
      en: 'Updating 100,000 particle positions in JavaScript stalls the main thread, whereas a GPU curl-noise compute/GPGPU pass animates a quarter-million particles effortlessly.',
      fr: 'Mettre à jour 100 000 particules en JavaScript bloque le fil principal, alors qu’une passe GPGPU ou un compute shader les anime sans effort à 60 FPS.',
    },
    symptoms: {
      en: ['50,000 flowing particles lag JavaScript main thread', 'swirling curl-noise particle galaxy hero effect', 'floating atmospheric dust motes in light beam', 'WebGPU compute shader particles', 'FBO ping-pong simulation'],
      fr: ['50 000 particules font ramer le thread JavaScript', 'nuage de particules fluides tourbillonnantes en page d’accueil', 'grains de poussière flottant dans la lumière', 'particules en compute shader WebGPU', 'simulation GPGPU ping-pong'],
    },
    vaguePrompt: {
      en: 'Animate 150,000 swirling glowing particles reacting to the mouse cursor at 60 FPS.',
      fr: 'Anime 150 000 particules lumineuses tourbillonnantes qui réagissent à la souris à 60 FPS.',
    },
    promptTemplate: {
      en: 'Simulate the 150k particles purely on the GPU (WebGPU storage-buffer compute shader or WebGL2 float FBO ping-pong): advect velocities with 3D divergence-free curl noise + damped cursor repulsion, and render camera-facing soft discs with depth-faded additive blending (`depthWrite: false`).',
      fr: 'Simule les 150k particules intégralement sur le GPU (compute shader WebGPU ou ping-pong FBO flottant en WebGL2) : pilote la vitesse par un curl noise 3D sans divergence + répulsion douce du curseur, et affiche des disques doux en fusion additive (`depthWrite: false`).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Update 150,000 particle `{x,y,z}` objects in a JS `for` loop and upload `Float32Array` every frame.',
        fr: 'Mettre à jour 150 000 objets `{x,y,z}` dans une boucle JS et renvoyer le tableau à chaque image.',
      },
      precise: {
        en: 'Keep state on GPU via WebGPU compute or FBO ping-pong with curl-noise advection and `depthWrite: false`.',
        fr: 'Garder l’état sur le GPU en compute shader ou FBO ping-pong avec curl noise et `depthWrite: false`.',
      },
      outcome: {
        en: 'Fluid organic swarms of 150k+ particles with near-zero main-thread CPU load.',
        fr: 'Un essaim fluide de 150 000 particules avec une charge CPU quasi nulle.',
      },
    },
  },
  {
    id: 'light-caustics',
    domain: '3d-lighting',
    subCategory: { en: 'Lighting fundamentals', fr: 'Fondamentaux d’éclairage' },
    term: 'Caustics',
    localTerm: { fr: 'Caustiques (motifs de réfraction)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The bright, shimmering ribbons and arcs of focused light cast onto a floor or table when rays refract through undulating water, curved glass, or wine goblets.',
      fr: 'Les rubans et arabesques lumineux concentrés sur le sol ou une table lorsque la lumière traverse une eau ondulante, une carafe ou un verre courbe.',
    },
    whyItMatters: {
      en: 'Standard shadow maps and basic path tracers treat glass shadows as dark gray; naming caustics tells the artist/agent to project animated water caustic textures in real time or enable caustic solvers offline.',
      fr: 'Les shadow maps classiques projettent une ombre grise opaque sous du verre ou de l’eau ; nommer les caustiques déclenche soit une projection animée temps réel, soit un solveur dédié hors ligne.',
    },
    symptoms: {
      en: ['swimming pool floor lacks shimmering water light patterns', 'wine glass casts a solid dark gray shadow on tablecloth', 'underwater sunlight ripples on sand', 'Cycles Manifold Next Event Estimation caustics', 'real-time projected water caustics'],
      fr: ['le fond de la piscine n’a aucun motif lumineux mouvant', 'le verre en cristal projette une ombre grise opaque sur la nappe', 'ondulations de soleil sur le sable sous l’eau', 'caustiques de réfraction dans Blender Cycles', 'projeter une texture de caustiques en temps réel'],
    },
    vaguePrompt: {
      en: 'Add those pretty dancing underwater light lines on the bottom of our 3D swimming pool.',
      fr: 'Ajoute ces jolies lignes de lumière qui dansent au fond de notre piscine 3D.',
    },
    promptTemplate: {
      en: 'For real-time WebGL, project dual scrolling Voronoi/wave-normal caustic textures along the sun vector onto submerged surfaces (masked by water depth and shadowed areas, with slight RGB chromatic dispersion at edges); for offline Cycles packshots, enable Shadow Caustics (MNEE) on the glass refractive caster and table receiver.',
      fr: 'En WebGL temps réel, projette une texture de caustiques animée selon le vecteur solaire sur les surfaces immergées (masquée dans les ombres portées et selon la profondeur, avec légère dispersion chromatique RVB) ; en rendu Cycles fixe, active Shadow Caustics (MNEE) sur le verre et la table.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#062436', '#0d4f6e', '#1ca3c9', '#7ef2ff', '#ffffff'],
      bgBefore: '#124054',
      fgBefore: '#3b738a',
      bgAfter: '#082c42',
      fgAfter: '#a8f9ff',
      sample: {
        en: 'Focused refracted ribbons shimmer across pool floor',
        fr: 'Des arabesques réfractées scintillent au fond du bassin',
      },
    },
  },
  {
    id: 'atmospheric-perspective-fog',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and effects', fr: 'Atmosphère et effets' },
    term: 'Fog / Atmospheric Perspective',
    localTerm: { fr: 'Brouillard et perspective atmosphérique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The progressive loss of contrast and shift toward cool horizon haze as mountains and buildings recede kilometers away through miles of air.',
      fr: 'L’adoucissement progressif des contrastes et le glissement vers la teinte bleutée ou brumeuse de l’horizon à mesure que le décor s’éloigne à travers l’épaisseur d’air.',
    },
    whyItMatters: {
      en: 'Without distance fog matched to the sky horizon, distant terrain clips abruptly at the camera far plane and huge landscapes lose all sense of vast scale.',
      fr: 'Sans brume de distance accordée à l’horizon, le décor lointain se coupe net au plan `far` et un grand paysage perd toute sensation d’immensité.',
    },
    symptoms: {
      en: ['distant mountains look just as dark and sharp as rocks 2m away', 'terrain cuts off abruptly at far clipping plane', 'sense of vast scale missing in landscape', 'THREE.FogExp2 height fog', 'aerial perspective depth cues'],
      fr: ['les montagnes à 5 km ont le même noir dur que les rochers à 2 m', 'le terrain se coupe brutalement au loin', 'le paysage 3D manque d’échelle et de profondeur', 'brouillard exponentiel THREE.FogExp2', 'perspective aérienne bleutée'],
    },
    vaguePrompt: {
      en: 'Make the distant mountain ranges feel miles away and hide the edge of the 3D terrain.',
      fr: 'Donne l’impression que les montagnes du fond sont à des kilomètres et cache le bord coupé du terrain.',
    },
    promptTemplate: {
      en: 'Add exponential height-attenuated atmospheric fog (`FogExp2`, density 0.0045) tinted to match the exact lower skybox horizon color (`#9bb5d1`), lifting dark distant shadows toward cool haze well before the camera `far` plane.',
      fr: 'Ajoute un brouillard exponentiel atténué en altitude (`FogExp2`, densité 0,0045) teinté exactement de la couleur basse de l’horizon (`#9bb5d1`), pour fondre progressivement les ombres lointaines bien avant le plan `far` de la caméra.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#18202c', '#354861', '#5f7b9c', '#9bb5d1', '#dce8f5'],
      bgBefore: '#18202c',
      fgBefore: '#d0d7e2',
      bgAfter: '#7e9ab8',
      fgAfter: '#e6effa',
      sample: {
        en: 'Distant silhouettes soften into cool horizon haze',
        fr: 'Les crêtes lointaines se fondent dans la brume d’horizon',
      },
    },
  },
]
