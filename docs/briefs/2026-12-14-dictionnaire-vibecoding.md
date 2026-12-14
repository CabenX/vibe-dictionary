# Dictionnaire du Vibecoding (V1)

## Fiche d'ouverture du chantier

| Ligne | Valeur |
|---|---|
| Gain attendu, par semaine | Usage réel personnel (prompts audio/vidéo/web plus précis) + visibilité et partages sur X (@cabenX) autour de la communauté vibecoding (hypothèse : premiers retours/partages dès le post de lancement) |
| Mise : argent | 0 € pour la V1 (hébergement statique gratuit ; achat éventuel d'un nom de domaine ~10 € décidé plus tard) |
| Mise : heures par semaine | Quelques heures aujourd'hui pour lancer la V1, puis ajustement selon les retours |
| Date de fin ou de revue | 28/12/2026 (revue à J+14, hypothèse proposée) |
| Critère d'arrêt, chiffré | Hypothèse : si au bout de 14 jours Benjamin ne s'en est pas servi au moins 3 fois lui-même et que le post X n'a généré aucun partage/bookmark notable, on fige le projet sans ajouter de nouveaux domaines ni de nouvelles langues |
| Ce qu'on construit au maximum avant le premier résultat | Un site statique V1 sur 4 domaines (Web / UI-UX, Audio / Sound Design, Vidéo / Montage, Game Dev), en anglais + français, avec exemples directs (interactifs + liens légaux) et export simple vers un agent, mis en ligne aujourd'hui |

## Intention

Créer **le dictionnaire du vibecoding** : un site public, simple et centré sur l'information, pour combler le manque de vocabulaire précis quand on prompte un agent IA ou qu'on lui donne du feedback. Inspiré par le constat de Poteto face à xQc (« connaître plus de mots, concepts et modèles mentaux permet de décrire sa vision clairement ») et par l'essai *You Are Probably Not Dumb* de lelouch.dev (« il manque surtout les prérequis »).

L'objectif est de sortir une première version utilisable et partageable **aujourd'hui** (14/12/2026), sans brûler inutilement les quotas de tokens.

## Pour qui, à quel moment

- **Pour Benjamin et pour le public** (toute personne qui vibecode ou travaille avec des agents IA).
- **Moment clé** : quand la personne sait ce qu'elle veut créer (ex. « un site internet », « une vidéo YouTube ») ou sent que quelque chose cloche (audio agressif, animation molle, effet visuel Apple dont elle a oublié le nom comme *glassmorphism*), mais n'a pas les mots techniques précis pour l'expliquer à son agent.

## Objectifs

1. **Comprendre par l'exemple direct (priorité n°1 de la V1)** : pour chaque entrée du dictionnaire, afficher le **mot**, une **explication claire** et un **exemple concret** (« ah ok, quand il se passe ça, le mot c'est ça »).
2. **Retrouver un mot sans le connaître** : une barre de recherche qui comprend aussi bien le projet (« site internet », « website »), le domaine, le mot exact ou des mots simples / symptômes (« son agressif », « effet verre Apple »).
3. **Multilingue dès l'architecture** : lancé en **anglais + français** (avec mention du terme anglais de référence quand c'est celui que les agents comprennent le mieux), structuré proprement pour ouvrir ensuite au top 10 des langues (ES, ZH, KO, JA, RU, etc.) si le site prend.
4. **Export direct vers un agent (simple et sûr)** : permettre aux utilisateurs pressés de copier un extrait de prompt pour un mot, ou d'exporter le vocabulaire d'un domaine (prompt / fichier `SKILL.md` / format texte prêt à coller) sans risque de sécurité.

## Hors périmètre (V1)

- Comptes utilisateurs, authentification, base de données ou backend payant.
- Appels API LLM payants côté serveur pour la recherche (on utilise une recherche locale rapide avec synonymes et symptômes).
- Couvrir 20 ou 30 domaines dès le premier jour (on se concentre sur 4 domaines ultra-soignés).
- Les 8 autres langues du top 10 (prévues dans la structure i18n, ajoutées en V2 si le site plaît).
- Réutilisation illégale d'extraits protégés (Epidemic Sound, Storyblocks, etc.).
- Achat de nom de domaine avant d'avoir construit et testé la V1.

## Ce qui serait un échec

- Un lexique textuel ennuyeux façon Wikipédia où l'on lit des définitions abstraites sans *voir* ou *entendre* immédiatement ce que le mot désigne.
- Un design surchargé ou générique « AI slop » (dégradés néon gratuits, cartes décoratives inutiles) qui ralentit l'accès à l'information.
- Des exemples cassés, des liens morts, ou des extraits sous droits d'auteur.
- Un chantier trop gros qui empêche d'avoir une V1 publiable aujourd'hui.

## Décidé par Benjamin

- **Positionnement** : « le dictionnaire du vibecoding », public (pour lui et pour les autres).
- **Priorité V1** : comprendre par l'exemple direct en n°1, puis retrouver un mot sans le connaître, puis export direct vers les agents.
- **Structure simple** : page d'accueil claire expliquant l'intérêt d'utiliser les bons mots, barre de recherche, liste des catégories, puis fiches « mot + explication + exemple ».
- **4 domaines V1** : Web / UI-UX, Audio / Sound Design, Vidéo / Montage, Game Dev.
- **Exemples hybrides** : exemples interactifs générés dans le navigateur quand c'est rapide et parlant, et liens externes légaux vérifiés (YouTube, sites de référence, posts X) quand c'est trop lourd à générer, sans jamais voler le travail d'autrui.
- **Langues** : anglais + français en V1, prêt pour le top 10 ensuite, en faisant attention aux nuances de traduction.
- **Design** : simple, lisible, orienté information (pas un truc trop complexe).
- **Méthode** : voir une **planche de maquette** avant de coder la V1.
- **Calendrier et budget** : première version publiable aujourd'hui, 0 € de budget serveur, nom de domaine vu plus tard, consommation raisonnable de tokens (sans vider tous les quotas).

## Hypothèses (de l'assistant)

- **Format technique** : site statique moderne (ex. Vite + React/TypeScript ou Astro, déployable gratuitement sur Cloudflare Pages / Vercel / GitHub Pages). *Raison* : 0 € de coût, chargement instantané, parfait pour des démos Web Audio / CSS / Canvas.
- **Volume V1 par domaine** : ~15 à 20 termes essentiels par domaine (soit 60 à 80 termes au total pour la V1), chacun avec sa démo interactive ou son lien vérifié, son exemple de prompt prêt à copier et ses mots-clés symptômes en EN + FR. *Raison* : assez riche pour être immédiatement utile et bluffant, assez cadré pour sortir aujourd'hui avec une haute qualité.
- **Export agent sûr** : trois options 100 % côté client (zéro code exécuté automatiquement) : copier le terme + phrase de prompt, copier le mini-glossaire de la catégorie, télécharger un fichier `SKILL.md` propre par domaine (plus un `/llms.txt` statique lisible par les agents). *Raison* : totalement sûr pour l'utilisateur et compatible Claude Code, Codex, Cursor, Antigravity.
- **Revue à J+14 (28/12/2026)** : critère d'arrêt chiffré proposé dans la fiche d'ouverture, à confirmer par Benjamin.

## Contraintes

- **Budget** : 0 € en V1 ; gestion économe des tokens répartis entre fournisseurs (Opus pour le design/cadrage, Codex/Sonnet pour le code et le contenu).
- **Légalité** : zéro contenu piraté ou redistribué sans droit ; les démos audio/visuelles sont générées par code (Web Audio API, CSS, Canvas) et les références externes sont de simples liens vers les sources officielles.
- **Délai** : V1 construite et prête à être mise en ligne aujourd'hui (14/12/2026).

## Questions ouvertes

1. **Nom de travail du site** : *Recommandation* : un nom court et parlant en anglais/international comme **Vibedex**, **PromptLex**, ou **Wordcraft** (modifiable en 2 minutes le jour où le nom de domaine est acheté).
2. **Hébergement gratuit pour la mise en ligne aujourd'hui** : *Recommandation* : Cloudflare Pages ou Vercel (déploiement en 1 minute depuis GitHub, HTTPS inclus, 0 €).

## Laissé au réalisateur

- Choix exact de la stack statique (ex. Vite + React + Tailwind ou similaire) tant que c'est léger, rapide et propre pour l'i18n.
- Architecture des fichiers de données (JSON/TS structurés par langue et par domaine pour ajouter facilement une nouvelle langue).
- Implémentation des mini-démos interactives (Web Audio API pour l'audio, composants live pour UI/UX, animations Canvas/CSS pour Vidéo et Game Dev).
