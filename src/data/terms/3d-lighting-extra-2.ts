import type { TermEntry } from '../../types/dictionary.ts'

export const LIGHTING_3D_EXTRA_2_TERMS: TermEntry[] = [
  {
    id: 'three-instanced-mesh',
    domain: '3d-lighting',
    subCategory: { en: 'Three.js', fr: 'Three.js' },
    term: 'InstancedMesh',
    localTerm: { fr: 'Maillage instancié' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A Three.js mesh that draws many transforms of shared geometry and materials.',
      fr: 'Maillage Three.js qui affiche une même géométrie et les mêmes matériaux sous plusieurs transformations.',
    },
    whyItMatters: {
      en: 'A forest of identical trunks can submit fewer draw calls while retaining independent placement.',
      fr: 'Une forêt de troncs identiques peut réduire le nombre d’appels de dessin tout en gardant un placement indépendant.',
    },
    symptoms: {
      en: ['Hundreds of identical meshes are slow', 'Trees differ only by transform', 'Many draw calls for one material', 'Moved instances disappear near frame edges'],
      fr: ['Des centaines de maillages identiques ralentissent la scène', 'Seule la transformation varie entre les arbres', 'Trop d’appels de dessin pour un matériau', 'Des instances déplacées disparaissent au bord du cadre'],
    },
    vaguePrompt: {
      en: 'Make this forest run smoothly.',
      fr: 'Rends cette forêt plus fluide.',
    },
    promptTemplate: {
      en: 'Group 800 identical trunks into one InstancedMesh. Set each transform with setMatrixAt, flag instanceMatrix.needsUpdate after editing, and recompute the bounding sphere after moving trunks.',
      fr: 'Regroupe 800 troncs identiques dans un InstancedMesh. Utilise setMatrixAt, signale les modifications avec instanceMatrix.needsUpdate et recalcule la sphère englobante après déplacement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this forest run smoothly.', fr: 'Rends cette forêt plus fluide.' },
      precise: { en: 'Group 800 identical trunks into one InstancedMesh. Set each transform with setMatrixAt, flag instanceMatrix.needsUpdate after editing, and recompute the bounding sphere after moving trunks.', fr: 'Regroupe 800 troncs identiques dans un InstancedMesh. Utilise setMatrixAt, signale les modifications avec instanceMatrix.needsUpdate et recalcule la sphère englobante après déplacement.' },
      outcome: { en: 'Trunks keep their positions and share fewer draw submissions.', fr: 'Les troncs conservent leurs positions avec moins d’appels de dessin.' },
    },
  },
  {
    id: 'buffer-geometry',
    domain: '3d-lighting',
    subCategory: { en: 'Three.js', fr: 'Three.js' },
    term: 'BufferGeometry',
    localTerm: { fr: 'Géométrie à attributs tamponnés' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Three.js geometry stored as vertex attribute arrays with an optional index buffer.',
      fr: 'Géométrie Three.js stockée dans des tableaux d’attributs de sommets, avec un tampon d’indices facultatif.',
    },
    whyItMatters: {
      en: 'A mesh generator can reuse indexed vertices and explicitly control texture coordinates and normals.',
      fr: 'Un générateur de maillages peut partager les sommets indexés et maîtriser les coordonnées de texture et les normales.',
    },
    symptoms: {
      en: ['Procedural grid needs triangles', 'UVs slide across a custom mesh', 'Shared corners are duplicated', 'Lighting breaks between adjacent faces'],
      fr: ['La grille procédurale manque de triangles', 'Les UV glissent sur le maillage', 'Les coins partagés sont dupliqués', 'La lumière forme des ruptures entre les faces'],
    },
    vaguePrompt: {
      en: 'Build a procedural plane.',
      fr: 'Construis un plan procédural.',
    },
    promptTemplate: {
      en: 'Build an indexed BufferGeometry grid with 64 × 64 quads, a position and UV attribute, and two triangles per quad. Compute the vertex normals after setting the index.',
      fr: 'Crée une BufferGeometry indexée avec 64 × 64 quadrilatères, des attributs de position et d’UV et deux triangles par quad. Calcule les normales après avoir défini les indices.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Build a procedural plane.', fr: 'Construis un plan procédural.' },
      precise: { en: 'Build an indexed BufferGeometry grid with 64 × 64 quads, a position and UV attribute, and two triangles per quad. Compute the vertex normals after setting the index.', fr: 'Crée une BufferGeometry indexée avec 64 × 64 quadrilatères, des attributs de position et d’UV et deux triangles par quad. Calcule les normales après avoir défini les indices.' },
      outcome: { en: 'The grid shares corners and maps its texture consistently.', fr: 'La grille partage ses sommets et affiche la texture sans rupture.' },
    },
  },
  {
    id: 'orbit-controls-damping',
    domain: '3d-lighting',
    subCategory: { en: 'Three.js', fr: 'Three.js' },
    term: 'OrbitControls Damping',
    localTerm: { fr: 'Amortissement de la caméra orbitale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An OrbitControls option that lets camera motion settle progressively after input.',
      fr: 'Option d’OrbitControls qui amortit progressivement le mouvement de caméra après une interaction.',
    },
    whyItMatters: {
      en: 'The object viewer feels smoother when a drag ends or direction changes.',
      fr: 'La visionneuse réagit avec plus de douceur à la fin d’un glissement ou lors d’un changement de direction.',
    },
    symptoms: {
      en: ['The orbit stops abruptly', 'Touch dragging feels stiff', 'Damping is enabled but motion does not settle', 'The camera overshoots small turns'],
      fr: ['L’orbite s’arrête brutalement', 'Le glissement tactile paraît raide', 'L’amortissement est activé mais ne se prolonge pas', 'La caméra dépasse les petits virages'],
    },
    vaguePrompt: {
      en: 'Make orbiting the object feel smoother.',
      fr: 'Adoucis la rotation autour de l’objet.',
    },
    promptTemplate: {
      en: 'Enable damping on OrbitControls, start with dampingFactor 0.08 and call controls.update() each frame before rendering. Keep the target at the object center.',
      fr: 'Active l’amortissement d’OrbitControls, commence avec dampingFactor à 0,08 et appelle controls.update() à chaque image avant le rendu. Garde la cible au centre de l’objet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make orbiting the object feel smoother.', fr: 'Adoucis la rotation autour de l’objet.' },
      precise: { en: 'Enable damping on OrbitControls, start with dampingFactor 0.08 and call controls.update() each frame before rendering. Keep the target at the object center.', fr: 'Active l’amortissement d’OrbitControls, commence avec dampingFactor à 0,08 et appelle controls.update() à chaque image avant le rendu. Garde la cible au centre de l’objet.' },
      outcome: { en: 'The orbit decelerates after release with the subject still centered.', fr: 'L’orbite ralentit après le relâchement et le sujet reste centré.' },
    },
  },
  {
    id: 'environment-intensity',
    domain: '3d-lighting',
    subCategory: { en: 'Three.js', fr: 'Three.js' },
    term: 'Environment Intensity',
    localTerm: { fr: 'Intensité de l’éclairage d’environnement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The scale of illumination contributed by the environment map.',
      fr: 'Facteur d’échelle de l’éclairage fourni par la carte d’environnement.',
    },
    whyItMatters: {
      en: 'One control can tame overpowering reflections while preserving the visible backdrop and direct lights.',
      fr: 'Un seul réglage permet de calmer des reflets dominants tout en conservant le fond visible et les lumières directes.',
    },
    symptoms: {
      en: ['HDR reflections overpower the key', 'The background is fine but the object is too bright', 'Metal highlights clip', 'Indirect fill obscures material contrast'],
      fr: ['Les reflets HDR dominent la source principale', 'Le fond convient mais l’objet est trop clair', 'Les hautes lumières du métal saturent', 'L’éclairage indirect atténue le contraste du matériau'],
    },
    vaguePrompt: {
      en: 'Make the studio HDR less intense.',
      fr: 'Atténue le HDR du studio.',
    },
    promptTemplate: {
      en: 'For materials using the scene environment, compare scene.environmentIntensity at 1.0 and 0.55 while holding background intensity, exposure and key light fixed.',
      fr: 'Pour les matériaux éclairés par l’environnement de la scène, compare scene.environmentIntensity à 1,0 et 0,55 en gardant le fond, l’exposition et la source principale fixes.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#33343c', '#777e8a', '#a7adbb', '#d7dce5', '#ffffff'],
      bgBefore: '#a7adbb',
      fgBefore: '#d7dce5',
      bgAfter: '#33343c',
      fgAfter: '#ffffff',
      sample: { en: 'Environment Intensity', fr: 'Intensité de l’éclairage d’environnement' },
    },
  },
  {
    id: 'pmrem-prefiltered-envmap',
    domain: '3d-lighting',
    subCategory: { en: 'Three.js', fr: 'Three.js' },
    term: 'PMREM Prefiltered Environment Map',
    localTerm: { fr: 'Carte d’environnement préfiltrée PMREM' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An environment representation filtered at several roughness levels for image-based lighting.',
      fr: 'Représentation de l’environnement préfiltrée à plusieurs niveaux de rugosité pour éclairer à partir d’une image.',
    },
    whyItMatters: {
      en: 'Polished surfaces retain defined reflections while rough surfaces receive broader, smoother highlights.',
      fr: 'Les surfaces polies conservent des reflets nets et les surfaces rugueuses reçoivent des reflets plus diffus.',
    },
    symptoms: {
      en: ['Rough metal reflects sharp windows', 'A shiny sphere looks too blurry', 'HDR reflections sparkle during motion', 'Different roughness values look identical'],
      fr: ['Le métal rugueux reflète des fenêtres nettes', 'Une sphère brillante paraît trop floue', 'Les reflets HDR scintillent en mouvement', 'Plusieurs valeurs de rugosité produisent le même aspect'],
    },
    vaguePrompt: {
      en: 'Make the environment reflections match the material.',
      fr: 'Adapte les reflets d’environnement au matériau.',
    },
    promptTemplate: {
      en: 'Use a PMREM-filtered studio HDR for lighting. Render the same metal sphere at roughness 0.1, 0.4 and 0.8 with identical camera and lighting.',
      fr: 'Utilise un HDR de studio filtré par PMREM pour l’éclairage. Affiche la même sphère métallique avec une rugosité de 0,1, 0,4 puis 0,8, sans changer la caméra ni les lumières.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the environment reflections match the material.', fr: 'Adapte les reflets d’environnement au matériau.' },
      precise: { en: 'Use a PMREM-filtered studio HDR for lighting. Render the same metal sphere at roughness 0.1, 0.4 and 0.8 with identical camera and lighting.', fr: 'Utilise un HDR de studio filtré par PMREM pour l’éclairage. Affiche la même sphère métallique avec une rugosité de 0,1, 0,4 puis 0,8, sans changer la caméra ni les lumières.' },
      outcome: { en: 'Reflected softboxes broaden smoothly as roughness rises.', fr: 'Les boîtes à lumière réfléchies s’élargissent progressivement avec la rugosité.' },
    },
  },
  {
    id: 'shadow-bias-acne',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Shadow Bias / Shadow Acne',
    localTerm: { fr: 'Biais d’ombre et artefacts d’auto-ombrage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A depth or normal offset that compensates for precision errors in shadow map comparisons.',
      fr: 'Décalage en profondeur ou le long des normales qui compense les erreurs de précision d’une carte d’ombres.',
    },
    whyItMatters: {
      en: 'A small offset removes false self-shadowing while preserving contact at the feet of objects.',
      fr: 'Un faible décalage évite les fausses ombres sur les surfaces tout en préservant le contact au pied des objets.',
    },
    symptoms: {
      en: ['Striped shadows on lit faces', 'Speckling changes with light angle', 'Shadows detach from feet', 'Sloping surfaces show acne'],
      fr: ['Des stries couvrent les faces éclairées', 'Les points noirs changent avec l’angle de la source', 'Les ombres se décollent des pieds', 'Les surfaces inclinées présentent des artefacts'],
    },
    vaguePrompt: {
      en: 'Fix the speckled shadows.',
      fr: 'Supprime les points noirs dans les ombres.',
    },
    promptTemplate: {
      en: 'Tighten the light’s shadow camera bounds around the scene. Test zero bias and small depth or normal offsets on a shallow ramp, choosing the smallest setting that clears speckles and keeps foot shadows attached.',
      fr: 'Resserre le volume de la caméra d’ombre autour de la scène. Teste un biais nul puis de faibles décalages sur une rampe et retiens celui qui efface les points tout en gardant les ombres au sol.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Fix the speckled shadows.', fr: 'Supprime les points noirs dans les ombres.' },
      precise: { en: 'Tighten the light’s shadow camera bounds around the scene. Test zero bias and small depth or normal offsets on a shallow ramp, choosing the smallest setting that clears speckles and keeps foot shadows attached.', fr: 'Resserre le volume de la caméra d’ombre autour de la scène. Teste un biais nul puis de faibles décalages sur une rampe et retiens celui qui efface les points tout en gardant les ombres au sol.' },
      outcome: { en: 'The ramp loses striped artifacts and contact shadows stay aligned.', fr: 'Les stries disparaissent sur la rampe et les ombres restent jointives.' },
    },
  },
  {
    id: 'cascaded-shadow-maps-csm',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Cascaded Shadow Maps (CSM)',
    localTerm: { fr: 'Cartes d’ombres en cascades' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Directional shadows rendered into separate maps for successive camera-depth ranges.',
      fr: 'Ombres directionnelles calculées dans plusieurs cartes couvrant des plages successives de profondeur de caméra.',
    },
    whyItMatters: {
      en: 'Each map serves a smaller part of the view, preserving near-camera detail across a wider outdoor scene.',
      fr: 'Chaque carte couvre une portion plus réduite de la vue, ce qui préserve les détails proches dans une vaste scène extérieure.',
    },
    symptoms: {
      en: ['Nearby shadows are blocky', 'A single shadow map covers the whole valley', 'Shadow sharpness jumps at distance bands', 'Shadows shimmer while walking'],
      fr: ['Les ombres proches sont crénelées', 'Une seule carte d’ombres couvre toute la vallée', 'La netteté change brusquement avec la distance', 'Les ombres scintillent pendant la marche'],
    },
    vaguePrompt: {
      en: 'Sharpen the shadows in this outdoor level.',
      fr: 'Affûte les ombres de ce niveau extérieur.',
    },
    promptTemplate: {
      en: 'Split a 120 m shadow range into four cascades for the sun. Allocate the tightest map near the camera, blend split boundaries and verify a slow walk through all ranges.',
      fr: 'Divise la portée d’ombre du soleil de 120 m en quatre cascades. Affecte la carte la plus resserrée au premier plan, fonds les transitions et vérifie-les pendant une marche lente.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Sharpen the shadows in this outdoor level.', fr: 'Affûte les ombres de ce niveau extérieur.' },
      precise: { en: 'Split a 120 m shadow range into four cascades for the sun. Allocate the tightest map near the camera, blend split boundaries and verify a slow walk through all ranges.', fr: 'Divise la portée d’ombre du soleil de 120 m en quatre cascades. Affecte la carte la plus resserrée au premier plan, fonds les transitions et vérifie-les pendant une marche lente.' },
      outcome: { en: 'Near shadows retain detail and transitions are less visible.', fr: 'Les ombres proches restent détaillées et les transitions se voient moins.' },
    },
  },
  {
    id: 'contact-shadows',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Contact Shadows',
    localTerm: { fr: 'Ombres de contact' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Short-range shadows near touching or closely spaced surfaces.',
      fr: 'Ombres de courte portée autour des surfaces en contact ou très rapprochées.',
    },
    whyItMatters: {
      en: 'Local grounding shows where objects meet even when the main shadow map misses small features.',
      fr: 'Les ombres locales montrent où les objets se touchent, même si les petites formes échappent à la carte d’ombres principale.',
    },
    symptoms: {
      en: ['Chairs appear to float', 'Shoes float above the floor', 'Small creases lose grounding', 'Object bases need a soft dark footprint'],
      fr: ['Les chaises semblent flotter', 'Les chaussures paraissent suspendues', 'Les petits replis manquent d’ombre', 'Le pied du produit manque d’une ombre douce'],
    },
    vaguePrompt: {
      en: 'Make the product sit on the table.',
      fr: 'Ancre le produit sur la table.',
    },
    promptTemplate: {
      en: 'Add a soft contact shadow beneath the product, fading within 8 cm of its footprint. Keep the directional cast shadow visible beyond this range.',
      fr: 'Ajoute une ombre de contact douce au pied du produit, estompée sur 8 cm au-delà de son empreinte. Garde l’ombre portée directionnelle au-delà.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1e1b19', '#49423e', '#786e69', '#b7aca4', '#e6ddd6'],
      bgBefore: '#786e69',
      fgBefore: '#b7aca4',
      bgAfter: '#1e1b19',
      fgAfter: '#e6ddd6',
      sample: { en: 'Contact Shadows', fr: 'Ombres de contact' },
    },
  },
  {
    id: 'baked-ambient-occlusion',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Baked Ambient Occlusion',
    localTerm: { fr: 'Occlusion ambiante précalculée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A texture that stores local ambient light blockage computed offline for a static mesh.',
      fr: 'Texture qui stocke l’occlusion de la lumière ambiante, calculée hors ligne pour un maillage statique.',
    },
    whyItMatters: {
      en: 'Fine crevices retain depth at runtime, even when they are too small for a screen-space effect.',
      fr: 'Les fines cavités gardent leur relief au rendu, même si elles sont trop petites pour un effet en espace écran.',
    },
    symptoms: {
      en: ['Panel seams disappear under soft light', 'Static crevices look uniformly bright', 'AO shimmers when the camera moves', 'Small cavities need stable shading on mobile'],
      fr: ['Les joints disparaissent sous une lumière douce', 'Les cavités statiques paraissent uniformément claires', 'L’occlusion scintille quand la caméra bouge', 'Les petites cavités demandent un ombrage stable sur mobile'],
    },
    vaguePrompt: {
      en: 'Add depth to the static panel seams.',
      fr: 'Donne du relief aux joints des panneaux fixes.',
    },
    promptTemplate: {
      en: 'Bake ambient occlusion for the cabinet using a 5 cm ray distance and a 1024 px texture. Apply it only to indirect lighting where the renderer permits.',
      fr: 'Précalcule l’occlusion ambiante de l’armoire avec une portée de rayon de 5 cm et une texture de 1 024 px. Applique-la à l’éclairage indirect si le moteur le permet.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#302d29', '#55514a', '#827b71', '#b7afa2', '#e3ddd3'],
      bgBefore: '#827b71',
      fgBefore: '#b7afa2',
      bgAfter: '#302d29',
      fgAfter: '#e3ddd3',
      sample: { en: 'Baked Ambient Occlusion', fr: 'Occlusion ambiante précalculée' },
    },
  },
  {
    id: 'real-time-gi-ddgi',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Real-Time GI / DDGI',
    localTerm: { fr: 'Éclairage indirect dynamique par sondes' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Dynamic diffuse global illumination (DDGI) updates sampled indirect light in a volume of probes.',
      fr: 'L’illumination globale diffuse dynamique (DDGI) actualise l’éclairage indirect échantillonné dans un volume de sondes.',
    },
    whyItMatters: {
      en: 'A moving light can change diffuse bounce and color spill during play.',
      fr: 'Une lumière mobile peut modifier les rebonds diffus et les dominantes colorées en cours de jeu.',
    },
    symptoms: {
      en: ['Light changes leave baked bounce behind', 'A red wall never tints adjacent surfaces', 'Indirect light leaks through thin walls', 'Updates to indirect light lag behind fixtures'],
      fr: ['Les rebonds précalculés persistent après un changement de lumière', 'Un mur rouge ne teinte pas les surfaces voisines', 'La lumière indirecte traverse les cloisons fines', 'Les rebonds mettent du temps à suivre la source'],
    },
    vaguePrompt: {
      en: 'Update room bounce light as the lamp moves.',
      fr: 'Actualise les rebonds dans la pièce quand la lampe se déplace.',
    },
    promptTemplate: {
      en: 'Test a DDGI probe grid spaced 0.75 m apart in a two-room scene. Move a white lamp across a red wall and inspect diffuse bounce, update lag and leaks through the partition.',
      fr: 'Teste une grille de sondes DDGI espacées de 0,75 m dans deux pièces. Déplace une lampe blanche près d’un mur rouge et contrôle le rebond diffus, le retard et les fuites à travers la cloison.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#292023', '#75413d', '#ae6658', '#dca390', '#f4e3d8'],
      bgBefore: '#ae6658',
      fgBefore: '#dca390',
      bgAfter: '#292023',
      fgAfter: '#f4e3d8',
      sample: { en: 'Real-Time GI / DDGI', fr: 'Éclairage indirect dynamique par sondes' },
    },
  },
  {
    id: 'path-traced-reference',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Path-Traced Reference',
    localTerm: { fr: 'Rendu de référence par tracé de chemins' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A converged path-traced render used as a comparison target for another renderer or setting.',
      fr: 'Rendu par tracé de chemins dont le bruit a suffisamment convergé pour servir de référence à un autre moteur ou réglage.',
    },
    whyItMatters: {
      en: 'A controlled comparison reveals differences in shadow softness, indirect light and material response.',
      fr: 'Une comparaison à réglages constants révèle les écarts de douceur des ombres, d’éclairage indirect et de réponse des matériaux.',
    },
    symptoms: {
      en: ['The real-time render feels too flat', 'There is no baseline for indirect light', 'Different exposure hides shading errors', 'Noise makes comparisons inconclusive'],
      fr: ['Le rendu temps réel manque de relief', 'L’éclairage indirect manque de référence', 'Une exposition différente masque les défauts', 'Le bruit empêche de comparer les images'],
    },
    vaguePrompt: {
      en: 'Make the real-time render look more accurate.',
      fr: 'Améliore la fidélité du rendu temps réel.',
    },
    promptTemplate: {
      en: 'Lock camera, materials, lights and exposure. Render a path-traced reference at 512 samples per pixel, increase samples until the comparison is stable, then compare fixed crops against the real-time render.',
      fr: 'Fige la caméra, les matériaux, les lumières et l’exposition. Lance la référence à 512 échantillons par pixel, augmente le nombre jusqu’à stabilisation, puis compare les mêmes zones au rendu temps réel.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the real-time render look more accurate.', fr: 'Améliore la fidélité du rendu temps réel.' },
      precise: { en: 'Lock camera, materials, lights and exposure. Render a path-traced reference at 512 samples per pixel, increase samples until the comparison is stable, then compare fixed crops against the real-time render.', fr: 'Fige la caméra, les matériaux, les lumières et l’exposition. Lance la référence à 512 échantillons par pixel, augmente le nombre jusqu’à stabilisation, puis compare les mêmes zones au rendu temps réel.' },
      outcome: { en: 'Differences in bounce and penumbra can be inspected side by side.', fr: 'Les écarts de rebond et de pénombre deviennent comparables côte à côte.' },
    },
  },
  {
    id: 'caustics-projection',
    domain: '3d-lighting',
    subCategory: { en: 'Shadows and indirect light', fr: 'Ombres et éclairage indirect' },
    term: 'Caustics Projection',
    localTerm: { fr: 'Projection d’un motif caustique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A projected or computed pattern that depicts light concentrated by refraction or reflection.',
      fr: 'Motif projeté ou calculé qui représente la lumière concentrée par réfraction ou réflexion.',
    },
    whyItMatters: {
      en: 'An animated projection can suggest moving water on a pool floor at low rendering cost.',
      fr: 'Une projection animée peut évoquer l’eau en mouvement au fond d’une piscine avec un faible coût de rendu.',
    },
    symptoms: {
      en: ['Pool floor light stays flat', 'Refracted ripples are missing', 'Bright ripples slide along the walls', 'A caustic texture looks like static wallpaper'],
      fr: ['La lumière au fond du bassin reste uniforme', 'Les rides réfractées manquent', 'Les rides lumineuses glissent mal le long des parois', 'La texture de caustiques paraît figée'],
    },
    vaguePrompt: {
      en: 'Add watery light under the pool.',
      fr: 'Ajoute des reflets d’eau au fond du bassin.',
    },
    promptTemplate: {
      en: 'Project two drifting grayscale caustic patterns downward from the water plane. Mask them to submerged receivers and decrease intensity with depth over 3 m.',
      fr: 'Projette vers le bas deux motifs caustiques animés en niveaux de gris depuis la surface de l’eau. Limite-les aux surfaces immergées et réduis leur intensité sur 3 m de profondeur.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#092537', '#145776', '#2c879c', '#79cfda', '#dbffff'],
      bgBefore: '#2c879c',
      fgBefore: '#79cfda',
      bgAfter: '#092537',
      fgAfter: '#dbffff',
      sample: { en: 'Caustics Projection', fr: 'Projection d’un motif caustique' },
    },
  },
  {
    id: 'volumetric-clouds-raymarch',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Volumetric Clouds / Raymarching',
    localTerm: { fr: 'Nuages volumétriques par marche de rayon' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Clouds modeled as a 3D density field sampled in steps along view rays.',
      fr: 'Nuages modélisés par un champ de densité 3D échantillonné par pas le long des rayons de vue.',
    },
    whyItMatters: {
      en: 'A true density field supports internal shading and convincing parallax around the cloud bank.',
      fr: 'Un champ de densité permet un éclairage interne et une parallaxe crédible autour de la masse nuageuse.',
    },
    symptoms: {
      en: ['Clouds look like paper cutouts', 'The camera moves through a flat sheet', 'Shadowed cloud cores lack depth', 'The sky flickers as steps become visible'],
      fr: ['Les nuages ressemblent à des découpes de papier', 'La caméra traverse une nappe plate', 'Les cœurs ombrés des nuages manquent de profondeur', 'Les pas d’échantillonnage font scintiller le ciel'],
    },
    vaguePrompt: {
      en: 'Give the clouds more volume.',
      fr: 'Donne plus de volume aux nuages.',
    },
    promptTemplate: {
      en: 'Raymarch a 3D noise density slab with up to 64 camera steps and early exit at high opacity. Add a short sunward light march and inspect the cloud edge in a sideways flyby.',
      fr: 'Échantillonne une couche de densité 3D bruitée en 64 pas maximum et arrête le rayon lorsque l’opacité est élevée. Ajoute quelques pas vers le soleil et vérifie le contour en déplacement latéral.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the clouds more volume.', fr: 'Donne plus de volume aux nuages.' },
      precise: { en: 'Raymarch a 3D noise density slab with up to 64 camera steps and early exit at high opacity. Add a short sunward light march and inspect the cloud edge in a sideways flyby.', fr: 'Échantillonne une couche de densité 3D bruitée en 64 pas maximum et arrête le rayon lorsque l’opacité est élevée. Ajoute quelques pas vers le soleil et vérifie le contour en déplacement latéral.' },
      outcome: { en: 'Cloud edges gain parallax and darker interiors shift with the sun.', fr: 'Les contours gagnent en parallaxe et les zones denses s’assombrissent selon le soleil.' },
    },
  },
  {
    id: 'height-fog-vs-distance-fog',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Height Fog vs Distance Fog',
    localTerm: { fr: 'Brouillard d’altitude et de distance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Height fog varies density with elevation. Distance fog varies the accumulated effect with camera depth under a simpler density model.',
      fr: 'Le brouillard d’altitude fait varier la densité selon la hauteur. Le brouillard de distance règle l’effet cumulé selon la profondeur depuis la caméra.',
    },
    whyItMatters: {
      en: 'An altitude profile can bury a valley while keeping mountaintops clear at similar distances.',
      fr: 'Un profil de densité par altitude peut voiler une vallée tout en dégageant les sommets à distance comparable.',
    },
    symptoms: {
      en: ['The valley and summits are equally hazy', 'Mist moves with the camera', 'Fog covers the upper floors', 'Ground fog lacks a defined ceiling'],
      fr: ['La vallée et les sommets sont voilés pareil', 'La brume suit la caméra', 'Les étages supérieurs sont noyés dans le brouillard', 'La nappe de brume ne s’estompe pas en hauteur'],
    },
    vaguePrompt: {
      en: 'Keep the morning mist in the valley.',
      fr: 'Garde la brume matinale dans la vallée.',
    },
    promptTemplate: {
      en: 'Anchor a height fog layer to the valley floor, with half the ground density at 12 m above it. Let the effect build along the ray through the layer and keep the ridge readable.',
      fr: 'Ancre le brouillard au fond de la vallée et divise sa densité par deux à 12 m au-dessus. Accumule l’effet le long du rayon dans la nappe et garde la crête lisible.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#353e47', '#596a75', '#84959f', '#b5c5ce', '#e4eef0'],
      bgBefore: '#84959f',
      fgBefore: '#b5c5ce',
      bgAfter: '#353e47',
      fgAfter: '#e4eef0',
      sample: { en: 'Height Fog vs Distance Fog', fr: 'Brouillard d’altitude et de distance' },
    },
  },
  {
    id: 'exponential-fog',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Exponential Fog',
    localTerm: { fr: 'Brouillard exponentiel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Distance fog in which transmitted light decays exponentially with optical depth.',
      fr: 'Brouillard de distance dans lequel la lumière transmise décroît exponentiellement avec l’épaisseur optique.',
    },
    whyItMatters: {
      en: 'A density parameter gives a smooth fade from readable foreground objects to a hazy horizon.',
      fr: 'Un paramètre de densité crée une transition progressive entre le premier plan lisible et l’horizon brumeux.',
    },
    symptoms: {
      en: ['The fog cuts off at a hard line', 'Near and far objects fade equally', 'The horizon is too clean in smoke', 'Moving forward reveals obvious fog bands'],
      fr: ['Le brouillard s’arrête sur une ligne nette', 'Les objets proches et lointains se voilent autant', 'L’horizon est trop net dans la fumée', 'Des bandes apparaissent quand la caméra avance'],
    },
    vaguePrompt: {
      en: 'Fade the corridor into haze.',
      fr: 'Fonds le couloir dans la brume.',
    },
    promptTemplate: {
      en: 'Use exponential transmittance in the corridor with constant extinction of 0.02 per meter. Check that the first 5 m stay readable and compare wall visibility at 25 m and 75 m.',
      fr: 'Utilise une transmission exponentielle dans le couloir, avec une extinction constante de 0,02 par mètre. Vérifie la lisibilité des 5 premiers mètres et compare les murs à 25 m et à 75 m.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#3d4748', '#5e6f70', '#829492', '#a4b4af', '#c2cec6'],
      bgBefore: '#829492',
      fgBefore: '#a4b4af',
      bgAfter: '#3d4748',
      fgAfter: '#c2cec6',
      sample: { en: 'Exponential Fog', fr: 'Brouillard exponentiel' },
    },
  },
  {
    id: 'sky-shader-rayleigh-mie',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Sky Shader (Rayleigh / Mie)',
    localTerm: { fr: 'Shader de ciel à diffusion Rayleigh et Mie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A procedural sky model that approximates scattering by air molecules and larger atmospheric particles.',
      fr: 'Modèle procédural de ciel qui approxime la diffusion par les molécules d’air et les particules atmosphériques plus grosses.',
    },
    whyItMatters: {
      en: 'The horizon, sun halo and zenith respond coherently as the sun moves.',
      fr: 'L’horizon, le halo solaire et le zénith évoluent de manière cohérente au fil du déplacement du soleil.',
    },
    symptoms: {
      en: ['The horizon is too saturated', 'Sunsets keep a midday blue wash', 'The sun has no atmospheric halo', 'Sky colors do not respond to sun angle'],
      fr: ['L’horizon est trop saturé', 'Le coucher de soleil garde le bleu de midi', 'Le soleil n’a pas de halo atmosphérique', 'Les couleurs du ciel ignorent l’angle du soleil'],
    },
    vaguePrompt: {
      en: 'Make the sky respond to time of day.',
      fr: 'Fais varier le ciel selon l’heure.',
    },
    promptTemplate: {
      en: 'Use a procedural Rayleigh/Mie sky with sun elevations of 50°, 10° and 2°. Keep exposure fixed and tune aerosol scattering for a visible but controlled solar halo.',
      fr: 'Utilise un ciel procédural Rayleigh/Mie avec des hauteurs solaires de 50°, 10° et 2°. Garde l’exposition fixe et règle la diffusion des aérosols pour obtenir un halo solaire mesuré.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1a446e', '#4683bb', '#82add0', '#e7ae7b', '#ffd9a1'],
      bgBefore: '#82add0',
      fgBefore: '#e7ae7b',
      bgAfter: '#1a446e',
      fgAfter: '#ffd9a1',
      sample: { en: 'Sky Shader (Rayleigh / Mie)', fr: 'Shader de ciel à diffusion Rayleigh et Mie' },
    },
  },
  {
    id: 'fresnel-rim-shader',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Fresnel Rim Shader',
    localTerm: { fr: 'Shader de liseré Fresnel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An angle-dependent shader mask that strengthens an edge tint at grazing view angles.',
      fr: 'Masque de shader qui renforce une teinte de contour lorsque la surface est vue sous un angle rasant.',
    },
    whyItMatters: {
      en: 'A character shield gains a view-dependent contour that follows its rounded shape as the camera moves.',
      fr: 'Le bouclier d’un personnage gagne un liseré qui suit sa courbure lorsque la caméra se déplace.',
    },
    symptoms: {
      en: ['A shield looks uniformly tinted', 'The rim stays painted in place', 'Edge emission covers the face', 'A spherical force field lacks a contour'],
      fr: ['Le bouclier paraît teinté uniformément', 'Le liseré reste peint au même endroit', 'L’émission du contour envahit la face', 'Le champ de force sphérique manque de contour'],
    },
    vaguePrompt: {
      en: 'Give the shield a glowing edge.',
      fr: 'Donne au bouclier un bord lumineux.',
    },
    promptTemplate: {
      en: 'Use a clamped 1 minus the normal-to-view dot product, raised to the third power, as a cyan emission mask on the shield. Orbit 180° to verify that the rim follows the grazing angles.',
      fr: 'Utilise un moins le produit scalaire de la normale et de la direction de vue, borné puis élevé au cube, comme masque d’émission cyan. Fais tourner la caméra de 180° pour vérifier que le liseré suit les angles rasants.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the shield a glowing edge.', fr: 'Donne au bouclier un bord lumineux.' },
      precise: { en: 'Use a clamped 1 minus the normal-to-view dot product, raised to the third power, as a cyan emission mask on the shield. Orbit 180° to verify that the rim follows the grazing angles.', fr: 'Utilise un moins le produit scalaire de la normale et de la direction de vue, borné puis élevé au cube, comme masque d’émission cyan. Fais tourner la caméra de 180° pour vérifier que le liseré suit les angles rasants.' },
      outcome: { en: 'The shield center stays readable while the cyan rim tracks the view.', fr: 'Le centre du bouclier reste lisible et le liseré cyan suit la vue.' },
    },
  },
  {
    id: 'matcap-shading',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Matcap Shading',
    localTerm: { fr: 'Ombrage MatCap' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Shading that reads a captured material appearance from a texture using view-space normals.',
      fr: 'Ombrage qui lit l’aspect d’un matériau capturé dans une texture à partir des normales en espace caméra.',
    },
    whyItMatters: {
      en: 'One texture can produce a readable sculpting preview without constructing a studio light rig.',
      fr: 'Une seule texture suffit à produire un aperçu de sculpture lisible sans installer un éclairage de studio.',
    },
    symptoms: {
      en: ['A sculpt preview needs quick readable highlights', 'Thumbnails vary with scene lights', 'An object needs a clay inspection material', 'Baked highlights should follow the camera basis'],
      fr: ['Une sculpture demande des reflets lisibles rapidement', 'Les miniatures varient avec les lumières de scène', 'L’inspection du modèle demande un rendu argile', 'Les reflets précalculés doivent suivre le repère caméra'],
    },
    vaguePrompt: {
      en: 'Give the sculpt a clay preview.',
      fr: 'Donne un aperçu argile à la sculpture.',
    },
    promptTemplate: {
      en: 'Apply a neutral clay MatCap based on view-space normals. Verify the nose and cheek highlights from front and three-quarter views under the same texture.',
      fr: 'Applique un MatCap argile neutre piloté par les normales en espace caméra. Vérifie les reflets du nez et des joues de face et de trois quarts avec la même texture.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the sculpt a clay preview.', fr: 'Donne un aperçu argile à la sculpture.' },
      precise: { en: 'Apply a neutral clay MatCap based on view-space normals. Verify the nose and cheek highlights from front and three-quarter views under the same texture.', fr: 'Applique un MatCap argile neutre piloté par les normales en espace caméra. Vérifie les reflets du nez et des joues de face et de trois quarts avec la même texture.' },
      outcome: { en: 'Relief remains readable throughout the turntable preview.', fr: 'Le relief reste lisible tout au long de la rotation.' },
    },
  },
  {
    id: 'halftone-dither-shader',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Halftone / Dither Shader',
    localTerm: { fr: 'Trame de demi-teinte et tramage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A halftone uses varying dot coverage, while dithering distributes samples between levels to suggest intermediate tones.',
      fr: 'La demi-teinte fait varier la surface des points, tandis que le tramage répartit les pixels entre plusieurs niveaux pour suggérer des tons intermédiaires.',
    },
    whyItMatters: {
      en: 'A limited palette can preserve shading or evoke print texture with a deliberately controlled pattern.',
      fr: 'Une palette réduite peut préserver l’ombrage ou évoquer l’impression grâce à un motif maîtrisé.',
    },
    symptoms: {
      en: ['Color ramps show bands', 'Comic rendering lacks dot texture', 'Print dots crawl during a pan', 'Posterized shadows lose detail'],
      fr: ['Les dégradés forment des bandes', 'Il manque des points de trame au rendu BD', 'Les points se déplacent lors d’un panoramique', 'Les ombres postérisées perdent du détail'],
    },
    vaguePrompt: {
      en: 'Give this shot a printed look.',
      fr: 'Donne à ce plan un aspect imprimé.',
    },
    promptTemplate: {
      en: 'On a grayscale test ramp, compare a 6 px halftone cell with a 4 × 4 ordered dither at four output tones. Keep both patterns stable in screen pixels and inspect a slow pan.',
      fr: 'Sur un dégradé gris, compare une trame de demi-teinte de 6 px à un tramage ordonné 4 × 4 sur quatre tons. Stabilise les motifs en pixels écran et inspecte un panoramique lent.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give this shot a printed look.', fr: 'Donne à ce plan un aspect imprimé.' },
      precise: { en: 'On a grayscale test ramp, compare a 6 px halftone cell with a 4 × 4 ordered dither at four output tones. Keep both patterns stable in screen pixels and inspect a slow pan.', fr: 'Sur un dégradé gris, compare une trame de demi-teinte de 6 px à un tramage ordonné 4 × 4 sur quatre tons. Stabilise les motifs en pixels écran et inspecte un panoramique lent.' },
      outcome: { en: 'The ramp shows stable visible dots or fine distributed tones depending on the mode.', fr: 'Le dégradé montre des points stables ou des tons finement répartis selon le mode.' },
    },
  },
  {
    id: 'outline-inverted-hull',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Outline / Inverted Hull',
    localTerm: { fr: 'Contour par coque inversée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A silhouette effect drawn with an expanded copy of a mesh whose front faces are culled.',
      fr: 'Effet de silhouette rendu avec une copie élargie du maillage dont les faces avant sont éliminées.',
    },
    whyItMatters: {
      en: 'The original surface hides most of the expanded shell, leaving a controllable outer line.',
      fr: 'La surface d’origine masque la majeure partie de la coque élargie et laisse un trait extérieur réglable.',
    },
    symptoms: {
      en: ['Cartoon characters blend into the background', 'The outline draws over the face', 'Hard mesh corners split the line', 'Line weight changes too much with zoom'],
      fr: ['Les personnages se fondent dans le décor', 'Le trait recouvre le visage', 'Les angles du maillage coupent le trait', 'L’épaisseur varie trop avec le zoom'],
    },
    vaguePrompt: {
      en: 'Draw clean anime outlines on the model.',
      fr: 'Dessine un contour net autour du modèle.',
    },
    promptTemplate: {
      en: 'Render a black shell expanded outward by 3 mm along smoothed outline normals. Cull its front faces, retain depth testing and inspect the silhouette at three camera distances.',
      fr: 'Rends une coque noire gonflée de 3 mm le long de normales de contour lissées. Élimine ses faces avant, conserve le test de profondeur et vérifie la silhouette à trois distances.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Draw clean anime outlines on the model.', fr: 'Dessine un contour net autour du modèle.' },
      precise: { en: 'Render a black shell expanded outward by 3 mm along smoothed outline normals. Cull its front faces, retain depth testing and inspect the silhouette at three camera distances.', fr: 'Rends une coque noire gonflée de 3 mm le long de normales de contour lissées. Élimine ses faces avant, conserve le test de profondeur et vérifie la silhouette à trois distances.' },
      outcome: { en: 'A dark line hugs the silhouette and the face remains clear.', fr: 'Un trait sombre épouse la silhouette et le visage reste dégagé.' },
    },
  },
  {
    id: 'dissolve-noise-shader',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Dissolve Noise Shader',
    localTerm: { fr: 'Shader de dissolution par bruit' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shader that removes fragments as a moving threshold crosses a noise field.',
      fr: 'Shader qui élimine les fragments lorsqu’un seuil animé franchit les valeurs d’un champ de bruit.',
    },
    whyItMatters: {
      en: 'A stable noise field gives a breakup pattern that clings to the object during motion.',
      fr: 'Un champ de bruit stable produit une fragmentation qui suit l’objet en mouvement.',
    },
    symptoms: {
      en: ['A disappearing object only fades uniformly', 'The dissolve pattern swims as the object moves', 'Holes pop across the whole mesh at once', 'The burning edge has uneven width'],
      fr: ['L’objet disparaît par un fondu uniforme', 'Le motif glisse quand l’objet bouge', 'Les trous apparaissent partout en même temps', 'L’épaisseur du bord incandescent varie trop'],
    },
    vaguePrompt: {
      en: 'Make this prop dissolve into glowing fragments.',
      fr: 'Fais disparaître cet accessoire en fragments lumineux.',
    },
    promptTemplate: {
      en: 'Sample object-space 3D noise, animate the clip threshold from 0 to 1 over 1.2 s, and add an amber emission band 0.035 noise units wide along the surviving edge.',
      fr: 'Échantillonne un bruit 3D en espace objet, anime le seuil de découpe de 0 à 1 sur 1,2 s et ajoute une bande d’émission ambrée de 0,035 unité de bruit sur le bord restant.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this prop dissolve into glowing fragments.', fr: 'Fais disparaître cet accessoire en fragments lumineux.' },
      precise: { en: 'Sample object-space 3D noise, animate the clip threshold from 0 to 1 over 1.2 s, and add an amber emission band 0.035 noise units wide along the surviving edge.', fr: 'Échantillonne un bruit 3D en espace objet, anime le seuil de découpe de 0 à 1 sur 1,2 s et ajoute une bande d’émission ambrée de 0,035 unité de bruit sur le bord restant.' },
      outcome: { en: 'A glowing boundary advances through stable, irregular holes.', fr: 'Un bord incandescent progresse à travers des ouvertures irrégulières et stables.' },
    },
  },
  {
    id: 'water-ripples-normal-scroll',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Water Ripples / Scrolling Normals',
    localTerm: { fr: 'Rides d’eau par normales défilantes' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Moving normal textures that perturb water highlights without changing surface geometry.',
      fr: 'Textures de normales animées qui perturbent les reflets de l’eau sans modifier la géométrie.',
    },
    whyItMatters: {
      en: 'Combining two flows produces changing wave detail on an inexpensive flat surface.',
      fr: 'Deux défilements combinés font évoluer les petites vagues sur une surface plane peu coûteuse.',
    },
    symptoms: {
      en: ['Water reflections are frozen', 'A single ripple tile repeats visibly', 'The entire lake scrolls in lockstep', 'Small ripples need movement without extra vertices'],
      fr: ['Les reflets de l’eau restent figés', 'Un seul motif de rides se répète visiblement', 'Tout le lac défile au même rythme', 'Les petites rides doivent bouger sans ajouter de sommets'],
    },
    vaguePrompt: {
      en: 'Make the lake surface ripple gently.',
      fr: 'Fais onduler doucement la surface du lac.',
    },
    promptTemplate: {
      en: 'Scroll two tileable normal maps at UV velocities (0.03, 0.01) and (-0.02, 0.015) per second. Blend and renormalize them, then inspect the grazing reflection during a 10 s loop.',
      fr: 'Fais défiler deux textures de normales répétables aux vitesses UV (0,03 ; 0,01) et (-0,02 ; 0,015) par seconde. Combine et renormalise les normales, puis examine le reflet rasant sur 10 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the lake surface ripple gently.', fr: 'Fais onduler doucement la surface du lac.' },
      precise: { en: 'Scroll two tileable normal maps at UV velocities (0.03, 0.01) and (-0.02, 0.015) per second. Blend and renormalize them, then inspect the grazing reflection during a 10 s loop.', fr: 'Fais défiler deux textures de normales répétables aux vitesses UV (0,03 ; 0,01) et (-0,02 ; 0,015) par seconde. Combine et renormalise les normales, puis examine le reflet rasant sur 10 s.' },
      outcome: { en: 'Fine highlights drift in different directions without moving the shoreline.', fr: 'Les petits reflets dérivent dans plusieurs directions et la rive reste fixe.' },
    },
  },
  {
    id: 'parallax-occlusion-mapping-pom',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Parallax Occlusion Mapping (POM)',
    localTerm: { fr: 'Placage de relief avec occlusion' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shader that searches a height map along the view direction to offset texture sampling and simulate recesses.',
      fr: 'Shader qui parcourt une carte de hauteur dans la direction de vue pour décaler l’échantillonnage de la texture et simuler des creux.',
    },
    whyItMatters: {
      en: 'Recessed details gain view-dependent depth on a flat mesh used away from exposed silhouettes.',
      fr: 'Les creux gagnent une profondeur liée au point de vue sur un maillage plat, lorsque ses bords restent hors champ.',
    },
    symptoms: {
      en: ['Brick joints look painted on', 'Tile grooves stay flat at oblique angles', 'A height texture swims on grazing views', 'A relief wall needs detail on a limited mesh budget'],
      fr: ['Les joints des briques semblent peints', 'Les rainures restent plates en vue oblique', 'La texture de hauteur glisse en vue rasante', 'Le mur doit garder son relief avec peu de polygones'],
    },
    vaguePrompt: {
      en: 'Give the brick joints real-looking depth.',
      fr: 'Donne aux joints de briques une profondeur crédible.',
    },
    promptTemplate: {
      en: 'Use POM on the brick wall with an initial relief scale of 0.025 and 12 to 32 view-dependent steps. Inspect a grazing pan and fade the effect before the sample becomes unstable.',
      fr: 'Applique le POM au mur de briques avec une échelle initiale de 0,025 et 12 à 32 pas selon l’angle. Vérifie un panoramique rasant et atténue l’effet avant que l’échantillonnage devienne instable.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the brick joints real-looking depth.', fr: 'Donne aux joints de briques une profondeur crédible.' },
      precise: { en: 'Use POM on the brick wall with an initial relief scale of 0.025 and 12 to 32 view-dependent steps. Inspect a grazing pan and fade the effect before the sample becomes unstable.', fr: 'Applique le POM au mur de briques avec une échelle initiale de 0,025 et 12 à 32 pas selon l’angle. Vérifie un panoramique rasant et atténue l’effet avant que l’échantillonnage devienne instable.' },
      outcome: { en: 'The mortar appears recessed during the pan with the wall edges kept out of shot.', fr: 'Le mortier paraît en retrait pendant le panoramique, les bords du mur restant hors champ.' },
    },
  },
  {
    id: 'detail-normal-map',
    domain: '3d-lighting',
    subCategory: { en: 'Atmosphere and shaders', fr: 'Atmosphère et shaders' },
    term: 'Detail Normal Map',
    localTerm: { fr: 'Carte de normales de détail' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A repeated fine-scale normal texture combined with a material’s main normal map.',
      fr: 'Texture de normales à grain fin, répétée et combinée avec la carte de normales principale d’un matériau.',
    },
    whyItMatters: {
      en: 'Close-ups retain microstructure without raising the resolution of every object-specific map.',
      fr: 'Les gros plans gardent leur microrelief sans augmenter la résolution de chaque texture propre à l’objet.',
    },
    symptoms: {
      en: ['Close-up leather looks smooth', 'Main folds are detailed but pores blur', 'Fine bumps shimmer in the distance', 'Adding detail flattens the original normal map'],
      fr: ['Le cuir paraît lisse en gros plan', 'Les grands plis sont nets mais les pores sont flous', 'Les petites bosses scintillent à distance', 'L’ajout de détail écrase la carte de normales initiale'],
    },
    vaguePrompt: {
      en: 'Add pores to the leather close-up.',
      fr: 'Ajoute des pores au cuir en gros plan.',
    },
    promptTemplate: {
      en: 'Tile a detail normal map 12 times across the leather UVs and combine it with the fold normal map using reoriented normal blending. Fade the detail between 2 m and 5 m.',
      fr: 'Répète la carte de normales de détail 12 fois sur les UV du cuir et combine-la à celle des plis par réorientation des normales. Estompe le détail entre 2 m et 5 m.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add pores to the leather close-up.', fr: 'Ajoute des pores au cuir en gros plan.' },
      precise: { en: 'Tile a detail normal map 12 times across the leather UVs and combine it with the fold normal map using reoriented normal blending. Fade the detail between 2 m and 5 m.', fr: 'Répète la carte de normales de détail 12 fois sur les UV du cuir et combine-la à celle des plis par réorientation des normales. Estompe le détail entre 2 m et 5 m.' },
      outcome: { en: 'Fine pores appear in close shots while the larger folds stay intact.', fr: 'Les pores apparaissent de près et les grands plis gardent leur relief.' },
    },
  },
  {
    id: 'vertex-colors',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'Vertex Colors',
    localTerm: { fr: 'Couleurs par sommet' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Color attributes stored per vertex and interpolated across faces.',
      fr: 'Attributs de couleur stockés par sommet et interpolés sur les faces.',
    },
    whyItMatters: {
      en: 'A mesh can carry tints, blend masks or team colors directly in its geometry.',
      fr: 'Un maillage peut porter des teintes, des masques de mélange ou des couleurs d’équipe dans sa géométrie.',
    },
    symptoms: {
      en: ['Terrain transitions look abrupt', 'An imported mesh loses its painted tint', 'A material needs a textureless gradient', 'Vertex mask detail disappears on sparse triangles'],
      fr: ['Les transitions du terrain sont abruptes', 'Le maillage importé perd sa teinte peinte', 'Le matériau demande un dégradé sans texture', 'Le masque perd ses détails sur les grands triangles'],
    },
    vaguePrompt: {
      en: 'Paint a grass-to-rock fade on the terrain.',
      fr: 'Peins une transition de l’herbe à la roche sur le terrain.',
    },
    promptTemplate: {
      en: 'Store a grass-to-rock blend weight in the red vertex channel, enable it in the terrain shader, and add vertices where a 30 cm transition lacks spatial detail.',
      fr: 'Stocke le poids du mélange herbe-roche dans le canal rouge des sommets, lis-le dans le shader et ajoute des sommets là où la transition de 30 cm manque de détail.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Paint a grass-to-rock fade on the terrain.', fr: 'Peins une transition de l’herbe à la roche sur le terrain.' },
      precise: { en: 'Store a grass-to-rock blend weight in the red vertex channel, enable it in the terrain shader, and add vertices where a 30 cm transition lacks spatial detail.', fr: 'Stocke le poids du mélange herbe-roche dans le canal rouge des sommets, lis-le dans le shader et ajoute des sommets là où la transition de 30 cm manque de détail.' },
      outcome: { en: 'The transition follows painted weights across triangle interiors.', fr: 'La transition suit les poids peints à travers les faces.' },
    },
  },
  {
    id: 'morph-targets-blendshapes',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'Morph Targets / Blendshapes',
    localTerm: { fr: 'Cibles de morphing' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Alternate vertex shapes blended into a base mesh using adjustable weights.',
      fr: 'Formes alternatives des sommets mélangées au maillage de base selon des poids réglables.',
    },
    whyItMatters: {
      en: 'Facial poses and shape changes can be combined continuously at runtime.',
      fr: 'Les poses faciales et les changements de forme se combinent progressivement pendant l’animation.',
    },
    symptoms: {
      en: ['Expressions snap between meshes', 'A smile twists the wrong vertices', 'Blink and smile interfere', 'Breathing needs a small shape change'],
      fr: ['Les expressions sautent d’un maillage à l’autre', 'Le sourire déforme les mauvais sommets', 'Le clignement perturbe le sourire', 'La respiration demande une légère déformation'],
    },
    vaguePrompt: {
      en: 'Give the character a smooth smile and blink.',
      fr: 'Anime un sourire et un clignement fluides.',
    },
    promptTemplate: {
      en: 'Export smile and blink targets with the base mesh’s vertex count and ordering. Animate the blink weight 0 → 1 → 0 over 180 ms while holding smile at 0.6.',
      fr: 'Exporte les cibles sourire et clignement avec le même nombre et le même ordre de sommets que le maillage de base. Anime le clignement de 0 à 1 puis à 0 en 180 ms avec le sourire à 0,6.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the character a smooth smile and blink.', fr: 'Anime un sourire et un clignement fluides.' },
      precise: { en: 'Export smile and blink targets with the base mesh’s vertex count and ordering. Animate the blink weight 0 → 1 → 0 over 180 ms while holding smile at 0.6.', fr: 'Exporte les cibles sourire et clignement avec le même nombre et le même ordre de sommets que le maillage de base. Anime le clignement de 0 à 1 puis à 0 en 180 ms avec le sourire à 0,6.' },
      outcome: { en: 'The eyelids close briefly while the cheeks retain the smile.', fr: 'Les paupières se ferment brièvement tandis que les joues gardent le sourire.' },
    },
  },
  {
    id: 'skeletal-animation-blending',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'Skeletal Animation Blending',
    localTerm: { fr: 'Mélange d’animations de squelette' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Combining bone poses from multiple animation clips according to weights and transitions.',
      fr: 'Combinaison des poses des os issues de plusieurs clips selon des poids et des transitions.',
    },
    whyItMatters: {
      en: 'A character can change gait or add a gesture while keeping movement continuous.',
      fr: 'Un personnage peut changer d’allure ou ajouter un geste en gardant un mouvement continu.',
    },
    symptoms: {
      en: ['The character pops from walk to run', 'Feet slide during a transition', 'An aiming pose stops the legs', 'Movement changes feel abrupt'],
      fr: ['Le personnage saute de la marche à la course', 'Les pieds glissent pendant une transition', 'La pose de visée fige les jambes', 'Les changements de mouvement sont brusques'],
    },
    vaguePrompt: {
      en: 'Smooth the walk-to-run transition.',
      fr: 'Fluidifie le passage de la marche à la course.',
    },
    promptTemplate: {
      en: 'Align the left-foot contact phases in the walk and run clips and crossfade over 250 ms. Match root speed to the weights and inspect both planted feet.',
      fr: 'Aligne les phases de contact du pied gauche dans les clips de marche et de course, puis fonds-les sur 250 ms. Ajuste la vitesse de la racine aux poids et vérifie l’appui des deux pieds.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Smooth the walk-to-run transition.', fr: 'Fluidifie le passage de la marche à la course.' },
      precise: { en: 'Align the left-foot contact phases in the walk and run clips and crossfade over 250 ms. Match root speed to the weights and inspect both planted feet.', fr: 'Aligne les phases de contact du pied gauche dans les clips de marche et de course, puis fonds-les sur 250 ms. Ajuste la vitesse de la racine aux poids et vérifie l’appui des deux pieds.' },
      outcome: { en: 'Gait changes gradually and planted feet slide less.', fr: 'L’allure change progressivement et les pieds d’appui glissent moins.' },
    },
  },
  {
    id: 'spring-bone-physics',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'Spring Bone Physics',
    localTerm: { fr: 'Os secondaires à ressort' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Secondary bone motion driven by damped springs and optional collision constraints.',
      fr: 'Mouvement secondaire des os animé par des ressorts amortis et des contraintes de collision facultatives.',
    },
    whyItMatters: {
      en: 'Hair, straps or tails can lag behind body motion and settle naturally between gestures.',
      fr: 'Les cheveux, sangles ou queues peuvent suivre le corps avec retard puis se stabiliser entre les gestes.',
    },
    symptoms: {
      en: ['Hair clips through shoulders', 'A tail feels welded to the body', 'Tassels wobble indefinitely', 'Fast turns cause erratic motion'],
      fr: ['Les cheveux traversent les épaules', 'La queue semble soudée au corps', 'Les pompons oscillent sans fin', 'Les virages rapides produisent des secousses'],
    },
    vaguePrompt: {
      en: 'Give the ponytail a soft follow-through.',
      fr: 'Ajoute un mouvement de suivi souple à la queue de cheval.',
    },
    promptTemplate: {
      en: 'Simulate a three-bone ponytail chain with a fixed 1/120 s step and head and shoulder colliders. Tune damping so a 90° turn settles within 0.6 s.',
      fr: 'Simule une chaîne de trois os pour la queue de cheval avec un pas fixe de 1/120 s et des volumes de collision pour la tête et les épaules. Ajuste l’amortissement pour stabiliser un virage de 90° en 0,6 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the ponytail a soft follow-through.', fr: 'Ajoute un mouvement de suivi souple à la queue de cheval.' },
      precise: { en: 'Simulate a three-bone ponytail chain with a fixed 1/120 s step and head and shoulder colliders. Tune damping so a 90° turn settles within 0.6 s.', fr: 'Simule une chaîne de trois os pour la queue de cheval avec un pas fixe de 1/120 s et des volumes de collision pour la tête et les épaules. Ajuste l’amortissement pour stabiliser un virage de 90° en 0,6 s.' },
      outcome: { en: 'The ponytail lags during the turn and settles clear of the shoulders.', fr: 'La queue de cheval suit le virage avec retard puis se stabilise hors des épaules.' },
    },
  },
  {
    id: 'cloth-simulation',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'Cloth Simulation',
    localTerm: { fr: 'Simulation de tissu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A solver that updates a textile mesh using forces, stretch and bend constraints, and collisions.',
      fr: 'Solveur qui anime un maillage textile selon des forces, des contraintes d’étirement et de flexion et des collisions.',
    },
    whyItMatters: {
      en: 'A banner or cape can form folds and respond to wind and nearby objects.',
      fr: 'Une bannière ou une cape peut se plisser et réagir au vent et aux objets proches.',
    },
    symptoms: {
      en: ['A cape looks rigid', 'Fabric stretches like rubber', 'The flag detaches from its pole', 'Folds pass through a character'],
      fr: ['La cape paraît rigide', 'Le tissu s’étire comme du caoutchouc', 'Le drapeau se détache du mât', 'Les plis traversent le personnage'],
    },
    vaguePrompt: {
      en: 'Make this banner flap in the wind.',
      fr: 'Fais flotter cette bannière au vent.',
    },
    promptTemplate: {
      en: 'Pin the pole-side vertices of a 24 × 16 cloth grid, solve stretch and bend constraints with four substeps, and add a pole collider plus a steady wind with gentle gusts.',
      fr: 'Fixe au mât les sommets d’une grille textile de 24 × 16, résous l’étirement et la flexion en quatre sous-pas et ajoute un obstacle au mât ainsi qu’un vent régulier avec de légères rafales.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make this banner flap in the wind.', fr: 'Fais flotter cette bannière au vent.' },
      precise: { en: 'Pin the pole-side vertices of a 24 × 16 cloth grid, solve stretch and bend constraints with four substeps, and add a pole collider plus a steady wind with gentle gusts.', fr: 'Fixe au mât les sommets d’une grille textile de 24 × 16, résous l’étirement et la flexion en quatre sous-pas et ajoute un obstacle au mât ainsi qu’un vent régulier avec de légères rafales.' },
      outcome: { en: 'The free edge ripples while the pole edge remains anchored.', fr: 'Le bord libre ondule tandis que le bord côté mât reste fixé.' },
    },
  },
  {
    id: 'gpu-compute-shader',
    domain: '3d-lighting',
    subCategory: { en: 'Geometry and animation', fr: 'Géométrie et animation' },
    term: 'GPU Compute Shader',
    localTerm: { fr: 'Shader de calcul sur GPU' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A shader that runs parallel work items and can write data for later passes.',
      fr: 'Shader qui exécute des calculs en parallèle et peut écrire des données pour des passes ultérieures.',
    },
    whyItMatters: {
      en: 'Large particle or simulation updates can stay on the GPU between frames.',
      fr: 'Les mises à jour d’un grand nombre de particules ou d’une simulation peuvent rester sur le GPU d’une image à l’autre.',
    },
    symptoms: {
      en: ['CPU particle updates dominate frame time', 'GPU data is copied back each frame', 'The mesh deforms from simulation results', 'The last dispatch group writes past the array'],
      fr: ['Les mises à jour CPU des particules prennent trop de temps', 'Les données du GPU sont rapatriées à chaque image', 'Le maillage dépend des résultats de la simulation', 'Le dernier groupe de travail écrit au-delà du tableau'],
    },
    vaguePrompt: {
      en: 'Speed up the particle simulation.',
      fr: 'Accélère la simulation des particules.',
    },
    promptTemplate: {
      en: 'Dispatch one compute invocation per particle for 65,000 particles. Update velocity and position in GPU storage, guard indices above the particle count, and draw from the updated positions.',
      fr: 'Lance une invocation de calcul par particule pour 65 000 particules. Mets à jour la vitesse et la position dans le stockage GPU, protège les accès hors limites et dessine à partir des positions mises à jour.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Speed up the particle simulation.', fr: 'Accélère la simulation des particules.' },
      precise: { en: 'Dispatch one compute invocation per particle for 65,000 particles. Update velocity and position in GPU storage, guard indices above the particle count, and draw from the updated positions.', fr: 'Lance une invocation de calcul par particule pour 65 000 particules. Mets à jour la vitesse et la position dans le stockage GPU, protège les accès hors limites et dessine à partir des positions mises à jour.' },
      outcome: { en: 'The render consumes updated particles without a per-frame CPU readback.', fr: 'Le rendu utilise les particules mises à jour sans rapatriement vers le CPU à chaque image.' },
    },
  },
  {
    id: 'tone-mapping-exposure',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Tone Mapping Exposure',
    localTerm: { fr: 'Exposition avant mappage tonal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A multiplier applied to linear scene values before they are mapped into the display range.',
      fr: 'Multiplicateur appliqué aux valeurs linéaires de la scène avant leur conversion dans la plage de l’écran.',
    },
    whyItMatters: {
      en: 'Adjusting exposure changes where shadows, midtones and highlights fall on the same display curve.',
      fr: 'Le réglage d’exposition déplace les ombres, tons moyens et hautes lumières sur une même courbe d’affichage.',
    },
    symptoms: {
      en: ['Studio highlights overpower the product', 'Daylight images have dark midtones', 'Bracketing is inconsistent across renders', 'Changing light power shifts material balance'],
      fr: ['Les hautes lumières dominent le produit', 'Les tons moyens sont trop sombres en plein jour', 'Les variations d’exposition diffèrent entre rendus', 'Modifier les sources déséquilibre les matériaux'],
    },
    vaguePrompt: {
      en: 'Brighten the product while keeping highlight detail.',
      fr: 'Éclaircis le produit en gardant le détail des hautes lumières.',
    },
    promptTemplate: {
      en: 'Keep lighting and the tone mapper fixed. Compare exposures of −1, 0 and +1 EV and choose the one where the gray card is readable and the softbox highlight retains a gradient.',
      fr: 'Fige les lumières et l’opérateur tonal. Compare −1, 0 et +1 IL et choisis l’exposition qui rend la charte grise lisible tout en gardant un dégradé dans le reflet de la boîte à lumière.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#26262b', '#55535d', '#82808a', '#b6b2ba', '#ece9eb'],
      bgBefore: '#82808a',
      fgBefore: '#b6b2ba',
      bgAfter: '#26262b',
      fgAfter: '#ece9eb',
      sample: { en: 'Tone Mapping Exposure', fr: 'Exposition avant mappage tonal' },
    },
  },
  {
    id: 'filmic-vs-reinhard-vs-agx',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Filmic vs Reinhard vs AgX',
    localTerm: { fr: 'Mappage tonal Filmic, Reinhard et AgX' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Three approaches to compressing scene dynamic range for display, with different highlight contrast and color handling.',
      fr: 'Trois approches de compression de la dynamique de la scène pour l’affichage, avec des traitements différents du contraste et de la couleur des hautes lumières.',
    },
    whyItMatters: {
      en: 'The same HDR image can retain very different highlight and color separation depending on the selected transform.',
      fr: 'Une même image HDR peut conserver des détails et des couleurs de hautes lumières différents selon la transformation choisie.',
    },
    symptoms: {
      en: ['Neon colors shift as they approach white', 'Window details disappear', 'Midtone contrast varies between previews', 'Highlights feel abruptly clipped'],
      fr: ['Le néon change de teinte en approchant du blanc', 'Les détails de la fenêtre disparaissent', 'Le contraste des tons moyens varie entre les aperçus', 'Les hautes lumières semblent coupées brutalement'],
    },
    vaguePrompt: {
      en: 'Give the shot softer highlights.',
      fr: 'Adoucis les hautes lumières du plan.',
    },
    promptTemplate: {
      en: 'Compare Filmic, Reinhard and AgX from the same linear HDR render at fixed exposure. Inspect a gray ramp, a saturated red LED and gradients around a bright window.',
      fr: 'Compare Filmic, Reinhard et AgX sur le même rendu HDR linéaire et à exposition fixe. Examine un dégradé gris, une LED rouge saturée et les dégradés autour d’une fenêtre lumineuse.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#302936', '#594357', '#976a80', '#cb9ca6', '#f4dbd9'],
      bgBefore: '#976a80',
      fgBefore: '#cb9ca6',
      bgAfter: '#302936',
      fgAfter: '#f4dbd9',
      sample: { en: 'Filmic vs Reinhard vs AgX', fr: 'Mappage tonal Filmic, Reinhard et AgX' },
    },
  },
  {
    id: 'gamma-correction-srgb-linear',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Gamma Correction / sRGB and Linear',
    localTerm: { fr: 'Correction gamma et conversion sRGB-linéaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The conversion between display-encoded sRGB values and linear-light values used for lighting and blending.',
      fr: 'Conversion entre les valeurs sRGB encodées pour l’affichage et les valeurs de lumière linéaires utilisées pour l’éclairage et les mélanges.',
    },
    whyItMatters: {
      en: 'Correct conversion prevents unintended dark blends, washed colors and corrupted data maps.',
      fr: 'Une conversion correcte évite les mélanges trop sombres, les couleurs délavées et l’altération des cartes de données.',
    },
    symptoms: {
      en: ['A gray gradient looks too dark', 'Base colors are washed out', 'Normal maps look distorted after import', 'Output looks different after a post-process pass'],
      fr: ['Un dégradé gris paraît trop sombre', 'Les couleurs de base sont délavées', 'Les normales semblent déformées à l’import', 'L’image change d’aspect après une passe de post-traitement'],
    },
    vaguePrompt: {
      en: 'Fix the inconsistent colors in my render.',
      fr: 'Corrige les incohérences de couleur de mon rendu.',
    },
    promptTemplate: {
      en: 'Decode sRGB color textures to linear before lighting. Leave normal and roughness textures as data, blend in linear space and apply display encoding once at output.',
      fr: 'Convertis les textures de couleur sRGB en linéaire avant l’éclairage. Traite les normales et la rugosité comme des données, mélange en linéaire et encode une seule fois à la sortie.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#151515', '#404040', '#808080', '#bcbcbc', '#f3f3f3'],
      bgBefore: '#808080',
      fgBefore: '#bcbcbc',
      bgAfter: '#151515',
      fgAfter: '#f3f3f3',
      sample: { en: 'Gamma Correction / sRGB and Linear', fr: 'Correction gamma et conversion sRGB-linéaire' },
    },
  },
  {
    id: 'hdr-bloom-pipeline',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'HDR Bloom Pipeline',
    localTerm: { fr: 'Chaîne de bloom HDR' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A post-processing chain that extracts and spreads bright scene-referred values before final display conversion.',
      fr: 'Chaîne de post-traitement qui extrait et diffuse les valeurs lumineuses de la scène avant la conversion d’affichage.',
    },
    whyItMatters: {
      en: 'Using the HDR signal separates true luminous highlights from ordinary light-colored surfaces.',
      fr: 'Le signal HDR permet de distinguer les zones intensément lumineuses des surfaces simplement claires.',
    },
    symptoms: {
      en: ['White walls glow like neon', 'Bright signage clips before bloom', 'Halos disappear when tone mapping is enabled', 'Glow washes out the whole frame'],
      fr: ['Les murs blancs brillent comme du néon', 'L’enseigne sature avant le bloom', 'Le halo disparaît après activation du mappage tonal', 'La lueur délave toute l’image'],
    },
    vaguePrompt: {
      en: 'Make the sign glow and keep the walls clear.',
      fr: 'Fais rayonner l’enseigne et garde les murs nets.',
    },
    promptTemplate: {
      en: 'Keep the scene in a floating-point HDR buffer, extract luminance above 1.5 with a soft knee, blur at half resolution, composite in linear light and apply tone mapping afterward.',
      fr: 'Garde la scène dans un tampon HDR flottant, extrais les luminances au-delà de 1,5 avec une transition douce, floute à demi-résolution, compose en linéaire puis applique le mappage tonal.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#171c27', '#30445e', '#456e99', '#74bce4', '#d9fffa'],
      bgBefore: '#456e99',
      fgBefore: '#74bce4',
      bgAfter: '#171c27',
      fgAfter: '#d9fffa',
      sample: { en: 'HDR Bloom Pipeline', fr: 'Chaîne de bloom HDR' },
    },
  },
  {
    id: 'dof-bokeh-shape',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Depth-of-Field Bokeh Shape',
    localTerm: { fr: 'Forme du bokeh de profondeur de champ' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The aperture-shaped footprint taken by a bright point when it falls out of focus.',
      fr: 'Empreinte liée à la forme du diaphragme que prend un point lumineux hors foyer.',
    },
    whyItMatters: {
      en: 'The aperture shape gives a portrait or night shot a recognizable out-of-focus light pattern.',
      fr: 'La forme du diaphragme donne aux lumières floues d’un portrait ou d’un plan de nuit un motif identifiable.',
    },
    symptoms: {
      en: ['Every defocused light turns into the same soft disk', 'Hexagonal bokeh is missing', 'Background lights smear into foreground edges', 'The subject softens with the background'],
      fr: ['Tous les points défocalisés deviennent le même disque doux', 'Le bokeh hexagonal manque', 'Le flou des lampes déborde sur le premier plan', 'Le sujet devient flou avec l’arrière-plan'],
    },
    vaguePrompt: {
      en: 'Give the city lights cinematic bokeh.',
      fr: 'Donne un bokeh de cinéma aux lumières de la ville.',
    },
    promptTemplate: {
      en: 'Focus on the eyes at 1.8 m and configure a six-blade aperture kernel for lights behind 6 m. Use a depth-aware foreground mask and verify the hair edges at full resolution.',
      fr: 'Fais le point sur les yeux à 1,8 m et utilise un noyau de diaphragme à six lamelles pour les lampes au-delà de 6 m. Protège le premier plan avec un masque de profondeur et vérifie les cheveux à pleine résolution.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give the city lights cinematic bokeh.', fr: 'Donne un bokeh de cinéma aux lumières de la ville.' },
      precise: { en: 'Focus on the eyes at 1.8 m and configure a six-blade aperture kernel for lights behind 6 m. Use a depth-aware foreground mask and verify the hair edges at full resolution.', fr: 'Fais le point sur les yeux à 1,8 m et utilise un noyau de diaphragme à six lamelles pour les lampes au-delà de 6 m. Protège le premier plan avec un masque de profondeur et vérifie les cheveux à pleine résolution.' },
      outcome: { en: 'Background highlights form soft hexagons around a sharp subject.', fr: 'Les lumières du fond forment des hexagones doux autour du sujet net.' },
    },
  },
  {
    id: 'lens-flare-anamorphic-streak',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Lens Flare / Anamorphic Streak',
    localTerm: { fr: 'Reflets optiques et traînée anamorphique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Lens flare simulates stray light in the lens, with a streak as one possible elongated artifact.',
      fr: 'Les reflets optiques simulent la lumière parasite de l’objectif, qui peut prendre la forme d’une traînée étirée.',
    },
    whyItMatters: {
      en: 'Source-dependent placement and occlusion keep a stylized flare attached to the shot’s lighting.',
      fr: 'Le placement et le masquage liés aux sources intègrent le reflet stylisé à l’éclairage du plan.',
    },
    symptoms: {
      en: ['The flare floats independently of lights', 'A streak passes through a wall', 'Every highlight creates a blue line', 'A backlit shot needs a horizontal optical trace'],
      fr: ['Le reflet flotte indépendamment des lampes', 'Une traînée traverse le mur', 'Chaque point brillant crée une ligne bleue', 'Le contre-jour demande une trace optique horizontale'],
    },
    vaguePrompt: {
      en: 'Add a horizontal flare from the headlights.',
      fr: 'Ajoute une traînée horizontale aux phares.',
    },
    promptTemplate: {
      en: 'Attach a narrow blue streak to the two headlight peaks only, cap its reach at 12% of the frame width and smoothly fade it as geometry occludes the source.',
      fr: 'Attache une fine traînée bleue aux deux phares seulement, limite sa portée à 12 % de la largeur du cadre et fais-la disparaître progressivement quand un objet cache la source.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#090e1b', '#1d2c49', '#365783', '#538bca', '#a8d7ff'],
      bgBefore: '#365783',
      fgBefore: '#538bca',
      bgAfter: '#090e1b',
      fgAfter: '#a8d7ff',
      sample: { en: 'Lens Flare / Anamorphic Streak', fr: 'Reflets optiques et traînée anamorphique' },
    },
  },
  {
    id: 'motion-vector-blur',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Motion Vector Blur',
    localTerm: { fr: 'Flou par vecteurs de mouvement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A screen-space blur that samples along per-pixel motion between frames.',
      fr: 'Flou en espace écran qui échantillonne l’image le long du mouvement de chaque pixel entre deux images.',
    },
    whyItMatters: {
      en: 'Camera movement and independently moving objects can receive different blur lengths and directions.',
      fr: 'La caméra et les objets animés indépendamment peuvent produire des flous d’orientations et de longueurs différentes.',
    },
    symptoms: {
      en: ['Fast props look stroboscopic', 'The whole frame blurs when one object moves', 'A secondary animated object stays too sharp', 'Silhouettes drag foreground color into the background'],
      fr: ['Les accessoires rapides semblent stroboscopiques', 'Toute l’image se floute quand un objet bouge', 'Un objet animé secondaire reste trop net', 'Les contours traînent les couleurs du premier plan sur le fond'],
    },
    vaguePrompt: {
      en: 'Add believable speed blur to the scooter.',
      fr: 'Ajoute un flou de vitesse crédible au scooter.',
    },
    promptTemplate: {
      en: 'Generate motion vectors from current and previous camera and object transforms. Sample along velocity with a 180° shutter equivalent, cap streak length at 24 px and reject samples across major depth breaks.',
      fr: 'Génère les vecteurs à partir des transformations actuelles et précédentes de la caméra et des objets. Échantillonne avec un équivalent d’obturateur à 180°, limite les traînées à 24 px et rejette les fortes ruptures de profondeur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add believable speed blur to the scooter.', fr: 'Ajoute un flou de vitesse crédible au scooter.' },
      precise: { en: 'Generate motion vectors from current and previous camera and object transforms. Sample along velocity with a 180° shutter equivalent, cap streak length at 24 px and reject samples across major depth breaks.', fr: 'Génère les vecteurs à partir des transformations actuelles et précédentes de la caméra et des objets. Échantillonne avec un équivalent d’obturateur à 180°, limite les traînées à 24 px et rejette les fortes ruptures de profondeur.' },
      outcome: { en: 'Motion is visible on the scooter and bright edges bleed less across depth boundaries.', fr: 'Le mouvement apparaît sur le scooter et les bords lumineux débordent moins aux ruptures de profondeur.' },
    },
  },
  {
    id: 'gtao-screen-space',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'Ground-Truth Ambient Occlusion (GTAO)',
    localTerm: { fr: 'Occlusion ambiante par horizons en espace écran' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A screen-space ambient occlusion method that estimates visibility by searching depth horizons around each pixel.',
      fr: 'Méthode d’occlusion ambiante en espace écran qui estime la visibilité en recherchant des horizons de profondeur autour de chaque pixel.',
    },
    whyItMatters: {
      en: 'Local ambient shadows gain shape while the input remains limited to surfaces visible on screen.',
      fr: 'Les ombres ambiantes locales gagnent en relief avec les seules surfaces visibles à l’écran.',
    },
    symptoms: {
      en: ['Wall corners look flat', 'Dark halos appear around silhouettes', 'Occlusion vanishes near image edges', 'Table legs lack contact shading'],
      fr: ['Les angles des murs sont plats', 'Des halos sombres entourent les silhouettes', 'L’occlusion disparaît au bord de l’image', 'Les pieds de la table manquent d’ombre de contact'],
    },
    vaguePrompt: {
      en: 'Add natural shading at room corners.',
      fr: 'Ajoute un ombrage naturel dans les angles de la pièce.',
    },
    promptTemplate: {
      en: 'Run GTAO from depth and normals with a 30 cm view-space radius and depth-aware filtering. Inspect chair legs and wall corners, including a slow pan past the frame boundary.',
      fr: 'Calcule le GTAO à partir de la profondeur et des normales, avec un rayon de 30 cm en espace caméra et un filtre guidé par la profondeur. Vérifie les pieds des chaises et les coins pendant un panoramique.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#30312f', '#5a5a55', '#83837d', '#afafa8', '#d3d4cf'],
      bgBefore: '#83837d',
      fgBefore: '#afafa8',
      bgAfter: '#30312f',
      fgAfter: '#d3d4cf',
      sample: { en: 'Ground-Truth Ambient Occlusion (GTAO)', fr: 'Occlusion ambiante par horizons en espace écran' },
    },
  },
  {
    id: 'taa-history-reprojection',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'TAA History Reprojection',
    localTerm: { fr: 'Reprojection temporelle pour le TAA' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Reusing samples from earlier frames by reprojecting them into the current frame and rejecting invalid history.',
      fr: 'Réutilisation d’échantillons d’images précédentes en les reprojetant dans l’image actuelle et en rejetant l’historique invalide.',
    },
    whyItMatters: {
      en: 'Good reprojection stabilizes fine detail while limiting trails behind moving geometry.',
      fr: 'Une reprojection précise stabilise les détails fins tout en limitant les traînées derrière les objets en mouvement.',
    },
    symptoms: {
      en: ['Thin railings shimmer as the camera moves', 'Moving characters leave ghost trails', 'Newly visible surfaces inherit old colors', 'The image smears after a cut'],
      fr: ['Les garde-corps fins scintillent en mouvement', 'Les personnages laissent des traînées fantômes', 'Les surfaces révélées reprennent d’anciennes couleurs', 'L’image bave après une coupe'],
    },
    vaguePrompt: {
      en: 'Stabilize thin lines without leaving trails.',
      fr: 'Stabilise les lignes fines sans laisser de traînées.',
    },
    promptTemplate: {
      en: 'Jitter the camera by subpixels, reproject history with motion vectors, reject history at disocclusions, clamp it to the current neighborhood and reset accumulation on cuts.',
      fr: 'Décale la caméra de fractions de pixel, reprojette l’historique avec les vecteurs de mouvement, rejette-le pour les zones révélées, borne-le selon le voisinage courant et réinitialise-le aux coupes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stabilize thin lines without leaving trails.', fr: 'Stabilise les lignes fines sans laisser de traînées.' },
      precise: { en: 'Jitter the camera by subpixels, reproject history with motion vectors, reject history at disocclusions, clamp it to the current neighborhood and reset accumulation on cuts.', fr: 'Décale la caméra de fractions de pixel, reprojette l’historique avec les vecteurs de mouvement, rejette-le pour les zones révélées, borne-le selon le voisinage courant et réinitialise-le aux coupes.' },
      outcome: { en: 'Thin edges fluctuate less and revealed surfaces converge quickly.', fr: 'Les bords fins scintillent moins et les surfaces révélées se stabilisent rapidement.' },
    },
  },
  {
    id: 'fxaa-vs-smaa',
    domain: '3d-lighting',
    subCategory: { en: 'Post-processing and color', fr: 'Post-traitement et couleur' },
    term: 'FXAA vs SMAA',
    localTerm: { fr: 'Anticrénelage FXAA et SMAA' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two single-frame post-process antialiasing methods, with FXAA using local contrast and SMAA using edge-pattern analysis.',
      fr: 'Deux méthodes d’anticrénelage appliquées à une seule image. FXAA exploite le contraste local et SMAA analyse les motifs de bord.',
    },
    whyItMatters: {
      en: 'A frame-time and sharpness comparison helps choose a lightweight option for the target device.',
      fr: 'Comparer la netteté et le temps de rendu aide à choisir une méthode légère pour l’appareil visé.',
    },
    symptoms: {
      en: ['Slanted edges look jagged', 'Post-process antialiasing softens lettering', 'A cheap edge pass misses stair steps', 'The frame budget rules out a costly effect'],
      fr: ['Les arêtes obliques sont crénelées', 'L’anticrénelage adoucit trop les lettres', 'Une passe légère laisse des marches', 'Le budget de rendu exclut un effet coûteux'],
    },
    vaguePrompt: {
      en: 'Smooth the jagged edges cheaply.',
      fr: 'Lisse les bords crénelés avec peu de calcul.',
    },
    promptTemplate: {
      en: 'Compare FXAA with spatial SMAA at native 1080p on wires, diagonal silhouettes and small text. Record GPU cost on the target device and add the UI after the selected pass.',
      fr: 'Compare FXAA et SMAA spatial en 1080p natif sur des fils, des silhouettes obliques et du petit texte. Mesure le coût GPU sur l’appareil cible et superpose l’interface après la passe choisie.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Smooth the jagged edges cheaply.', fr: 'Lisse les bords crénelés avec peu de calcul.' },
      precise: { en: 'Compare FXAA with spatial SMAA at native 1080p on wires, diagonal silhouettes and small text. Record GPU cost on the target device and add the UI after the selected pass.', fr: 'Compare FXAA et SMAA spatial en 1080p natif sur des fils, des silhouettes obliques et du petit texte. Mesure le coût GPU sur l’appareil cible et superpose l’interface après la passe choisie.' },
      outcome: { en: 'The selected pass smooths scene edges while UI lettering stays crisp.', fr: 'La passe choisie lisse les bords de la scène et le texte de l’interface reste net.' },
    },
  },
  {
    id: 'mipmapping-anisotropic-filtering',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'Mipmapping / Anisotropic Filtering',
    localTerm: { fr: 'MIP maps et filtrage anisotrope' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Mipmapping samples reduced texture levels. Anisotropic filtering improves texture sampling for elongated footprints at oblique angles.',
      fr: 'Les MIP maps fournissent des niveaux de texture réduits. Le filtrage anisotrope améliore l’échantillonnage lorsque l’empreinte est allongée en vue oblique.',
    },
    whyItMatters: {
      en: 'A textured floor stays clearer at an angle and shimmers less in the distance.',
      fr: 'Un sol texturé reste plus lisible en vue oblique et scintille moins à distance.',
    },
    symptoms: {
      en: ['The floor texture turns to mush at low angles', 'Distant brick patterns sparkle', 'Ground detail flickers during a pan', 'Sharp near textures look unstable far away'],
      fr: ['La texture du sol devient floue en vue rasante', 'Les briques éloignées scintillent', 'Les détails au sol vibrent en panoramique', 'Les textures nettes de près deviennent instables au loin'],
    },
    vaguePrompt: {
      en: 'Keep the paving clear as the camera tilts down.',
      fr: 'Garde les pavés lisibles quand la caméra s’incline.',
    },
    promptTemplate: {
      en: 'Generate mipmaps for the paving texture and compare anisotropy 1, 4 and 8 up to the device limit. Check grazing-angle detail and GPU time during a ground-level pan.',
      fr: 'Génère les MIP maps du pavage et compare les niveaux anisotropes 1, 4 et 8 dans la limite de l’appareil. Vérifie le détail en vue rasante et le temps GPU en panoramique au ras du sol.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep the paving clear as the camera tilts down.', fr: 'Garde les pavés lisibles quand la caméra s’incline.' },
      precise: { en: 'Generate mipmaps for the paving texture and compare anisotropy 1, 4 and 8 up to the device limit. Check grazing-angle detail and GPU time during a ground-level pan.', fr: 'Génère les MIP maps du pavage et compare les niveaux anisotropes 1, 4 et 8 dans la limite de l’appareil. Vérifie le détail en vue rasante et le temps GPU en panoramique au ras du sol.' },
      outcome: { en: 'Distant tiles shimmer less and oblique texture detail remains readable.', fr: 'Les pavés lointains scintillent moins et la texture reste lisible en vue oblique.' },
    },
  },
  {
    id: 'texture-compression-ktx2-basis',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'Texture Compression (KTX2 / Basis)',
    localTerm: { fr: 'Compression de textures KTX2 / Basis' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'KTX2 can carry Basis Universal texture data for transcoding to device-supported GPU formats.',
      fr: 'KTX2 peut contenir des textures Basis Universal à transcoder vers des formats GPU pris en charge par l’appareil.',
    },
    whyItMatters: {
      en: 'Compressed textures can reduce downloads and GPU memory while preserving separate color and data handling.',
      fr: 'Les textures compressées peuvent réduire les téléchargements et la mémoire GPU tout en préservant le traitement distinct des couleurs et des données.',
    },
    symptoms: {
      en: ['Textures dominate download size', 'The viewer runs out of GPU memory', 'Normal maps show compression artifacts', 'Compressed colors appear incorrectly encoded'],
      fr: ['Les textures dominent le poids du téléchargement', 'La visionneuse épuise la mémoire GPU', 'Les cartes de normales présentent des artefacts', 'Les couleurs compressées semblent mal encodées'],
    },
    vaguePrompt: {
      en: 'Make the model textures lighter on mobile.',
      fr: 'Allège les textures du modèle sur mobile.',
    },
    promptTemplate: {
      en: 'Package base-color and normal maps in KTX2 using Basis Universal, testing UASTC for normals. Keep sRGB and linear roles intact and inspect the transcoded output at grazing angles on two target devices.',
      fr: 'Conditionne les textures de couleur et de normales en KTX2 avec Basis Universal, en testant UASTC pour les normales. Préserve les rôles sRGB et linéaire et vérifie le rendu transcodé en vue rasante sur deux appareils cibles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the model textures lighter on mobile.', fr: 'Allège les textures du modèle sur mobile.' },
      precise: { en: 'Package base-color and normal maps in KTX2 using Basis Universal, testing UASTC for normals. Keep sRGB and linear roles intact and inspect the transcoded output at grazing angles on two target devices.', fr: 'Conditionne les textures de couleur et de normales en KTX2 avec Basis Universal, en testant UASTC pour les normales. Préserve les rôles sRGB et linéaire et vérifie le rendu transcodé en vue rasante sur deux appareils cibles.' },
      outcome: { en: 'Texture payload and memory can be compared against visible compression errors.', fr: 'On peut comparer le poids, la mémoire et les défauts de compression visibles.' },
    },
  },
  {
    id: 'draco-mesh-compression',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'Draco Mesh Compression',
    localTerm: { fr: 'Compression de maillages Draco' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Geometry compression for mesh indices and vertex attributes, supported by a glTF extension.',
      fr: 'Compression de la géométrie des maillages, pour les indices et les attributs de sommets, prise en charge par une extension glTF.',
    },
    whyItMatters: {
      en: 'Reduced transfer size trades against decode time and possible quantization artifacts.',
      fr: 'Le poids transféré diminue au prix d’un temps de décodage et d’éventuels artefacts de quantification.',
    },
    symptoms: {
      en: ['Dense geometry dominates model download', 'The decoder causes a loading pause', 'Compressed silhouettes show facets', 'Quantized UVs shift at seams'],
      fr: ['La géométrie dense domine le téléchargement', 'Le décodage bloque brièvement le chargement', 'Les silhouettes compressées présentent des facettes', 'Les UV quantifiés glissent aux coutures'],
    },
    vaguePrompt: {
      en: 'Make the delivery model download faster.',
      fr: 'Accélère le téléchargement du modèle livré.',
    },
    promptTemplate: {
      en: 'Export a Draco-compressed glTF variant and enable its decoder in the viewer. Compare transfer bytes, decode time and silhouette or UV changes against the uncompressed asset on mobile.',
      fr: 'Exporte une variante glTF compressée avec Draco et active son décodeur dans la visionneuse. Compare les octets transférés, le temps de décodage et les écarts de silhouette ou d’UV sur mobile.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the delivery model download faster.', fr: 'Accélère le téléchargement du modèle livré.' },
      precise: { en: 'Export a Draco-compressed glTF variant and enable its decoder in the viewer. Compare transfer bytes, decode time and silhouette or UV changes against the uncompressed asset on mobile.', fr: 'Exporte une variante glTF compressée avec Draco et active son décodeur dans la visionneuse. Compare les octets transférés, le temps de décodage et les écarts de silhouette ou d’UV sur mobile.' },
      outcome: { en: 'The chosen compression setting balances transport cost, decode time and visual precision.', fr: 'Le réglage choisi équilibre transfert, décodage et précision visuelle.' },
    },
  },
  {
    id: 'gltf-glb-asset-pipeline',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'glTF / GLB Asset Pipeline',
    localTerm: { fr: 'Chaîne de livraison glTF / GLB' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A workflow for exporting and validating runtime 3D assets, using glTF JSON with resources or its GLB binary container.',
      fr: 'Chaîne d’export et de validation de ressources 3D pour le rendu, sous forme glTF JSON avec ressources associées ou dans le conteneur binaire GLB.',
    },
    whyItMatters: {
      en: 'Validating the export helps preserve units, colors, UVs and animations across tools.',
      fr: 'Valider l’export aide à préserver les unités, les couleurs, les UV et les animations entre les outils.',
    },
    symptoms: {
      en: ['Textures go missing after deployment', 'Exported animation names change', 'The asset imports at the wrong size', 'The binary asset still references external files'],
      fr: ['Les textures disparaissent après déploiement', 'Les noms d’animations changent à l’export', 'Le modèle importé a la mauvaise taille', 'Le fichier binaire référence encore des fichiers externes'],
    },
    vaguePrompt: {
      en: 'Prepare this Blender scene for web delivery.',
      fr: 'Prépare cette scène Blender pour la livraison web.',
    },
    promptTemplate: {
      en: 'Export a self-contained GLB with embedded textures and named clips, validate it against glTF 2.0, then inspect dimensions, material slots and both animations in the target viewer.',
      fr: 'Exporte un GLB autonome avec textures intégrées et clips nommés, valide-le selon glTF 2.0, puis vérifie les dimensions, les matériaux et les deux animations dans la visionneuse cible.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Prepare this Blender scene for web delivery.', fr: 'Prépare cette scène Blender pour la livraison web.' },
      precise: { en: 'Export a self-contained GLB with embedded textures and named clips, validate it against glTF 2.0, then inspect dimensions, material slots and both animations in the target viewer.', fr: 'Exporte un GLB autonome avec textures intégrées et clips nommés, valide-le selon glTF 2.0, puis vérifie les dimensions, les matériaux et les deux animations dans la visionneuse cible.' },
      outcome: { en: 'The delivered asset keeps its textures, scale and named animations after import.', fr: 'La ressource livrée conserve ses textures, son échelle et ses animations nommées après import.' },
    },
  },
  {
    id: 'draw-call-batching',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'Draw Call Batching',
    localTerm: { fr: 'Regroupement des appels de dessin' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Grouping geometry with compatible render state to reduce separate draw submissions.',
      fr: 'Regroupement de géométries partageant des paramètres de rendu compatibles pour réduire les appels de dessin séparés.',
    },
    whyItMatters: {
      en: 'CPU submission overhead can fall when many small objects already share materials and draw state.',
      fr: 'Le coût d’envoi côté CPU peut baisser lorsque de nombreux petits objets partagent déjà matériaux et paramètres de rendu.',
    },
    symptoms: {
      en: ['Frame time is high despite few triangles', 'Thousands of static props share one material', 'Merged meshes cull poorly', 'Material switching dominates the frame'],
      fr: ['Le temps d’image est élevé malgré peu de triangles', 'Des milliers d’objets statiques partagent un matériau', 'Les maillages fusionnés sont mal écartés hors champ', 'Les changements de matériau dominent le coût de l’image'],
    },
    vaguePrompt: {
      en: 'Optimize the clutter in the warehouse.',
      fr: 'Optimise le rendu des objets de l’entrepôt.',
    },
    promptTemplate: {
      en: 'Merge static props by compatible material within 10 m spatial cells while preserving UVs. Compare draw counts and CPU time from three camera views before keeping the merge.',
      fr: 'Fusionne les objets statiques par matériau compatible dans des cellules de 10 m, sans modifier les UV. Compare les appels et le temps CPU depuis trois vues avant de retenir la fusion.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Optimize the clutter in the warehouse.', fr: 'Optimise le rendu des objets de l’entrepôt.' },
      precise: { en: 'Merge static props by compatible material within 10 m spatial cells while preserving UVs. Compare draw counts and CPU time from three camera views before keeping the merge.', fr: 'Fusionne les objets statiques par matériau compatible dans des cellules de 10 m, sans modifier les UV. Compare les appels et le temps CPU depuis trois vues avant de retenir la fusion.' },
      outcome: { en: 'The warehouse submits fewer draws while distant cells can still be culled.', fr: 'L’entrepôt émet moins d’appels et les cellules hors champ restent éliminables.' },
    },
  },
  {
    id: 'frustum-vs-occlusion-culling',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'Frustum vs Occlusion Culling',
    localTerm: { fr: 'Élimination hors champ et par occultation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Frustum culling skips objects outside the camera volume. Occlusion culling skips objects hidden behind other geometry inside it.',
      fr: 'Le filtrage hors champ écarte les objets extérieurs au volume de vue. Le filtrage par occultation écarte ceux que d’autres géométries cachent à l’intérieur.',
    },
    whyItMatters: {
      en: 'Large indoor scenes can save work on objects behind closed walls even when those objects lie within the field of view.',
      fr: 'Une grande scène intérieure peut économiser le rendu des objets derrière les murs même lorsqu’ils se trouvent dans le volume de vue.',
    },
    symptoms: {
      en: ['Closed rooms still cost rendering time', 'The scene slows when facing a solid wall', 'Objects pop at visibility transitions', 'Only offscreen objects disappear from draw statistics'],
      fr: ['Les pièces fermées coûtent encore du temps de rendu', 'La scène ralentit face à un mur plein', 'Des objets surgissent aux transitions de visibilité', 'Seuls les objets hors champ disparaissent des statistiques'],
    },
    vaguePrompt: {
      en: 'Skip rooms hidden behind walls.',
      fr: 'Écarte les pièces cachées derrière les murs.',
    },
    promptTemplate: {
      en: 'First cull room bounds against the camera frustum, then test in-frustum rooms against conservative occluders. Walk through doorways and compare draw counts and popping.',
      fr: 'Écarte d’abord les pièces hors du volume caméra, puis teste celles qui restent avec des masques d’occultation conservateurs. Traverse les portes et compare les appels de dessin et les apparitions brusques.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Skip rooms hidden behind walls.', fr: 'Écarte les pièces cachées derrière les murs.' },
      precise: { en: 'First cull room bounds against the camera frustum, then test in-frustum rooms against conservative occluders. Walk through doorways and compare draw counts and popping.', fr: 'Écarte d’abord les pièces hors du volume caméra, puis teste celles qui restent avec des masques d’occultation conservateurs. Traverse les portes et compare les appels de dessin et les apparitions brusques.' },
      outcome: { en: 'Hidden rooms are skipped and doorway reveals remain continuous.', fr: 'Les pièces cachées sont écartées et les révélations aux portes restent progressives.' },
    },
  },
  {
    id: 'webgpu-compute-pipeline',
    domain: '3d-lighting',
    subCategory: { en: 'Assets and performance', fr: 'Ressources et performances' },
    term: 'WebGPU Compute Pipeline',
    localTerm: { fr: 'Pipeline de calcul WebGPU' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The WebGPU pipeline that pairs a compute entry point with a resource layout for dispatching workgroups.',
      fr: 'Pipeline WebGPU qui associe un point d’entrée de calcul à une disposition de ressources pour lancer des groupes de travail.',
    },
    whyItMatters: {
      en: 'Explicit input and output buffers let later passes use parallel results directly.',
      fr: 'Des tampons d’entrée et de sortie explicites permettent aux passes suivantes de réutiliser directement les résultats du calcul parallèle.',
    },
    symptoms: {
      en: ['A dispatch fails binding validation', 'Compute outputs are copied unnecessarily', 'The last workgroup writes out of range', 'The application recompiles pipelines every frame'],
      fr: ['La validation échoue au lancement du calcul', 'Les résultats du calcul sont copiés inutilement', 'Le dernier groupe écrit hors limites', 'L’application recompile les pipelines à chaque image'],
    },
    vaguePrompt: {
      en: 'Run my deformation on the graphics card.',
      fr: 'Calcule la déformation sur la carte graphique.',
    },
    promptTemplate: {
      en: 'Create one reusable WebGPU compute pipeline with a WGSL entry point and explicit storage bindings. Dispatch groups of 64 vertices with an index guard, then read the result in the render pass.',
      fr: 'Crée un pipeline de calcul WebGPU réutilisable avec un point d’entrée WGSL et des liaisons de stockage explicites. Traite les sommets par groupes de 64 avec un contrôle des indices, puis lis le résultat dans la passe de rendu.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Run my deformation on the graphics card.', fr: 'Calcule la déformation sur la carte graphique.' },
      precise: { en: 'Create one reusable WebGPU compute pipeline with a WGSL entry point and explicit storage bindings. Dispatch groups of 64 vertices with an index guard, then read the result in the render pass.', fr: 'Crée un pipeline de calcul WebGPU réutilisable avec un point d’entrée WGSL et des liaisons de stockage explicites. Traite les sommets par groupes de 64 avec un contrôle des indices, puis lis le résultat dans la passe de rendu.' },
      outcome: { en: 'Deformed vertices flow into rendering without recompilation or per-frame CPU copies.', fr: 'Les sommets déformés alimentent le rendu sans recompilation ni copie CPU à chaque image.' },
    },
  },
  {
    id: 'studio-cyclorama-backdrop',
    domain: '3d-lighting',
    subCategory: { en: 'Studio lighting', fr: 'Éclairage de studio' },
    term: 'Studio Cyclorama Backdrop',
    localTerm: { fr: 'Cyclorama de studio' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A curved studio backdrop that joins floor and wall without a hard seam in the camera view.',
      fr: 'Fond de studio incurvé qui relie le sol au mur sans jonction nette dans le cadrage.',
    },
    whyItMatters: {
      en: 'A continuous tone behind the subject makes a product shot easier to light and grade.',
      fr: 'Un fond continu derrière le sujet facilite l’éclairage et l’étalonnage d’un plan produit.',
    },
    symptoms: {
      en: ['The floor-to-wall line distracts from the subject', 'The sweep has a hard crease', 'The backdrop looks patchy', 'A seamless background still needs grounding'],
      fr: ['La jonction sol-mur détourne du sujet', 'Le fond présente une cassure nette', 'Le fond est éclairé de manière irrégulière', 'Le fond continu doit garder une ombre au sol'],
    },
    vaguePrompt: {
      en: 'Give the packshot a seamless studio background.',
      fr: 'Donne au packshot un fond studio sans raccord visible.',
    },
    promptTemplate: {
      en: 'Build a matte gray floor-to-wall cyclorama with a 1.5 m radius sweep. Light the wall separately for a plain graduated backdrop and retain a soft contact shadow beneath the product.',
      fr: 'Crée un cyclorama gris mat avec un raccord sol-mur de 1,5 m de rayon. Éclaire le mur séparément pour obtenir un fond en léger dégradé et conserve une ombre de contact douce sous le produit.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#5d6167', '#777b82', '#959aa1', '#b9bdc2', '#dde0e3'],
      bgBefore: '#959aa1',
      fgBefore: '#b9bdc2',
      bgAfter: '#5d6167',
      fgAfter: '#dde0e3',
      sample: { en: 'Studio Cyclorama Backdrop', fr: 'Cyclorama de studio' },
    },
  },
  {
    id: 'gobo-light-pattern',
    domain: '3d-lighting',
    subCategory: { en: 'Studio lighting', fr: 'Éclairage de studio' },
    term: 'Gobo Light Pattern',
    localTerm: { fr: 'Motif lumineux projeté par gobo' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A pattern made by masking or texturing a light beam, as with a window or foliage stencil.',
      fr: 'Motif obtenu en masquant ou en texturant un faisceau, par exemple avec une découpe de fenêtre ou de feuillage.',
    },
    whyItMatters: {
      en: 'Projected highlights and shadows suggest a source beyond the frame and organize the composition.',
      fr: 'Les zones claires et sombres projetées suggèrent une source hors cadre et structurent la composition.',
    },
    symptoms: {
      en: ['A wall looks blank under the key', 'The scene needs window shadows without visible windows', 'Projected foliage edges are too sharp', 'Pattern brightness distracts from the subject'],
      fr: ['Le mur reste nu sous la source principale', 'La scène demande des ombres de fenêtre sans fenêtre visible', 'Les bords du feuillage projeté sont trop nets', 'Le motif lumineux détourne le regard du sujet'],
    },
    vaguePrompt: {
      en: 'Add late-afternoon window patterns on the wall.',
      fr: 'Projette un motif de fenêtre de fin d’après-midi sur le mur.',
    },
    promptTemplate: {
      en: 'Project a four-pane gobo from 35° camera left, soften the projection edges and aim the brightest stripe behind the subject’s shoulder. Keep facial exposure fixed.',
      fr: 'Projette un gobo à quatre carreaux depuis 35° à gauche de la caméra, adoucis ses bords et place la bande la plus claire derrière l’épaule. Garde l’exposition du visage fixe.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#312825', '#614539', '#ad794c', '#dfa86e', '#ffe2af'],
      bgBefore: '#ad794c',
      fgBefore: '#dfa86e',
      bgAfter: '#312825',
      fgAfter: '#ffe2af',
      sample: { en: 'Gobo Light Pattern', fr: 'Motif lumineux projeté par gobo' },
    },
  },
  {
    id: 'practical-color-contrast-warm-cool',
    domain: '3d-lighting',
    subCategory: { en: 'Studio lighting', fr: 'Éclairage de studio' },
    term: 'Practical Color Contrast (Warm / Cool)',
    localTerm: { fr: 'Contraste chaud-froid des sources visibles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A lighting design that pairs visible sources with contrasting warm and cool color appearances.',
      fr: 'Éclairage qui associe des sources visibles aux apparences chromatiques chaudes et froides.',
    },
    whyItMatters: {
      en: 'Color temperature separates zones of a set and signals which visible fixture lights each surface.',
      fr: 'La température de couleur distingue les zones du décor et indique quelle source visible éclaire chaque surface.',
    },
    symptoms: {
      en: ['The set has one flat color cast', 'The desk lamp does not stand out', 'Blue shadows muddy the skin', 'Warm and cool sources cancel each other'],
      fr: ['Le décor présente une dominante uniforme', 'La lampe de bureau ne ressort pas', 'Les ombres bleues ternissent la peau', 'Les sources chaudes et froides se neutralisent'],
    },
    vaguePrompt: {
      en: 'Make the room feel warm inside and cool at the window.',
      fr: 'Rends la pièce chaleureuse et la fenêtre froide.',
    },
    promptTemplate: {
      en: 'Use a visible 2700 K desk lamp and a 7000 K window source. White-balance near 4400 K, keep the warm pool on the hands and let the cool edge define the far shoulder.',
      fr: 'Associe une lampe de bureau visible à 2 700 K et une lumière de fenêtre à 7 000 K. Règle la balance autour de 4 400 K, garde le halo chaud sur les mains et dessine l’épaule opposée avec le contre froid.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#233b62', '#527faf', '#b1c8e1', '#d99a61', '#ffc27d'],
      bgBefore: '#b1c8e1',
      fgBefore: '#d99a61',
      bgAfter: '#233b62',
      fgAfter: '#ffc27d',
      sample: { en: 'Practical Color Contrast (Warm / Cool)', fr: 'Contraste chaud-froid des sources visibles' },
    },
  },
]
