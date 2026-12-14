import type { TermEntry } from '../../types/dictionary.ts'

export const engineeringTerms: TermEntry[] = [
  {
    id: 'parse-dont-validate',
    domain: 'engineering',
    subCategory: { en: 'Types and data modelling', fr: 'Types et modélisation' },
    term: 'Parse, Don’t Validate',
    localTerm: { fr: 'Analyser plutôt que vérifier' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Turn raw input into a precise type once, at the boundary, instead of checking it again and again. The rest of the code can then trust the data.',
      fr: 'On transforme l’entrée brute en un type précis une seule fois, à la frontière, au lieu de la revérifier partout. Le reste du code peut alors lui faire confiance.',
    },
    whyItMatters: {
      en: 'It asks the agent to encode the guarantees in the types, so invalid states cannot travel through the app.',
      fr: 'Ce principe demande à l’agent d’inscrire les garanties dans les types, pour qu’un état invalide ne circule jamais dans l’application.',
    },
    symptoms: {
      en: ['if checks everywhere', 'undefined crashes deep in the code', 'same validation repeated', 'typed boundary', 'any type'],
      fr: ['des if de vérification partout', 'plantage sur undefined au fond du code', 'la même vérification répétée', 'sécuriser l’entrée', 'type any partout'],
    },
    vaguePrompt: {
      en: 'Add more checks so the app stops crashing on bad data.',
      fr: 'Ajoute des vérifications pour que l’appli arrête de planter sur des données bizarres.',
    },
    promptTemplate: {
      en: 'Apply parse, don’t validate: parse the API body with a schema at the entry point, return a typed object, and remove the downstream null checks.',
      fr: 'Applique parse, don’t validate : analyse le corps de la requête avec un schéma dès l’entrée, renvoie un objet typé et supprime les vérifications en aval.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add more checks so the app stops crashing on bad data.', fr: 'Ajoute des vérifications pour que l’appli arrête de planter sur des données bizarres.' },
      precise: { en: 'Parse the input into a strict type at the boundary.', fr: 'Analyse l’entrée vers un type strict dès la frontière.' },
      outcome: { en: 'One check at the door, then the compiler guarantees the shape everywhere else.', fr: 'Une seule vérification à la porte, puis le compilateur garantit la forme partout ailleurs.' },
    },
  },
  {
    id: 'idempotency',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Idempotency',
    localTerm: { fr: 'Idempotence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An operation is idempotent when running it twice has the same effect as running it once.',
      fr: 'Une opération est idempotente quand l’exécuter deux fois produit le même effet qu’une seule fois.',
    },
    whyItMatters: {
      en: 'It prevents double charges and duplicate records when a request is retried.',
      fr: 'Ce mot évite les doubles paiements et les doublons quand une requête est relancée.',
    },
    symptoms: {
      en: ['charged twice', 'double click creates two orders', 'duplicate emails sent', 'safe to retry', 'payment button'],
      fr: ['débité deux fois', 'le double clic crée deux commandes', 'e-mails envoyés en double', 'relancer sans risque', 'bouton de paiement'],
    },
    vaguePrompt: {
      en: 'Stop users from paying twice when they click again.',
      fr: 'Empêche les gens de payer deux fois s’ils recliquent.',
    },
    promptTemplate: {
      en: 'Make the payment endpoint idempotent: accept an Idempotency-Key header, store it with the result, and return the saved response on repeats.',
      fr: 'Rends l’endpoint de paiement idempotent : accepte un en-tête Idempotency-Key, enregistre-le avec le résultat et renvoie la même réponse en cas de répétition.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop users from paying twice when they click again.', fr: 'Empêche les gens de payer deux fois s’ils recliquent.' },
      precise: { en: 'Add idempotency keys to the payment endpoint.', fr: 'Ajoute des clés d’idempotence à l’endpoint de paiement.' },
      outcome: { en: 'A retried request returns the first result instead of charging again.', fr: 'Une requête relancée renvoie le premier résultat au lieu de débiter à nouveau.' },
    },
  },
  {
    id: 'rate-limiting',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Rate Limiting',
    localTerm: { fr: 'Limitation de débit' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A cap on how many requests one client can send in a given time window. Extra requests are refused, usually with HTTP 429.',
      fr: 'Un plafond sur le nombre de requêtes qu’un client peut envoyer en un temps donné. Le surplus est refusé, en général avec le code HTTP 429.',
    },
    whyItMatters: {
      en: 'It protects the server and your API bill from abuse and runaway loops.',
      fr: 'Ce mot protège le serveur et la facture d’API contre les abus et les boucles folles.',
    },
    symptoms: {
      en: ['bots spamming the form', 'API bill exploded', 'too many requests', 'brute force login', 'server overloaded'],
      fr: ['des robots spamment le formulaire', 'la facture API explose', 'trop de requêtes', 'attaque sur le mot de passe', 'serveur saturé'],
    },
    vaguePrompt: {
      en: 'Stop people from spamming my API.',
      fr: 'Empêche les gens de spammer mon API.',
    },
    promptTemplate: {
      en: 'Add rate limiting: 5 login attempts per minute per IP and 100 API calls per minute per user, return 429 with a Retry-After header, and store counters in Redis.',
      fr: 'Ajoute une limitation de débit : 5 tentatives de connexion par minute et par IP, 100 appels par minute et par utilisateur, réponse 429 avec Retry-After et compteurs dans Redis.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop people from spamming my API.', fr: 'Empêche les gens de spammer mon API.' },
      precise: { en: 'Add per-user and per-IP rate limiting with a 429 response.', fr: 'Ajoute une limitation de débit par utilisateur et par IP avec réponse 429.' },
      outcome: { en: 'Abusive traffic is cut off while normal users notice nothing.', fr: 'Le trafic abusif est coupé et les utilisateurs normaux ne remarquent rien.' },
    },
  },
  {
    id: 'feature-flags',
    domain: 'engineering',
    subCategory: { en: 'Delivery', fr: 'Mise en production' },
    term: 'Feature Flags',
    localTerm: { fr: 'Interrupteurs de fonctionnalités' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Switches in the config that turn a feature on or off without redeploying the code.',
      fr: 'Des interrupteurs de configuration qui activent ou coupent une fonctionnalité sans redéployer le code.',
    },
    whyItMatters: {
      en: 'It lets you ship unfinished or risky work safely and switch it off in seconds.',
      fr: 'Ce mot permet de livrer un travail risqué sans danger et de le couper en quelques secondes.',
    },
    symptoms: {
      en: ['release to a few users first', 'hide unfinished feature', 'turn it off without deploying', 'beta for some accounts', 'gradual rollout'],
      fr: ['tester sur quelques personnes', 'cacher une fonction pas finie', 'couper sans redéployer', 'bêta pour certains comptes', 'déploiement progressif'],
    },
    vaguePrompt: {
      en: 'Let me show the new page only to some people.',
      fr: 'Je veux montrer la nouvelle page seulement à certaines personnes.',
    },
    promptTemplate: {
      en: 'Put the new checkout behind a feature flag named new_checkout: off by default, on for staff, then 10% of users, with a kill switch that needs no redeploy.',
      fr: 'Mets le nouveau paiement derrière un feature flag nommé new_checkout : éteint par défaut, activé pour l’équipe puis 10 % des utilisateurs, coupable sans redéploiement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Let me show the new page only to some people.', fr: 'Je veux montrer la nouvelle page seulement à certaines personnes.' },
      precise: { en: 'Gate the feature behind a feature flag with a gradual rollout.', fr: 'Place la fonctionnalité derrière un feature flag à déploiement progressif.' },
      outcome: { en: 'The code ships dark, then opens to more users, and can be cut instantly.', fr: 'Le code est livré éteint, s’ouvre peu à peu et se coupe à tout moment.' },
    },
  },
  {
    id: 'test-oracle',
    domain: 'engineering',
    subCategory: { en: 'Testing', fr: 'Tests' },
    term: 'Test Oracle',
    localTerm: { fr: 'Oracle de test' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The trusted source that says whether a test result is correct: a spec, a reference implementation, or a known answer.',
      fr: 'La source de confiance qui dit si le résultat d’un test est juste : une spec, une implémentation de référence ou une réponse connue.',
    },
    whyItMatters: {
      en: 'It stops the agent from writing tests that only confirm what the code already does.',
      fr: 'Ce mot empêche l’agent d’écrire des tests qui confirment seulement ce que le code fait déjà.',
    },
    symptoms: {
      en: ['tests pass but the app is wrong', 'how do I know the answer is right', 'AI wrote the test from its own code', 'compare with a reference', 'expected result'],
      fr: ['les tests passent mais c’est faux', 'comment savoir si c’est juste', 'l’IA teste son propre code', 'comparer à une référence', 'résultat attendu'],
    },
    vaguePrompt: {
      en: 'Write tests to check my price calculation works.',
      fr: 'Écris des tests pour vérifier que mon calcul de prix marche.',
    },
    promptTemplate: {
      en: 'Define a test oracle first: use these 12 hand-computed invoices as expected values, never derive expectations from the current code, and fail on any one-cent gap.',
      fr: 'Définis d’abord un oracle de test : ces 12 factures calculées à la main sont les valeurs attendues, ne les déduis jamais du code actuel et échoue au moindre centime d’écart.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Write tests to check my price calculation works.', fr: 'Écris des tests pour vérifier que mon calcul de prix marche.' },
      precise: { en: 'Test against an independent oracle, not the current output.', fr: 'Teste contre un oracle indépendant, pas contre la sortie actuelle.' },
      outcome: { en: 'Tests now catch real bugs instead of freezing them.', fr: 'Les tests attrapent de vrais bugs au lieu de les figer.' },
    },
  },
  {
    id: 'preemptive-pluralization',
    domain: 'engineering',
    subCategory: { en: 'Types and data modelling', fr: 'Types et modélisation' },
    term: 'Preemptive Pluralization',
    localTerm: { fr: 'Pluriel anticipé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Modelling something as a list from the start when it is very likely to become several, such as addresses instead of address.',
      fr: 'Modéliser dès le départ sous forme de liste ce qui deviendra sûrement multiple, comme des adresses plutôt qu’une adresse.',
    },
    whyItMatters: {
      en: 'It avoids a painful migration of data, API and screens later.',
      fr: 'Ce choix évite une migration pénible des données, de l’API et des écrans plus tard.',
    },
    symptoms: {
      en: ['now users need two emails', 'one field was not enough', 'rewrite everything for multiple', 'more than one team per user', 'future-proof the schema'],
      fr: ['il faut maintenant deux e-mails', 'un seul champ ne suffit plus', 'tout refaire pour en gérer plusieurs', 'plusieurs équipes par personne', 'prévoir la suite'],
    },
    vaguePrompt: {
      en: 'Add a phone number field to users.',
      fr: 'Ajoute un champ numéro de téléphone aux utilisateurs.',
    },
    promptTemplate: {
      en: 'Use preemptive pluralization: create a phone_numbers table linked to users with an is_primary flag, even if the UI shows only one number today.',
      fr: 'Pense au pluriel dès le départ : crée une table phone_numbers reliée aux utilisateurs avec un champ is_primary, même si l’interface n’en montre qu’un.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a phone number field to users.', fr: 'Ajoute un champ numéro de téléphone aux utilisateurs.' },
      precise: { en: 'Model phone numbers as a list from day one.', fr: 'Modélise les numéros comme une liste dès le premier jour.' },
      outcome: { en: 'Adding a second number later needs a UI change, not a schema rewrite.', fr: 'Ajouter un deuxième numéro demandera un écran, pas une refonte de la base.' },
    },
  },
  {
    id: 'webhook',
    domain: 'engineering',
    subCategory: { en: 'APIs', fr: 'API' },
    term: 'Webhook',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An HTTP call that another service sends to your server when something happens, such as a payment succeeding.',
      fr: 'Un appel HTTP qu’un autre service envoie à ton serveur quand un événement se produit, comme un paiement réussi.',
    },
    whyItMatters: {
      en: 'It replaces constant polling with a push at the right moment.',
      fr: 'Ce mot remplace les vérifications en boucle par une notification au bon moment.',
    },
    symptoms: {
      en: ['Stripe tells my app', 'get notified when paid', 'check every few seconds', 'event from another service', 'callback URL'],
      fr: ['Stripe prévient mon appli', 'être averti quand c’est payé', 'vérifier toutes les secondes', 'événement d’un autre service', 'URL de retour'],
    },
    vaguePrompt: {
      en: 'My app should know when someone pays on Stripe.',
      fr: 'Mon appli doit savoir quand quelqu’un paie sur Stripe.',
    },
    promptTemplate: {
      en: 'Add a Stripe webhook endpoint: verify the signature, handle checkout.session.completed, deduplicate by event id, and answer 200 within a few seconds.',
      fr: 'Ajoute un endpoint webhook Stripe : vérifie la signature, traite checkout.session.completed, déduplique par identifiant d’événement et réponds 200 en quelques secondes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My app should know when someone pays on Stripe.', fr: 'Mon appli doit savoir quand quelqu’un paie sur Stripe.' },
      precise: { en: 'Handle the payment with a signed webhook.', fr: 'Gère le paiement avec un webhook signé.' },
      outcome: { en: 'The provider pushes the event to you, and forged or repeated calls are rejected.', fr: 'Le service t’envoie l’événement, et les appels falsifiés ou répétés sont rejetés.' },
    },
  },
  {
    id: 'websocket',
    domain: 'engineering',
    subCategory: { en: 'Real time', fr: 'Temps réel' },
    term: 'WebSocket',
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A connection that stays open so the server and the browser can send messages to each other at any moment.',
      fr: 'Une connexion qui reste ouverte pour que le serveur et le navigateur s’envoient des messages à tout moment.',
    },
    whyItMatters: {
      en: 'It is the right tool for two-way live features such as chat or multiplayer.',
      fr: 'C’est le bon outil pour le temps réel dans les deux sens, comme un chat ou un jeu à plusieurs.',
    },
    symptoms: {
      en: ['live chat', 'messages without refreshing', 'multiplayer cursor', 'see who is typing', 'real-time updates'],
      fr: ['chat en direct', 'messages sans actualiser', 'curseurs partagés', 'voir qui écrit', 'mise à jour en temps réel'],
    },
    vaguePrompt: {
      en: 'Make the chat update without refreshing the page.',
      fr: 'Fais que le chat se mette à jour sans recharger la page.',
    },
    promptTemplate: {
      en: 'Use a WebSocket for the chat: authenticate on connect, rooms per conversation, heartbeat every 30s, automatic reconnect with backoff, and resync missed messages.',
      fr: 'Utilise un WebSocket pour le chat : authentification à la connexion, un salon par conversation, battement toutes les 30 s, reconnexion automatique et rattrapage des messages manqués.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the chat update without refreshing the page.', fr: 'Fais que le chat se mette à jour sans recharger la page.' },
      precise: { en: 'Build the chat on a WebSocket with reconnect.', fr: 'Construis le chat sur un WebSocket avec reconnexion.' },
      outcome: { en: 'Messages arrive instantly in both directions and survive a network drop.', fr: 'Les messages arrivent aussitôt dans les deux sens et survivent à une coupure.' },
    },
  },
  {
    id: 'server-sent-events',
    domain: 'engineering',
    subCategory: { en: 'Real time', fr: 'Temps réel' },
    term: 'Server-Sent Events (SSE)',
    localTerm: { fr: 'Événements envoyés par le serveur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A one-way stream over plain HTTP where the server keeps pushing updates to the browser.',
      fr: 'Un flux à sens unique, en HTTP classique, par lequel le serveur pousse des mises à jour au navigateur.',
    },
    whyItMatters: {
      en: 'It is simpler than WebSockets when only the server needs to talk, as with AI token streaming.',
      fr: 'C’est plus simple qu’un WebSocket quand seul le serveur parle, comme pour le texte d’une IA qui s’affiche.',
    },
    symptoms: {
      en: ['text appearing word by word', 'ChatGPT style streaming', 'live progress bar', 'notifications from server', 'stream the answer'],
      fr: ['texte qui s’écrit mot à mot', 'effet ChatGPT', 'barre de progression en direct', 'notifications du serveur', 'afficher la réponse au fil de l’eau'],
    },
    vaguePrompt: {
      en: 'Make the AI answer appear little by little.',
      fr: 'Fais apparaître la réponse de l’IA petit à petit.',
    },
    promptTemplate: {
      en: 'Stream the answer with Server-Sent Events: text/event-stream response, one event per chunk, a final done event, and close the stream if the user leaves.',
      fr: 'Diffuse la réponse en Server-Sent Events : réponse text/event-stream, un événement par fragment, un événement final done et arrêt du flux si l’utilisateur part.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the AI answer appear little by little.', fr: 'Fais apparaître la réponse de l’IA petit à petit.' },
      precise: { en: 'Stream the response with Server-Sent Events.', fr: 'Diffuse la réponse avec des Server-Sent Events.' },
      outcome: { en: 'Words show up as they are generated, with no extra protocol to run.', fr: 'Les mots s’affichent au fil de la génération, sans protocole supplémentaire.' },
    },
  },
  {
    id: 'optimistic-locking',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Optimistic Locking',
    localTerm: { fr: 'Verrouillage optimiste' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Each row carries a version number, and a save is refused if someone else changed the row since you read it.',
      fr: 'Chaque ligne porte un numéro de version, et l’enregistrement est refusé si quelqu’un l’a modifiée depuis ta lecture.',
    },
    whyItMatters: {
      en: 'It stops one person from silently erasing another person’s edit.',
      fr: 'Ce mot empêche qu’une personne efface en silence la modification d’une autre.',
    },
    symptoms: {
      en: ['two people edit the same record', 'my changes got overwritten', 'last save wins', 'stock went negative', 'concurrent edits'],
      fr: ['deux personnes modifient la même fiche', 'mes changements ont été écrasés', 'le dernier qui enregistre gagne', 'stock négatif', 'modifications simultanées'],
    },
    vaguePrompt: {
      en: 'Stop two users from overwriting each other.',
      fr: 'Empêche deux utilisateurs de s’écraser mutuellement.',
    },
    promptTemplate: {
      en: 'Add optimistic locking: a version column, UPDATE with WHERE id and version, return 409 when no row changes, and show a reload-and-merge message.',
      fr: 'Ajoute un verrouillage optimiste : une colonne version, un UPDATE filtré sur id et version, un code 409 si aucune ligne ne change et un message pour recharger.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop two users from overwriting each other.', fr: 'Empêche deux utilisateurs de s’écraser mutuellement.' },
      precise: { en: 'Protect the record with optimistic locking.', fr: 'Protège la fiche avec un verrouillage optimiste.' },
      outcome: { en: 'The second save gets a conflict warning instead of erasing the first.', fr: 'Le second enregistrement reçoit une alerte de conflit au lieu d’écraser le premier.' },
    },
  },
  {
    id: 'cache-invalidation',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Cache Invalidation',
    localTerm: { fr: 'Invalidation du cache' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Deciding when stored copies of data must be thrown away or refreshed because the original changed.',
      fr: 'Décider quand les copies stockées doivent être jetées ou rafraîchies parce que l’original a changé.',
    },
    whyItMatters: {
      en: 'It explains why users still see old data and forces a clear refresh rule.',
      fr: 'Ce mot explique pourquoi on voit encore d’anciennes données et impose une règle claire de mise à jour.',
    },
    symptoms: {
      en: ['old data still showing', 'need to hard refresh', 'price not updated', 'stale page', 'clear the cache'],
      fr: ['les anciennes données restent', 'il faut forcer l’actualisation', 'le prix n’a pas changé', 'page périmée', 'vider le cache'],
    },
    vaguePrompt: {
      en: 'I updated the price but the site still shows the old one.',
      fr: 'J’ai changé le prix mais le site affiche l’ancien.',
    },
    promptTemplate: {
      en: 'Define cache invalidation for products: tag cached pages by product id, purge the tag on update, keep a 60s stale-while-revalidate fallback, and hash asset filenames.',
      fr: 'Définis l’invalidation du cache produit : étiquette les pages par identifiant, purge l’étiquette à chaque modification, garde un stale-while-revalidate de 60 s et des noms de fichiers hachés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I updated the price but the site still shows the old one.', fr: 'J’ai changé le prix mais le site affiche l’ancien.' },
      precise: { en: 'Invalidate the cache by tag on every update.', fr: 'Invalide le cache par étiquette à chaque modification.' },
      outcome: { en: 'Updates appear right away without giving up caching.', fr: 'Les changements apparaissent vite sans renoncer au cache.' },
    },
  },
  {
    id: 'cdn-edge-caching',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'CDN & Edge Caching',
    localTerm: { fr: 'CDN et cache en périphérie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A network of servers around the world that keeps copies of your files close to visitors.',
      fr: 'Un réseau de serveurs répartis dans le monde qui garde des copies de tes fichiers près des visiteurs.',
    },
    whyItMatters: {
      en: 'It cuts load times far from your server and absorbs traffic spikes.',
      fr: 'Ce mot réduit le temps de chargement loin du serveur et absorbe les pics de trafic.',
    },
    symptoms: {
      en: ['slow from other countries', 'images load slowly', 'site crashes when viral', 'serve files closer', 'Cloudflare'],
      fr: ['lent depuis l’étranger', 'images longues à charger', 'le site tombe quand ça buzze', 'servir les fichiers au plus près', 'Cloudflare'],
    },
    vaguePrompt: {
      en: 'Make my site load fast everywhere.',
      fr: 'Rends mon site rapide partout dans le monde.',
    },
    promptTemplate: {
      en: 'Serve static assets from a CDN with Cache-Control: public, max-age=31536000, immutable for hashed files, and s-maxage=60 with stale-while-revalidate for HTML.',
      fr: 'Sers les fichiers statiques par un CDN : Cache-Control public, max-age=31536000, immutable pour les fichiers hachés, et s-maxage=60 avec stale-while-revalidate pour le HTML.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my site load fast everywhere.', fr: 'Rends mon site rapide partout dans le monde.' },
      precise: { en: 'Put a CDN in front with explicit cache headers.', fr: 'Place un CDN devant avec des en-têtes de cache explicites.' },
      outcome: { en: 'Visitors download from a nearby server and the origin does far less work.', fr: 'Les visiteurs téléchargent depuis un serveur proche et l’origine travaille beaucoup moins.' },
    },
  },
  {
    id: 'serverless-functions',
    domain: 'engineering',
    subCategory: { en: 'Infrastructure', fr: 'Infrastructure' },
    term: 'Serverless Functions',
    localTerm: { fr: 'Fonctions serverless' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Small pieces of server code that the host runs only when called, then shuts down. You manage no server.',
      fr: 'De petits morceaux de code serveur que l’hébergeur exécute seulement à la demande, puis arrête. Tu ne gères aucun serveur.',
    },
    whyItMatters: {
      en: 'It fits occasional backend tasks and bills by use, with limits on duration and state.',
      fr: 'Ce mot convient aux tâches backend ponctuelles, payées à l’usage, avec des limites de durée et de mémoire.',
    },
    symptoms: {
      en: ['backend without a server', 'contact form needs a backend', 'pay only when used', 'Vercel function', 'Lambda'],
      fr: ['un backend sans serveur', 'le formulaire a besoin d’un backend', 'payer seulement à l’usage', 'fonction Vercel', 'Lambda'],
    },
    vaguePrompt: {
      en: 'I need a little backend for my contact form.',
      fr: 'J’ai besoin d’un petit backend pour mon formulaire.',
    },
    promptTemplate: {
      en: 'Create a serverless function for the contact form: validate the body, send the email, keep the API key in env variables, finish under 10s, and store no local state.',
      fr: 'Crée une fonction serverless pour le formulaire : valide les données, envoie l’e-mail, garde la clé en variable d’environnement, termine en moins de 10 s sans état local.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I need a little backend for my contact form.', fr: 'J’ai besoin d’un petit backend pour mon formulaire.' },
      precise: { en: 'Handle the form with one serverless function.', fr: 'Traite le formulaire avec une fonction serverless.' },
      outcome: { en: 'The secret stays on the server side and you pay nothing while idle.', fr: 'Le secret reste côté serveur et tu ne paies rien au repos.' },
    },
  },
  {
    id: 'cold-start',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Cold Start',
    localTerm: { fr: 'Démarrage à froid' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The extra delay on the first request when a serverless function or container has to boot.',
      fr: 'Le délai supplémentaire de la première requête quand une fonction serverless ou un conteneur doit démarrer.',
    },
    whyItMatters: {
      en: 'It names why the app is slow only after a quiet period.',
      fr: 'Ce mot nomme la lenteur qui n’apparaît qu’après une période calme.',
    },
    symptoms: {
      en: ['first load is slow', 'slow after inactivity', 'second click is instant', 'API takes 5 seconds sometimes', 'app sleeps'],
      fr: ['le premier chargement est lent', 'lent après une pause', 'le deuxième clic est instantané', 'l’API met parfois 5 secondes', 'l’appli s’endort'],
    },
    vaguePrompt: {
      en: 'My app is super slow the first time.',
      fr: 'Mon appli est très lente au premier chargement.',
    },
    promptTemplate: {
      en: 'Reduce cold starts: measure boot time, trim dependencies, lazy import heavy libraries, move to an edge runtime where possible, and show a loading state.',
      fr: 'Réduis le démarrage à froid : mesure le temps de boot, allège les dépendances, importe les grosses librairies à la demande, passe à l’edge si possible et affiche un chargement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My app is super slow the first time.', fr: 'Mon appli est très lente au premier chargement.' },
      precise: { en: 'Measure and reduce the function cold start.', fr: 'Mesure et réduis le démarrage à froid de la fonction.' },
      outcome: { en: 'The first request stops feeling broken.', fr: 'La première requête ne donne plus l’impression d’une panne.' },
    },
  },
  {
    id: 'circuit-breaker',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Circuit Breaker',
    localTerm: { fr: 'Disjoncteur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'After repeated failures of a service, your code stops calling it for a while, then tests it again.',
      fr: 'Après des échecs répétés d’un service, le code cesse de l’appeler un moment, puis le teste à nouveau.',
    },
    whyItMatters: {
      en: 'It keeps one broken dependency from dragging down the whole app.',
      fr: 'Ce mot évite qu’une dépendance en panne entraîne toute l’application.',
    },
    symptoms: {
      en: ['external API down freezes my site', 'requests piling up', 'stop calling a dead service', 'timeouts everywhere', 'fallback'],
      fr: ['une API en panne bloque mon site', 'les requêtes s’accumulent', 'arrêter d’appeler un service mort', 'des timeouts partout', 'plan de secours'],
    },
    vaguePrompt: {
      en: 'When the other API is down, my whole app hangs.',
      fr: 'Quand l’API externe tombe, toute mon appli se fige.',
    },
    promptTemplate: {
      en: 'Wrap the provider call in a circuit breaker: 3s timeout, open after 5 failures, stay open 30s, then one trial request, with a cached fallback while open.',
      fr: 'Entoure l’appel d’un circuit breaker : timeout de 3 s, ouverture après 5 échecs, pause de 30 s, puis une requête d’essai, avec une réponse en cache pendant la coupure.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'When the other API is down, my whole app hangs.', fr: 'Quand l’API externe tombe, toute mon appli se fige.' },
      precise: { en: 'Add a circuit breaker with a fallback around that API.', fr: 'Ajoute un disjoncteur avec solution de repli autour de cette API.' },
      outcome: { en: 'The app fails fast and stays usable while the provider is down.', fr: 'L’appli échoue vite et reste utilisable pendant la panne.' },
    },
  },
  {
    id: 'dead-letter-queue',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Dead Letter Queue (DLQ)',
    localTerm: { fr: 'File des messages morts' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A side queue that collects jobs that kept failing, so they can be inspected and replayed.',
      fr: 'Une file à part qui recueille les tâches ayant échoué à répétition, pour les inspecter et les rejouer.',
    },
    whyItMatters: {
      en: 'It prevents failed work from vanishing or looping forever.',
      fr: 'Ce mot évite qu’une tâche ratée disparaisse ou tourne en boucle.',
    },
    symptoms: {
      en: ['job fails silently', 'email never sent', 'retrying forever', 'lost orders', 'queue is stuck'],
      fr: ['tâche qui échoue en silence', 'e-mail jamais parti', 'relance sans fin', 'commandes perdues', 'file bloquée'],
    },
    vaguePrompt: {
      en: 'Some background tasks disappear when they fail.',
      fr: 'Certaines tâches de fond disparaissent quand elles échouent.',
    },
    promptTemplate: {
      en: 'Add a dead letter queue: after 5 failed attempts move the job there with its error and payload, alert the team, and provide a replay command.',
      fr: 'Ajoute une dead letter queue : après 5 échecs, déplace la tâche avec son erreur et ses données, alerte l’équipe et prévois une commande pour la rejouer.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Some background tasks disappear when they fail.', fr: 'Certaines tâches de fond disparaissent quand elles échouent.' },
      precise: { en: 'Send exhausted jobs to a dead letter queue.', fr: 'Envoie les tâches épuisées vers une dead letter queue.' },
      outcome: { en: 'Nothing is lost, and you can fix the bug then replay.', fr: 'Rien n’est perdu : tu corriges le bug puis tu rejoues.' },
    },
  },
  {
    id: 'cursor-vs-offset-pagination',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Cursor vs Offset Pagination',
    localTerm: { fr: 'Pagination par curseur ou par décalage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Offset skips a number of rows. A cursor resumes after the last item seen, which stays fast and stable as data changes.',
      fr: 'Le décalage saute un nombre de lignes. Le curseur reprend après le dernier élément vu, ce qui reste rapide et stable quand les données bougent.',
    },
    whyItMatters: {
      en: 'It decides whether infinite scroll shows duplicates and slows down on deep pages.',
      fr: 'Ce choix décide si le défilement infini montre des doublons et ralentit loin dans la liste.',
    },
    symptoms: {
      en: ['duplicate items when scrolling', 'page 500 is slow', 'infinite scroll', 'load more button', 'list of thousands'],
      fr: ['doublons en faisant défiler', 'la page 500 est lente', 'défilement infini', 'bouton voir plus', 'liste de milliers d’éléments'],
    },
    vaguePrompt: {
      en: 'Load the posts little by little as I scroll.',
      fr: 'Charge les posts petit à petit quand je fais défiler.',
    },
    promptTemplate: {
      en: 'Use cursor pagination: order by created_at then id, return 20 items and a nextCursor, index those columns, and keep offset only for the small admin table.',
      fr: 'Utilise une pagination par curseur : tri sur created_at puis id, 20 éléments et un nextCursor, index sur ces colonnes, et garde le décalage pour le petit tableau d’administration.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Load the posts little by little as I scroll.', fr: 'Charge les posts petit à petit quand je fais défiler.' },
      precise: { en: 'Paginate the feed with a cursor, not an offset.', fr: 'Pagine le fil avec un curseur, pas avec un décalage.' },
      outcome: { en: 'New posts no longer shift the list and deep pages stay fast.', fr: 'Les nouveaux posts ne décalent plus la liste et les pages lointaines restent rapides.' },
    },
  },
  {
    id: 'rbac',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'RBAC (Role-Based Access Control)',
    localTerm: { fr: 'Contrôle d’accès par rôles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Permissions are attached to roles such as admin or member, and each user receives a role.',
      fr: 'Les droits sont attachés à des rôles comme administrateur ou membre, et chaque utilisateur reçoit un rôle.',
    },
    whyItMatters: {
      en: 'It states who may do what, enforced by the server and not just by hiding buttons.',
      fr: 'Ce mot précise qui peut faire quoi, vérifié par le serveur et pas seulement en cachant des boutons.',
    },
    symptoms: {
      en: ['admin only page', 'members can delete everything', 'different permissions', 'hide buttons for some', 'team roles'],
      fr: ['page réservée aux admins', 'tout le monde peut supprimer', 'droits différents', 'cacher des boutons', 'rôles dans une équipe'],
    },
    vaguePrompt: {
      en: 'Only admins should be able to delete stuff.',
      fr: 'Seuls les admins doivent pouvoir supprimer des choses.',
    },
    promptTemplate: {
      en: 'Implement RBAC with roles owner, admin, member: a permission matrix, checks on every server route and database policy, 403 on refusal, and tests per role.',
      fr: 'Mets en place un RBAC avec les rôles owner, admin et member : matrice de droits, contrôle sur chaque route serveur et politique de base, code 403 en cas de refus et tests par rôle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Only admins should be able to delete stuff.', fr: 'Seuls les admins doivent pouvoir supprimer des choses.' },
      precise: { en: 'Enforce role-based permissions on the server.', fr: 'Applique les droits par rôle côté serveur.' },
      outcome: { en: 'A member calling the delete URL directly is now refused.', fr: 'Un membre qui appelle directement l’URL de suppression est désormais refusé.' },
    },
  },
  {
    id: 'cors',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'CORS',
    localTerm: { fr: 'Partage de ressources entre origines' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A browser rule that blocks a web page from reading another domain’s response unless that server allows it.',
      fr: 'Une règle du navigateur qui empêche une page de lire la réponse d’un autre domaine sans l’autorisation de ce serveur.',
    },
    whyItMatters: {
      en: 'It points the fix to the server’s headers, not to the front-end code.',
      fr: 'Ce mot indique que la correction se fait dans les en-têtes du serveur, pas dans le front.',
    },
    symptoms: {
      en: ['blocked by CORS policy', 'works in Postman not in browser', 'console red error', 'frontend cannot call API', 'Access-Control-Allow-Origin'],
      fr: ['bloqué par la politique CORS', 'marche dans Postman pas dans le navigateur', 'erreur rouge dans la console', 'le front n’appelle pas l’API', 'Access-Control-Allow-Origin'],
    },
    vaguePrompt: {
      en: 'I get a weird red error when my site calls my API.',
      fr: 'J’ai une erreur rouge bizarre quand mon site appelle mon API.',
    },
    promptTemplate: {
      en: 'Fix CORS on the API: allow only our front-end origins, handle the OPTIONS preflight, permit the needed headers, and never combine a wildcard with credentials.',
      fr: 'Corrige le CORS de l’API : autorise seulement les origines de notre front, gère la requête OPTIONS préalable et les en-têtes requis, sans jamais combiner joker et cookies.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I get a weird red error when my site calls my API.', fr: 'J’ai une erreur rouge bizarre quand mon site appelle mon API.' },
      precise: { en: 'Configure CORS with an explicit origin allowlist.', fr: 'Configure le CORS avec une liste d’origines autorisées.' },
      outcome: { en: 'The browser accepts the call without opening the API to every website.', fr: 'Le navigateur accepte l’appel sans ouvrir l’API à tous les sites.' },
    },
  },
  {
    id: 'jwt-session-cookies',
    domain: 'engineering',
    subCategory: { en: 'Authentication', fr: 'Authentification' },
    term: 'JWT & Session Cookies',
    localTerm: { fr: 'JWT et cookies de session' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two ways to remember a logged-in user: a signed token carrying data, or a random id in a cookie looked up on the server.',
      fr: 'Deux façons de retenir un utilisateur connecté : un jeton signé qui contient les infos, ou un identifiant aléatoire en cookie retrouvé côté serveur.',
    },
    whyItMatters: {
      en: 'It settles how logout, expiry and token theft are handled.',
      fr: 'Ce choix règle la déconnexion, l’expiration et le vol de jeton.',
    },
    symptoms: {
      en: ['logged out on refresh', 'stay signed in', 'token in localStorage', 'log out everywhere', 'session expires'],
      fr: ['déconnecté en actualisant', 'rester connecté', 'jeton dans localStorage', 'déconnexion partout', 'la session expire'],
    },
    vaguePrompt: {
      en: 'Keep people logged in when they come back.',
      fr: 'Garde les gens connectés quand ils reviennent.',
    },
    promptTemplate: {
      en: 'Use server sessions in an HttpOnly, Secure, SameSite=Lax cookie: 30-day sliding expiry, rotate the id at login, delete it on logout, and keep no token in localStorage.',
      fr: 'Utilise des sessions serveur dans un cookie HttpOnly, Secure, SameSite=Lax : expiration glissante de 30 jours, nouvel identifiant à la connexion, suppression à la déconnexion, rien dans localStorage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Keep people logged in when they come back.', fr: 'Garde les gens connectés quand ils reviennent.' },
      precise: { en: 'Store the session in a secure HttpOnly cookie.', fr: 'Conserve la session dans un cookie HttpOnly sécurisé.' },
      outcome: { en: 'Users stay signed in and page scripts cannot read the credential.', fr: 'Les utilisateurs restent connectés et les scripts de la page ne peuvent pas lire l’identifiant.' },
    },
  },
  {
    id: 'oauth-social-login',
    domain: 'engineering',
    subCategory: { en: 'Authentication', fr: 'Authentification' },
    term: 'OAuth 2.0 / Social Login',
    localTerm: { fr: 'Connexion via un compte tiers' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Users sign in through Google, GitHub or another provider, which confirms who they are without sharing their password.',
      fr: 'L’utilisateur se connecte avec Google, GitHub ou un autre service, qui confirme son identité sans partager le mot de passe.',
    },
    whyItMatters: {
      en: 'It removes password friction at signup and password storage on your side.',
      fr: 'Ce mot supprime la friction du mot de passe à l’inscription et son stockage chez toi.',
    },
    symptoms: {
      en: ['sign in with Google', 'no new password', 'GitHub login', 'signup too long', 'redirect URI mismatch'],
      fr: ['se connecter avec Google', 'sans nouveau mot de passe', 'connexion GitHub', 'inscription trop longue', 'erreur redirect URI'],
    },
    vaguePrompt: {
      en: 'Add a button to log in with Google.',
      fr: 'Ajoute un bouton pour se connecter avec Google.',
    },
    promptTemplate: {
      en: 'Add Google login with OAuth 2.0 and OpenID Connect: authorization code flow with PKCE, verified state, exact redirect URI, minimal scopes, and account linking by verified email.',
      fr: 'Ajoute la connexion Google en OAuth 2.0 et OpenID Connect : flux code avec PKCE, state vérifié, URI de retour exacte, permissions minimales et rattachement par e-mail vérifié.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a button to log in with Google.', fr: 'Ajoute un bouton pour se connecter avec Google.' },
      precise: { en: 'Implement Google sign-in with OAuth and PKCE.', fr: 'Implémente la connexion Google avec OAuth et PKCE.' },
      outcome: { en: 'One click creates the account and no password ever reaches your app.', fr: 'Un clic crée le compte et aucun mot de passe ne passe par ton appli.' },
    },
  },
  {
    id: 'ssr-csr-ssg',
    domain: 'engineering',
    subCategory: { en: 'Rendering', fr: 'Rendu' },
    term: 'SSR vs CSR vs SSG',
    localTerm: { fr: 'Rendu serveur, client ou statique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Where the HTML is built: on the server per request, in the browser, or once at build time.',
      fr: 'L’endroit où le HTML est fabriqué : sur le serveur à chaque demande, dans le navigateur, ou une fois à la compilation.',
    },
    whyItMatters: {
      en: 'It drives SEO, first-load speed and hosting cost.',
      fr: 'Ce choix pilote le référencement, la vitesse du premier affichage et le coût d’hébergement.',
    },
    symptoms: {
      en: ['Google does not see my content', 'white screen at first', 'blog needs SEO', 'pre-render pages', 'Next.js rendering mode'],
      fr: ['Google ne voit pas mon contenu', 'écran blanc au début', 'mon blog doit être référencé', 'pré-générer les pages', 'mode de rendu Next.js'],
    },
    vaguePrompt: {
      en: 'Make my blog show up on Google.',
      fr: 'Fais que mon blog apparaisse sur Google.',
    },
    promptTemplate: {
      en: 'Render blog posts as SSG with revalidation every hour, the account page as SSR, and keep CSR only for the interactive dashboard.',
      fr: 'Génère les articles en SSG avec revalidation toutes les heures, rends la page compte en SSR et garde le CSR pour le tableau de bord interactif.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my blog show up on Google.', fr: 'Fais que mon blog apparaisse sur Google.' },
      precise: { en: 'Choose SSG, SSR or CSR route by route.', fr: 'Choisis SSG, SSR ou CSR page par page.' },
      outcome: { en: 'Crawlers and visitors get ready HTML where it matters.', fr: 'Robots et visiteurs reçoivent un HTML prêt là où ça compte.' },
    },
  },
  {
    id: 'hydration',
    domain: 'engineering',
    subCategory: { en: 'Rendering', fr: 'Rendu' },
    term: 'Hydration',
    localTerm: { fr: 'Hydratation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The browser attaches JavaScript to server-rendered HTML so the page becomes interactive.',
      fr: 'Le navigateur branche le JavaScript sur le HTML rendu par le serveur pour rendre la page interactive.',
    },
    whyItMatters: {
      en: 'It names the bug where the page looks ready but clicks do nothing, or server and client disagree.',
      fr: 'Ce mot nomme le bug où la page semble prête mais ne répond pas, ou quand serveur et client ne concordent pas.',
    },
    symptoms: {
      en: ['hydration mismatch error', 'button not clickable at first', 'content flickers', 'text changes after load', 'React warning'],
      fr: ['erreur hydration mismatch', 'bouton inactif au début', 'contenu qui clignote', 'texte qui change après chargement', 'avertissement React'],
    },
    vaguePrompt: {
      en: 'I get a React error about the server and client not matching.',
      fr: 'J’ai une erreur React qui dit que serveur et client ne correspondent pas.',
    },
    promptTemplate: {
      en: 'Fix the hydration mismatch: remove Date.now, random and window access from the first render, move them into an effect, and hydrate only the interactive islands.',
      fr: 'Corrige l’erreur d’hydratation : retire Date.now, aléatoire et accès à window du premier rendu, déplace-les dans un effet et n’hydrate que les zones interactives.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I get a React error about the server and client not matching.', fr: 'J’ai une erreur React qui dit que serveur et client ne correspondent pas.' },
      precise: { en: 'Make the first client render match the server HTML.', fr: 'Fais correspondre le premier rendu client au HTML serveur.' },
      outcome: { en: 'The warning disappears and the page stops jumping on load.', fr: 'L’avertissement disparaît et la page ne saute plus au chargement.' },
    },
  },
  {
    id: 'n-plus-one-query',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'N+1 Query Problem',
    localTerm: { fr: 'Problème des requêtes N+1' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One query fetches a list, then one more query runs for every item in it.',
      fr: 'Une requête récupère une liste, puis une requête de plus part pour chaque élément.',
    },
    whyItMatters: {
      en: 'It explains a page that is fine with 10 rows and crawls with 1,000.',
      fr: 'Ce mot explique une page correcte avec 10 lignes et très lente avec 1 000.',
    },
    symptoms: {
      en: ['slow list page', 'hundreds of database queries', 'slower as data grows', 'query inside a loop', 'ORM too slow'],
      fr: ['page de liste lente', 'des centaines de requêtes', 'de plus en plus lent', 'requête dans une boucle', 'ORM trop lent'],
    },
    vaguePrompt: {
      en: 'My list page gets slower and slower.',
      fr: 'Ma page de liste devient de plus en plus lente.',
    },
    promptTemplate: {
      en: 'Fix the N+1 query: log SQL for this page, load authors with a join or a single IN query, and add a test that caps the page at 3 queries.',
      fr: 'Corrige le N+1 : journalise le SQL de la page, charge les auteurs par jointure ou une seule requête IN et ajoute un test limitant la page à 3 requêtes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My list page gets slower and slower.', fr: 'Ma page de liste devient de plus en plus lente.' },
      precise: { en: 'Replace the per-row queries with one batched query.', fr: 'Remplace les requêtes ligne par ligne par une requête groupée.' },
      outcome: { en: 'Hundreds of queries collapse into two or three.', fr: 'Des centaines de requêtes se réduisent à deux ou trois.' },
    },
  },
  {
    id: 'database-indexing',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Database Indexing',
    localTerm: { fr: 'Index de base de données' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A sorted lookup structure that lets the database find rows without reading the whole table.',
      fr: 'Une structure triée qui permet à la base de trouver des lignes sans lire toute la table.',
    },
    whyItMatters: {
      en: 'It is often the cheapest fix for slow queries.',
      fr: 'C’est souvent la correction la moins chère pour des requêtes lentes.',
    },
    symptoms: {
      en: ['search takes seconds', 'query slow on big table', 'full table scan', 'filter is slow', 'database CPU high'],
      fr: ['la recherche met des secondes', 'lent sur une grosse table', 'lecture de toute la table', 'filtre lent', 'processeur de la base saturé'],
    },
    vaguePrompt: {
      en: 'The search is too slow now that I have lots of users.',
      fr: 'La recherche est trop lente maintenant que j’ai beaucoup d’utilisateurs.',
    },
    promptTemplate: {
      en: 'Run EXPLAIN ANALYZE on the slow query, add a composite index matching its WHERE and ORDER BY, create it concurrently, and show the plan before and after.',
      fr: 'Lance EXPLAIN ANALYZE sur la requête lente, ajoute un index composite calqué sur son WHERE et son ORDER BY, crée-le sans bloquer et montre le plan avant et après.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The search is too slow now that I have lots of users.', fr: 'La recherche est trop lente maintenant que j’ai beaucoup d’utilisateurs.' },
      precise: { en: 'Add the right index after reading the query plan.', fr: 'Ajoute le bon index après lecture du plan de requête.' },
      outcome: { en: 'The database jumps straight to the rows it needs.', fr: 'La base va directement aux lignes utiles.' },
    },
  },
  {
    id: 'schema-migration',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Schema Migration',
    localTerm: { fr: 'Migration de schéma' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A versioned script that changes the database structure in a repeatable way.',
      fr: 'Un script versionné qui modifie la structure de la base de façon reproductible.',
    },
    whyItMatters: {
      en: 'It keeps every environment identical and protects existing data during changes.',
      fr: 'Ce mot garde tous les environnements identiques et protège les données existantes.',
    },
    symptoms: {
      en: ['add a column in production', 'database differs from my laptop', 'lost data after change', 'rename a field', 'Prisma migrate'],
      fr: ['ajouter une colonne en production', 'base différente de mon ordi', 'données perdues après un changement', 'renommer un champ', 'Prisma migrate'],
    },
    vaguePrompt: {
      en: 'Change the database to add a new field.',
      fr: 'Modifie la base pour ajouter un champ.',
    },
    promptTemplate: {
      en: 'Write a schema migration: add the column as nullable, backfill in batches, then make it required in a second release, with a tested rollback and a backup first.',
      fr: 'Écris une migration : ajoute la colonne en optionnel, remplis-la par lots, rends-la obligatoire dans une seconde livraison, avec retour arrière testé et sauvegarde préalable.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Change the database to add a new field.', fr: 'Modifie la base pour ajouter un champ.' },
      precise: { en: 'Ship the change as an expand-then-contract migration.', fr: 'Livre le changement en migration progressive.' },
      outcome: { en: 'The live app keeps running while the structure changes.', fr: 'L’application reste en ligne pendant que la structure change.' },
    },
  },
  {
    id: 'transaction-acid',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Transaction & ACID',
    localTerm: { fr: 'Transaction et propriétés ACID' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A group of database operations that all succeed or all fail. ACID names the guarantees: atomic, consistent, isolated, durable.',
      fr: 'Un groupe d’opérations qui réussissent toutes ou échouent toutes. ACID désigne les garanties : atomicité, cohérence, isolation, durabilité.',
    },
    whyItMatters: {
      en: 'It prevents half-finished writes such as money taken but no order created.',
      fr: 'Ce mot évite les écritures à moitié faites, comme un débit sans commande créée.',
    },
    symptoms: {
      en: ['order created without payment', 'half saved data', 'balance wrong', 'crash in the middle', 'all or nothing'],
      fr: ['commande sans paiement', 'données à moitié enregistrées', 'solde faux', 'plantage au milieu', 'tout ou rien'],
    },
    vaguePrompt: {
      en: 'Sometimes the order is saved but the stock is not updated.',
      fr: 'Parfois la commande est enregistrée mais le stock ne bouge pas.',
    },
    promptTemplate: {
      en: 'Wrap order creation and stock decrement in one database transaction, roll back on any error, lock the stock row, and send the email only after commit.',
      fr: 'Place la création de commande et la baisse du stock dans une seule transaction, annule tout à la moindre erreur, verrouille la ligne de stock et envoie l’e-mail après validation.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Sometimes the order is saved but the stock is not updated.', fr: 'Parfois la commande est enregistrée mais le stock ne bouge pas.' },
      precise: { en: 'Make these writes atomic with a transaction.', fr: 'Rends ces écritures atomiques avec une transaction.' },
      outcome: { en: 'Either everything is saved or nothing is.', fr: 'Soit tout est enregistré, soit rien.' },
    },
  },
  {
    id: 'soft-delete',
    domain: 'engineering',
    subCategory: { en: 'Data and database', fr: 'Données et base' },
    term: 'Soft Delete',
    localTerm: { fr: 'Suppression douce' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A record is marked as deleted and hidden, but kept in the database.',
      fr: 'L’enregistrement est marqué comme supprimé et caché, mais conservé en base.',
    },
    whyItMatters: {
      en: 'It makes mistakes reversible and keeps history, as long as queries filter it out.',
      fr: 'Ce choix rend les erreurs réversibles et garde l’historique, à condition de filtrer les requêtes.',
    },
    symptoms: {
      en: ['undo delete', 'trash folder', 'user deleted by mistake', 'restore a project', 'keep history'],
      fr: ['annuler une suppression', 'corbeille', 'supprimé par erreur', 'restaurer un projet', 'garder l’historique'],
    },
    vaguePrompt: {
      en: 'Let users get back things they deleted.',
      fr: 'Permets de récupérer ce qui a été supprimé.',
    },
    promptTemplate: {
      en: 'Use soft delete: a deleted_at column, exclude it from every query by default, add Restore and a trash view, and purge for good after 30 days.',
      fr: 'Utilise le soft delete : colonne deleted_at, exclue par défaut de toutes les requêtes, bouton Restaurer, corbeille et purge définitive après 30 jours.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Let users get back things they deleted.', fr: 'Permets de récupérer ce qui a été supprimé.' },
      precise: { en: 'Soft delete with a 30-day restore window.', fr: 'Suppression douce avec 30 jours pour restaurer.' },
      outcome: { en: 'A misclick is undone in one action instead of needing a backup.', fr: 'Une erreur de clic s’annule en un geste au lieu d’exiger une sauvegarde.' },
    },
  },
  {
    id: 'environment-variables-secrets',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'Environment Variables & Secrets',
    localTerm: { fr: 'Variables d’environnement et secrets' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Settings and keys supplied to the app from outside the code, so passwords are never written in the repository.',
      fr: 'Des réglages et des clés fournis à l’application hors du code, pour que les mots de passe ne soient jamais dans le dépôt.',
    },
    whyItMatters: {
      en: 'It prevents leaked API keys, one of the most expensive beginner mistakes.',
      fr: 'Ce mot évite la fuite de clés d’API, l’une des erreurs de débutant les plus coûteuses.',
    },
    symptoms: {
      en: ['API key in the code', 'key leaked on GitHub', '.env file', 'different keys for prod', 'secret visible in the browser'],
      fr: ['clé API dans le code', 'clé publiée sur GitHub', 'fichier .env', 'clés différentes en production', 'secret visible dans le navigateur'],
    },
    vaguePrompt: {
      en: 'Where do I put my API key so it works?',
      fr: 'Où mettre ma clé API pour que ça marche ?',
    },
    promptTemplate: {
      en: 'Move secrets to environment variables: .env ignored by git, a .env.example without values, host-managed secrets in production, no secret in client bundles, and rotate the leaked key.',
      fr: 'Passe les secrets en variables d’environnement : .env ignoré par git, un .env.example sans valeurs, secrets gérés par l’hébergeur, aucun côté client et rotation de la clé exposée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Where do I put my API key so it works?', fr: 'Où mettre ma clé API pour que ça marche ?' },
      precise: { en: 'Keep every secret server-side in environment variables.', fr: 'Garde chaque secret côté serveur en variable d’environnement.' },
      outcome: { en: 'The repository and the browser no longer contain any key.', fr: 'Ni le dépôt ni le navigateur ne contiennent de clé.' },
    },
  },
  {
    id: 'sql-injection-xss',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'SQL Injection / XSS',
    localTerm: { fr: 'Injection SQL et XSS' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Attacks where user input is run as code: as a database command, or as a script in another visitor’s browser.',
      fr: 'Des attaques où une saisie est exécutée comme du code : commande de base de données, ou script dans le navigateur d’un autre visiteur.',
    },
    whyItMatters: {
      en: 'They can leak your database or hijack accounts, so they must be blocked by design.',
      fr: 'Elles peuvent faire fuiter la base ou voler des comptes, il faut donc les bloquer par conception.',
    },
    symptoms: {
      en: ['user input in a query', 'script tag in comments', 'site got hacked', 'string concatenation SQL', 'innerHTML'],
      fr: ['saisie mise dans une requête', 'balise script en commentaire', 'site piraté', 'SQL fabriqué par concaténation', 'innerHTML'],
    },
    vaguePrompt: {
      en: 'Make my forms secure.',
      fr: 'Sécurise mes formulaires.',
    },
    promptTemplate: {
      en: 'Prevent SQL injection with parameterized queries only, and XSS by escaping output, banning raw innerHTML, sanitizing rich text, and adding tests with malicious payloads.',
      fr: 'Bloque l’injection SQL avec des requêtes paramétrées, et le XSS en échappant l’affichage, en interdisant innerHTML brut, en nettoyant le texte riche, avec des tests d’attaque.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my forms secure.', fr: 'Sécurise mes formulaires.' },
      precise: { en: 'Fix SQL injection and XSS at their source.', fr: 'Corrige l’injection SQL et le XSS à la source.' },
      outcome: { en: 'A malicious entry is stored as plain text and never executed.', fr: 'Une saisie malveillante reste du texte et n’est jamais exécutée.' },
    },
  },
  {
    id: 'csrf-protection',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'CSRF Protection',
    localTerm: { fr: 'Protection CSRF' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Defense against a malicious site that makes a logged-in browser send a request to your app.',
      fr: 'La défense contre un site malveillant qui fait envoyer à un navigateur connecté une requête vers ton application.',
    },
    whyItMatters: {
      en: 'It stops actions performed in the user’s name without their knowledge.',
      fr: 'Ce mot bloque les actions faites au nom de l’utilisateur à son insu.',
    },
    symptoms: {
      en: ['forged form submission', 'action done without clicking', 'cookie auth security', 'SameSite', 'CSRF token missing'],
      fr: ['formulaire envoyé à ton insu', 'action faite sans cliquer', 'sécurité des cookies', 'SameSite', 'jeton CSRF manquant'],
    },
    vaguePrompt: {
      en: 'Stop other websites from doing things on my users\' accounts.',
      fr: 'Empêche d’autres sites d’agir sur les comptes de mes utilisateurs.',
    },
    promptTemplate: {
      en: 'Add CSRF protection: SameSite=Lax session cookies, a CSRF token on every state-changing request, an Origin header check, and no changes through GET.',
      fr: 'Ajoute une protection CSRF : cookies SameSite=Lax, jeton sur chaque requête qui modifie, contrôle de l’en-tête Origin et aucune modification en GET.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Stop other websites from doing things on my users\' accounts.', fr: 'Empêche d’autres sites d’agir sur les comptes de mes utilisateurs.' },
      precise: { en: 'Protect state-changing routes against CSRF.', fr: 'Protège contre le CSRF les routes qui modifient.' },
      outcome: { en: 'Requests forged from another site are rejected.', fr: 'Les requêtes forgées depuis un autre site sont rejetées.' },
    },
  },
  {
    id: 'content-security-policy',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'Content Security Policy (CSP)',
    localTerm: { fr: 'Politique de sécurité du contenu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An HTTP header that lists which sources of scripts, styles and images the browser may load.',
      fr: 'Un en-tête HTTP qui liste les sources de scripts, styles et images que le navigateur a le droit de charger.',
    },
    whyItMatters: {
      en: 'It limits the damage if a malicious script slips into a page.',
      fr: 'Ce mot limite les dégâts si un script malveillant se glisse dans une page.',
    },
    symptoms: {
      en: ['security scan complains', 'block unknown scripts', 'security headers', 'refused to load script', 'harden the site'],
      fr: ['le scan de sécurité râle', 'bloquer les scripts inconnus', 'en-têtes de sécurité', 'refus de charger un script', 'durcir le site'],
    },
    vaguePrompt: {
      en: 'Block strange scripts from running on my site.',
      fr: 'Bloque les scripts inconnus sur mon site.',
    },
    promptTemplate: {
      en: 'Add a Content Security Policy: default-src \'self\', scripts with nonces, explicit third parties, frame-ancestors \'none\', start in report-only mode, then enforce.',
      fr: 'Ajoute une Content Security Policy : default-src \'self\', scripts avec nonce, tiers listés, frame-ancestors \'none\', d’abord en mode rapport puis appliquée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Block strange scripts from running on my site.', fr: 'Bloque les scripts inconnus sur mon site.' },
      precise: { en: 'Ship a strict CSP, report-only first.', fr: 'Déploie une CSP stricte, d’abord en mode rapport.' },
      outcome: { en: 'Unlisted scripts are blocked by the browser itself.', fr: 'Les scripts non listés sont bloqués par le navigateur lui-même.' },
    },
  },
  {
    id: 'input-sanitization',
    domain: 'engineering',
    subCategory: { en: 'Security', fr: 'Sécurité' },
    term: 'Input Sanitization',
    localTerm: { fr: 'Nettoyage des saisies' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Removing or neutralizing dangerous or unwanted content from user input before using it.',
      fr: 'Retirer ou neutraliser le contenu dangereux ou indésirable d’une saisie avant de l’utiliser.',
    },
    whyItMatters: {
      en: 'It complements validation: validation rejects, sanitization cleans what you accept.',
      fr: 'Il complète la validation : la validation refuse, le nettoyage assainit ce qu’on accepte.',
    },
    symptoms: {
      en: ['users paste weird HTML', 'broken layout from comments', 'strange characters', 'file upload risk', 'clean the text'],
      fr: ['des gens collent du HTML bizarre', 'mise en page cassée par un commentaire', 'caractères étranges', 'envoi de fichiers risqué', 'nettoyer le texte'],
    },
    vaguePrompt: {
      en: 'Clean what users type before saving it.',
      fr: 'Nettoie ce que les gens écrivent avant de l’enregistrer.',
    },
    promptTemplate: {
      en: 'Sanitize rich text with a maintained library and an allowlist of tags, trim and normalize fields, cap lengths, check file types by content, and escape at display.',
      fr: 'Nettoie le texte riche avec une librairie maintenue et une liste de balises autorisées, normalise les champs, limite les longueurs, vérifie les fichiers par leur contenu et échappe à l’affichage.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Clean what users type before saving it.', fr: 'Nettoie ce que les gens écrivent avant de l’enregistrer.' },
      precise: { en: 'Sanitize rich input with an allowlist.', fr: 'Assainis les saisies riches avec une liste d’autorisation.' },
      outcome: { en: 'Formatting survives while scripts and junk are stripped.', fr: 'La mise en forme reste, les scripts et les déchets disparaissent.' },
    },
  },
  {
    id: 'graceful-degradation',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Graceful Degradation',
    localTerm: { fr: 'Dégradation élégante' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'When a part fails, the app keeps working with fewer features instead of breaking entirely.',
      fr: 'Quand une partie tombe, l’application continue avec moins de fonctions au lieu de s’écrouler.',
    },
    whyItMatters: {
      en: 'It tells the agent to plan what the user sees during a failure.',
      fr: 'Ce mot demande à l’agent de prévoir ce que voit l’utilisateur pendant une panne.',
    },
    symptoms: {
      en: ['whole page crashes for one widget', 'white screen error', 'works without that service', 'fallback content', 'offline behavior'],
      fr: ['toute la page plante pour un bloc', 'écran blanc', 'marcher sans ce service', 'contenu de secours', 'comportement hors ligne'],
    },
    vaguePrompt: {
      en: 'One broken widget should not kill the page.',
      fr: 'Un bloc cassé ne doit pas faire planter la page.',
    },
    promptTemplate: {
      en: 'Design graceful degradation: an error boundary per widget, cached or placeholder content when recommendations fail, a Retry button, and checkout that never depends on them.',
      fr: 'Prévois une dégradation élégante : une error boundary par bloc, du contenu en cache si les recommandations échouent, un bouton Réessayer et un paiement qui n’en dépend jamais.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'One broken widget should not kill the page.', fr: 'Un bloc cassé ne doit pas faire planter la page.' },
      precise: { en: 'Isolate failures with per-section fallbacks.', fr: 'Isole les pannes avec un repli par section.' },
      outcome: { en: 'The page stays usable and only the broken block shows a message.', fr: 'La page reste utilisable et seul le bloc en panne affiche un message.' },
    },
  },
  {
    id: 'retry-exponential-backoff',
    domain: 'engineering',
    subCategory: { en: 'Reliability', fr: 'Fiabilité' },
    term: 'Retry with Exponential Backoff',
    localTerm: { fr: 'Relance à délai exponentiel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A failed call is tried again after waits that grow each time, such as 1, 2 then 4 seconds, with some randomness.',
      fr: 'Un appel raté est relancé après des attentes qui grandissent, par exemple 1, 2 puis 4 secondes, avec un peu de hasard.',
    },
    whyItMatters: {
      en: 'It absorbs brief outages without hammering a struggling service.',
      fr: 'Ce mot absorbe les coupures brèves sans marteler un service en difficulté.',
    },
    symptoms: {
      en: ['random network errors', 'try again automatically', '429 from the API', 'flaky requests', 'hammering the server'],
      fr: ['erreurs réseau au hasard', 'réessayer tout seul', 'erreur 429 de l’API', 'requêtes capricieuses', 'marteler le serveur'],
    },
    vaguePrompt: {
      en: 'If the request fails, just try again.',
      fr: 'Si la requête échoue, réessaie.',
    },
    promptTemplate: {
      en: 'Retry with exponential backoff and jitter: max 4 attempts, only on timeouts, 429 and 5xx, honor Retry-After, and only for idempotent calls.',
      fr: 'Relance avec délai exponentiel et aléa : 4 essais maximum, seulement sur timeout, 429 et 5xx, en respectant Retry-After et uniquement sur les appels idempotents.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'If the request fails, just try again.', fr: 'Si la requête échoue, réessaie.' },
      precise: { en: 'Retry safely with exponential backoff and jitter.', fr: 'Relance proprement avec délai exponentiel et aléa.' },
      outcome: { en: 'Temporary errors heal themselves without creating a storm.', fr: 'Les erreurs passagères se résorbent sans créer de tempête.' },
    },
  },
  {
    id: 'structured-logging',
    domain: 'engineering',
    subCategory: { en: 'Operations', fr: 'Exploitation' },
    term: 'Structured Logging',
    localTerm: { fr: 'Journalisation structurée' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Logs written as fields, usually JSON, instead of free sentences, so they can be searched and filtered.',
      fr: 'Des journaux écrits sous forme de champs, souvent en JSON, au lieu de phrases libres, pour les chercher et les filtrer.',
    },
    whyItMatters: {
      en: 'It turns debugging in production into a query rather than a guess.',
      fr: 'Ce mot transforme le débogage en production en recherche précise au lieu de devinettes.',
    },
    symptoms: {
      en: ['cannot find the error', 'console.log everywhere', 'what happened to this user', 'logs unreadable', 'production debugging'],
      fr: ['impossible de retrouver l’erreur', 'des console.log partout', 'qu’est-il arrivé à cet utilisateur', 'journaux illisibles', 'déboguer en production'],
    },
    vaguePrompt: {
      en: 'Add logs so I know what happens.',
      fr: 'Ajoute des logs pour que je sache ce qui se passe.',
    },
    promptTemplate: {
      en: 'Replace console.log with structured JSON logging: level, event, request_id, user_id, duration_ms and error stack, with no passwords, tokens or personal data.',
      fr: 'Remplace les console.log par des logs JSON structurés : niveau, événement, request_id, user_id, duration_ms et pile d’erreur, sans mot de passe, jeton ni donnée personnelle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add logs so I know what happens.', fr: 'Ajoute des logs pour que je sache ce qui se passe.' },
      precise: { en: 'Emit structured logs with a request id.', fr: 'Émets des logs structurés avec un identifiant de requête.' },
      outcome: { en: 'One filter shows everything that happened in a single request.', fr: 'Un seul filtre montre tout le déroulé d’une requête.' },
    },
  },
  {
    id: 'observability-tracing',
    domain: 'engineering',
    subCategory: { en: 'Operations', fr: 'Exploitation' },
    term: 'Observability / Tracing',
    localTerm: { fr: 'Observabilité et traçage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The ability to understand a running system from its logs, metrics and traces. A trace follows one request through every service.',
      fr: 'La capacité à comprendre un système en marche grâce à ses logs, métriques et traces. Une trace suit une requête à travers chaque service.',
    },
    whyItMatters: {
      en: 'It shows where time is lost and what broke without guessing.',
      fr: 'Ce mot montre où le temps se perd et ce qui casse sans deviner.',
    },
    symptoms: {
      en: ['where is it slow', 'error I cannot reproduce', 'monitoring dashboard', 'alerts when it breaks', 'OpenTelemetry'],
      fr: ['où est-ce que ça rame', 'erreur impossible à reproduire', 'tableau de surveillance', 'alerte en cas de panne', 'OpenTelemetry'],
    },
    vaguePrompt: {
      en: 'I want to know why the app is slow.',
      fr: 'Je veux savoir pourquoi l’appli est lente.',
    },
    promptTemplate: {
      en: 'Instrument the app with OpenTelemetry: trace each request across API, database and external calls, track p95 latency and error rate, and alert when errors pass 1%.',
      fr: 'Instrumente l’appli avec OpenTelemetry : trace chaque requête entre API, base et services externes, suis la latence p95 et le taux d’erreur, alerte au-delà de 1 %.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I want to know why the app is slow.', fr: 'Je veux savoir pourquoi l’appli est lente.' },
      precise: { en: 'Add tracing and alerts on latency and errors.', fr: 'Ajoute traçage et alertes sur la latence et les erreurs.' },
      outcome: { en: 'The slow step appears on a timeline.', fr: 'L’étape lente apparaît sur une frise chronologique.' },
    },
  },
  {
    id: 'health-check-endpoint',
    domain: 'engineering',
    subCategory: { en: 'Operations', fr: 'Exploitation' },
    term: 'Health Check Endpoint',
    localTerm: { fr: 'Point de contrôle de santé' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A URL such as /health that reports whether the service and its dependencies are working.',
      fr: 'Une URL comme /health qui indique si le service et ses dépendances fonctionnent.',
    },
    whyItMatters: {
      en: 'It lets the host and monitoring restart or alert automatically.',
      fr: 'Ce mot permet à l’hébergeur et à la surveillance de redémarrer ou d’alerter tout seuls.',
    },
    symptoms: {
      en: ['site down and nobody knew', 'is the server alive', 'uptime monitor', 'auto restart', 'load balancer check'],
      fr: ['site en panne sans que personne le sache', 'le serveur est-il vivant', 'surveillance de disponibilité', 'redémarrage automatique', 'test du répartiteur'],
    },
    vaguePrompt: {
      en: 'Tell me when my server is down.',
      fr: 'Préviens-moi quand mon serveur tombe.',
    },
    promptTemplate: {
      en: 'Add /health for liveness and /ready checking the database and queue with a 2s timeout, return 200 or 503, expose no secrets, and plug an uptime monitor on it.',
      fr: 'Ajoute /health pour la vie du processus et /ready qui teste base et file avec 2 s de délai, réponse 200 ou 503, sans secret, branché sur une surveillance.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Tell me when my server is down.', fr: 'Préviens-moi quand mon serveur tombe.' },
      precise: { en: 'Expose health and readiness endpoints.', fr: 'Expose des endpoints de santé et de disponibilité.' },
      outcome: { en: 'Failures are detected by machines before users report them.', fr: 'Les pannes sont détectées par les machines avant les utilisateurs.' },
    },
  },
  {
    id: 'staging-vs-production',
    domain: 'engineering',
    subCategory: { en: 'Delivery', fr: 'Mise en production' },
    term: 'Staging vs Production',
    localTerm: { fr: 'Préproduction et production' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Staging is a rehearsal copy of the app. Production is the real one that users see.',
      fr: 'La préproduction est une copie pour répéter. La production est la vraie version que voient les utilisateurs.',
    },
    whyItMatters: {
      en: 'It gives a safe place to test before real data and real money are at risk.',
      fr: 'Ce mot donne un endroit sûr pour tester avant de toucher aux vraies données et au vrai argent.',
    },
    symptoms: {
      en: ['tested on real users', 'broke the live site', 'test environment', 'fake payments first', 'preview before publishing'],
      fr: ['testé sur les vrais utilisateurs', 'site en ligne cassé', 'environnement de test', 'faux paiements d’abord', 'aperçu avant publication'],
    },
    vaguePrompt: {
      en: 'I want to try changes without breaking the real site.',
      fr: 'Je veux essayer des changements sans casser le vrai site.',
    },
    promptTemplate: {
      en: 'Set up a staging environment: same build as production, separate database and keys, test payment mode, no real emails, blocked from search engines, deployed before every release.',
      fr: 'Mets en place une préproduction : même build qu’en production, base et clés séparées, paiements en mode test, aucun vrai e-mail, non indexée et déployée avant chaque livraison.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'I want to try changes without breaking the real site.', fr: 'Je veux essayer des changements sans casser le vrai site.' },
      precise: { en: 'Add an isolated staging environment.', fr: 'Ajoute une préproduction isolée.' },
      outcome: { en: 'Mistakes happen on the copy, not in front of customers.', fr: 'Les erreurs arrivent sur la copie, pas devant les clients.' },
    },
  },
  {
    id: 'blue-green-deployment',
    domain: 'engineering',
    subCategory: { en: 'Delivery', fr: 'Mise en production' },
    term: 'Blue-Green Deployment',
    localTerm: { fr: 'Déploiement bleu-vert' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Two identical environments exist. The new version goes to the idle one, then traffic switches over at once.',
      fr: 'Deux environnements identiques coexistent. La nouvelle version va sur celui au repos, puis le trafic bascule d’un coup.',
    },
    whyItMatters: {
      en: 'It gives releases with no downtime and an immediate way back.',
      fr: 'Ce mot permet de livrer sans coupure avec un retour immédiat.',
    },
    symptoms: {
      en: ['site down during updates', 'deploy without downtime', 'switch back fast', 'two versions in parallel', 'risky release'],
      fr: ['site coupé pendant les mises à jour', 'déployer sans interruption', 'revenir vite en arrière', 'deux versions en parallèle', 'livraison risquée'],
    },
    vaguePrompt: {
      en: 'Update the app without any downtime.',
      fr: 'Mets à jour l’appli sans coupure.',
    },
    promptTemplate: {
      en: 'Set up blue-green deployment: deploy to the idle environment, run smoke tests, switch the load balancer, keep the old one warm for one hour, and keep database changes backward compatible.',
      fr: 'Mets en place un déploiement bleu-vert : livraison sur l’environnement au repos, tests rapides, bascule du trafic, ancien gardé une heure et base compatible avec les deux.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Update the app without any downtime.', fr: 'Mets à jour l’appli sans coupure.' },
      precise: { en: 'Release with a blue-green switch.', fr: 'Livre avec une bascule bleu-vert.' },
      outcome: { en: 'Users never see a maintenance page and reverting takes seconds.', fr: 'Aucune page de maintenance et le retour se fait en quelques secondes.' },
    },
  },
  {
    id: 'rollback',
    domain: 'engineering',
    subCategory: { en: 'Delivery', fr: 'Mise en production' },
    term: 'Rollback',
    localTerm: { fr: 'Retour en arrière' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Returning to the last working version after a bad release.',
      fr: 'Revenir à la dernière version qui marchait après une mauvaise livraison.',
    },
    whyItMatters: {
      en: 'It should be planned and tested before you need it.',
      fr: 'Il se prépare et se teste avant d’en avoir besoin.',
    },
    symptoms: {
      en: ['last update broke everything', 'go back to yesterday', 'undo the deploy', 'new bug in production', 'revert'],
      fr: ['la mise à jour a tout cassé', 'revenir à la version d’hier', 'annuler le déploiement', 'nouveau bug en production', 'revert'],
    },
    vaguePrompt: {
      en: 'The new version is broken, put the old one back.',
      fr: 'La nouvelle version est cassée, remets l’ancienne.',
    },
    promptTemplate: {
      en: 'Roll back production to the previous release, confirm health checks pass, check that no migration blocks the old code, then document the cause before redeploying.',
      fr: 'Ramène la production à la version précédente, vérifie les contrôles de santé et qu’aucune migration ne bloque l’ancien code, puis note la cause avant de relivrer.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'The new version is broken, put the old one back.', fr: 'La nouvelle version est cassée, remets l’ancienne.' },
      precise: { en: 'Roll back to the last good release, then investigate.', fr: 'Reviens à la dernière bonne version, puis enquête.' },
      outcome: { en: 'Users recover first and the bug is fixed calmly.', fr: 'Les utilisateurs sont rétablis d’abord, le bug se corrige au calme.' },
    },
  },
  {
    id: 'monolith-vs-modular',
    domain: 'engineering',
    subCategory: { en: 'Architecture', fr: 'Architecture' },
    term: 'Monolith vs Modular',
    localTerm: { fr: 'Monolithe ou modulaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A monolith is one deployed app. Modular means clear internal parts with defined boundaries, which can exist inside a monolith.',
      fr: 'Un monolithe est une seule application déployée. Modulaire signifie des parties internes aux frontières nettes, possibles même dans un monolithe.',
    },
    whyItMatters: {
      en: 'It steers the agent away from premature microservices and from spaghetti code.',
      fr: 'Ces mots éloignent l’agent des microservices trop précoces comme du code spaghetti.',
    },
    symptoms: {
      en: ['everything is tangled', 'changing one thing breaks another', 'should I use microservices', 'giant file', 'organize the code'],
      fr: ['tout est emmêlé', 'un changement en casse un autre', 'faut-il des microservices', 'fichier géant', 'organiser le code'],
    },
    vaguePrompt: {
      en: 'My code is a mess, split it up.',
      fr: 'Mon code est un bazar, découpe-le.',
    },
    promptTemplate: {
      en: 'Keep one deployable app but make it a modular monolith: one folder per domain, a public interface per module, no cross-module table access, enforced by lint rules.',
      fr: 'Garde une seule application mais en monolithe modulaire : un dossier par domaine, une interface publique par module, aucun accès aux tables des autres, vérifié par le lint.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My code is a mess, split it up.', fr: 'Mon code est un bazar, découpe-le.' },
      precise: { en: 'Restructure into a modular monolith.', fr: 'Restructure en monolithe modulaire.' },
      outcome: { en: 'Changes stay local without the cost of running many services.', fr: 'Les changements restent locaux sans le coût de nombreux services.' },
    },
  },
  {
    id: 'api-versioning',
    domain: 'engineering',
    subCategory: { en: 'APIs', fr: 'API' },
    term: 'API Versioning',
    localTerm: { fr: 'Versionnage d’API' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Publishing changes under a new version so existing clients keep working.',
      fr: 'Publier les changements sous une nouvelle version pour que les clients existants continuent de fonctionner.',
    },
    whyItMatters: {
      en: 'It matters when apps you cannot update, such as old mobile builds, still call your API.',
      fr: 'C’est crucial quand des applis que tu ne peux pas forcer à se mettre à jour appellent encore ton API.',
    },
    symptoms: {
      en: ['old app version crashes', 'renamed a field and broke clients', 'v1 v2', 'breaking change', 'public API'],
      fr: ['l’ancienne version de l’appli plante', 'un champ renommé casse les clients', 'v1 v2', 'changement cassant', 'API publique'],
    },
    vaguePrompt: {
      en: 'Change the API without breaking the old app.',
      fr: 'Change l’API sans casser l’ancienne appli.',
    },
    promptTemplate: {
      en: 'Add API versioning under /v2 for the breaking change, keep /v1 unchanged, send a deprecation header with a sunset date, and measure remaining v1 traffic.',
      fr: 'Ajoute une version /v2 pour le changement cassant, garde /v1 intacte, envoie un en-tête de dépréciation avec date de fin et mesure le trafic restant.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Change the API without breaking the old app.', fr: 'Change l’API sans casser l’ancienne appli.' },
      precise: { en: 'Version the API before breaking the contract.', fr: 'Versionne l’API avant de casser le contrat.' },
      outcome: { en: 'Old clients keep running while new ones move on.', fr: 'Les anciens clients tournent encore pendant que les nouveaux avancent.' },
    },
  },
  {
    id: 'rest-graphql-trpc',
    domain: 'engineering',
    subCategory: { en: 'APIs', fr: 'API' },
    term: 'REST vs GraphQL vs tRPC',
    localTerm: { fr: 'REST, GraphQL ou tRPC' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Three API styles: REST exposes URLs for resources, GraphQL lets the client choose fields, tRPC shares TypeScript types end to end.',
      fr: 'Trois styles d’API : REST expose des URL par ressource, GraphQL laisse le client choisir les champs, tRPC partage les types TypeScript de bout en bout.',
    },
    whyItMatters: {
      en: 'It shapes typing, caching and who can consume your API.',
      fr: 'Ce choix façonne le typage, le cache et qui peut consommer ton API.',
    },
    symptoms: {
      en: ['which API should I use', 'fetching too much data', 'types out of sync', 'third parties will use it', 'full-stack TypeScript'],
      fr: ['quelle API choisir', 'trop de données reçues', 'types désynchronisés', 'des tiers vont l’utiliser', 'tout en TypeScript'],
    },
    vaguePrompt: {
      en: 'Connect my front end to my back end.',
      fr: 'Relie mon front à mon back.',
    },
    promptTemplate: {
      en: 'Use tRPC since one TypeScript team owns both sides; expose a small REST API only for partners, and skip GraphQL unless many clients need different shapes.',
      fr: 'Utilise tRPC puisque la même équipe TypeScript tient les deux côtés ; n’ouvre une petite API REST qu’aux partenaires et laisse GraphQL sauf besoin de formes très variées.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Connect my front end to my back end.', fr: 'Relie mon front à mon back.' },
      precise: { en: 'Pick the API style from who consumes it.', fr: 'Choisis le style d’API selon ses consommateurs.' },
      outcome: { en: 'You get typed calls without extra machinery.', fr: 'Tu obtiens des appels typés sans machinerie en plus.' },
    },
  },
  {
    id: 'schema-validation-zod',
    domain: 'engineering',
    subCategory: { en: 'Types and data modelling', fr: 'Types et modélisation' },
    term: 'Schema Validation (Zod)',
    localTerm: { fr: 'Validation par schéma' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Describing the expected shape of data once, then checking real input against it at runtime.',
      fr: 'Décrire une fois la forme attendue des données, puis vérifier les entrées réelles à l’exécution.',
    },
    whyItMatters: {
      en: 'TypeScript types vanish at runtime, so external data needs a real check.',
      fr: 'Les types TypeScript disparaissent à l’exécution, les données externes ont donc besoin d’un vrai contrôle.',
    },
    symptoms: {
      en: ['API returns unexpected data', 'form errors', 'types lie at runtime', 'validate the body', 'Zod'],
      fr: ['l’API renvoie des données imprévues', 'erreurs de formulaire', 'les types mentent', 'valider la requête', 'Zod'],
    },
    vaguePrompt: {
      en: 'Check that the form data is correct.',
      fr: 'Vérifie que les données du formulaire sont correctes.',
    },
    promptTemplate: {
      en: 'Define a Zod schema for signup, infer the TypeScript type from it, reuse it on client and server, and return field-level error messages with status 400.',
      fr: 'Définis un schéma Zod pour l’inscription, déduis-en le type TypeScript, réutilise-le côté client et serveur et renvoie des erreurs champ par champ avec un code 400.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Check that the form data is correct.', fr: 'Vérifie que les données du formulaire sont correctes.' },
      precise: { en: 'Validate with one shared Zod schema.', fr: 'Valide avec un schéma Zod partagé.' },
      outcome: { en: 'One definition drives types, checks and error messages.', fr: 'Une seule définition pilote types, contrôles et messages.' },
    },
  },
  {
    id: 'unit-integration-e2e-test',
    domain: 'engineering',
    subCategory: { en: 'Testing', fr: 'Tests' },
    term: 'Unit vs Integration vs E2E Test',
    localTerm: { fr: 'Tests unitaires, d’intégration et de bout en bout' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Unit tests check one function, integration tests check parts together, end-to-end tests drive the real app like a user.',
      fr: 'Les tests unitaires vérifient une fonction, ceux d’intégration des parties ensemble, ceux de bout en bout pilotent l’appli comme un utilisateur.',
    },
    whyItMatters: {
      en: 'It asks for the right level of proof instead of just more tests.',
      fr: 'Ces mots demandent le bon niveau de preuve plutôt que simplement plus de tests.',
    },
    symptoms: {
      en: ['tests pass but app broken', 'what should I test', 'click through automatically', 'Playwright', 'slow test suite'],
      fr: ['tests verts mais appli cassée', 'quoi tester', 'cliquer automatiquement', 'Playwright', 'tests trop lents'],
    },
    vaguePrompt: {
      en: 'Test my app.',
      fr: 'Teste mon appli.',
    },
    promptTemplate: {
      en: 'Add unit tests for price rules, integration tests for the order API with a real test database, and 3 Playwright E2E tests covering signup, checkout and login.',
      fr: 'Ajoute des tests unitaires sur les règles de prix, d’intégration sur l’API de commande avec une vraie base de test et 3 tests Playwright : inscription, paiement, connexion.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Test my app.', fr: 'Teste mon appli.' },
      precise: { en: 'Cover the flows with unit, integration and E2E tests.', fr: 'Couvre les parcours avec tests unitaires, d’intégration et de bout en bout.' },
      outcome: { en: 'Fast tests catch logic errors and a few real runs protect revenue paths.', fr: 'Des tests rapides attrapent la logique et quelques parcours réels protègent le revenu.' },
    },
  },
  {
    id: 'regression-test',
    domain: 'engineering',
    subCategory: { en: 'Testing', fr: 'Tests' },
    term: 'Regression Test',
    localTerm: { fr: 'Test de non-régression' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A test written to make sure a fixed bug never comes back.',
      fr: 'Un test écrit pour s’assurer qu’un bug corrigé ne revienne jamais.',
    },
    whyItMatters: {
      en: 'It proves the fix and guards it against future changes.',
      fr: 'Il prouve la correction et la protège des futurs changements.',
    },
    symptoms: {
      en: ['same bug came back', 'fixed it last week', 'new feature breaks old one', 'prevent it from returning', 'before refactoring'],
      fr: ['le même bug est revenu', 'déjà corrigé la semaine dernière', 'une nouveauté casse l’ancien', 'empêcher le retour', 'avant de refactorer'],
    },
    vaguePrompt: {
      en: 'Fix this bug again, it came back.',
      fr: 'Corrige encore ce bug, il est revenu.',
    },
    promptTemplate: {
      en: 'First write a regression test that fails on the current code with the reported input, then fix the root cause and show the test passing.',
      fr: 'Écris d’abord un test de non-régression qui échoue avec la saisie signalée, puis corrige la cause et montre le test qui passe.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Fix this bug again, it came back.', fr: 'Corrige encore ce bug, il est revenu.' },
      precise: { en: 'Reproduce the bug in a regression test before fixing.', fr: 'Reproduis le bug dans un test avant de corriger.' },
      outcome: { en: 'The test fails if the bug ever returns.', fr: 'Le test échoue si le bug réapparaît.' },
    },
  },
  {
    id: 'mocking-stubbing',
    domain: 'engineering',
    subCategory: { en: 'Testing', fr: 'Tests' },
    term: 'Mocking / Stubbing',
    localTerm: { fr: 'Doublures de test' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Replacing a real dependency with a fake one in tests. A stub returns canned answers, a mock also checks how it was called.',
      fr: 'Remplacer une dépendance réelle par une fausse dans les tests. Un stub renvoie des réponses prévues, un mock vérifie aussi les appels.',
    },
    whyItMatters: {
      en: 'It makes tests fast and free, without sending real emails or payments.',
      fr: 'Ces mots rendent les tests rapides et gratuits, sans vrais e-mails ni paiements.',
    },
    symptoms: {
      en: ['tests send real emails', 'tests need the internet', 'simulate an API error', 'fake payment in tests', 'flaky because of external service'],
      fr: ['les tests envoient de vrais e-mails', 'les tests exigent internet', 'simuler une erreur d’API', 'faux paiement en test', 'tests instables à cause d’un service'],
    },
    vaguePrompt: {
      en: 'Test the payment without really paying.',
      fr: 'Teste le paiement sans vraiment payer.',
    },
    promptTemplate: {
      en: 'Stub the payment provider at its boundary, cover success, refusal and timeout, assert the call amount, and do not mock the code under test.',
      fr: 'Simule le service de paiement à sa frontière, couvre succès, refus et délai dépassé, vérifie le montant envoyé et ne simule pas le code testé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Test the payment without really paying.', fr: 'Teste le paiement sans vraiment payer.' },
      precise: { en: 'Stub the external service and test its failures.', fr: 'Simule le service externe et teste ses échecs.' },
      outcome: { en: 'Failure cases become easy to trigger on demand.', fr: 'Les cas d’échec se déclenchent à volonté.' },
    },
  },
  {
    id: 'race-condition',
    domain: 'engineering',
    subCategory: { en: 'Concurrency', fr: 'Concurrence' },
    term: 'Race Condition',
    localTerm: { fr: 'Situation de concurrence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A bug where the result depends on which of two operations happens to finish first.',
      fr: 'Un bug où le résultat dépend de l’opération qui finit la première.',
    },
    whyItMatters: {
      en: 'It names intermittent errors that a single manual test never shows.',
      fr: 'Ce mot nomme les erreurs intermittentes qu’un essai manuel ne montre jamais.',
    },
    symptoms: {
      en: ['works sometimes', 'old search results appear', 'double booking', 'only happens when fast', 'random bug'],
      fr: ['marche une fois sur deux', 'anciens résultats de recherche affichés', 'double réservation', 'seulement quand on va vite', 'bug aléatoire'],
    },
    vaguePrompt: {
      en: 'Sometimes the wrong results show up when I type fast.',
      fr: 'Parfois de mauvais résultats s’affichent quand je tape vite.',
    },
    promptTemplate: {
      en: 'Fix the race condition in search: abort the previous request with AbortController, ignore stale responses, and add a test that returns replies out of order.',
      fr: 'Corrige la situation de concurrence de la recherche : annule la requête précédente avec AbortController, ignore les réponses périmées et teste des réponses dans le désordre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Sometimes the wrong results show up when I type fast.', fr: 'Parfois de mauvais résultats s’affichent quand je tape vite.' },
      precise: { en: 'Cancel stale requests to remove the race.', fr: 'Annule les requêtes périmées pour supprimer la concurrence.' },
      outcome: { en: 'Only the latest query can update the screen.', fr: 'Seule la dernière recherche peut mettre l’écran à jour.' },
    },
  },
  {
    id: 'debounce-throttle',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Debounce & Throttle',
    localTerm: { fr: 'Temporisation et limitation d’appels' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Debounce waits for a pause before running. Throttle runs at most once per interval.',
      fr: 'Le debounce attend une pause avant d’agir. Le throttle agit au maximum une fois par intervalle.',
    },
    whyItMatters: {
      en: 'It cuts needless calls while typing, scrolling or resizing.',
      fr: 'Ces mots suppriment les appels inutiles pendant la saisie, le défilement ou le redimensionnement.',
    },
    symptoms: {
      en: ['API called on every keystroke', 'scroll is laggy', 'too many requests while typing', 'wait until they stop', 'resize freezes'],
      fr: ['un appel à chaque lettre', 'le défilement rame', 'trop de requêtes en tapant', 'attendre la fin de la saisie', 'gel au redimensionnement'],
    },
    vaguePrompt: {
      en: 'Don’t search on every single letter.',
      fr: 'Ne lance pas une recherche à chaque lettre.',
    },
    promptTemplate: {
      en: 'Debounce the search input by 300ms and cancel the previous request; throttle the scroll handler to one run per 100ms.',
      fr: 'Applique un debounce de 300 ms à la recherche en annulant la requête précédente, et un throttle de 100 ms au défilement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Don’t search on every single letter.', fr: 'Ne lance pas une recherche à chaque lettre.' },
      precise: { en: 'Debounce typing and throttle scrolling.', fr: 'Temporise la saisie et limite le défilement.' },
      outcome: { en: 'Ten keystrokes produce one request.', fr: 'Dix frappes ne produisent qu’une requête.' },
    },
  },
  {
    id: 'memory-leak',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Memory Leak',
    localTerm: { fr: 'Fuite de mémoire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Memory that is no longer needed but never released, so usage keeps growing.',
      fr: 'De la mémoire devenue inutile mais jamais libérée, donc la consommation ne cesse de monter.',
    },
    whyItMatters: {
      en: 'It explains apps that slow down or crash after a long session.',
      fr: 'Ce mot explique les applis qui ralentissent ou plantent après une longue session.',
    },
    symptoms: {
      en: ['slower over time', 'tab uses gigabytes', 'crashes after hours', 'need to restart daily', 'listeners pile up'],
      fr: ['de plus en plus lent', 'l’onglet prend des gigaoctets', 'plante après des heures', 'redémarrage quotidien nécessaire', 'écouteurs accumulés'],
    },
    vaguePrompt: {
      en: 'My app gets slower the longer it stays open.',
      fr: 'Mon appli ralentit plus elle reste ouverte.',
    },
    promptTemplate: {
      en: 'Find the memory leak: compare heap snapshots after opening and closing the screen 20 times, then clear timers, listeners, subscriptions and unbounded caches on unmount.',
      fr: 'Trouve la fuite mémoire : compare des instantanés après 20 ouvertures et fermetures de l’écran, puis nettoie minuteries, écouteurs, abonnements et caches sans limite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My app gets slower the longer it stays open.', fr: 'Mon appli ralentit plus elle reste ouverte.' },
      precise: { en: 'Profile the heap and release resources on unmount.', fr: 'Profile la mémoire et libère les ressources à la fermeture.' },
      outcome: { en: 'Memory returns to its baseline after each visit.', fr: 'La mémoire revient à son niveau de départ.' },
    },
  },
  {
    id: 'lazy-loading-code-splitting',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Lazy Loading / Code Splitting',
    localTerm: { fr: 'Chargement différé et découpage du code' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Load code and images only when needed, by cutting the app into smaller chunks.',
      fr: 'Charger le code et les images seulement au besoin, en découpant l’application en petits morceaux.',
    },
    whyItMatters: {
      en: 'It speeds up the first screen, especially on mobile.',
      fr: 'Ces mots accélèrent le premier écran, surtout sur mobile.',
    },
    symptoms: {
      en: ['first load too heavy', 'huge bundle', 'slow on phone', 'load images when visible', 'Lighthouse score low'],
      fr: ['premier chargement trop lourd', 'paquet énorme', 'lent sur téléphone', 'charger les images à l’écran', 'score Lighthouse faible'],
    },
    vaguePrompt: {
      en: 'My site takes forever to open.',
      fr: 'Mon site met une éternité à s’ouvrir.',
    },
    promptTemplate: {
      en: 'Split the bundle by route, lazy load the chart library and modals with a fallback, add loading="lazy" to below-the-fold images, and report bundle sizes before and after.',
      fr: 'Découpe le code par page, charge graphiques et modales à la demande avec un état d’attente, ajoute loading="lazy" aux images hors écran et compare les tailles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My site takes forever to open.', fr: 'Mon site met une éternité à s’ouvrir.' },
      precise: { en: 'Code split by route and lazy load heavy parts.', fr: 'Découpe par page et diffère le chargement du lourd.' },
      outcome: { en: 'Visitors download only what they see.', fr: 'Les visiteurs ne téléchargent que ce qu’ils voient.' },
    },
  },
  {
    id: 'tree-shaking',
    domain: 'engineering',
    subCategory: { en: 'Performance', fr: 'Performance' },
    term: 'Tree Shaking',
    localTerm: { fr: 'Élagage du code mort' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The build tool removes exported code that nothing imports.',
      fr: 'L’outil de compilation retire le code exporté que personne n’importe.',
    },
    whyItMatters: {
      en: 'It keeps one small import from shipping an entire library.',
      fr: 'Ce mot évite qu’un petit import embarque une librairie entière.',
    },
    symptoms: {
      en: ['whole library in the bundle', 'import only one function', 'bundle too big', 'unused code shipped', 'bundle analyzer'],
      fr: ['toute la librairie dans le paquet', 'importer une seule fonction', 'paquet trop gros', 'code inutilisé livré', 'analyse du paquet'],
    },
    vaguePrompt: {
      en: 'Remove the useless code from my app.',
      fr: 'Enlève le code inutile de mon appli.',
    },
    promptTemplate: {
      en: 'Enable tree shaking: use ES module imports, replace whole-library imports with named ones, mark side effects in package.json, and verify with a bundle analyzer.',
      fr: 'Active le tree shaking : imports en modules ES, imports nommés au lieu de librairies entières, effets de bord déclarés dans package.json et vérification à l’analyseur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Remove the useless code from my app.', fr: 'Enlève le code inutile de mon appli.' },
      precise: { en: 'Make the bundle tree-shakeable and measure it.', fr: 'Rends le code élagable et mesure le résultat.' },
      outcome: { en: 'The shipped file shrinks without removing features.', fr: 'Le fichier livré maigrit sans perdre de fonction.' },
    },
  },
  {
    id: 'ota-update-mobile',
    domain: 'engineering',
    subCategory: { en: 'Mobile', fr: 'Mobile' },
    term: 'OTA Update (Mobile)',
    localTerm: { fr: 'Mise à jour à distance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sending new JavaScript and assets to an installed app without a new store release. Native code changes still need a build.',
      fr: 'Envoyer du nouveau JavaScript et des ressources à une appli installée sans repasser par la boutique. Le code natif exige toujours un build.',
    },
    whyItMatters: {
      en: 'It ships urgent fixes in minutes, within the store rules.',
      fr: 'Ce mot livre un correctif urgent en quelques minutes, dans le respect des règles des boutiques.',
    },
    symptoms: {
      en: ['fix bug without App Store review', 'Expo update', 'users on old version', 'urgent mobile fix', 'push update to phones'],
      fr: ['corriger sans validation de l’App Store', 'mise à jour Expo', 'utilisateurs sur une vieille version', 'correctif mobile urgent', 'pousser une mise à jour'],
    },
    vaguePrompt: {
      en: 'Fix the bug in my app without waiting for Apple.',
      fr: 'Corrige le bug de mon appli sans attendre Apple.',
    },
    promptTemplate: {
      en: 'Ship an OTA update with EAS Update: JavaScript-only fix, matching runtime version, production channel, staged rollout to 10% first, with a way to republish the previous one.',
      fr: 'Publie une mise à jour OTA avec EAS Update : correctif JavaScript seul, version d’exécution compatible, canal production, 10 % d’abord et retour possible à la précédente.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Fix the bug in my app without waiting for Apple.', fr: 'Corrige le bug de mon appli sans attendre Apple.' },
      precise: { en: 'Send a staged OTA update for the JavaScript fix.', fr: 'Envoie le correctif JavaScript en mise à jour OTA progressive.' },
      outcome: { en: 'Phones pick up the fix on a next launch.', fr: 'Les téléphones récupèrent le correctif à un prochain lancement.' },
    },
  },
  {
    id: 'testflight-app-review',
    domain: 'engineering',
    subCategory: { en: 'Mobile', fr: 'Mobile' },
    term: 'TestFlight & App Review',
    localTerm: { fr: 'TestFlight et validation Apple' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'TestFlight distributes beta builds of an iOS app. App Review is Apple’s check before it reaches the App Store.',
      fr: 'TestFlight distribue les versions bêta d’une appli iOS. App Review est le contrôle d’Apple avant la mise en boutique.',
    },
    whyItMatters: {
      en: 'Planning for both avoids a launch blocked by a rejection.',
      fr: 'Les prévoir évite un lancement bloqué par un refus.',
    },
    symptoms: {
      en: ['beta testers on iPhone', 'app rejected by Apple', 'publish to the App Store', 'guideline violation', 'send a test version'],
      fr: ['bêta-testeurs sur iPhone', 'appli refusée par Apple', 'publier sur l’App Store', 'règle non respectée', 'envoyer une version de test'],
    },
    vaguePrompt: {
      en: 'Put my app on iPhones so people can try it.',
      fr: 'Mets mon appli sur des iPhone pour la faire essayer.',
    },
    promptTemplate: {
      en: 'Prepare a TestFlight beta and App Review: build number, privacy answers, demo account, account deletion in the app, purchase rules checked, and clear reviewer notes.',
      fr: 'Prépare la bêta TestFlight et la validation : numéro de build, déclarations de confidentialité, compte de démo, suppression de compte dans l’appli, règles d’achat et notes pour l’examinateur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Put my app on iPhones so people can try it.', fr: 'Mets mon appli sur des iPhone pour la faire essayer.' },
      precise: { en: 'Run a TestFlight beta and pre-check App Review rules.', fr: 'Lance une bêta TestFlight et vérifie les règles de validation.' },
      outcome: { en: 'Testers get the app early and the review has fewer reasons to fail.', fr: 'Les testeurs ont l’appli tôt et le refus devient moins probable.' },
    },
  },
]
