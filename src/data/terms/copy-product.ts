import type { TermEntry } from '../../types/dictionary.ts'

export const copyProductTerms: TermEntry[] = [
  {
    id: 'prd',
    domain: 'copy-product',
    subCategory: { en: 'Product', fr: 'Produit' },
    term: 'PRD (Product Requirements Document)',
    localTerm: { fr: 'Cahier des charges produit' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short document stating the problem, the users, what will be built, what will not, and how success is measured.',
      fr: 'Un court document qui énonce le problème, les utilisateurs, ce qui sera construit, ce qui ne le sera pas et comment mesurer la réussite.',
    },
    whyItMatters: {
      en: 'It gives the agent a fixed target instead of a moving conversation.',
      fr: 'Il donne à l’agent une cible fixe au lieu d’une conversation qui dérive.',
    },
    symptoms: {
      en: ['the AI builds the wrong thing', 'scope keeps growing', 'spec before coding', 'feature list', 'what exactly do we build'],
      fr: ['l’IA construit à côté', 'le projet gonfle sans cesse', 'spécifier avant de coder', 'liste de fonctions', 'qu’est-ce qu’on construit au juste'],
    },
    vaguePrompt: {
      en: 'Build me an app for gym people.',
      fr: 'Fais-moi une appli pour les gens à la salle.',
    },
    promptTemplate: {
      en: 'Write a one-page PRD first: problem, target user, 3 user stories, must-have features, out of scope, success metric and open questions. Wait for my approval before coding.',
      fr: 'Rédige d’abord un PRD d’une page : problème, cible, 3 récits d’usage, fonctions indispensables, hors périmètre, indicateur de réussite et questions ouvertes. Attends mon accord avant de coder.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Build me an app for gym people.', fr: 'Fais-moi une appli pour les gens à la salle.' },
      precise: { en: 'Start with a one-page PRD.', fr: 'Commence par un PRD d’une page.' },
      outcome: { en: 'The agent builds what you agreed on, and nothing extra.', fr: 'L’agent construit ce qui est convenu, sans rien ajouter.' },
    },
  },
  {
    id: 'mvp',
    domain: 'copy-product',
    subCategory: { en: 'Product', fr: 'Produit' },
    term: 'MVP (Minimum Viable Product)',
    localTerm: { fr: 'Produit minimum viable' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The smallest version that delivers the core value to real users and teaches you something.',
      fr: 'La plus petite version qui apporte la valeur centrale à de vrais utilisateurs et t’apprend quelque chose.',
    },
    whyItMatters: {
      en: 'It cuts months of features nobody asked for.',
      fr: 'Ce mot évite des mois de fonctions que personne n’a demandées.',
    },
    symptoms: {
      en: ['too many features', 'never launch', 'first version', 'test the idea fast', 'what can I cut'],
      fr: ['trop de fonctions', 'je ne lance jamais', 'première version', 'tester vite l’idée', 'qu’est-ce que je peux retirer'],
    },
    vaguePrompt: {
      en: 'Make the complete version with everything.',
      fr: 'Fais la version complète avec tout.',
    },
    promptTemplate: {
      en: 'Scope an MVP: one user, one problem, one main flow, shippable in two weeks; list what is deliberately left out and the signal that would justify continuing.',
      fr: 'Cadre un MVP : un utilisateur, un problème, un parcours principal, livrable en deux semaines ; liste ce qui est volontairement exclu et le signal qui justifierait de continuer.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the complete version with everything.', fr: 'Fais la version complète avec tout.' },
      precise: { en: 'Cut this down to an MVP with one core flow.', fr: 'Réduis à un MVP avec un seul parcours central.' },
      outcome: { en: 'You ship in weeks and learn from real usage.', fr: 'Tu livres en quelques semaines et apprends de l’usage réel.' },
    },
  },
  {
    id: 'above-the-fold',
    domain: 'copy-product',
    subCategory: { en: 'Landing page', fr: 'Page d’accueil' },
    term: 'Above the Fold',
    localTerm: { fr: 'Au-dessus de la ligne de flottaison' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'What visitors see on a page before scrolling.',
      fr: 'Ce que le visiteur voit d’une page avant de faire défiler.',
    },
    whyItMatters: {
      en: 'It decides whether they stay, so headline, proof and main button belong there.',
      fr: 'Cette zone décide s’ils restent, titre, preuve et bouton principal doivent donc s’y trouver.',
    },
    symptoms: {
      en: ['button hidden below', 'visitors leave fast', 'hero too tall', 'first screen', 'mobile hero'],
      fr: ['le bouton est trop bas', 'les visiteurs partent vite', 'bannière trop haute', 'premier écran', 'accueil sur mobile'],
    },
    vaguePrompt: {
      en: 'Make the top of my page better.',
      fr: 'Améliore le haut de ma page.',
    },
    promptTemplate: {
      en: 'Fit headline, one-line subheadline, primary CTA and one proof element above the fold at 390x844 and 1440x900, with no autoplay video pushing them down.',
      fr: 'Place titre, sous-titre d’une ligne, CTA principal et une preuve au-dessus de la ligne de flottaison en 390x844 et 1440x900, sans vidéo qui les repousse.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      beforeStyle: { display: 'flex', flexDirection: 'column', gap: '40px', padding: '48px' },
      afterStyle: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '16px' },
      itemCount: 4,
    },
  },
  {
    id: 'value-proposition',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Value Proposition',
    localTerm: { fr: 'Proposition de valeur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A clear sentence saying what the product does, for whom, and why it beats the alternative.',
      fr: 'Une phrase claire qui dit ce que fait le produit, pour qui et pourquoi c’est mieux que l’alternative.',
    },
    whyItMatters: {
      en: 'It turns a vague slogan into a reason to try.',
      fr: 'Ce mot transforme un slogan flou en raison d’essayer.',
    },
    symptoms: {
      en: ['people don’t understand what it does', 'vague headline', 'explain my product', 'why choose us', 'homepage title'],
      fr: ['on ne comprend pas ce que ça fait', 'titre flou', 'expliquer mon produit', 'pourquoi nous choisir', 'titre d’accueil'],
    },
    vaguePrompt: {
      en: 'Write a cool slogan for my app.',
      fr: 'Écris un slogan cool pour mon appli.',
    },
    promptTemplate: {
      en: 'Write a value proposition in one sentence: target customer, outcome, time or effort saved, and the current alternative. Give 3 options without buzzwords.',
      fr: 'Rédige une proposition de valeur en une phrase : client visé, résultat, temps ou effort gagné et alternative actuelle. Donne 3 options sans mots creux.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Invoices paid 2x faster, for freelancers', fr: 'Des factures payées 2 fois plus vite, pour les freelances' },
      beforeCss: { fontSize: '15px', fontWeight: '400', color: '#777777' },
      afterCss: { fontSize: '30px', fontWeight: '750', lineHeight: '1.15', color: '#111111' },
    },
  },
  {
    id: 'social-proof',
    domain: 'copy-product',
    subCategory: { en: 'Persuasion', fr: 'Persuasion' },
    term: 'Social Proof',
    localTerm: { fr: 'Preuve sociale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Evidence that other people already trust or use the product: reviews, numbers, logos, quotes.',
      fr: 'La preuve que d’autres font déjà confiance au produit : avis, chiffres, logos, témoignages.',
    },
    whyItMatters: {
      en: 'Visitors believe other users more than your own claims.',
      fr: 'Les visiteurs croient les autres utilisateurs plus que tes propres promesses.',
    },
    symptoms: {
      en: ['nobody trusts my page', 'testimonials', 'customer logos', 'looks like nobody uses it', 'star ratings'],
      fr: ['personne ne fait confiance', 'témoignages', 'logos clients', 'on dirait que personne ne l’utilise', 'notes étoilées'],
    },
    vaguePrompt: {
      en: 'Make my site look popular.',
      fr: 'Fais que mon site ait l’air populaire.',
    },
    promptTemplate: {
      en: 'Add real social proof under the hero: 3 named testimonials with a concrete result, customer logos with permission, and a verifiable user count. Invent nothing.',
      fr: 'Ajoute une vraie preuve sociale sous la bannière : 3 témoignages nommés avec résultat concret, logos autorisés et nombre d’utilisateurs vérifiable. N’invente rien.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my site look popular.', fr: 'Fais que mon site ait l’air populaire.' },
      precise: { en: 'Show verifiable testimonials and numbers.', fr: 'Montre des témoignages et des chiffres vérifiables.' },
      outcome: { en: 'Claims are backed by people instead of adjectives.', fr: 'Les promesses sont portées par des personnes et non par des adjectifs.' },
    },
  },
  {
    id: 'cta-hierarchy',
    domain: 'copy-product',
    subCategory: { en: 'Landing page', fr: 'Page d’accueil' },
    term: 'CTA Hierarchy',
    localTerm: { fr: 'Hiérarchie des boutons d’action' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'One primary action stands out, and secondary actions are visibly quieter. CTA means call to action.',
      fr: 'Une action principale ressort et les actions secondaires restent discrètes. CTA signifie appel à l’action.',
    },
    whyItMatters: {
      en: 'Competing buttons make visitors choose nothing.',
      fr: 'Des boutons en concurrence font que le visiteur ne choisit rien.',
    },
    symptoms: {
      en: ['too many buttons', 'everything looks important', 'nobody clicks signup', 'primary and secondary button', 'confusing choices'],
      fr: ['trop de boutons', 'tout paraît important', 'personne ne clique sur s’inscrire', 'bouton principal et secondaire', 'choix confus'],
    },
    vaguePrompt: {
      en: 'Make the buttons stand out more.',
      fr: 'Fais ressortir davantage les boutons.',
    },
    promptTemplate: {
      en: 'Define a CTA hierarchy: one filled primary button "Start free", an outline or text link for "See demo", same primary label down the page, 44px minimum height.',
      fr: 'Définis une hiérarchie de CTA : un seul bouton plein « Commencer gratuitement », un lien discret « Voir la démo », le même libellé principal sur toute la page, 44px de haut minimum.',
    },
    demoSpec: {
      kind: 'color',
      swatches: ['#1d4ed8', '#e5e7eb', '#111827', '#ffffff'],
      bgBefore: '#e5e7eb',
      fgBefore: '#4b5563',
      bgAfter: '#1d4ed8',
      fgAfter: '#ffffff',
      sample: { en: 'Start free', fr: 'Commencer gratuitement' },
    },
  },
  {
    id: 'onboarding-flow',
    domain: 'copy-product',
    subCategory: { en: 'Activation', fr: 'Activation' },
    term: 'Onboarding Flow',
    localTerm: { fr: 'Parcours d’accueil' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The first screens that take a new user from signup to a first useful result.',
      fr: 'Les premiers écrans qui mènent un nouvel utilisateur de l’inscription à un premier résultat utile.',
    },
    whyItMatters: {
      en: 'Most people who quit do so before seeing any value.',
      fr: 'La plupart des abandons arrivent avant d’avoir vu la moindre valeur.',
    },
    symptoms: {
      en: ['users sign up and leave', 'empty dashboard', 'first time experience', 'tutorial too long', 'new users are lost'],
      fr: ['ils s’inscrivent puis disparaissent', 'tableau de bord vide', 'première utilisation', 'tutoriel trop long', 'les nouveaux sont perdus'],
    },
    vaguePrompt: {
      en: 'Add a tutorial when people sign up.',
      fr: 'Ajoute un tutoriel à l’inscription.',
    },
    promptTemplate: {
      en: 'Design an onboarding flow of 3 steps max: ask one goal question, preload a sample project, guide the first real action, allow skip, and show a checklist.',
      fr: 'Conçois un parcours d’accueil en 3 étapes maximum : une question sur l’objectif, un projet d’exemple prérempli, la première action guidée, option passer et liste de progression.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a tutorial when people sign up.', fr: 'Ajoute un tutoriel à l’inscription.' },
      precise: { en: 'Guide new users to a first result in three steps.', fr: 'Mène les nouveaux à un premier résultat en trois étapes.' },
      outcome: { en: 'The user does something useful instead of reading a tour.', fr: 'L’utilisateur fait quelque chose d’utile au lieu de lire une visite guidée.' },
    },
  },
  {
    id: 'aha-moment',
    domain: 'copy-product',
    subCategory: { en: 'Activation', fr: 'Activation' },
    term: 'Aha Moment',
    localTerm: { fr: 'Déclic' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The instant a new user first feels the product’s value.',
      fr: 'L’instant où un nouvel utilisateur ressent pour la première fois la valeur du produit.',
    },
    whyItMatters: {
      en: 'Identifying it tells you what onboarding must reach as fast as possible.',
      fr: 'L’identifier indique ce que l’accueil doit atteindre le plus vite possible.',
    },
    symptoms: {
      en: ['when do users get it', 'first value too late', 'why do some stay', 'time to value', 'make them see the magic'],
      fr: ['à quel moment ils comprennent', 'la valeur arrive trop tard', 'pourquoi certains restent', 'temps avant la valeur', 'leur montrer la magie'],
    },
    vaguePrompt: {
      en: 'Make users love the app quickly.',
      fr: 'Fais que les gens aiment vite l’appli.',
    },
    promptTemplate: {
      en: 'Find the aha moment: compare the first-session actions of retained and churned users, name the key action, then redesign onboarding to reach it in under 2 minutes.',
      fr: 'Trouve le déclic : compare les premières actions des utilisateurs restés et partis, nomme l’action clé, puis refais l’accueil pour l’atteindre en moins de 2 minutes.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make users love the app quickly.', fr: 'Fais que les gens aiment vite l’appli.' },
      precise: { en: 'Shorten the path to the aha moment.', fr: 'Raccourcis le chemin vers le déclic.' },
      outcome: { en: 'Everything that delays the first win gets removed.', fr: 'Tout ce qui retarde la première victoire disparaît.' },
    },
  },
  {
    id: 'paywall',
    domain: 'copy-product',
    subCategory: { en: 'Pricing', fr: 'Tarification' },
    term: 'Paywall',
    localTerm: { fr: 'Mur de paiement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The screen that limits access until the user pays or subscribes.',
      fr: 'L’écran qui limite l’accès tant que l’utilisateur n’a pas payé ou souscrit.',
    },
    whyItMatters: {
      en: 'Its timing and clarity largely decide your revenue.',
      fr: 'Son moment et sa clarté décident en grande partie du revenu.',
    },
    symptoms: {
      en: ['when should I ask for money', 'upgrade screen', 'nobody upgrades', 'premium locked feature', 'subscription popup'],
      fr: ['quand demander de l’argent', 'écran de passage au payant', 'personne ne paie', 'fonction premium verrouillée', 'fenêtre d’abonnement'],
    },
    vaguePrompt: {
      en: 'Add a screen to make people pay.',
      fr: 'Ajoute un écran pour faire payer.',
    },
    promptTemplate: {
      en: 'Design a paywall shown after the first success: outcome-based title, 3 benefits, monthly and yearly with real saving, visible price and renewal terms, and an easy close.',
      fr: 'Conçois un paywall après la première réussite : titre orienté résultat, 3 bénéfices, offre mensuelle et annuelle avec économie réelle, prix et renouvellement visibles, fermeture facile.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a screen to make people pay.', fr: 'Ajoute un écran pour faire payer.' },
      precise: { en: 'Show the paywall right after the user sees value.', fr: 'Affiche le paywall juste après la valeur ressentie.' },
      outcome: { en: 'The ask arrives when the user knows what they would pay for.', fr: 'La demande arrive quand la personne sait ce qu’elle paie.' },
    },
  },
  {
    id: 'free-trial-vs-freemium',
    domain: 'copy-product',
    subCategory: { en: 'Pricing', fr: 'Tarification' },
    term: 'Free Trial vs Freemium',
    localTerm: { fr: 'Essai gratuit ou freemium' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A trial gives full access for a limited time. Freemium gives limited features forever.',
      fr: 'L’essai donne tout pendant un temps limité. Le freemium donne une partie des fonctions sans limite de durée.',
    },
    whyItMatters: {
      en: 'The choice affects signups, costs and conversion to paid.',
      fr: 'Ce choix joue sur les inscriptions, les coûts et le passage au payant.',
    },
    symptoms: {
      en: ['free plan costs too much', '14 day trial', 'free users never pay', 'how to offer free', 'credit card at signup'],
      fr: ['le gratuit coûte trop cher', 'essai de 14 jours', 'les gratuits ne paient jamais', 'comment offrir du gratuit', 'carte à l’inscription'],
    },
    vaguePrompt: {
      en: 'Should I make my app free?',
      fr: 'Est-ce que je mets mon appli gratuite ?',
    },
    promptTemplate: {
      en: 'Compare a 14-day free trial and freemium for this product using cost per free user, time to value and network effects; recommend one and define the limit and the metric to watch.',
      fr: 'Compare essai de 14 jours et freemium pour ce produit selon le coût par gratuit, le temps avant la valeur et l’effet de réseau ; recommande, fixe la limite et l’indicateur à suivre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Should I make my app free?', fr: 'Est-ce que je mets mon appli gratuite ?' },
      precise: { en: 'Choose trial or freemium from cost and time to value.', fr: 'Choisis essai ou freemium selon le coût et le temps avant la valeur.' },
      outcome: { en: 'The free offer serves a goal instead of being a habit.', fr: 'L’offre gratuite sert un objectif au lieu d’être un réflexe.' },
    },
  },
  {
    id: 'churn-rate',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'Churn Rate',
    localTerm: { fr: 'Taux d’attrition' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The share of customers or revenue lost over a period.',
      fr: 'La part de clients ou de revenu perdue sur une période.',
    },
    whyItMatters: {
      en: 'High churn cancels out every new signup.',
      fr: 'Une forte attrition annule chaque nouvelle inscription.',
    },
    symptoms: {
      en: ['people cancel', 'subscribers leaving', 'losing customers monthly', 'why do they quit', 'cancellation page'],
      fr: ['les gens se désabonnent', 'abonnés qui partent', 'perte de clients chaque mois', 'pourquoi ils arrêtent', 'page de résiliation'],
    },
    vaguePrompt: {
      en: 'People keep cancelling, fix it.',
      fr: 'Les gens résilient sans arrêt, arrange ça.',
    },
    promptTemplate: {
      en: 'Measure monthly churn by cohort, split voluntary from failed payments, add a one-question cancel survey, card retry emails and a pause option that stays easy to leave.',
      fr: 'Mesure l’attrition mensuelle par cohorte, sépare les départs des paiements refusés, ajoute une question à la résiliation, des relances de carte et une pause, sans gêner le départ.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'People keep cancelling, fix it.', fr: 'Les gens résilient sans arrêt, arrange ça.' },
      precise: { en: 'Break down churn by cohort and cause.', fr: 'Décompose l’attrition par cohorte et par cause.' },
      outcome: { en: 'You fix the real leak rather than guessing.', fr: 'Tu répares la vraie fuite au lieu de deviner.' },
    },
  },
  {
    id: 'arr-mrr',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'ARR / MRR',
    localTerm: { fr: 'Revenu récurrent annuel et mensuel' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Monthly and annual recurring revenue: what subscriptions bring in regularly, excluding one-off sales.',
      fr: 'Le revenu récurrent mensuel ou annuel : ce que les abonnements rapportent régulièrement, hors ventes ponctuelles.',
    },
    whyItMatters: {
      en: 'It is the main health measure of a subscription business.',
      fr: 'C’est la principale mesure de santé d’une activité par abonnement.',
    },
    symptoms: {
      en: ['monthly revenue', 'subscription income', 'how big is the business', 'yearly plans math', 'revenue dashboard'],
      fr: ['revenu mensuel', 'rentrées d’abonnements', 'quelle taille fait l’activité', 'calcul des offres annuelles', 'tableau de revenu'],
    },
    vaguePrompt: {
      en: 'Show how much money I make.',
      fr: 'Montre combien je gagne.',
    },
    promptTemplate: {
      en: 'Build an MRR dashboard: annual plans divided by 12, exclude one-off and tax, split new, expansion, contraction and churned MRR, and show ARR as MRR times 12.',
      fr: 'Construis un tableau MRR : offres annuelles divisées par 12, hors ventes uniques et taxes, avec nouveau, expansion, baisse et perdu, et ARR égal au MRR fois 12.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Show how much money I make.', fr: 'Montre combien je gagne.' },
      precise: { en: 'Track MRR with its movements, not just the total.', fr: 'Suis le MRR avec ses mouvements, pas seulement le total.' },
      outcome: { en: 'You see whether growth comes from new customers or hides losses.', fr: 'Tu vois si la croissance vient du neuf ou masque des pertes.' },
    },
  },
  {
    id: 'waitlist',
    domain: 'copy-product',
    subCategory: { en: 'Launch', fr: 'Lancement' },
    term: 'Waitlist',
    localTerm: { fr: 'Liste d’attente' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A signup list for people who want access before the product opens.',
      fr: 'Une liste d’inscription pour ceux qui veulent accéder au produit avant son ouverture.',
    },
    whyItMatters: {
      en: 'It tests demand and gives you an audience for launch day.',
      fr: 'Elle teste la demande et donne un public le jour du lancement.',
    },
    symptoms: {
      en: ['product not ready yet', 'collect emails before launch', 'coming soon page', 'validate the idea', 'early access'],
      fr: ['produit pas encore prêt', 'récolter des e-mails avant', 'page bientôt disponible', 'valider l’idée', 'accès anticipé'],
    },
    vaguePrompt: {
      en: 'Make a coming soon page.',
      fr: 'Fais une page « bientôt disponible ».',
    },
    promptTemplate: {
      en: 'Create a waitlist page: one promise, email field only, what early members get, honest timing, double opt-in, a confirmation email and one optional question about their need.',
      fr: 'Crée une page de liste d’attente : une promesse, le seul champ e-mail, l’avantage des premiers, un calendrier honnête, double confirmation et une question facultative sur le besoin.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make a coming soon page.', fr: 'Fais une page « bientôt disponible ».' },
      precise: { en: 'Collect qualified signups with a waitlist.', fr: 'Recueille des inscrits qualifiés avec une liste d’attente.' },
      outcome: { en: 'You launch to people who already raised their hand.', fr: 'Tu lances auprès de gens déjà intéressés.' },
    },
  },
  {
    id: 'lead-magnet',
    domain: 'copy-product',
    subCategory: { en: 'Acquisition', fr: 'Acquisition' },
    term: 'Lead Magnet',
    localTerm: { fr: 'Aimant à prospects' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A free useful resource offered in exchange for an email address.',
      fr: 'Une ressource utile offerte en échange d’une adresse e-mail.',
    },
    whyItMatters: {
      en: 'It gives visitors a reason to subscribe before they are ready to buy.',
      fr: 'Elle donne une raison de s’abonner avant d’être prêt à acheter.',
    },
    symptoms: {
      en: ['grow my email list', 'free guide', 'nobody subscribes', 'download for email', 'newsletter signup'],
      fr: ['faire grandir ma liste', 'guide gratuit', 'personne ne s’abonne', 'téléchargement contre e-mail', 'inscription à la lettre'],
    },
    vaguePrompt: {
      en: 'Get people to give me their email.',
      fr: 'Fais que les gens me donnent leur e-mail.',
    },
    promptTemplate: {
      en: 'Design a lead magnet solving one narrow problem in 10 minutes (checklist or template), linked to the paid offer, with an instant delivery email and clear consent.',
      fr: 'Conçois un lead magnet qui règle un problème précis en 10 minutes (liste ou modèle), lié à l’offre payante, envoyé aussitôt par e-mail avec consentement clair.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Get people to give me their email.', fr: 'Fais que les gens me donnent leur e-mail.' },
      precise: { en: 'Offer a focused free template for the email.', fr: 'Propose un modèle gratuit ciblé contre l’e-mail.' },
      outcome: { en: 'The list fills with people who have the problem you sell for.', fr: 'La liste se remplit de gens qui ont le problème que tu résous.' },
    },
  },
  {
    id: 'microcopy',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Microcopy',
    localTerm: { fr: 'Micro-textes d’interface' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The small interface texts: button labels, hints, errors, empty states.',
      fr: 'Les petits textes d’interface : libellés de boutons, aides, erreurs, états vides.',
    },
    whyItMatters: {
      en: 'A few words often remove a doubt that was blocking the click.',
      fr: 'Quelques mots lèvent souvent le doute qui bloquait le clic.',
    },
    symptoms: {
      en: ['unclear button', 'confusing error message', 'form hint', 'empty screen text', 'users hesitate'],
      fr: ['bouton peu clair', 'message d’erreur incompréhensible', 'aide de formulaire', 'texte d’écran vide', 'les gens hésitent'],
    },
    vaguePrompt: {
      en: 'Improve the text in my app.',
      fr: 'Améliore les textes de mon appli.',
    },
    promptTemplate: {
      en: 'Rewrite the microcopy: verb-based button labels, errors that say what happened and how to fix it, reassurance under the email field, and empty states with one next action.',
      fr: 'Réécris les micro-textes : boutons commençant par un verbe, erreurs disant quoi et comment corriger, réassurance sous le champ e-mail et états vides avec une action suivante.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Create my account (no card needed)', fr: 'Créer mon compte (sans carte bancaire)' },
      beforeCss: { fontSize: '13px', fontWeight: '400', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#888888' },
      afterCss: { fontSize: '16px', fontWeight: '600', color: '#111111' },
    },
  },
  {
    id: 'brand-voice-tone',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Brand Voice & Tone',
    localTerm: { fr: 'Voix et ton de marque' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Voice is the brand’s stable personality. Tone adapts to the situation, such as a launch or an error.',
      fr: 'La voix est la personnalité stable de la marque. Le ton s’adapte à la situation, un lancement ou une erreur.',
    },
    whyItMatters: {
      en: 'It stops AI copy from sounding generic and inconsistent.',
      fr: 'Elle empêche les textes écrits par IA de sonner génériques et incohérents.',
    },
    symptoms: {
      en: ['copy sounds like a robot', 'every page sounds different', 'AI-written text', 'style guide for writing', 'too corporate'],
      fr: ['ça sonne robot', 'chaque page a son style', 'texte écrit par IA', 'guide d’écriture', 'trop corporate'],
    },
    vaguePrompt: {
      en: 'Write it in a friendly way.',
      fr: 'Écris ça de façon sympa.',
    },
    promptTemplate: {
      en: 'Write a voice and tone guide: 3 traits with do and don’t examples, banned words, and how tone shifts for marketing, errors and billing. Apply it to this page.',
      fr: 'Rédige un guide de voix et de ton : 3 traits avec exemples à faire et à éviter, mots bannis, variations pour marketing, erreurs et facturation. Applique-le à cette page.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Write it in a friendly way.', fr: 'Écris ça de façon sympa.' },
      precise: { en: 'Define the voice with examples, then rewrite.', fr: 'Définis la voix avec des exemples, puis réécris.' },
      outcome: { en: 'Every text sounds like the same person.', fr: 'Tous les textes semblent venir de la même personne.' },
    },
  },
  {
    id: 'tagline',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Tagline',
    localTerm: { fr: 'Signature de marque' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A short memorable line that sums up the brand, placed with the name or logo.',
      fr: 'Une courte phrase mémorable qui résume la marque, placée avec le nom ou le logo.',
    },
    whyItMatters: {
      en: 'It aids memory but does not replace a clear headline.',
      fr: 'Elle aide à mémoriser mais ne remplace pas un titre clair.',
    },
    symptoms: {
      en: ['slogan under the logo', 'memorable phrase', 'brand line', 'one-liner', 'X bio'],
      fr: ['slogan sous le logo', 'phrase qui marque', 'devise de marque', 'phrase d’accroche', 'bio X'],
    },
    vaguePrompt: {
      en: 'Give me a catchy slogan.',
      fr: 'Donne-moi un slogan qui claque.',
    },
    promptTemplate: {
      en: 'Write 10 taglines of 2 to 6 words around one benefit, without puns or buzzwords, then rank them for clarity, distinctiveness and saying them aloud.',
      fr: 'Écris 10 signatures de 2 à 6 mots autour d’un seul bénéfice, sans jeux de mots ni mots creux, puis classe-les selon clarté, singularité et aisance à l’oral.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give me a catchy slogan.', fr: 'Donne-moi un slogan qui claque.' },
      precise: { en: 'Generate short benefit-led taglines and rank them.', fr: 'Génère des signatures courtes axées bénéfice et classe-les.' },
      outcome: { en: 'You pick from comparable options instead of one guess.', fr: 'Tu choisis parmi des options comparables au lieu d’un seul essai.' },
    },
  },
  {
    id: 'content-pillars',
    domain: 'copy-product',
    subCategory: { en: 'Content', fr: 'Contenu' },
    term: 'Content Pillars',
    localTerm: { fr: 'Piliers de contenu' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The 3 to 5 recurring themes your content always returns to.',
      fr: 'Les 3 à 5 thèmes récurrents vers lesquels ton contenu revient toujours.',
    },
    whyItMatters: {
      en: 'They make posting easier and tell people why to follow you.',
      fr: 'Ils facilitent la publication et disent aux gens pourquoi te suivre.',
    },
    symptoms: {
      en: ['don’t know what to post', 'random topics', 'content calendar', 'my account has no focus', 'grow on X'],
      fr: ['je ne sais pas quoi poster', 'sujets au hasard', 'calendrier éditorial', 'compte sans ligne claire', 'grossir sur X'],
    },
    vaguePrompt: {
      en: 'Give me ideas of posts.',
      fr: 'Donne-moi des idées de posts.',
    },
    promptTemplate: {
      en: 'Define 3 content pillars at the meeting point of my expertise, audience problems and offer; give each 5 angles, a format and a weekly frequency.',
      fr: 'Définis 3 piliers de contenu à la croisée de mon expertise, des problèmes de l’audience et de mon offre ; pour chacun 5 angles, un format et une fréquence.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Give me ideas of posts.', fr: 'Donne-moi des idées de posts.' },
      precise: { en: 'Plan posts around three content pillars.', fr: 'Organise les posts autour de trois piliers.' },
      outcome: { en: 'Ideas flow and the profile becomes recognizable.', fr: 'Les idées viennent et le profil devient reconnaissable.' },
    },
  },
  {
    id: 'upper-vs-lower-funnel',
    domain: 'copy-product',
    subCategory: { en: 'Acquisition', fr: 'Acquisition' },
    term: 'Upper vs Lower Funnel',
    localTerm: { fr: 'Haut et bas de l’entonnoir' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Upper funnel builds awareness among people who do not know you. Lower funnel pushes ready buyers to act.',
      fr: 'Le haut de l’entonnoir fait connaître à ceux qui ne te connaissent pas. Le bas pousse les acheteurs prêts à agir.',
    },
    whyItMatters: {
      en: 'It stops you from asking strangers to buy immediately.',
      fr: 'Ces mots évitent de demander à des inconnus d’acheter tout de suite.',
    },
    symptoms: {
      en: ['ads get no sales', 'brand awareness', 'sell too early', 'marketing funnel', 'cold audience'],
      fr: ['les pubs ne vendent pas', 'notoriété', 'vendre trop tôt', 'tunnel marketing', 'audience froide'],
    },
    vaguePrompt: {
      en: 'Make an ad that sells.',
      fr: 'Fais une pub qui vend.',
    },
    promptTemplate: {
      en: 'Split the plan by funnel stage: educational hooks for cold audiences, comparisons and proof for consideration, offer and trial for retargeting, each with its own metric.',
      fr: 'Sépare le plan par étage : accroches pédagogiques pour les inconnus, comparaisons et preuves en considération, offre et essai en reciblage, avec un indicateur chacun.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make an ad that sells.', fr: 'Fais une pub qui vend.' },
      precise: { en: 'Match the message to the funnel stage.', fr: 'Adapte le message à l’étage de l’entonnoir.' },
      outcome: { en: 'Each audience gets the next logical step.', fr: 'Chaque public reçoit l’étape qui lui convient.' },
    },
  },
  {
    id: 'hook',
    domain: 'copy-product',
    subCategory: { en: 'Content', fr: 'Contenu' },
    term: 'Hook',
    localTerm: { fr: 'Accroche' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The first line or first seconds that make someone stop scrolling.',
      fr: 'La première ligne ou les premières secondes qui font arrêter de faire défiler.',
    },
    whyItMatters: {
      en: 'If it fails, nobody sees the rest.',
      fr: 'Si elle échoue, personne ne voit la suite.',
    },
    symptoms: {
      en: ['posts get no views', 'first line is boring', 'video drop-off in 3 seconds', 'thread opener', 'stop the scroll'],
      fr: ['posts sans vues', 'première ligne ennuyeuse', 'abandon en 3 secondes', 'début de thread', 'arrêter le défilement'],
    },
    vaguePrompt: {
      en: 'Make my post more interesting.',
      fr: 'Rends mon post plus intéressant.',
    },
    promptTemplate: {
      en: 'Write 10 hooks under 12 words for this post: surprising number, contrarian claim, concrete mistake, before/after. Each must be true and paid off in the body.',
      fr: 'Écris 10 accroches de moins de 12 mots pour ce post : chiffre surprenant, avis à contre-courant, erreur concrète, avant/après. Chacune vraie et tenue dans la suite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my post more interesting.', fr: 'Rends mon post plus intéressant.' },
      precise: { en: 'Test several honest hooks on the first line.', fr: 'Teste plusieurs accroches honnêtes en première ligne.' },
      outcome: { en: 'The same content gets read because it opens with tension.', fr: 'Le même contenu se fait lire parce qu’il commence par une tension.' },
    },
  },
  {
    id: 'feature-vs-benefit',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Feature vs Benefit',
    localTerm: { fr: 'Fonctionnalité ou bénéfice' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A feature is what the product has. A benefit is what the user gains from it.',
      fr: 'Une fonctionnalité est ce que le produit possède. Un bénéfice est ce que l’utilisateur y gagne.',
    },
    whyItMatters: {
      en: 'People buy outcomes, not lists of technical parts.',
      fr: 'Les gens achètent un résultat, pas une liste de caractéristiques.',
    },
    symptoms: {
      en: ['page lists specs', 'so what', 'technical jargon', 'why should I care', 'feature section'],
      fr: ['la page liste des caractéristiques', 'et alors ?', 'jargon technique', 'en quoi ça me concerne', 'section fonctionnalités'],
    },
    vaguePrompt: {
      en: 'List what my app can do.',
      fr: 'Liste ce que sait faire mon appli.',
    },
    promptTemplate: {
      en: 'Turn each feature into a benefit: "Offline mode" becomes "Keep working on the train". Lead with the benefit and put the feature underneath as proof.',
      fr: 'Transforme chaque fonction en bénéfice : « Mode hors ligne » devient « Continue à travailler dans le train ». Le bénéfice d’abord, la fonction dessous comme preuve.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'List what my app can do.', fr: 'Liste ce que sait faire mon appli.' },
      precise: { en: 'Lead with the benefit, then the feature.', fr: 'Commence par le bénéfice, puis la fonction.' },
      outcome: { en: 'Visitors see what changes in their day.', fr: 'Le visiteur voit ce qui change dans sa journée.' },
    },
  },
  {
    id: 'objection-handling',
    domain: 'copy-product',
    subCategory: { en: 'Persuasion', fr: 'Persuasion' },
    term: 'Objection Handling',
    localTerm: { fr: 'Traitement des objections' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Answering the reasons not to buy before or when the visitor raises them.',
      fr: 'Répondre aux raisons de ne pas acheter avant ou quand le visiteur les soulève.',
    },
    whyItMatters: {
      en: 'Unanswered doubts are silent lost sales.',
      fr: 'Un doute sans réponse est une vente perdue en silence.',
    },
    symptoms: {
      en: ['too expensive', 'I have no time', 'is it safe', 'they hesitate at checkout', 'sales page doubts'],
      fr: ['trop cher', 'pas le temps', 'est-ce sûr', 'hésitation au paiement', 'doutes sur la page de vente'],
    },
    vaguePrompt: {
      en: 'Convince people more on my page.',
      fr: 'Convaincs davantage sur ma page.',
    },
    promptTemplate: {
      en: 'List the 5 main objections from real messages (price, time, trust, fit, switching), answer each with a fact or proof, and place it next to the related button.',
      fr: 'Liste les 5 objections issues de vrais messages (prix, temps, confiance, adéquation, changement), réponds à chacune par un fait et place la réponse près du bouton concerné.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Convince people more on my page.', fr: 'Convaincs davantage sur ma page.' },
      precise: { en: 'Answer real objections next to the decision point.', fr: 'Réponds aux vraies objections près du point de décision.' },
      outcome: { en: 'Doubts are removed where they appear.', fr: 'Les doutes sont levés là où ils naissent.' },
    },
  },
  {
    id: 'pricing-anchor',
    domain: 'copy-product',
    subCategory: { en: 'Pricing', fr: 'Tarification' },
    term: 'Pricing Anchor',
    localTerm: { fr: 'Ancrage de prix' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The first price seen sets the reference against which other prices are judged.',
      fr: 'Le premier prix vu devient la référence qui sert à juger les autres.',
    },
    whyItMatters: {
      en: 'It changes how expensive the real offer feels.',
      fr: 'Il change la perception de cherté de l’offre réelle.',
    },
    symptoms: {
      en: ['price seems high', 'show the yearly saving', 'expensive plan first', 'crossed out price', 'value comparison'],
      fr: ['le prix paraît élevé', 'montrer l’économie annuelle', 'offre chère en premier', 'prix barré', 'comparaison de valeur'],
    },
    vaguePrompt: {
      en: 'Make my price look cheaper.',
      fr: 'Fais paraître mon prix moins cher.',
    },
    promptTemplate: {
      en: 'Anchor the price with a truthful reference: show the higher plan first or the cost of the manual alternative, then the main plan. No fake crossed-out prices.',
      fr: 'Ancre le prix avec une référence vraie : offre supérieure en premier ou coût de la solution manuelle, puis l’offre principale. Aucun faux prix barré.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Agency: 900 € per month. With us: 29 €', fr: 'Agence : 900 € par mois. Avec nous : 29 €' },
      beforeCss: { fontSize: '16px', fontWeight: '400', color: '#555555' },
      afterCss: { fontSize: '26px', fontWeight: '700', color: '#111111', fontVariantNumeric: 'tabular-nums' },
    },
  },
  {
    id: 'decoy-pricing',
    domain: 'copy-product',
    subCategory: { en: 'Pricing', fr: 'Tarification' },
    term: 'Decoy Pricing',
    localTerm: { fr: 'Offre leurre' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A less attractive option added so that another one looks like the obvious choice.',
      fr: 'Une option moins intéressante ajoutée pour qu’une autre paraisse évidente.',
    },
    whyItMatters: {
      en: 'It guides choice between plans, and must stay honest to keep trust.',
      fr: 'Elle oriente le choix entre les offres, et doit rester honnête pour garder la confiance.',
    },
    symptoms: {
      en: ['everyone picks the cheapest', 'three pricing tiers', 'push the pro plan', 'middle option', 'plan design'],
      fr: ['tout le monde prend le moins cher', 'trois offres', 'pousser l’offre pro', 'option du milieu', 'construction des offres'],
    },
    vaguePrompt: {
      en: 'How do I get people to take the big plan?',
      fr: 'Comment faire prendre la grosse offre ?',
    },
    promptTemplate: {
      en: 'Design 3 plans where the decoy costs almost as much as the target but includes much less; every plan must be real and purchasable, and track the share of each.',
      fr: 'Conçois 3 offres où le leurre coûte presque autant que la cible mais contient bien moins ; chacune réellement achetable, avec suivi de la répartition.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'How do I get people to take the big plan?', fr: 'Comment faire prendre la grosse offre ?' },
      precise: { en: 'Use a real decoy plan to make the target clear.', fr: 'Utilise une offre leurre réelle pour clarifier la cible.' },
      outcome: { en: 'The target plan reads as the best value.', fr: 'L’offre visée apparaît comme la plus avantageuse.' },
    },
  },
  {
    id: 'loss-aversion',
    domain: 'copy-product',
    subCategory: { en: 'Persuasion', fr: 'Persuasion' },
    term: 'Loss Aversion',
    localTerm: { fr: 'Aversion à la perte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'People feel a loss more strongly than an equivalent gain.',
      fr: 'On ressent une perte plus fortement qu’un gain équivalent.',
    },
    whyItMatters: {
      en: 'Framing what is lost by waiting can motivate, if it is true.',
      fr: 'Montrer ce qu’on perd en attendant peut motiver, à condition que ce soit vrai.',
    },
    symptoms: {
      en: ['users postpone', 'trial ending message', 'don’t miss out', 'what they lose', 'cancel screen'],
      fr: ['les gens remettent à plus tard', 'message de fin d’essai', 'ne rien rater', 'ce qu’ils perdent', 'écran de résiliation'],
    },
    vaguePrompt: {
      en: 'Write a message so they don’t leave.',
      fr: 'Écris un message pour qu’ils restent.',
    },
    promptTemplate: {
      en: 'Use loss aversion honestly: at trial end, list the projects and history they will lose access to, the exact date, and how to export. No guilt-tripping wording.',
      fr: 'Utilise l’aversion à la perte honnêtement : en fin d’essai, liste les projets et l’historique qui ne seront plus accessibles, la date exacte et l’export. Sans culpabiliser.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Write a message so they don’t leave.', fr: 'Écris un message pour qu’ils restent.' },
      precise: { en: 'Show the concrete, true cost of leaving.', fr: 'Montre le coût réel et concret du départ.' },
      outcome: { en: 'The stakes become visible without manipulation.', fr: 'L’enjeu devient visible sans manipulation.' },
    },
  },
  {
    id: 'progressive-profiling',
    domain: 'copy-product',
    subCategory: { en: 'Activation', fr: 'Activation' },
    term: 'Progressive Profiling',
    localTerm: { fr: 'Collecte progressive' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Asking for user information a little at a time, when it becomes useful.',
      fr: 'Demander les informations de l’utilisateur petit à petit, au moment où elles servent.',
    },
    whyItMatters: {
      en: 'Long signup forms lose people before they start.',
      fr: 'Les longs formulaires d’inscription font fuir avant de commencer.',
    },
    symptoms: {
      en: ['signup form too long', 'people abandon the form', 'ask later', 'too many fields', 'reduce friction'],
      fr: ['formulaire trop long', 'abandon à l’inscription', 'demander plus tard', 'trop de champs', 'réduire la friction'],
    },
    vaguePrompt: {
      en: 'My signup form has too many questions.',
      fr: 'Mon inscription pose trop de questions.',
    },
    promptTemplate: {
      en: 'Apply progressive profiling: email only at signup, ask company size at first team invite and billing details at payment, and state why each field is needed.',
      fr: 'Applique la collecte progressive : e-mail seul à l’inscription, taille d’équipe à la première invitation, facturation au paiement, avec la raison de chaque champ.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My signup form has too many questions.', fr: 'Mon inscription pose trop de questions.' },
      precise: { en: 'Ask only what the current step needs.', fr: 'Ne demande que ce que l’étape en cours exige.' },
      outcome: { en: 'Signup takes seconds and data still arrives.', fr: 'L’inscription prend quelques secondes et les données arrivent quand même.' },
    },
  },
  {
    id: 'user-flow',
    domain: 'copy-product',
    subCategory: { en: 'Product', fr: 'Produit' },
    term: 'User Flow',
    localTerm: { fr: 'Parcours utilisateur' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The sequence of screens and decisions a user goes through to reach a goal.',
      fr: 'La suite d’écrans et de décisions qu’un utilisateur traverse pour atteindre un but.',
    },
    whyItMatters: {
      en: 'It exposes dead ends and missing states before coding.',
      fr: 'Il révèle les impasses et les états oubliés avant de coder.',
    },
    symptoms: {
      en: ['users get stuck', 'what happens after this click', 'map the screens', 'too many steps', 'missing error screen'],
      fr: ['les gens restent bloqués', 'que se passe-t-il après ce clic', 'dessiner les écrans', 'trop d’étapes', 'écran d’erreur oublié'],
    },
    vaguePrompt: {
      en: 'Make the booking part of my app.',
      fr: 'Fais la partie réservation de mon appli.',
    },
    promptTemplate: {
      en: 'Draw the user flow before coding: entry point, each screen and decision, error, empty and back paths, final success. Give it as a Mermaid diagram.',
      fr: 'Dessine le parcours avant de coder : entrée, chaque écran et décision, chemins d’erreur, vide et retour, réussite finale. Fournis un diagramme Mermaid.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make the booking part of my app.', fr: 'Fais la partie réservation de mon appli.' },
      precise: { en: 'Map the whole flow, including failure paths.', fr: 'Cartographie tout le parcours, échecs compris.' },
      outcome: { en: 'Missing screens show up on the diagram, not in production.', fr: 'Les écrans manquants apparaissent sur le schéma, pas en production.' },
    },
  },
  {
    id: 'jobs-to-be-done',
    domain: 'copy-product',
    subCategory: { en: 'Research', fr: 'Recherche' },
    term: 'Jobs to Be Done (JTBD)',
    localTerm: { fr: 'La tâche à accomplir' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A way to study why people "hire" a product: the progress they want in a specific situation.',
      fr: 'Une façon de comprendre pourquoi on « embauche » un produit : le progrès recherché dans une situation précise.',
    },
    whyItMatters: {
      en: 'It reveals true competitors and features that matter.',
      fr: 'Elle révèle les vrais concurrents et les fonctions qui comptent.',
    },
    symptoms: {
      en: ['why do people buy', 'who is my real competitor', 'customer interviews', 'what problem do they solve', 'guessing features'],
      fr: ['pourquoi les gens achètent', 'mon vrai concurrent', 'entretiens clients', 'quel problème ils règlent', 'fonctions devinées'],
    },
    vaguePrompt: {
      en: 'Find what features users want.',
      fr: 'Trouve les fonctions que veulent les gens.',
    },
    promptTemplate: {
      en: 'Write JTBD statements from interviews: "When [situation], I want to [motivation], so I can [outcome]". Note current workarounds and what triggered the switch.',
      fr: 'Rédige des JTBD à partir d’entretiens : « Quand [situation], je veux [motivation], pour [résultat] ». Note les bricolages actuels et le déclencheur du changement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Find what features users want.', fr: 'Trouve les fonctions que veulent les gens.' },
      precise: { en: 'Frame needs as jobs in a situation.', fr: 'Formule les besoins comme des tâches en situation.' },
      outcome: { en: 'The roadmap follows real progress users want.', fr: 'La feuille de route suit le progrès réellement attendu.' },
    },
  },
  {
    id: 'ideal-customer-profile',
    domain: 'copy-product',
    subCategory: { en: 'Research', fr: 'Recherche' },
    term: 'Ideal Customer Profile (ICP)',
    localTerm: { fr: 'Profil du client idéal' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A precise description of the customer who gets the most value and buys most easily.',
      fr: 'Une description précise du client qui tire le plus de valeur et achète le plus facilement.',
    },
    whyItMatters: {
      en: 'Selling to everyone makes every message weak.',
      fr: 'Vendre à tout le monde affaiblit chaque message.',
    },
    symptoms: {
      en: ['my audience is everyone', 'who should I target', 'messages fall flat', 'wrong customers', 'B2B targeting'],
      fr: ['mon public c’est tout le monde', 'qui viser', 'messages sans effet', 'mauvais clients', 'ciblage professionnel'],
    },
    vaguePrompt: {
      en: 'My product is for everybody.',
      fr: 'Mon produit est pour tout le monde.',
    },
    promptTemplate: {
      en: 'Define an ICP: role, company size, trigger event, painful problem, current tool, budget, where they gather, and clear disqualifiers. Base it on paying users.',
      fr: 'Définis un ICP : rôle, taille, événement déclencheur, douleur, outil actuel, budget, lieux fréquentés et critères d’exclusion. Appuie-toi sur les clients payants.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'My product is for everybody.', fr: 'Mon produit est pour tout le monde.' },
      precise: { en: 'Narrow the target to one ideal profile.', fr: 'Resserre la cible sur un profil idéal.' },
      outcome: { en: 'Copy and channels become specific.', fr: 'Les textes et les canaux deviennent précis.' },
    },
  },
  {
    id: 'positioning-statement',
    domain: 'copy-product',
    subCategory: { en: 'Messaging', fr: 'Message' },
    term: 'Positioning Statement',
    localTerm: { fr: 'Énoncé de positionnement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An internal sentence: for whom, which category, what key difference, versus which alternative.',
      fr: 'Une phrase interne : pour qui, dans quelle catégorie, avec quelle différence, face à quelle alternative.',
    },
    whyItMatters: {
      en: 'It aligns every page and post on the same angle.',
      fr: 'Il aligne chaque page et chaque post sur le même angle.',
    },
    symptoms: {
      en: ['how are we different', 'looks like every competitor', 'messaging is scattered', 'category unclear', 'versus others'],
      fr: ['qu’est-ce qui nous distingue', 'on ressemble à tous', 'messages dispersés', 'catégorie floue', 'face aux autres'],
    },
    vaguePrompt: {
      en: 'Say why my product is the best.',
      fr: 'Dis pourquoi mon produit est le meilleur.',
    },
    promptTemplate: {
      en: 'Fill in: "For [ICP] who [need], [product] is a [category] that [key benefit], unlike [alternative], because [proof]." Give 3 angles and their trade-offs.',
      fr: 'Complète : « Pour [ICP] qui [besoin], [produit] est un(e) [catégorie] qui [bénéfice], contrairement à [alternative], grâce à [preuve] ». Donne 3 angles et leurs compromis.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Say why my product is the best.', fr: 'Dis pourquoi mon produit est le meilleur.' },
      precise: { en: 'Write a positioning statement against a named alternative.', fr: 'Rédige un positionnement face à une alternative nommée.' },
      outcome: { en: 'The difference becomes concrete and defensible.', fr: 'La différence devient concrète et défendable.' },
    },
  },
  {
    id: 'conversion-rate',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'Conversion Rate',
    localTerm: { fr: 'Taux de conversion' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The share of visitors who complete the desired action.',
      fr: 'La part des visiteurs qui accomplissent l’action voulue.',
    },
    whyItMatters: {
      en: 'It shows whether to fix the page or bring more traffic.',
      fr: 'Il indique s’il faut corriger la page ou amener plus de trafic.',
    },
    symptoms: {
      en: ['traffic but no signups', 'nobody buys', 'page performance', 'how many click', 'improve the landing'],
      fr: ['du trafic mais aucune inscription', 'personne n’achète', 'efficacité de la page', 'combien cliquent', 'améliorer la landing'],
    },
    vaguePrompt: {
      en: 'Get me more signups.',
      fr: 'Donne-moi plus d’inscrits.',
    },
    promptTemplate: {
      en: 'Define the conversion event, track the funnel from visit to signup to first action by source and device, find the biggest drop, and change one thing there.',
      fr: 'Définis l’événement de conversion, suis le tunnel visite, inscription, première action par source et appareil, repère la plus grosse perte et change une seule chose.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Get me more signups.', fr: 'Donne-moi plus d’inscrits.' },
      precise: { en: 'Measure the funnel and fix the biggest drop.', fr: 'Mesure le tunnel et corrige la plus grosse perte.' },
      outcome: { en: 'Effort goes where visitors actually leave.', fr: 'L’effort va là où les visiteurs partent vraiment.' },
    },
  },
  {
    id: 'bounce-rate',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'Bounce Rate',
    localTerm: { fr: 'Taux de rebond' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The share of visits that end without meaningful interaction. Each analytics tool defines it its own way.',
      fr: 'La part des visites qui s’achèvent sans interaction significative. Chaque outil d’analyse a sa définition.',
    },
    whyItMatters: {
      en: 'It flags pages that do not match what the visitor expected.',
      fr: 'Il signale les pages qui ne répondent pas à l’attente du visiteur.',
    },
    symptoms: {
      en: ['people leave instantly', 'visit one page only', 'ad traffic disappears', 'slow landing', 'analytics report'],
      fr: ['les gens repartent aussitôt', 'une seule page vue', 'trafic publicitaire perdu', 'page lente', 'rapport de statistiques'],
    },
    vaguePrompt: {
      en: 'Why does everyone leave my site?',
      fr: 'Pourquoi tout le monde quitte mon site ?',
    },
    promptTemplate: {
      en: 'Analyze bounce by traffic source and device, check load time, match the headline to the ad or post that sent them, and state how the tool defines a bounce.',
      fr: 'Analyse le rebond par source et appareil, vérifie le temps de chargement, aligne le titre sur la pub ou le post d’origine et précise la définition de l’outil.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Why does everyone leave my site?', fr: 'Pourquoi tout le monde quitte mon site ?' },
      precise: { en: 'Check message match and speed on high-bounce pages.', fr: 'Vérifie cohérence du message et vitesse sur les pages à fort rebond.' },
      outcome: { en: 'The page delivers what the link promised.', fr: 'La page tient la promesse du lien.' },
    },
  },
  {
    id: 'retention-curve',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'Retention Curve',
    localTerm: { fr: 'Courbe de rétention' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A chart of the share of a group of users still active over days or weeks.',
      fr: 'Un graphique de la part d’un groupe d’utilisateurs encore actifs au fil des jours ou des semaines.',
    },
    whyItMatters: {
      en: 'A curve that flattens shows a product people keep; one falling to zero does not.',
      fr: 'Une courbe qui se stabilise montre un produit gardé ; si elle tombe à zéro, non.',
    },
    symptoms: {
      en: ['users don’t come back', 'day 7 retention', 'cohort analysis', 'is it sticky', 'product market fit'],
      fr: ['ils ne reviennent pas', 'rétention à 7 jours', 'analyse par cohorte', 'est-ce qu’on y revient', 'adéquation au marché'],
    },
    vaguePrompt: {
      en: 'Do people come back to my app?',
      fr: 'Est-ce que les gens reviennent sur mon appli ?',
    },
    promptTemplate: {
      en: 'Plot retention curves by weekly signup cohort, define "active" as the core action, show day 1, 7 and 30, and compare cohorts before and after the change.',
      fr: 'Trace la rétention par cohorte hebdomadaire, définis « actif » par l’action centrale, montre J1, J7 et J30 et compare avant et après le changement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Do people come back to my app?', fr: 'Est-ce que les gens reviennent sur mon appli ?' },
      precise: { en: 'Chart cohort retention on the core action.', fr: 'Trace la rétention par cohorte sur l’action centrale.' },
      outcome: { en: 'You see whether the product holds people or leaks them.', fr: 'Tu vois si le produit retient ou laisse filer.' },
    },
  },
  {
    id: 'activation-metric',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'Activation Metric',
    localTerm: { fr: 'Indicateur d’activation' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The measurable action proving a new user has received first value.',
      fr: 'L’action mesurable qui prouve qu’un nouvel utilisateur a reçu une première valeur.',
    },
    whyItMatters: {
      en: 'It separates real users from mere signups.',
      fr: 'Il distingue les vrais utilisateurs des simples inscrits.',
    },
    symptoms: {
      en: ['many signups few users', 'what counts as activated', 'onboarding success', 'first key action', 'vanity numbers'],
      fr: ['beaucoup d’inscrits peu d’utilisateurs', 'qui est vraiment activé', 'réussite de l’accueil', 'première action clé', 'chiffres flatteurs'],
    },
    vaguePrompt: {
      en: 'Count my real users.',
      fr: 'Compte mes vrais utilisateurs.',
    },
    promptTemplate: {
      en: 'Define activation as one action within a time window, such as "sends a first invoice within 24h", instrument it, and report the rate per signup cohort.',
      fr: 'Définis l’activation comme une action dans un délai, par exemple « envoie une première facture sous 24 h », mesure-la et suis le taux par cohorte.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Count my real users.', fr: 'Compte mes vrais utilisateurs.' },
      precise: { en: 'Pick one activation event and track it.', fr: 'Choisis un événement d’activation et suis-le.' },
      outcome: { en: 'Signups stop hiding a broken first experience.', fr: 'Les inscriptions ne masquent plus un démarrage raté.' },
    },
  },
  {
    id: 'north-star-metric',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'North Star Metric',
    localTerm: { fr: 'Indicateur phare' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The single number that best reflects the value delivered to customers and predicts long-term growth.',
      fr: 'Le chiffre unique qui reflète le mieux la valeur apportée aux clients et annonce la croissance durable.',
    },
    whyItMatters: {
      en: 'It focuses decisions instead of chasing many vanity numbers.',
      fr: 'Il concentre les décisions au lieu de courir après des chiffres flatteurs.',
    },
    symptoms: {
      en: ['too many KPIs', 'what should we optimize', 'team pulls different ways', 'vanity metrics', 'one main goal'],
      fr: ['trop d’indicateurs', 'qu’optimiser', 'chacun tire de son côté', 'chiffres de vanité', 'un objectif principal'],
    },
    vaguePrompt: {
      en: 'Which numbers should I look at?',
      fr: 'Quels chiffres regarder ?',
    },
    promptTemplate: {
      en: 'Choose one North Star Metric reflecting delivered value (for example weekly reports sent), plus 3 input metrics you can act on and one guardrail against gaming it.',
      fr: 'Choisis un indicateur phare reflétant la valeur livrée (par exemple les rapports envoyés par semaine), 3 leviers actionnables et un garde-fou contre la triche.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Which numbers should I look at?', fr: 'Quels chiffres regarder ?' },
      precise: { en: 'Set one North Star with its input metrics.', fr: 'Fixe un indicateur phare et ses leviers.' },
      outcome: { en: 'Every task can be judged by what it moves.', fr: 'Chaque tâche se juge à ce qu’elle fait bouger.' },
    },
  },
  {
    id: 'viral-loop-referral',
    domain: 'copy-product',
    subCategory: { en: 'Acquisition', fr: 'Acquisition' },
    term: 'Viral Loop / Referral',
    localTerm: { fr: 'Boucle virale et parrainage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Using the product leads users to bring in new ones, who do the same.',
      fr: 'L’usage du produit amène les utilisateurs à en faire venir d’autres, qui font de même.',
    },
    whyItMatters: {
      en: 'It lowers acquisition cost when the invite is natural and rewarding.',
      fr: 'Elle réduit le coût d’acquisition quand l’invitation est naturelle et récompensée.',
    },
    symptoms: {
      en: ['invite a friend', 'grow without ads', 'shareable result', 'referral program', 'word of mouth'],
      fr: ['inviter un ami', 'grandir sans publicité', 'résultat à partager', 'programme de parrainage', 'bouche à oreille'],
    },
    vaguePrompt: {
      en: 'Make my app go viral.',
      fr: 'Rends mon appli virale.',
    },
    promptTemplate: {
      en: 'Design a referral loop: trigger after a success, a shareable result page carrying the invite link, a reward for both sides, anti-abuse limits, and track invites per user and their conversion.',
      fr: 'Conçois une boucle de parrainage : après une réussite, page de résultat partageable avec lien, récompense des deux côtés, limites anti-abus, suivi des invitations et de leur conversion.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make my app go viral.', fr: 'Rends mon appli virale.' },
      precise: { en: 'Build sharing into the moment of success.', fr: 'Intègre le partage au moment de la réussite.' },
      outcome: { en: 'Each happy user becomes a measurable channel.', fr: 'Chaque utilisateur satisfait devient un canal mesurable.' },
    },
  },
  {
    id: 'build-in-public',
    domain: 'copy-product',
    subCategory: { en: 'Content', fr: 'Contenu' },
    term: 'Build in Public',
    localTerm: { fr: 'Construire en public' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sharing progress, numbers, choices and failures while making a product.',
      fr: 'Partager avancées, chiffres, choix et échecs pendant que tu construis un produit.',
    },
    whyItMatters: {
      en: 'It earns an audience and feedback before launch.',
      fr: 'Cela crée une audience et des retours avant le lancement.',
    },
    symptoms: {
      en: ['document the journey', 'launching to nobody', 'share my revenue', 'updates on X', 'indie hacker'],
      fr: ['raconter l’aventure', 'lancer devant personne', 'partager mes revenus', 'points d’étape sur X', 'créateur indépendant'],
    },
    vaguePrompt: {
      en: 'Help me post about my project.',
      fr: 'Aide-moi à poster sur mon projet.',
    },
    promptTemplate: {
      en: 'Plan a build in public series: two posts a week with one real number or screenshot, a decision and a question. Never expose customer data or secrets.',
      fr: 'Planifie une série build in public : deux posts par semaine avec un chiffre ou une capture réels, une décision et une question. Jamais de données clients ni de secrets.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Help me post about my project.', fr: 'Aide-moi à poster sur mon projet.' },
      precise: { en: 'Turn weekly progress into honest public updates.', fr: 'Transforme l’avancement hebdomadaire en points d’étape honnêtes.' },
      outcome: { en: 'The audience grows with the product.', fr: 'L’audience grandit avec le produit.' },
    },
  },
  {
    id: 'scarcity-urgency',
    domain: 'copy-product',
    subCategory: { en: 'Persuasion', fr: 'Persuasion' },
    term: 'Scarcity & Urgency',
    localTerm: { fr: 'Rareté et urgence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Limited quantity or a real deadline that encourages deciding now.',
      fr: 'Une quantité limitée ou une vraie échéance qui pousse à décider maintenant.',
    },
    whyItMatters: {
      en: 'It works only when true; fake timers destroy trust and may be illegal.',
      fr: 'Cela ne marche que si c’est vrai ; les faux comptes à rebours ruinent la confiance et peuvent être illégaux.',
    },
    symptoms: {
      en: ['people wait forever', 'countdown timer', 'only few seats', 'launch offer', 'limited edition'],
      fr: ['les gens attendent sans fin', 'compte à rebours', 'places limitées', 'offre de lancement', 'édition limitée'],
    },
    vaguePrompt: {
      en: 'Add a timer so people buy fast.',
      fr: 'Ajoute un chrono pour faire acheter vite.',
    },
    promptTemplate: {
      en: 'Add real urgency only: launch price ending on a fixed date shown with time zone, or a true seat cap with live count. No resetting timers.',
      fr: 'N’ajoute qu’une urgence réelle : prix de lancement jusqu’à une date fixe avec fuseau, ou nombre de places réel et à jour. Aucun chrono qui redémarre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a timer so people buy fast.', fr: 'Ajoute un chrono pour faire acheter vite.' },
      precise: { en: 'State a genuine deadline or limit.', fr: 'Affiche une échéance ou une limite authentique.' },
      outcome: { en: 'Visitors have an honest reason to act today.', fr: 'Le visiteur a une raison honnête d’agir aujourd’hui.' },
    },
  },
  {
    id: 'trust-signals',
    domain: 'copy-product',
    subCategory: { en: 'Landing page', fr: 'Page d’accueil' },
    term: 'Trust Signals',
    localTerm: { fr: 'Signaux de confiance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Visible elements that make a site feel safe: secure payment, clear contact, policies, real people.',
      fr: 'Les éléments visibles qui rassurent : paiement sécurisé, contact clair, mentions, vraies personnes.',
    },
    whyItMatters: {
      en: 'Visitors will not enter a card on a site that looks anonymous.',
      fr: 'On ne donne pas sa carte à un site qui semble anonyme.',
    },
    symptoms: {
      en: ['looks like a scam', 'fear of entering card', 'no contact info', 'footer is empty', 'reassure buyers'],
      fr: ['on dirait une arnaque', 'peur de mettre la carte', 'aucun contact', 'pied de page vide', 'rassurer l’acheteur'],
    },
    vaguePrompt: {
      en: 'Make my site look legit.',
      fr: 'Fais que mon site ait l’air sérieux.',
    },
    promptTemplate: {
      en: 'Add trust signals near checkout: refund policy, secure payment provider, support email with response time, company identity and real team photo. No invented badges.',
      fr: 'Ajoute près du paiement : politique de remboursement, prestataire sécurisé, e-mail d’aide avec délai, identité légale et vraie photo. Aucun badge inventé.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '32px' },
      afterStyle: { display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap' },
      itemCount: 4,
    },
  },
  {
    id: 'risk-reversal',
    domain: 'copy-product',
    subCategory: { en: 'Persuasion', fr: 'Persuasion' },
    term: 'Risk Reversal (Guarantee)',
    localTerm: { fr: 'Inversion du risque (garantie)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The seller takes on the buyer’s risk, for example with a refund guarantee.',
      fr: 'Le vendeur prend le risque à la place de l’acheteur, par exemple avec une garantie de remboursement.',
    },
    whyItMatters: {
      en: 'It removes the last barrier before paying.',
      fr: 'Elle lève le dernier frein avant de payer.',
    },
    symptoms: {
      en: ['afraid to waste money', 'money back guarantee', 'what if it does not work', 'hesitate to buy', 'free cancellation'],
      fr: ['peur de perdre de l’argent', 'satisfait ou remboursé', 'et si ça ne marche pas', 'hésitation avant l’achat', 'annulation gratuite'],
    },
    vaguePrompt: {
      en: 'Make people less scared to buy.',
      fr: 'Rassure les gens pour qu’ils achètent.',
    },
    promptTemplate: {
      en: 'Offer a clear guarantee: 30-day refund, no questions asked, how to claim it in one email, displayed under the buy button, and only if you can honor it.',
      fr: 'Propose une garantie nette : remboursement sous 30 jours sans justification, demande en un e-mail, affichée sous le bouton d’achat, seulement si tu peux la tenir.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: '30-day money-back guarantee', fr: 'Satisfait ou remboursé pendant 30 jours' },
      beforeCss: { fontSize: '11px', color: '#999999' },
      afterCss: { fontSize: '16px', fontWeight: '600', color: '#14532d' },
    },
  },
  {
    id: 'headline-formula',
    domain: 'copy-product',
    subCategory: { en: 'Copywriting', fr: 'Rédaction' },
    term: 'Headline Formula',
    localTerm: { fr: 'Formule de titre' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A reusable pattern for writing titles, such as outcome + time frame + objection removed.',
      fr: 'Un modèle réutilisable pour écrire un titre, par exemple résultat + délai + objection levée.',
    },
    whyItMatters: {
      en: 'It gets you past the blank page with testable options.',
      fr: 'Elle évite la page blanche et donne des options à tester.',
    },
    symptoms: {
      en: ['boring title', 'don’t know how to write headlines', 'hero text', 'article title', 'more clicks'],
      fr: ['titre ennuyeux', 'je ne sais pas titrer', 'texte de bannière', 'titre d’article', 'plus de clics'],
    },
    vaguePrompt: {
      en: 'Write a better title.',
      fr: 'Écris un meilleur titre.',
    },
    promptTemplate: {
      en: 'Write 3 headlines with each formula: "[Outcome] without [pain]", "[Number] ways to [goal]", "[Action] in [time]". Under 10 words, concrete and provable.',
      fr: 'Écris 3 titres par formule : « [Résultat] sans [douleur] », « [Nombre] façons de [but] », « [Action] en [durée] ». Moins de 10 mots, concrets et vérifiables.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Ship your site in one day, without code', fr: 'Ton site en ligne en un jour, sans coder' },
      beforeCss: { fontSize: '18px', fontWeight: '400', textTransform: 'none' },
      afterCss: { fontSize: '34px', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.02em' },
    },
  },
  {
    id: 'subheadline',
    domain: 'copy-product',
    subCategory: { en: 'Copywriting', fr: 'Rédaction' },
    term: 'Subheadline',
    localTerm: { fr: 'Sous-titre' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The sentence under the headline that explains how, for whom, or with what proof.',
      fr: 'La phrase sous le titre qui précise comment, pour qui ou avec quelle preuve.',
    },
    whyItMatters: {
      en: 'It lets the headline stay short without staying vague.',
      fr: 'Il permet au titre de rester court sans rester flou.',
    },
    symptoms: {
      en: ['headline too long', 'text under the title', 'what does it do exactly', 'hero paragraph', 'too much text on top'],
      fr: ['titre trop long', 'texte sous le titre', 'ça fait quoi exactement', 'paragraphe d’accueil', 'trop de texte en haut'],
    },
    vaguePrompt: {
      en: 'Add some text under my title.',
      fr: 'Ajoute du texte sous mon titre.',
    },
    promptTemplate: {
      en: 'Write a subheadline of 20 words max that says how the headline promise happens and for whom, set smaller and lighter than the headline, max 60ch.',
      fr: 'Écris un sous-titre de 20 mots maximum disant comment la promesse se réalise et pour qui, plus petit et plus léger que le titre, 60ch au plus.',
    },
    demoSpec: {
      kind: 'typography',
      sample: { en: 'Connect your bank, get your books done every Friday.', fr: 'Connecte ta banque, ta compta est prête chaque vendredi.' },
      beforeCss: { fontSize: '28px', fontWeight: '700', lineHeight: '1.1' },
      afterCss: { fontSize: '18px', fontWeight: '400', lineHeight: '1.5', color: '#4b5563', maxWidth: '60ch' },
    },
  },
  {
    id: 'comparison-table',
    domain: 'copy-product',
    subCategory: { en: 'Landing page', fr: 'Page d’accueil' },
    term: 'Comparison Table',
    localTerm: { fr: 'Tableau comparatif' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A table putting plans or competitors side by side on the same criteria.',
      fr: 'Un tableau qui met offres ou concurrents côte à côte sur les mêmes critères.',
    },
    whyItMatters: {
      en: 'It makes the choice easy when the rows are fair and relevant.',
      fr: 'Il facilite le choix quand les lignes sont honnêtes et utiles.',
    },
    symptoms: {
      en: ['which plan should I choose', 'us vs them', 'feature checklist', 'pricing columns', 'hard to compare'],
      fr: ['quelle offre choisir', 'nous contre eux', 'liste de fonctions', 'colonnes de tarifs', 'difficile à comparer'],
    },
    vaguePrompt: {
      en: 'Show why we’re better than the others.',
      fr: 'Montre qu’on est mieux que les autres.',
    },
    promptTemplate: {
      en: 'Build a comparison table: 3 columns, 6 to 8 rows that buyers care about, dated and sourced facts, our column highlighted, and stacked cards on mobile.',
      fr: 'Construis un tableau comparatif : 3 colonnes, 6 à 8 critères utiles à l’acheteur, faits datés et sourcés, notre colonne mise en avant, cartes empilées sur mobile.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { display: 'grid', gridTemplateColumns: '1fr', gap: '24px' },
      afterStyle: { display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '2px' },
      itemCount: 6,
    },
  },
  {
    id: 'faq-objection-crusher',
    domain: 'copy-product',
    subCategory: { en: 'Copywriting', fr: 'Rédaction' },
    term: 'FAQ Objection Crusher',
    localTerm: { fr: 'FAQ anti-objections' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A FAQ built from purchase doubts rather than from internal trivia.',
      fr: 'Une FAQ construite à partir des doutes d’achat plutôt que de détails internes.',
    },
    whyItMatters: {
      en: 'It answers hesitations right where the visitor decides.',
      fr: 'Elle répond aux hésitations là où le visiteur se décide.',
    },
    symptoms: {
      en: ['boring FAQ', 'same questions by email', 'doubts before buying', 'questions section', 'support overload'],
      fr: ['FAQ sans intérêt', 'mêmes questions par e-mail', 'doutes avant achat', 'section questions', 'support débordé'],
    },
    vaguePrompt: {
      en: 'Add a FAQ at the bottom.',
      fr: 'Ajoute une FAQ en bas.',
    },
    promptTemplate: {
      en: 'Write 6 FAQ entries from real doubts (price, cancellation, data, setup time, compatibility, refunds), answer in the first sentence, and place a CTA after it.',
      fr: 'Écris 6 questions issues de vrais doutes (prix, résiliation, données, mise en route, compatibilité, remboursement), réponse dès la première phrase et un CTA après.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Add a FAQ at the bottom.', fr: 'Ajoute une FAQ en bas.' },
      precise: { en: 'Turn the FAQ into answers to buying objections.', fr: 'Fais de la FAQ des réponses aux objections d’achat.' },
      outcome: { en: 'The last doubts are cleared before the final button.', fr: 'Les derniers doutes tombent avant le bouton final.' },
    },
  },
  {
    id: 'abandonment-recovery',
    domain: 'copy-product',
    subCategory: { en: 'Lifecycle', fr: 'Cycle de vie' },
    term: 'Empty-Cart / Abandonment Recovery',
    localTerm: { fr: 'Relance d’abandon de panier' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Messages that bring back people who left before finishing a purchase or signup.',
      fr: 'Des messages qui font revenir ceux qui sont partis avant de finir un achat ou une inscription.',
    },
    whyItMatters: {
      en: 'These people already showed intent, so they are the easiest to win back.',
      fr: 'Ces personnes ont déjà montré leur intention, elles sont les plus faciles à récupérer.',
    },
    symptoms: {
      en: ['cart abandoned', 'checkout not finished', 'reminder email', 'they leave at payment', 'unfinished signup'],
      fr: ['panier abandonné', 'paiement non terminé', 'e-mail de rappel', 'départ au paiement', 'inscription inachevée'],
    },
    vaguePrompt: {
      en: 'Email people who didn’t buy.',
      fr: 'Envoie un e-mail à ceux qui n’ont pas acheté.',
    },
    promptTemplate: {
      en: 'Create an abandonment sequence with consent: reminder after 1h with the saved cart, help answering objections after 24h, last note at 72h, stop on purchase, easy unsubscribe.',
      fr: 'Crée une séquence avec consentement : rappel à 1 h avec le panier gardé, aide sur les objections à 24 h, dernier message à 72 h, arrêt dès l’achat et désinscription facile.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Email people who didn’t buy.', fr: 'Envoie un e-mail à ceux qui n’ont pas acheté.' },
      precise: { en: 'Send a short consented recovery sequence.', fr: 'Envoie une courte séquence de relance consentie.' },
      outcome: { en: 'Part of the lost sales comes back without ads.', fr: 'Une partie des ventes perdues revient sans publicité.' },
    },
  },
  {
    id: 'ad-recall',
    domain: 'copy-product',
    subCategory: { en: 'Acquisition', fr: 'Acquisition' },
    term: 'Ad Recall',
    localTerm: { fr: 'Mémorisation publicitaire' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The share of people who remember having seen an ad.',
      fr: 'La part des personnes qui se souviennent d’avoir vu une publicité.',
    },
    whyItMatters: {
      en: 'It judges awareness campaigns that are not meant to sell on the spot.',
      fr: 'Elle juge les campagnes de notoriété qui ne visent pas la vente immédiate.',
    },
    symptoms: {
      en: ['did anyone remember my ad', 'brand lift', 'awareness campaign', 'video ad impact', 'recognizable creative'],
      fr: ['est-ce qu’on se souvient de ma pub', 'gain de notoriété', 'campagne de notoriété', 'effet d’une pub vidéo', 'visuel reconnaissable'],
    },
    vaguePrompt: {
      en: 'Make an ad people remember.',
      fr: 'Fais une pub dont on se souvient.',
    },
    promptTemplate: {
      en: 'Design for ad recall: brand visible in the first 2 seconds, one idea, a repeated distinctive color and sound, readable muted, and measured with a brand lift survey.',
      fr: 'Conçois pour la mémorisation : marque visible dès les 2 premières secondes, une seule idée, couleur et son distinctifs répétés, lisible sans son, mesure par enquête de notoriété.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Make an ad people remember.', fr: 'Fais une pub dont on se souvient.' },
      precise: { en: 'Brand early and keep one distinctive idea.', fr: 'Signe tôt et garde une seule idée forte.' },
      outcome: { en: 'Viewers link the message to your name.', fr: 'Le public associe le message à ton nom.' },
    },
  },
  {
    id: 'cpm-cpc-cac',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'CPM / CPC / CAC',
    localTerm: { fr: 'Coûts d’affichage, de clic et d’acquisition' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Cost per thousand impressions, cost per click, and total cost to win one paying customer.',
      fr: 'Le coût pour mille affichages, le coût par clic et le coût total pour gagner un client payant.',
    },
    whyItMatters: {
      en: 'Only the last one tells whether the spend makes money.',
      fr: 'Seul le dernier dit si la dépense rapporte.',
    },
    symptoms: {
      en: ['ads cost too much', 'cheap clicks no sales', 'marketing budget', 'cost per customer', 'ad dashboard'],
      fr: ['la publicité coûte trop cher', 'clics pas chers sans vente', 'budget marketing', 'coût par client', 'tableau publicitaire'],
    },
    vaguePrompt: {
      en: 'Are my ads worth it?',
      fr: 'Mes pubs sont-elles rentables ?',
    },
    promptTemplate: {
      en: 'Compute CPM, CPC and CAC per channel: include ad spend, tools and time, divide by new paying customers, compare with lifetime value and set a stop threshold.',
      fr: 'Calcule CPM, CPC et CAC par canal : publicité, outils et temps divisés par les nouveaux clients payants, compare à la valeur vie et fixe un seuil d’arrêt.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Are my ads worth it?', fr: 'Mes pubs sont-elles rentables ?' },
      precise: { en: 'Judge channels on CAC, not on clicks.', fr: 'Juge les canaux sur le CAC, pas sur les clics.' },
      outcome: { en: 'Budget moves to channels that bring paying customers.', fr: 'Le budget va aux canaux qui amènent des clients payants.' },
    },
  },
  {
    id: 'ltv',
    domain: 'copy-product',
    subCategory: { en: 'Metrics', fr: 'Indicateurs' },
    term: 'LTV (Lifetime Value)',
    localTerm: { fr: 'Valeur vie client' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The total margin a customer is expected to bring over the whole relationship.',
      fr: 'La marge totale qu’un client devrait rapporter sur toute la durée de la relation.',
    },
    whyItMatters: {
      en: 'It sets the ceiling on what you can spend to acquire one.',
      fr: 'Elle fixe le plafond de dépense pour en acquérir un.',
    },
    symptoms: {
      en: ['how much can I spend on ads', 'value of one customer', 'is it profitable', 'LTV to CAC ratio', 'unit economics'],
      fr: ['combien dépenser en publicité', 'valeur d’un client', 'est-ce rentable', 'rapport LTV sur CAC', 'rentabilité unitaire'],
    },
    vaguePrompt: {
      en: 'How much is a customer worth?',
      fr: 'Combien vaut un client ?',
    },
    promptTemplate: {
      en: 'Estimate LTV as monthly margin per user divided by monthly churn, cap the horizon at 36 months, state the assumptions, and compare it with CAC by cohort.',
      fr: 'Estime la LTV : marge mensuelle par utilisateur divisée par l’attrition mensuelle, horizon plafonné à 36 mois, hypothèses écrites et comparaison au CAC par cohorte.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'How much is a customer worth?', fr: 'Combien vaut un client ?' },
      precise: { en: 'Compute margin-based LTV and compare with CAC.', fr: 'Calcule une LTV en marge et compare au CAC.' },
      outcome: { en: 'You know the maximum you can pay for a customer.', fr: 'Tu connais le maximum à payer pour un client.' },
    },
  },
  {
    id: 'ab-testing',
    domain: 'copy-product',
    subCategory: { en: 'Research', fr: 'Recherche' },
    term: 'A/B Testing',
    localTerm: { fr: 'Test A/B' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Showing two versions to random groups and comparing which performs better on one metric.',
      fr: 'Montrer deux versions à des groupes tirés au hasard et comparer leur résultat sur un indicateur.',
    },
    whyItMatters: {
      en: 'It replaces opinions with evidence, given enough traffic.',
      fr: 'Il remplace les avis par des preuves, à condition d’avoir assez de trafic.',
    },
    symptoms: {
      en: ['which version is better', 'button color debate', 'test two headlines', 'split test', 'not enough visitors'],
      fr: ['quelle version est la meilleure', 'débat sur la couleur du bouton', 'tester deux titres', 'test comparatif', 'pas assez de visiteurs'],
    },
    vaguePrompt: {
      en: 'Try two versions and see which is best.',
      fr: 'Essaie deux versions et vois la meilleure.',
    },
    promptTemplate: {
      en: 'Set up an A/B test: one change, one primary metric, sample size computed before launch, random sticky assignment, run full weeks and do not stop on early peeks.',
      fr: 'Mets en place un test A/B : un seul changement, un indicateur principal, taille d’échantillon calculée avant, répartition aléatoire stable, semaines complètes et aucun arrêt anticipé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: { en: 'Try two versions and see which is best.', fr: 'Essaie deux versions et vois la meilleure.' },
      precise: { en: 'Run a properly sized A/B test on one change.', fr: 'Lance un test A/B bien dimensionné sur un seul changement.' },
      outcome: { en: 'The winner is not just luck.', fr: 'Le gagnant n’est pas le fruit du hasard.' },
    },
  },
  {
    id: 'landing-page-anatomy',
    domain: 'copy-product',
    subCategory: { en: 'Landing page', fr: 'Page d’accueil' },
    term: 'Landing Page Anatomy',
    localTerm: { fr: 'Anatomie d’une page d’atterrissage' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The usual order of blocks: hero, proof, problem, solution, benefits, pricing, FAQ, final call to action.',
      fr: 'L’ordre habituel des blocs : bannière, preuve, problème, solution, bénéfices, tarifs, FAQ, appel final.',
    },
    whyItMatters: {
      en: 'It gives the agent a structure to follow instead of random sections.',
      fr: 'Elle donne à l’agent une structure au lieu de sections au hasard.',
    },
    symptoms: {
      en: ['page has no structure', 'what sections do I need', 'sales page layout', 'one page website', 'sections in the wrong order'],
      fr: ['page sans structure', 'quelles sections mettre', 'plan de page de vente', 'site d’une page', 'sections dans le désordre'],
    },
    vaguePrompt: {
      en: 'Make a landing page for my product.',
      fr: 'Fais une page de présentation pour mon produit.',
    },
    promptTemplate: {
      en: 'Build the landing page in this order: hero with one CTA, social proof, problem, solution, 3 benefits with screenshots, pricing, FAQ, final CTA. One idea per section.',
      fr: 'Construis la page dans cet ordre : bannière avec un CTA, preuve sociale, problème, solution, 3 bénéfices avec captures, tarifs, FAQ, CTA final. Une idée par section.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '4px' },
      afterStyle: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '16px' },
      itemCount: 5,
    },
  },
]
