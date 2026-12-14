import type { TermEntry } from '../../types/dictionary.ts'

export const aiAgentsExtra1Terms: TermEntry[] = [
  {
    id: 'chain-of-verification',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Chain-of-Verification (CoVe)',
    localTerm: { fr: 'Chaîne de vérification (CoVe)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A four-step prompting technique where the model drafts an answer, generates fact-checking questions against its own claims, answers them independently, and rewrites a verified final response.',
      fr: 'Une méthode en quatre étapes où le modèle rédige un brouillon, liste des questions de vérification sur ses affirmations, y répond séparément puis produit une version finale corrigée.',
    },
    whyItMatters: {
      en: 'It cuts confident hallucinations on factual lists, API names, and dates by forcing independent verification before the final answer.',
      fr: 'Cette technique réduit fortement les inventions assurées sur les listes de faits, les noms d’API et les dates en imposant un contrôle indépendant avant la réponse finale.',
    },
    symptoms: {
      en: ['model invents plausible library flags', 'fact-check draft before answering', 'double-check each claim independently', 'hallucinated citations in long list', 'verify API methods exist'],
      fr: ['le modèle invente des options crédibles', 'vérifier les faits du brouillon avant de répondre', 'contrôler chaque affirmation séparément', 'fausses références dans une longue liste', 'vérifier que les méthodes existent vraiment'],
    },
    vaguePrompt: {
      en: 'List the exact breaking changes in this framework version and make sure you do not make anything up.',
      fr: 'Liste les changements cassants exacts de cette version du framework et n’invente surtout rien.',
    },
    promptTemplate: {
      en: 'Use Chain-of-Verification: 1) draft the answer, 2) extract 5 falsifiable verification questions for specific claims or API names, 3) answer each question independently using docs or search tools, 4) output the corrected final answer.',
      fr: 'Applique une Chain-of-Verification : 1) rédige un brouillon, 2) extrais 5 questions de vérification sur les affirmations et noms d’API précis, 3) vérifie chaque question séparément via la doc ou les outils, 4) produis la réponse finale corrigée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Be 100% accurate and do not hallucinate.',
        fr: 'Sois exact à 100 % et n’hallucine pas.',
      },
      precise: {
        en: 'Draft, extract verification questions per factual claim, check each independently, then emit the revised answer.',
        fr: 'Brouillon, questions de contrôle par affirmation, vérification indépendante de chacune, puis réponse révisée.',
      },
      outcome: {
        en: 'Shaky claims are caught and removed instead of rationalized.',
        fr: 'Les affirmations douteuses sont repérées et retirées au lieu d’être justifiées après coup.',
      },
    },
  },
  {
    id: 'self-critique-loop',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Self-Critique Loop',
    localTerm: { fr: 'Boucle d’auto-critique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Asking a model to grade its own initial draft against explicit quality criteria, list concrete defects, and produce an improved revision.',
      fr: 'Demander au modèle d’évaluer son premier jet selon des critères explicites, de lister ses défauts concrets, puis d’en livrer une version améliorée.',
    },
    whyItMatters: {
      en: 'First-pass generations often miss edge cases or style constraints that the exact same model spots immediately when asked to critique.',
      fr: 'Le premier jet oublie souvent des cas limites ou des consignes de style que le même modèle repère tout de suite lorsqu’on lui demande de se relire.',
    },
    symptoms: {
      en: ['first draft ignores half my constraints', 'review your own output and improve it', 'critique then rewrite', 'polish robotic AI copy', 'catch missing edge cases before returning'],
      fr: ['le premier jet ignore la moitié des consignes', 'relis ta réponse et améliore-la', 'critiquer puis réécrire', 'corriger un texte IA trop générique', 'repérer les cas oubliés avant de livrer'],
    },
    vaguePrompt: {
      en: 'Write a really great landing page hero section on the first try.',
      fr: 'Écris une excellente section d’accueil de page de vente du premier coup.',
    },
    promptTemplate: {
      en: 'Run a 2-pass self-critique loop: write Draft 1, critique it strictly against 4 criteria (specificity, zero clichés, concrete proof, clear CTA), then output only the revised Draft 2.',
      fr: 'Exécute une boucle d’auto-critique en 2 passes : rédige le Brouillon 1, critique-le sévèrement sur 4 critères (précision, zéro cliché, preuve chiffrée, appel à l’action clair), puis affiche uniquement le Brouillon 2 corrigé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Make the code super clean and well-structured.',
        fr: 'Rends le code super propre et bien structuré.',
      },
      precise: {
        en: 'Draft the module, list 3 concrete coupling or error-handling flaws in your draft, and rewrite it to fix all 3.',
        fr: 'Écris le module, liste 3 défauts concrets de couplage ou de gestion d’erreurs dans ton jet, puis réécris-le en les corrigeant.',
      },
      outcome: {
        en: 'Second-pass quality jumps sharply using an explicit defect checklist.',
        fr: 'La qualité grimpe nettement au second passage grâce à une grille de défauts explicite.',
      },
    },
  },
  {
    id: 'reflection-pattern',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'Reflection Pattern',
    localTerm: { fr: 'Pattern de réflexion sur échec' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An agentic loop step where, after a test or tool fails, the agent writes down why its hypothesis failed before trying a new approach.',
      fr: 'Une étape de boucle agentique où, après l’échec d’un test ou d’un outil, l’agent formule par écrit pourquoi son hypothèse a échoué avant de tenter une autre piste.',
    },
    whyItMatters: {
      en: 'Without explicit reflection on failure feedback, coding agents blindly retry tiny variations of the same broken fix in circles.',
      fr: 'Sans analyse explicite du message d’échec, un agent de code retente en boucle de micro-variantes du même correctif cassé.',
    },
    symptoms: {
      en: ['agent tries the same broken fix 5 times', 'stuck in retry loop on failing test', 'learn from compiler error before next edit', 'diagnose root cause after failure', 'reflexion memory on past attempts'],
      fr: ['l’agent tente 5 fois le même correctif raté', 'bloqué en boucle sur un test rouge', 'analyser l’erreur avant de retoucher le code', 'diagnostiquer la cause après un échec', 'garder trace des pistes écartées'],
    },
    vaguePrompt: {
      en: 'Stop repeating the same mistake when the build fails and actually think about the error.',
      fr: 'Arrête de refaire la même erreur quand le build casse et réfléchis vraiment au message.',
    },
    promptTemplate: {
      en: 'Add a Reflection step on test failure: record the failed hypothesis, quote the exact stderr line that disproved it, forbid repeating the same approach, and state a new root-cause hypothesis before editing.',
      fr: 'Ajoute une étape de réflexion après chaque test en échec : note l’hypothèse invalidée, cite la ligne stderr exacte, interdis de répéter la même piste et formule une nouvelle cause racine avant d’éditer.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Keep retrying until npm test passes.',
        fr: 'Continue d’essayer jusqu’à ce que npm test passe.',
      },
      precise: {
        en: 'On each test failure, log what the error disproved and pick a distinct hypothesis before the next edit.',
        fr: 'À chaque échec de test, consigne ce que l’erreur réfute et choisis une hypothèse distincte avant l’édition suivante.',
      },
      outcome: {
        en: 'The agent converges on the real bug instead of thrashing the codebase.',
        fr: 'L’agent converge vers la vraie cause au lieu de saccager le code en tournant en rond.',
      },
    },
  },
  {
    id: 'react-reason-act-loop',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'ReAct Loop (Reason + Act)',
    localTerm: { fr: 'Boucle ReAct (Raisonner + Agir)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Alternating step-by-step between reasoning about what is missing, calling one external tool, and observing the real output before deciding the next move.',
      fr: 'Alterner pas à pas entre raisonner sur ce qui manque, appeler un outil externe et observer le résultat réel avant de décider l’action suivante.',
    },
    whyItMatters: {
      en: 'It grounds every decision in live codebase or API observations rather than guessing ten steps ahead in the dark.',
      fr: 'Chaque décision s’appuie sur l’observation réelle du code ou d’une API plutôt que sur une devinette de dix étapes à l’aveugle.',
    },
    symptoms: {
      en: ['thought action observation cycle', 'agent guesses file contents without reading', 'inspect output before next command', 'interleave reasoning with tool calls', 'adapt plan to real tool results'],
      fr: ['cycle pensée action observation', 'l’agent devine le fichier sans le lire', 'observer le retour avant la commande suivante', 'alterner réflexion et appels d’outils', 'adapter la suite aux résultats réels'],
    },
    vaguePrompt: {
      en: 'Check things step by step with tools instead of assuming how the database is set up.',
      fr: 'Vérifie les choses étape par étape avec tes outils au lieu de supposer la structure de la base.',
    },
    promptTemplate: {
      en: 'Follow a strict ReAct loop (Thought -> Tool Call -> Observation): inspect the live schema and logs one step at a time, updating your diagnosis from each real observation before modifying code.',
      fr: 'Suis une boucle ReAct stricte (Pensée -> Appel d’outil -> Observation) : inspecte le schéma réel et les logs étape par étape en ajustant ton diagnostic à chaque retour avant de modifier le code.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Guess why production returns 500 and write a patch immediately.',
        fr: 'Devine pourquoi la prod renvoie une erreur 500 et écris un patch tout de suite.',
      },
      precise: {
        en: 'Alternate reasoning and read-only tool observations (logs -> route -> query) until the 500 is reproduced.',
        fr: 'Alterne raisonnement et observations par outils (logs -> route -> requête) jusqu’à reproduire l’erreur 500.',
      },
      outcome: {
        en: 'Fixes target verified evidence instead of plausible fiction.',
        fr: 'Le correctif cible un fait observé au lieu d’une supposition crédible.',
      },
    },
  },
  {
    id: 'plan-and-execute',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'Plan-and-Execute',
    localTerm: { fr: 'Architecture Planifier-puis-Exécuter' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A two-stage agent pattern where a strong planner model breaks a goal into an ordered task list, and smaller executor calls carry out each step.',
      fr: 'Une architecture en deux temps où un modèle planificateur découpe l’objectif en étapes ordonnées, puis des appels d’exécution dédiés traitent chaque étape.',
    },
    whyItMatters: {
      en: 'It prevents long multi-file tasks from losing track of the big picture halfway through execution and lowers token costs.',
      fr: 'Elle évite de perdre le fil conducteur à mi-parcours sur un chantier multi-fichiers tout en réduisant le coût en tokens.',
    },
    symptoms: {
      en: ['agent forgets step 6 after debugging step 2', 'frontier model plans cheaper model executes', 're-planner updates remaining checklist', 'decouple strategy from step execution', 'long horizon task drift'],
      fr: ['l’agent oublie l’étape 6 après avoir débogué l’étape 2', 'gros modèle pour le plan petit modèle pour coder', 'mettre à jour la liste des étapes restantes', 'séparer stratégie globale et exécution', 'dérive sur les tâches longues'],
    },
    vaguePrompt: {
      en: 'Use a smart model to figure out all the steps and a fast model to actually do each one.',
      fr: 'Utilise un modèle intelligent pour lister toutes les étapes puis un modèle rapide pour faire chacune.',
    },
    promptTemplate: {
      en: 'Implement a Plan-and-Execute pipeline: have the planner emit a typed JSON checklist with acceptance checks, run a focused executor loop per step, and invoke a replanner only if a step’s check fails.',
      fr: 'Implémente un pipeline Plan-and-Execute : le planificateur produit une liste JSON typée avec critères d’acceptation, un exécuteur traite chaque étape isolément et le replanificateur n’intervient qu’en cas d’échec.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      beforeStyle: { flexDirection: 'column', gap: '2px' },
      afterStyle: { flexDirection: 'row', gap: '12px' },
      itemCount: 4,
    },
  },
  {
    id: 'router-agent',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Router Agent',
    localTerm: { fr: 'Agent routeur (aiguilleur)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A lightweight front-door classifier that inspects an incoming request and dispatches it to the right specialized agent, workflow, or deterministic script.',
      fr: 'Un classifieur léger placé en entrée qui analyse la demande et l’aiguille vers le bon agent spécialisé, workflow ou script déterministe.',
    },
    whyItMatters: {
      en: 'One giant mega-agent with 60 tools gets confused and slow; routing keeps each specialist narrow, fast, and accurate.',
      fr: 'Un méga-agent unique doté de 60 outils s’embrouille et ralentit ; le routage garde chaque spécialiste rapide, sobre et précis.',
    },
    symptoms: {
      en: ['one chatbot tries to handle billing SQL and CSS', 'wrong tool picked out of 50 tools', 'classify intent then dispatch to specialist', 'triage incoming support tickets', 'front-door dispatcher LLM'],
      fr: ['un seul agent gère facturation SQL et CSS', 'mauvais outil choisi parmi 50', 'classer l’intention puis aiguiller vers un spécialiste', 'trier les demandes entrantes', 'aiguilleur léger en amont'],
    },
    vaguePrompt: {
      en: 'Send database questions to the SQL bot and UI questions to the frontend bot automatically.',
      fr: 'Envoie automatiquement les questions base de données au bot SQL et les questions d’interface au bot frontend.',
    },
    promptTemplate: {
      en: 'Build a fast Router Agent using structured enum output (billing | sql_analytics | ui_bug | human_escalation) with confidence threshold 0.8, forwarding only relevant tools to the chosen specialist.',
      fr: 'Crée un Router Agent rapide renvoyant un enum structuré (billing | sql_analytics | ui_bug | human_escalation) avec seuil de confiance à 0,8, qui ne charge que les outils du spécialiste retenu.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '4px' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' },
      itemCount: 3,
    },
  },
  {
    id: 'map-reduce-fan-out',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Map-Reduce Fan-Out',
    localTerm: { fr: 'Parallélisation Map-Reduce (Fan-out)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Spawning many identical stateless calls in parallel across individual files or documents (Map), then merging their structured findings in one synthesis step (Reduce).',
      fr: 'Lancer en parallèle des appels identiques et isolés sur chaque fichier ou document (Map), puis fusionner leurs résultats structurés en une synthèse unique (Reduce).',
    },
    whyItMatters: {
      en: 'Auditing 80 files inside one single context window causes context rot and missed bugs; fanning out gives every file full attention.',
      fr: 'Auditer 80 fichiers dans une seule conversation noie le modèle ; le fan-out accorde une attention complète à chaque fichier.',
    },
    symptoms: {
      en: ['audit 100 files without overflowing context', 'summarize 50 transcripts in parallel', 'agent skips half the files in a huge repo', 'fan out over modules then aggregate', 'batch map step + reducer agent'],
      fr: ['auditer 100 fichiers sans saturer le contexte', 'résumer 50 documents en parallèle', 'l’agent survole la moitié des fichiers du dépôt', 'distribuer par module puis consolider', 'analyse parallèle suivie d’une synthèse'],
    },
    vaguePrompt: {
      en: 'Check every single API route in our 90 files for missing auth checks without skipping any.',
      fr: 'Vérifie chacune de nos 90 routes API pour repérer les contrôles d’auth manquants sans en oublier aucune.',
    },
    promptTemplate: {
      en: 'Use a Map-Reduce Fan-Out: map an isolated worker over each route file returning {file, authMiddleware, issues[]}, then run a reducer pass to deduplicate and rank critical findings.',
      fr: 'Applique un Map-Reduce Fan-Out : lance un worker isolé par fichier de route renvoyant {file, authMiddleware, issues[]}, puis exécute une passe Reduce pour dédoublonner et classer les failles critiques.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '3px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' },
      itemCount: 8,
    },
  },
  {
    id: 'critic-reviewer-agent',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Critic / Reviewer Agent',
    localTerm: { fr: 'Agent critique (relecteur indépendant)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A separate read-only agent with a fresh context that inspects a builder agent’s git diff for bugs, security holes, and missed requirements.',
      fr: 'Un second agent indépendant en lecture seule, doté d’un contexte vierge, qui inspecte le git diff produit par l’agent codeur pour traquer bugs, failles et oublis.',
    },
    whyItMatters: {
      en: 'An author agent falls in love with its own assumptions; a fresh-context reviewer sees only the actual code diff and catches blind spots.',
      fr: 'L’agent auteur reste prisonnier de ses hypothèses ; un relecteur au contexte vierge ne juge que le diff réel et voit les angles morts.',
    },
    symptoms: {
      en: ['author agent misses its own bug', 'adversarial code review subagent', 'fresh eyes on git diff before merge', 'writer-critic pair', 'second model checks security and types'],
      fr: ['l’agent codeur ne voit pas son propre bug', 'sous-agent dédié à la revue de code', 'regard neuf sur le git diff avant commit', 'duo rédacteur et critique', 'un second modèle vérifie sécurité et typage'],
    },
    vaguePrompt: {
      en: 'Have another AI double-check the changes you just made to see if anything is broken.',
      fr: 'Demande à une autre IA de revérifier les modifications que tu viens de faire pour voir si rien ne cloche.',
    },
    promptTemplate: {
      en: 'Spawn a read-only Reviewer Agent with zero conversation history: pass only the original spec and `git diff`, instructing it to report blocking bugs with file:line evidence.',
      fr: 'Lance un Reviewer Agent en lecture seule sans historique de discussion : fournis-lui uniquement la spec initiale et le `git diff`, avec consigne de signaler les bugs bloquants preuves `fichier:ligne` à l’appui.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Ask the same agent: "Are you sure your code has no bugs?"',
        fr: 'Demander au même agent : « Es-tu sûr que ton code n’a aucun bug ? »',
      },
      precise: {
        en: 'Invoke a fresh read-only Critic Agent given only the spec and git diff to hunt regressions.',
        fr: 'Invoquer un agent critique vierge en lecture seule avec uniquement la spec et le git diff.',
      },
      outcome: {
        en: 'Unbiased diff review catches silent regressions before you merge.',
        fr: 'Une revue sans biais d’auteur intercepte les régressions silencieuses avant le merge.',
      },
    },
  },
  {
    id: 'parallel-tool-calls',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Parallel Tool Calls',
    localTerm: { fr: 'Appels d’outils en parallèle' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Emitting multiple independent read or search tool invocations in a single model turn so the harness executes them concurrently.',
      fr: 'Émettre plusieurs appels d’outils indépendants de lecture ou de recherche en un seul tour de modèle afin que le harnais les exécute simultanément.',
    },
    whyItMatters: {
      en: 'Reading six files one turn at a time multiplies round-trip latency by six; batching independent reads in one turn finishes in seconds.',
      fr: 'Lire six fichiers l’un après l’autre multiplie la latence par six ; regrouper les lectures indépendantes dans le même tour boucle en quelques secondes.',
    },
    symptoms: {
      en: ['agent reads 8 files sequentially and takes 2 minutes', 'batch independent read_file calls in one turn', 'concurrent API fetches in tool use', 'reduce round-trip turns', 'Promise.all tool execution'],
      fr: ['l’agent lit 8 fichiers un par un pendant 2 minutes', 'grouper les lectures indépendantes en un seul tour', 'requêtes outils simultanées', 'réduire le nombre d’allers-retours LLM', 'exécution concurrente avec Promise.all'],
    },
    vaguePrompt: {
      en: 'Stop reading files one by one so slowly, grab everything you need at once.',
      fr: 'Arrête de lire les fichiers un par un aussi lentement, récupère tout ce qu’il te faut d’un coup.',
    },
    promptTemplate: {
      en: 'Enable parallel tool calls in the harness (`Promise.allSettled` with a concurrency cap of 8) and instruct the system prompt to batch all independent `read_file` and `grep` calls in one turn.',
      fr: 'Active les appels d’outils parallèles dans le harnais (`Promise.allSettled` plafonné à 8 en simultané) et demande dans le system prompt de regrouper toutes les lectures indépendantes en un seul tour.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { flexDirection: 'column', gap: '3px' },
      afterStyle: { flexDirection: 'row', gap: '8px' },
      itemCount: 5,
    },
  },
  {
    id: 'tool-schema-strict-mode',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Tool Schema Strict Mode',
    localTerm: { fr: 'Schéma d’outil en mode strict' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Constrained decoding on tool definitions (`strict: true`) that guarantees the model’s tool arguments match every required field, type, and enum in your JSON Schema.',
      fr: 'Un décodage contraint sur la définition d’outil (`strict: true`) qui garantit que les arguments générés respectent chaque champ requis, type et enum du JSON Schema.',
    },
    whyItMatters: {
      en: 'Without strict grammar enforcement, models occasionally pass `"true"` as a string, invent extra flags, or omit required parameters and crash your tool runner.',
      fr: 'Sans contrainte grammaticale stricte, le modèle passe parfois `"true"` en texte, invente des options inexistantes ou oublie un champ requis et fait planter l’outil.',
    },
    symptoms: {
      en: ['LLM passes string instead of number to tool', 'hallucinated parameter crashes function call', 'missing required argument in tool JSON', 'additionalProperties false strict true', 'Zod to strict tool schema'],
      fr: ['le modèle passe une chaîne au lieu d’un nombre', 'un paramètre inventé fait planter la fonction', 'argument obligatoire manquant dans l’appel d’outil', 'activer strict true et additionalProperties false', 'convertir Zod en schéma d’outil strict'],
    },
    vaguePrompt: {
      en: 'Stop the AI from sending invalid arguments or made-up fields when calling my TypeScript functions.',
      fr: 'Empêche l’IA d’envoyer des arguments invalides ou des champs inventés quand elle appelle mes fonctions TypeScript.',
    },
    promptTemplate: {
      en: 'Generate tool definitions from Zod schemas with `strict: true` and `additionalProperties: false`, using explicit enums and descriptions for units (e.g. `amountCents: integer`).',
      fr: 'Génère les définitions d’outils depuis des schémas Zod avec `strict: true` et `additionalProperties: false`, en précisant les enums et les unités dans les noms de champs (ex. `amountCents: integer`).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Hope the model passes valid JSON matching your function signature.',
        fr: 'Espérer que le modèle envoie un JSON conforme à la signature de fonction.',
      },
      precise: {
        en: 'Enforce strict: true with additionalProperties: false and typed enums on every tool schema.',
        fr: 'Imposer strict: true avec additionalProperties: false et des enums typés sur chaque outil.',
      },
      outcome: {
        en: 'Malformed tool calls drop to zero at the token-sampling level.',
        fr: 'Les appels d’outils mal formés tombent à zéro dès la génération des tokens.',
      },
    },
  },
  {
    id: 'tool-output-truncation',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Tool Output Truncation',
    localTerm: { fr: 'Troncature des sorties d’outils' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Capping oversized command logs or database dumps returned by a tool (keeping head + tail lines and a pointer to the full temp file) so one noisy call cannot blow up the context window.',
      fr: 'Plafonner la taille des logs ou exports renvoyés par un outil (en gardant début, fin et chemin vers le fichier complet) pour qu’un seul appel verbeux ne sature pas le contexte.',
    },
    whyItMatters: {
      en: 'A single unfiltered `cat package-lock.json` or verbose test log can dump 120k tokens into history, blinding the agent and spiking API costs.',
      fr: 'Un seul `cat package-lock.json` ou un log de test bavard peut injecter 120 000 tokens d’un coup, aveugler l’agent et faire exploser la facture.',
    },
    symptoms: {
      en: ['one bash command fills entire context window', 'webpack build log eats 100k tokens', 'context length exceeded after grep', 'head and tail truncation with spill file', 'cap stdout bytes in agent harness'],
      fr: ['une seule commande bash remplit toute la fenêtre de contexte', 'le log de build consomme 100k tokens', 'erreur de taille de contexte après un grep', 'garder début et fin avec fichier temporaire complet', 'plafonner stdout dans le harnais'],
    },
    vaguePrompt: {
      en: 'Prevent huge terminal outputs from crashing the chat with a token limit error.',
      fr: 'Empêche les énormes sorties du terminal de faire planter la session avec une erreur de limite de tokens.',
    },
    promptTemplate: {
      en: 'Add middle-out tool output truncation at 300 lines / 24 KB: keep the first 120 and last 120 lines, write full output to a scratch file, and append a notice showing how to grep specific lines.',
      fr: 'Ajoute une troncature centrale des sorties d’outils à 300 lignes ou 24 Ko : conserve les 120 premières et 120 dernières lignes, écris le tout dans un fichier temporaire et indique comment filtrer dedans.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Return raw 2 MB stdout from every shell tool call directly into messages[].',
        fr: 'Injecter les 2 Mo bruts de stdout de chaque commande directement dans messages[].',
      },
      precise: {
        en: 'Cap tool returns at 24 KB head+tail and spill the full log to disk for targeted search.',
        fr: 'Plafonner le retour d’outil à 24 Ko (début + fin) et sauvegarder le log complet sur disque.',
      },
      outcome: {
        en: 'Context stays lean and fast even when a build dumps thousands of lines.',
        fr: 'Le contexte reste léger et réactif même quand un build crache des milliers de lignes.',
      },
    },
  },
  {
    id: 'context-pruning',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Context Pruning',
    localTerm: { fr: 'Élagage du contexte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Selectively dropping or masking stale tool outputs, superseded file reads, and dead-end branches from message history while keeping active decisions intact.',
      fr: 'Retirer ou masquer sélectivement de l’historique les sorties d’outils périmées, anciennes lectures de fichiers et pistes abandonnées tout en gardant les décisions actives.',
    },
    whyItMatters: {
      en: 'Unlike full summarization which loses exact code snippets, pruning removes bulky stale noise while preserving verbatim recent state.',
      fr: 'Contrairement au résumé global qui perd les détails exacts du code, l’élagage retire le bruit périmé volumineux tout en gardant l’état récent mot pour mot.',
    },
    symptoms: {
      en: ['old file reads confuse agent after edits', 'clear stale tool outputs from 20 turns ago', 'trim dead-end debugging logs without summarizing everything', 'replace old read_file payload with placeholder', 'selective history cleanup'],
      fr: ['les anciennes lectures de fichiers embrouillent l’agent après modification', 'purger les gros retours d’outils vieux de 20 tours', 'nettoyer une fausse piste sans tout résumer', 'remplacer un vieux payload par un marqueur court', 'nettoyage sélectif de l’historique'],
    },
    vaguePrompt: {
      en: 'Clean out the old huge file dumps from earlier in our conversation without forgetting our current task.',
      fr: 'Nettoie les gros contenus de fichiers du début de la discussion sans oublier notre tâche actuelle.',
    },
    promptTemplate: {
      en: 'Prune stale tool results older than 10 turns: replace superseded `read_file` and passing test logs over 2 KB with a `[pruned: re-read if needed]` stub while preserving user messages and edits.',
      fr: 'Élague les retours d’outils de plus de 10 tours : remplace les anciens `read_file` dépassés et logs de tests réussis de plus de 2 Ko par `[élagué : relire si besoin]` en gardant messages et éditions.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { flexWrap: 'wrap', gap: '4px', opacity: '0.55' },
      afterStyle: { flexWrap: 'nowrap', gap: '10px', opacity: '1' },
      itemCount: 4,
    },
  },
  {
    id: 'rolling-summary',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Rolling Summary',
    localTerm: { fr: 'Résumé glissant' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Maintaining a structured running recap of older conversation turns alongside a verbatim sliding window of the latest N messages.',
      fr: 'Maintenir une synthèse structurée et évolutive des anciens échanges combinée à une fenêtre glissante mot à mot des N derniers messages.',
    },
    whyItMatters: {
      en: 'It gives long-running chat assistants bounded memory cost without abruptly forgetting the user’s goal every 20 messages.',
      fr: 'Ce mécanisme plafonne le coût mémoire des longues sessions sans que l’assistant n’oublie brutalement l’objectif tous les 20 messages.',
    },
    symptoms: {
      en: ['chatbot forgets early preferences in long session', 'sliding window drops critical first message', 'keep last 12 messages raw + summary of older turns', 'bounded token usage in multi-hour chat', 'incremental conversation memory'],
      fr: ['l’assistant oublie les consignes du début en longue session', 'la fenêtre glissante coupe le message initial', 'garder les 12 derniers messages bruts + résumé du reste', 'stabiliser les tokens sur une longue discussion', 'mémoire conversationnelle incrémentale'],
    },
    vaguePrompt: {
      en: 'Keep the chat fast even after 100 messages without forgetting what we decided at the start.',
      fr: 'Garde le chat rapide même après 100 messages sans oublier ce qu’on a décidé au début.',
    },
    promptTemplate: {
      en: 'Use a rolling summary memory: keep the last 12 turns verbatim and incrementally fold evicted turns into a structured state block (Goal, Constraints, Decisions, Open Questions) capped at 800 tokens.',
      fr: 'Implémente un résumé glissant : conserve les 12 derniers tours mot à mot et intègre les tours sortants dans un bloc d’état structuré (Objectif, Contraintes, Décisions, Questions ouvertes) plafonné à 800 tokens.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Drop everything older than 10 messages whenever tokens run high.',
        fr: 'Supprimer brutalement tout ce qui dépasse 10 messages dès que le contexte grossit.',
      },
      precise: {
        en: 'Fold evicted turns into a structured 800-token rolling summary + keep 12 verbatim recent turns.',
        fr: 'Condenser les anciens tours dans un résumé glissant structuré de 800 tokens + 12 tours récents intacts.',
      },
      outcome: {
        en: 'Latency stays flat while early constraints survive across 100+ turns.',
        fr: 'La latence reste stable et les décisions initiales survivent au-delà de 100 échanges.',
      },
    },
  },
  {
    id: 'scratchpad-file',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Scratchpad File',
    localTerm: { fr: 'Fichier brouillon de travail (Scratchpad)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A temporary markdown or JSON working file on disk where an agent offloads intermediate checklists, discovered paths, and partial results outside chat history.',
      fr: 'Un fichier temporaire sur disque (markdown ou JSON) où l’agent note ses listes de suivi, chemins repérés et résultats intermédiaires hors de l’historique de chat.',
    },
    whyItMatters: {
      en: 'Externalizing working state to disk survives context compaction and keeps complex 30-file migrations organized step by step.',
      fr: 'Externaliser ses notes de travail sur disque survit aux compactions de contexte et garde une migration de 30 fichiers parfaitement suivie.',
    },
    symptoms: {
      en: ['agent loses checklist after context compaction', 'track progress across 40 files to migrate', 'working notes file on disk', 'todo.md scratchpad during refactor', 'external working memory for agent'],
      fr: ['l’agent perd sa liste de suivi après compaction', 'cocher l’avancement sur 40 fichiers à migrer', 'fichier de notes temporaire sur disque', 'brouillon de suivi pendant une refonte', 'mémoire de travail externe'],
    },
    vaguePrompt: {
      en: 'Make sure you do not lose track of which files are done and which ones are left during this big migration.',
      fr: 'Assure-toi de ne pas perdre le fil des fichiers terminés et de ceux qui restent pendant cette grosse migration.',
    },
    promptTemplate: {
      en: 'Maintain a `.scratch/migration-notes.md` scratchpad: list every target file upfront, check off each item after tests pass, log tricky edge cases there, and delete the scratchpad once finished.',
      fr: 'Tiens à jour un fichier brouillon `.scratch/migration-notes.md` : liste tous les fichiers cibles au départ, coche chaque élément une fois testé, notes-y les cas particuliers et supprime-le à la fin.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Keep all 45 remaining migration files in your head across 60 turns.',
        fr: 'Garder en tête les 45 fichiers à migrer tout au long de 60 tours de conversation.',
      },
      precise: {
        en: 'Write all 45 targets to a scratchpad file on disk and update checkboxes after each verified batch.',
        fr: 'Écrire les 45 cibles dans un fichier scratchpad sur disque et cocher chaque lot vérifié.',
      },
      outcome: {
        en: 'Zero skipped files even if context compacts three times mid-task.',
        fr: 'Aucun fichier oublié même si le contexte est compacté trois fois en cours de route.',
      },
    },
  },
  {
    id: 'handoff-briefing',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Handoff Briefing',
    localTerm: { fr: 'Note de passation (Handoff)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A structured end-of-session document summarizing the goal, current git state, key files, failed attempts, and exact next steps so a fresh agent session can resume cleanly.',
      fr: 'Un document structuré de fin de session résumant l’objectif, l’état git, les fichiers clés, les pistes échouées et la suite exacte pour repartir dans une session neuve.',
    },
    whyItMatters: {
      en: 'Starting a fresh 0%-context session with a crisp 40-line handoff beats dragging a degraded 90%-full conversation into another hour of bugs.',
      fr: 'Repartir dans une session neuve avec une passation claire de 40 lignes vaut dix fois mieux que s’obstiner dans un contexte saturé à 90 %.',
    },
    symptoms: {
      en: ['context window is almost full mid-feature', 'start fresh chat without re-explaining everything', 'prevent next session from repeating failed experiments', 'passation.md between sessions', 'session relay document'],
      fr: ['la fenêtre de contexte est presque pleine en plein chantier', 'ouvrir une nouvelle session sans tout réexpliquer', 'éviter que la session suivante ne retente les pistes ratées', 'écrire un fichier passation.md', 'passer le relais à un nouvel agent'],
    },
    vaguePrompt: {
      en: 'Summarize everything we did so I can copy-paste it into a brand new chat window.',
      fr: 'Résume tout ce qu’on a fait pour que je puisse le copier-coller dans une nouvelle discussion.',
    },
    promptTemplate: {
      en: 'Write `HANDOFF.md` for a fresh session with zero prior context: 1) Goal, 2) Current git status & verified changes, 3) Key file:line pointers, 4) Failed attempts not to repeat, 5) Ordered next steps.',
      fr: 'Rédige `HANDOFF.md` pour une session vierge : 1) Objectif, 2) État git et changements vérifiés, 3) Fichiers et lignes clés, 4) Tentatives échouées à ne pas refaire, 5) Prochaines étapes dans l’ordre.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Keep pushing inside a sluggish 180k-token session that keeps forgetting rules.',
        fr: 'Continuer de forcer dans une session de 180k tokens devenue lente et amnésique.',
      },
      precise: {
        en: 'Generate a structured Handoff Briefing with failed attempts and file pointers, then open a fresh session.',
        fr: 'Générer une note de passation structurée (pistes écartées + fichiers clés) puis ouvrir une session neuve.',
      },
      outcome: {
        en: 'The fresh session resumes at full sharpness in 5 seconds without repeating dead ends.',
        fr: 'La nouvelle session repart à pleine lucidité en 5 secondes sans refaire les impasses.',
      },
    },
  },
  {
    id: 'path-scoped-rules',
    domain: 'ai-agents',
    subCategory: { en: 'Agent customization', fr: 'Personnalisation d’agent' },
    term: 'Path-Scoped Rules',
    localTerm: { fr: 'Règles ciblées par dossier (Glob rules)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Modular instruction files bound to file glob patterns (such as `src/db/**/*.ts`) so domain-specific conventions inject into context only when the agent touches matching files.',
      fr: 'Des fichiers de consignes modulaires associés à des motifs de chemins (`src/db/**/*.ts`) qui ne s’injectent dans le contexte que lorsque l’agent touche aux fichiers correspondants.',
    },
    whyItMatters: {
      en: 'Stuffing SQL migration rules, Storybook rules, and iOS rules into one giant root file wastes tokens and dilutes attention on unrelated tasks.',
      fr: 'Entasser les règles SQL, Storybook et mobile dans un fichier racine géant gaspille des tokens et dilue l’attention sur le reste du code.',
    },
    symptoms: {
      en: ['root CLAUDE.md grew to 1500 lines and gets ignored', 'load database rules only when editing migrations', '.cursor/rules mdc globs', '.claude/rules path frontmatter', 'modular folder-specific conventions'],
      fr: ['le fichier CLAUDE.md racine fait 1500 lignes et l’agent l’ignore', 'charger les règles SQL uniquement sur les migrations', 'règles .cursor/rules avec globs', 'fichiers .claude/rules ciblés par chemin', 'conventions locales par sous-dossier'],
    },
    vaguePrompt: {
      en: 'Only remind the AI about our SQL migration rules when it is actually editing database files.',
      fr: 'Rappelle nos règles de migration SQL à l’IA uniquement quand elle modifie vraiment les fichiers de base de données.',
    },
    promptTemplate: {
      en: 'Split our monolithic root instructions into path-scoped rule files (e.g. `db-migrations.md` scoped to `drizzle/**` and `ui-tokens.md` scoped to `src/components/**`) under 60 lines each.',
      fr: 'Découpe nos consignes monolithiques en fichiers de règles ciblés par chemin (ex. `db-migrations.md` sur `drizzle/**` et `ui-tokens.md` sur `src/components/**`) de moins de 60 lignes chacun.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Dump 1,200 lines of every team’s rules into one global root file.',
        fr: 'Mettre 1 200 lignes de règles de toutes les équipes dans un seul fichier global.',
      },
      precise: {
        en: 'Attach concise glob-scoped rule files so SQL rules load only on `db/**` edits.',
        fr: 'Associer des règles courtes filtrées par glob pour ne charger le SQL que sur `db/**`.',
      },
      outcome: {
        en: 'Rule compliance rises while baseline prompt size stays tiny.',
        fr: 'Les consignes sont beaucoup mieux respectées avec un contexte de base ultra-léger.',
      },
    },
  },
  {
    id: 'negative-constraints',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Negative Constraints (Non-Goals)',
    localTerm: { fr: 'Contraintes négatives (hors-périmètre)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Explicitly listing what the agent must NOT touch, add, refactor, or install alongside what it should build.',
      fr: 'Lister explicitement ce que l’agent ne doit PAS modifier, ajouter, refactoriser ni installer, en complément de ce qui est demandé.',
    },
    whyItMatters: {
      en: 'Coding models love "helpful" over-engineering: adding extra npm packages, fallback mocks, and unrequested refactors unless fenced in by explicit non-goals.',
      fr: 'Les modèles de code adorent faire du zèle en ajoutant des dépendances, des mocks de secours et des refontes non demandées si on ne borne pas le hors-périmètre.',
    },
    symptoms: {
      en: ['agent installs 3 new libraries for a 10-line fix', 'unwanted refactoring of untouched files', 'adds backwards-compatibility shims nobody asked for', 'scope creep in AI PRs', 'explicit non-goals boundary'],
      fr: ['l’agent installe 3 librairies pour un correctif de 10 lignes', 'refactorisation non demandée des fichiers voisins', 'ajoute des couches de compatibilité inutiles', 'dérive du périmètre dans les PR IA', 'fixer les limites et interdits explicites'],
    },
    vaguePrompt: {
      en: 'Just fix the date bug simply without changing a bunch of other stuff.',
      fr: 'Corrige juste le bug de date simplement sans toucher à plein d’autres trucs.',
    },
    promptTemplate: {
      en: 'Fix timezone parsing in `parseInvoiceDate`. Non-goals / Negative constraints: do NOT add new npm dependencies, do NOT modify public function signatures, and do NOT touch unrelated formatting.',
      fr: 'Corrige l’analyse du fuseau horaire dans `parseInvoiceDate`. Hors-périmètre strict : N’ajoute AUCUNE dépendance npm, NE modifie PAS les signatures publiques et NE touche PAS au formatage voisin.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add dark mode toggle to the header.',
        fr: 'Ajoute un bouton mode sombre dans l’en-tête.',
      },
      precise: {
        en: 'Add a dark mode toggle to Header.tsx only; do not install UI libraries or rewrite existing CSS tokens.',
        fr: 'Ajoute le bouton mode sombre dans Header.tsx uniquement ; n’installe aucune librairie et ne réécris pas les tokens CSS existants.',
      },
      outcome: {
        en: 'You get a surgical 25-line diff instead of a 14-file surprise rewrite.',
        fr: 'Tu obtiens un diff chirurgical de 25 lignes au lieu d’une réécriture surprise de 14 fichiers.',
      },
    },
  },
  {
    id: 'output-contract',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Output Contract',
    localTerm: { fr: 'Contrat de sortie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Specifying the exact shape, sections, length ceiling, and formatting rules of a response so downstream humans or parsers get predictable output every run.',
      fr: 'Spécifier la forme exacte, les sections, la longueur maximale et les règles de format d’une réponse pour obtenir un rendu prévisible à chaque exécution.',
    },
    whyItMatters: {
      en: 'Without a strict output contract, one run returns a 900-word essay with greetings while the next returns bullet points.',
      fr: 'Sans contrat de sortie clair, une exécution renvoie une dissertation de 900 mots pleine de formules de politesse et la suivante une liste sèche.',
    },
    symptoms: {
      en: ['AI adds chatty intro and outro paragraphs', 'inconsistent markdown sections across runs', 'response is way too long and rambling', 'exact template format every time', 'no preamble just the table'],
      fr: ['l’IA ajoute des paragraphes de politesse inutiles', 'les sections markdown changent d’un appel à l’autre', 'réponse beaucoup trop longue et bavarde', 'imposer un gabarit de réponse fixe', 'aucun préambule juste le tableau'],
    },
    vaguePrompt: {
      en: 'Give me a short clear report on what broke in the logs.',
      fr: 'Fais-moi un rapport court et clair sur ce qui a planté dans les logs.',
    },
    promptTemplate: {
      en: 'Output Contract: return ONLY a Markdown table with columns `Service | Error Code | Root Cause (<=12 words) | Fix Command`, sorted by severity, zero intro or closing commentary.',
      fr: 'Contrat de sortie : renvoie UNIQUEMENT un tableau Markdown avec les colonnes `Service | Code erreur | Cause racine (<=12 mots) | Commande corrective`, trié par gravité, sans phrase d’intro ni conclusion.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Summarize this PR concisely.',
        fr: 'Résume cette PR de façon concise.',
      },
      precise: {
        en: 'Return exactly 3 sections (Behavior Change, Risk Level: Low/Med/High, Test Command) in under 80 words total, no preamble.',
        fr: 'Renvoie exactement 3 lignes (Changement, Risque : Bas/Moyen/Haut, Commande de test) en moins de 80 mots, sans préambule.',
      },
      outcome: {
        en: 'Every output fits your UI, Slack webhook, or review workflow identically.',
        fr: 'Chaque sortie s’intègre de manière identique dans ton interface, Slack ou outil de revue.',
      },
    },
  },
  {
    id: 'rubric-based-eval',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Rubric-Based Eval',
    localTerm: { fr: 'Évaluation par grille de critères (Rubric)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Grading open-ended AI responses against explicit binary or anchored criteria (e.g. "cites order ID: 0 or 1") instead of a vague 1-to-10 score.',
      fr: 'Noter les réponses ouvertes d’une IA selon des critères binaires ou factuels précis (ex. « cite le numéro de commande : oui/non ») plutôt qu’une note floue sur 10.',
    },
    whyItMatters: {
      en: 'Vague 1-to-10 ratings fluctuate wildly across runs; decomposing quality into concrete yes/no rubric items makes scores reproducible.',
      fr: 'Une note globale sur 10 varie énormément d’un essai à l’autre ; découper la qualité en cases oui/non factuelles rend la mesure fiable.',
    },
    symptoms: {
      en: ['rate 1 to 10 gives random numbers every run', 'how to test open-ended AI answers', 'binary pass/fail grading checklist', 'consistent scoring criteria for prompts', 'anchored scoring rubric'],
      fr: ['la note sur 10 change à chaque lancement', 'comment tester une réponse IA ouverte', 'grille de critères oui/non reproductible', 'stabiliser la notation automatique des prompts', 'barème d’évaluation explicite'],
    },
    vaguePrompt: {
      en: 'Score how good the customer support AI’s reply is from 1 to 10.',
      fr: 'Note la qualité de la réponse du support client IA sur une échelle de 1 à 10.',
    },
    promptTemplate: {
      en: 'Evaluate each support reply with a 4-item binary rubric (true/false + 1-sentence quote): 1) answers refund policy accurately, 2) never promises unverified credits, 3) cites ticket ID, 4) under 120 words.',
      fr: 'Évalue chaque réponse support avec une grille binaire à 4 points (vrai/faux + extrait cité) : 1) politique de remboursement exacte, 2) aucune promesse de geste non vérifié, 3) cite l’ID du ticket, 4) moins de 120 mots.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Rate this summary from 1 to 10 for helpfulness.',
        fr: 'Donne une note de 1 à 10 à ce résumé selon son utilité.',
      },
      precise: {
        en: 'Score 4 binary checks (0/1 each): preserves all numbers, zero invented facts, names action owner, <=100 words.',
        fr: 'Évalue 4 critères binaires (0/1) : conserve tous les chiffres, zéro fait inventé, nomme le responsable, <=100 mots.',
      },
      outcome: {
        en: 'Variance drops and failed items point directly to what to fix in the prompt.',
        fr: 'La variance chute et chaque point échoué indique exactement quoi corriger dans le prompt.',
      },
    },
  },
  {
    id: 'llm-as-a-judge',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'LLM-as-a-Judge',
    localTerm: { fr: 'Modèle juge (LLM-as-a-Judge)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Using a dedicated evaluator prompt and model calibrated against human labels to automatically score another AI system’s outputs at scale.',
      fr: 'Utiliser un modèle évaluateur dédié, calibré sur des exemples annotés par un humain, pour noter automatiquement à grande échelle les sorties d’un autre système IA.',
    },
    whyItMatters: {
      en: 'String equality (`expect(res).toBe(...)`) breaks on natural language; a calibrated judge lets you run 500 semantic tests in CI on every prompt edit.',
      fr: 'Un test d’égalité stricte échoue sur du texte libre ; un modèle juge calibré permet de lancer 500 tests sémantiques en CI à chaque retouche de prompt.',
    },
    symptoms: {
      en: ['exact string match fails on LLM output tests', 'automate grading of 500 RAG answers', 'position bias and verbosity bias in AI judge', 'pairwise comparison judge', 'align automated eval with human review'],
      fr: ['les assertions de texte exact cassent sur les réponses IA', 'noter automatiquement 500 réponses RAG', 'le juge préfère toujours la réponse la plus longue', 'comparaison par paires A/B à l’aveugle', 'aligner le juge IA sur le jugement humain'],
    },
    vaguePrompt: {
      en: 'Use GPT or Claude to automatically check if our chatbot’s answers are right in CI.',
      fr: 'Utilise GPT ou Claude pour vérifier automatiquement en CI si les réponses de notre chatbot sont bonnes.',
    },
    promptTemplate: {
      en: 'Configure an LLM-as-a-Judge harness: pass the input, reference ground truth, and candidate output, swap A/B order to cancel position bias, require reasoning before verdict, and check >85% agreement with 30 human labels.',
      fr: 'Configure un LLM-as-a-Judge : fournis question, vérité terrain et réponse candidate, inverse l’ordre A/B pour annuler le biais de position, exige la justification avant le verdict et vérifie >85 % d’accord sur 30 cas annotés.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Manually eyeball 3 answers whenever you tweak the system prompt.',
        fr: 'Relire 3 réponses à l’œil nu chaque fois qu’on modifie le system prompt.',
      },
      precise: {
        en: 'Run a rubric-anchored LLM-as-a-Judge over 200 golden cases with human-calibrated pass rates.',
        fr: 'Lancer un LLM-as-a-Judge ancré sur une grille sur 200 cas de référence calibrés par l’humain.',
      },
      outcome: {
        en: 'Prompt changes ship with measurable pass-rate deltas instead of vibes.',
        fr: 'Les changements de prompt partent en prod avec un score mesuré plutôt qu’au doigt mouillé.',
      },
    },
  },
  {
    id: 'pass-at-k-metric',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Pass@k vs Pass^k',
    localTerm: { fr: 'Métriques Pass@k et Pass^k' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Measuring stochastic agent reliability across k trials: Pass@k checks if at least one of k attempts succeeds, while Pass^k checks if all k attempts succeed.',
      fr: 'Mesurer la fiabilité d’un agent non déterministe sur k essais : Pass@k vérifie qu’au moins un essai sur k réussit, tandis que Pass^k exige que les k essais réussissent tous.',
    },
    whyItMatters: {
      en: 'Pass@k tells you if an agent can solve a coding puzzle with retries, whereas Pass^k tells you if a production customer agent is dependable every single time.',
      fr: 'Pass@k mesure si un agent sait trouver une solution avec plusieurs essais, alors que Pass^k mesure si un agent en production reste fiable à chaque appel client.',
    },
    symptoms: {
      en: ['agent passed eval once then failed in production', 'flaky LLM test passes 3 out of 5 runs', 'measure consistency across multiple trials', 'best-of-n sampling vs production reliability', 'stochastic agent benchmark'],
      fr: ['l’agent a réussi le test une fois puis a échoué en prod', 'test IA instable qui passe 3 fois sur 5', 'mesurer la régularité sur plusieurs exécutions', 'échantillonnage best-of-N contre fiabilité constante', 'benchmark d’agent non déterministe'],
    },
    vaguePrompt: {
      en: 'Run each agent test several times so we know if it works reliably or just got lucky.',
      fr: 'Lance chaque test de l’agent plusieurs fois pour savoir s’il marche de façon fiable ou par coup de chance.',
    },
    promptTemplate: {
      en: 'Run our 40-task agent benchmark with k=5 trials per task and report both Pass@5 (capability ceiling) and Pass^5 (5/5 production consistency), blocking deploy if Pass^5 drops below 85%.',
      fr: 'Exécute notre benchmark de 40 tâches avec k=5 essais par tâche et affiche à la fois Pass@5 (capacité maximale) et Pass^5 (régularité 5/5 en prod), en bloquant la mise en prod si Pass^5 passe sous 85 %.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run the eval once: 1/1 green, ship it!',
        fr: 'Lancer l’évaluation une seule fois : c’est vert, on déploie !',
      },
      precise: {
        en: 'Measure Pass^5 across 5 independent trials per task to catch 60%-reliable flaky prompts.',
        fr: 'Mesurer Pass^5 sur 5 essais indépendants par tâche pour démasquer les prompts fiables à seulement 60 %.',
      },
      outcome: {
        en: 'Lucky one-off passes no longer disguise brittle production behavior.',
        fr: 'Un succès chanceux isolé ne masque plus un comportement fragile en production.',
      },
    },
  },
  {
    id: 'regression-eval-set',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Regression Eval Set',
    localTerm: { fr: 'Jeu de non-régression IA' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A growing test bank built from real production failures and edge cases that runs automatically whenever you change a prompt, tool schema, or model version.',
      fr: 'Une banque de cas de test enrichie à chaque bug réel observé en production, exécutée automatiquement dès qu’on modifie un prompt, un schéma d’outil ou de modèle.',
    },
    whyItMatters: {
      en: 'Fixing one edge case in a system prompt routinely breaks three older behaviors unless every past failure is locked into a regression suite.',
      fr: 'Corriger un cas particulier dans un system prompt casse très souvent trois comportements existants si chaque bug passé n’est pas verrouillé dans une suite de non-régression.',
    },
    symptoms: {
      en: ['prompt tweak fixed bug A and broke bug B', 'upgrading model version changed output format', 'turn production bad answers into test cases', 'whack-a-mole prompt engineering', 'CI gate on prompt edits'],
      fr: ['retoucher le prompt corrige le cas A mais casse le cas B', 'changer de version de modèle dégrade le format', 'transformer les ratés de prod en tests automatiques', 'effet tape-taupe sur les consignes du prompt', 'garde-fou CI sur les prompts'],
    },
    vaguePrompt: {
      en: 'Make sure our new prompt change does not bring back the bugs we fixed last month.',
      fr: 'Vérifie que notre modification du prompt ne fait pas revenir les bugs corrigés le mois dernier.',
    },
    promptTemplate: {
      en: 'Add a production-to-eval pipeline: convert every thumbs-down trace into a sanitized JSON fixture in `evals/regressions/` with expected assertions, and run the suite on every PR touching `prompts/**`.',
      fr: 'Mets en place une boucle prod-vers-eval : convertis chaque trace signalée en cas JSON anonymisé dans `evals/regressions/` avec ses assertions, et lance la suite à chaque PR touchant `prompts/**`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add another CAPS LOCK rule to the system prompt and deploy immediately.',
        fr: 'Ajouter une règle en MAJUSCULES dans le system prompt et déployer dans la foulée.',
      },
      precise: {
        en: 'Add the new failure case to `evals/regressions/` and verify all 120 historical cases still pass.',
        fr: 'Ajouter le nouveau cas en échec dans `evals/regressions/` et vérifier que les 120 cas historiques passent toujours.',
      },
      outcome: {
        en: 'Prompt engineering becomes cumulative progress instead of whack-a-mole.',
        fr: 'L’amélioration du prompt devient cumulative au lieu de déshabiller Pierre pour habiller Paul.',
      },
    },
  },
  {
    id: 'synthetic-eval-data',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Synthetic Test Data (Evals)',
    localTerm: { fr: 'Données de test synthétiques' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Generating diverse artificial user queries—including typos, adversarial edge cases, and multi-hop questions—from your real documents to bootstrap an eval set before launch.',
      fr: 'Générer à partir de ses vrais documents un jeu varié de requêtes utilisateurs simulées (fautes de frappe, cas pièges, questions croisées) pour évaluer son IA avant le lancement.',
    },
    whyItMatters: {
      en: 'Before launch you have zero production logs; dimension-controlled synthetic queries uncover blind spots that clean developer-written test questions miss.',
      fr: 'Avant la mise en ligne on n’a aucun log réel ; des requêtes synthétiques variées révèlent des angles morts que les questions trop propres écrites par le développeur ratent.',
    },
    symptoms: {
      en: ['cold-start evals with zero real user traffic', 'generate Q&A pairs from knowledge base docs', 'simulate messy typos and angry users', 'synthetic personas and difficulty matrix', 'test RAG before launching'],
      fr: ['créer une suite d’évaluation avant d’avoir des utilisateurs', 'générer des paires question-réponse depuis la doc', 'simuler des fautes de frappe et demandes ambiguës', 'matrice de personas et niveaux de difficulté', 'tester un RAG à froid avant lancement'],
    },
    vaguePrompt: {
      en: 'Invent 100 test questions for our docs bot so we can test it before going live.',
      fr: 'Invente 100 questions de test pour notre bot documentaire afin de le tester avant la mise en ligne.',
    },
    promptTemplate: {
      en: 'Generate 120 synthetic eval cases from our docs across a 3x3 tuple matrix (Persona: novice / power-user / adversarial x Query type: single-chunk / multi-hop / unanswerable out-of-scope), each paired with source chunk IDs.',
      fr: 'Génère 120 cas de test synthétiques depuis notre doc selon une matrice 3x3 (Profil : débutant / expert / piégeux x Type : direct / croisé multi-docs / hors-sujet sans réponse), chacun lié aux IDs des extraits sources.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '4px' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' },
      itemCount: 9,
    },
  },
  {
    id: 'chunking-strategy',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Chunking Strategy (Size & Overlap)',
    localTerm: { fr: 'Stratégie de découpage (Chunking et chevauchement)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'How long documents are sliced into retrievable passages (token length, markdown/code boundaries, and sliding overlap) before indexing in RAG.',
      fr: 'La manière de découper les documents longs en extraits indexables (taille en tokens, respect des titres ou fonctions et chevauchement) avant la recherche RAG.',
    },
    whyItMatters: {
      en: 'Naive fixed-character cuts chop tables, code blocks, and answers right in half so retrieval never returns the full rule.',
      fr: 'Un découpage fixe au caractère coupe les tableaux, les blocs de code et les phrases en plein milieu, empêchant le RAG de remonter la règle complète.',
    },
    symptoms: {
      en: ['RAG cuts sentences and code blocks in half', 'table header separated from table rows', 'chunk size too small loses context', 'chunk overlap percentage', 'markdown heading-aware splitter'],
      fr: ['le RAG coupe les phrases et blocs de code en deux', 'l’en-tête du tableau est séparé de ses lignes', 'morceaux trop courts qui perdent le contexte', 'taux de chevauchement entre chunks', 'découpage respectueux des titres markdown'],
    },
    vaguePrompt: {
      en: 'Fix our document search because it keeps pulling half-cut paragraphs without the important part.',
      fr: 'Corrige notre recherche documentaire qui remonte tout le temps des paragraphes coupés au mauvais endroit.',
    },
    promptTemplate: {
      en: 'Replace fixed 500-char slicing with structure-aware chunking: split on Markdown headings and AST function boundaries, target 450 tokens with 15% overlap, and never split inside fenced code blocks or tables.',
      fr: 'Remplace la coupe fixe à 500 caractères par un découpage structurel : coupe sur les titres Markdown et limites de fonctions AST, vise 450 tokens avec 15 % de chevauchement et garde blocs de code et tableaux intacts.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { gap: '14px', justifyContent: 'space-between' },
      afterStyle: { gap: '2px', justifyContent: 'center' },
      itemCount: 5,
    },
  },
  {
    id: 'semantic-chunking',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Semantic Chunking',
    localTerm: { fr: 'Découpage sémantique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Splitting unstructured text such as transcripts or PDFs wherever embedding similarity drops sharply between adjacent sentences, indicating a topic shift.',
      fr: 'Découper un texte continu sans titres (transcriptions, PDF bruts) aux endroits précis où la similarité vectorielle chute entre deux phrases, signe d’un changement de sujet.',
    },
    whyItMatters: {
      en: 'Raw meeting transcripts and scanned PDFs lack clean Markdown headers; topic-shift boundaries keep each retrieved chunk focused on a single idea.',
      fr: 'Les transcriptions audio et PDF scannés n’ont pas de titres propres ; couper aux ruptures thématiques garde chaque extrait centré sur un seul sujet.',
    },
    symptoms: {
      en: ['podcast transcript has no headings to split on', 'one chunk mixes 3 unrelated topics', 'split where topic changes automatically', 'embedding cosine drop breakpoint', 'unstructured wall-of-text RAG'],
      fr: ['la transcription audio n’a aucun titre où couper', 'un même extrait mélange 3 sujets différents', 'couper automatiquement aux changements de thème', 'rupture par chute de similarité cosinus', 'RAG sur des pavés de texte sans structure'],
    },
    vaguePrompt: {
      en: 'Split these 2-hour call transcripts cleanly by topic even though there are no section headers.',
      fr: 'Découpe proprement ces transcriptions d’appels de 2 heures par sujet même s’il n’y a aucun titre de section.',
    },
    promptTemplate: {
      en: 'Apply semantic chunking on raw transcripts: compute 3-sentence window embeddings, insert chunk breaks at the 90th-percentile cosine distance drops, and enforce min 150 / max 700 token bounds.',
      fr: 'Applique un découpage sémantique aux transcriptions brutes : calcule les embeddings sur fenêtres de 3 phrases, coupe aux chutes de similarité du 90e centile et borne chaque extrait entre 150 et 700 tokens.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Slice raw call transcripts every 1,000 characters regardless of topic changes.',
        fr: 'Trancher les transcriptions d’appels tous les 1 000 caractères sans regarder le sujet.',
      },
      precise: {
        en: 'Place chunk boundaries at embedding similarity drops with 150-700 token guardrails.',
        fr: 'Placer les coupures aux chutes de similarité sémantique entre 150 et 700 tokens.',
      },
      outcome: {
        en: 'Each retrieved passage covers one coherent discussion point.',
        fr: 'Chaque extrait remonté couvre une discussion cohérente de bout en bout.',
      },
    },
  },
  {
    id: 'hybrid-search-bm25-vector',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Hybrid Search (BM25 + Vector)',
    localTerm: { fr: 'Recherche hybride (BM25 + Vectorielle)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Combining exact keyword matching (BM25) with semantic vector search and merging both ranked lists via Reciprocal Rank Fusion (RRF).',
      fr: 'Combiner la recherche lexicale exacte par mots-clés (BM25) et la recherche vectorielle sémantique, puis fusionner leurs classements via Reciprocal Rank Fusion (RRF).',
    },
    whyItMatters: {
      en: 'Pure vector search misses exact error codes, SKUs, and function names (`ERR_SSL_PROTOCOL`), while pure keyword search misses synonyms; hybrid search nails both.',
      fr: 'Le vectoriel pur rate souvent les codes d’erreur exacts, références produits et noms de fonctions, tandis que le mot-clé pur rate les synonymes ; l’hybride réussit les deux.',
    },
    symptoms: {
      en: ['vector search fails on exact error codes or SKUs', 'searching function name returns vague conceptual docs', 'combine full-text FTS and pgvector', 'Reciprocal Rank Fusion RRF', 'keyword + semantic RAG'],
      fr: ['la recherche vectorielle échoue sur un code erreur ou SKU exact', 'chercher un nom de fonction remonte de la doc floue', 'combiner plein-texte PostgreSQL et pgvector', 'fusion de rangs Reciprocal Rank Fusion', 'marier mots-clés exacts et sens'],
    },
    vaguePrompt: {
      en: 'Make search find exact product part numbers AND natural language questions equally well.',
      fr: 'Fais en sorte que la recherche trouve aussi bien les références pièces exactes que les questions en langage naturel.',
    },
    promptTemplate: {
      en: 'Implement Hybrid Search: run top-30 BM25 full-text search and top-30 cosine vector search in parallel, fuse scores with Reciprocal Rank Fusion (k=60), and pass the top 8 to the reranker.',
      fr: 'Implémente une recherche hybride : lance en parallèle le top 30 plein-texte BM25 et le top 30 vectoriel cosinus, fusionne les classements par Reciprocal Rank Fusion (k=60) et passe le top 8 au reranker.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use dense vector embeddings alone to search SKU codes like "XJ-904-B".',
        fr: 'Utiliser uniquement des embeddings vectoriels pour chercher des codes comme « XJ-904-B ».',
      },
      precise: {
        en: 'Fuse BM25 lexical search + dense vector search via Reciprocal Rank Fusion (RRF).',
        fr: 'Fusionner recherche lexicale BM25 et recherche vectorielle dense via Reciprocal Rank Fusion.',
      },
      outcome: {
        en: 'Exact identifiers and paraphrased questions both hit rank #1.',
        fr: 'Les identifiants exacts comme les questions reformulées arrivent en tête des résultats.',
      },
    },
  },
  {
    id: 'rag-metadata-filtering',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Metadata Filtering (Pre-Filtering)',
    localTerm: { fr: 'Pré-filtrage par métadonnées' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Restricting vector retrieval with structured SQL/index filters (`tenant_id`, `doc_version`, `date`, `role`) before ranking semantic similarity.',
      fr: 'Restreindre la recherche vectorielle par des filtres structurés indexés (`tenant_id`, `version`, `date`, `rôle`) avant de calculer la similarité sémantique.',
    },
    whyItMatters: {
      en: 'Without hard pre-filtering, RAG leaks cross-tenant data or mixes v1 deprecated docs into v3 answers because old and new pages look semantically identical.',
      fr: 'Sans pré-filtrage strict, le RAG mélange la doc v1 obsolète aux réponses v3 ou expose les données d’un autre client car leurs textes se ressemblent sémantiquement.',
    },
    symptoms: {
      en: ['RAG pulls deprecated v1 docs instead of v3', 'multi-tenant isolation in vector search', 'filter by date or department before similarity', 'old 2022 policy beats 2026 policy', 'structured WHERE clause + vector index'],
      fr: ['le RAG cite l’ancienne doc v1 au lieu de la v3', 'isoler les données par client dans la base vectorielle', 'filtrer par date ou équipe avant la similarité', 'un règlement de 2022 passe devant celui de 2026', 'clause WHERE structurée combinée aux vecteurs'],
    },
    vaguePrompt: {
      en: 'Stop the AI from answering with outdated docs or files from another workspace.',
      fr: 'Empêche l’IA de répondre avec de la documentation obsolète ou des fichiers d’un autre espace client.',
    },
    promptTemplate: {
      en: 'Store `tenant_id`, `product_version`, and `effective_date` as indexed metadata columns and enforce mandatory pre-filtering (`tenant_id = $1 AND is_archived = false`) inside the vector query.',
      fr: 'Stocke `tenant_id`, `product_version` et `effective_date` en colonnes de métadonnées indexées et impose un pré-filtrage obligatoire (`tenant_id = $1 AND is_archived = false`) directement dans la requête vectorielle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fetch top 10 similar chunks globally and tell the LLM "ignore old versions".',
        fr: 'Récupérer les 10 extraits les plus proches globalement puis dire au LLM « ignore les vieilles versions ».',
      },
      precise: {
        en: 'Pre-filter the vector index on `tenant_id` and `version = "v3"` before top-k ranking.',
        fr: 'Pré-filtrer l’index vectoriel sur `tenant_id` et `version = "v3"` avant le classement top-k.',
      },
      outcome: {
        en: 'Zero cross-tenant leaks and zero deprecated docs entering the prompt.',
        fr: 'Zéro fuite inter-clients et aucun document obsolète injecté dans le prompt.',
      },
    },
  },
  {
    id: 'query-expansion-rag',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Query Expansion / Rewriting',
    localTerm: { fr: 'Expansion et réécriture de requête' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Having a fast model turn a short, ambiguous, or follow-up user message ("how about on Windows?") into standalone search queries rich in domain synonyms before retrieval.',
      fr: 'Faire transformer par un modèle rapide une question courte ou implicite (« et sous Windows ? ») en requêtes de recherche autonomes enrichies de synonymes métier avant d’interroger l’index.',
    },
    whyItMatters: {
      en: 'Users type pronouns and slang ("it broke again"), while docs use formal terminology; rewriting bridges the vocabulary gap before search runs.',
      fr: 'L’utilisateur écrit avec des pronoms et du jargon oral (« ça replante ») alors que la doc utilise les termes techniques officiels ; la réécriture comble cet écart.',
    },
    symptoms: {
      en: ['follow-up question "what about mobile?" retrieves garbage', 'user slang misses technical terminology in docs', 'decontextualize chat query before RAG', 'multi-query RAG expansion', 'rewrite pronoun references for search'],
      fr: ['la relance « et sur mobile ? » remonte n’importe quoi', 'les mots de l’utilisateur ne matchent pas le vocabulaire technique', 'rendre la question autonome à partir de l’historique', 'générer 3 variantes de recherche RAG', 'remplacer les pronoms avant de chercher'],
    },
    vaguePrompt: {
      en: 'Make RAG understand follow-up questions in a conversation and different ways people phrase things.',
      fr: 'Fais en sorte que le RAG comprenne les questions de relance dans une conversation et les différentes façons de formuler.',
    },
    promptTemplate: {
      en: 'Add a fast Query Rewriting step before retrieval: resolve chat pronouns into a standalone query, generate 3 domain-synonym variants, run parallel hybrid search, and deduplicate chunk IDs.',
      fr: 'Ajoute une étape rapide de réécriture avant la recherche : résous les pronoms de la discussion en question autonome, génère 3 variantes avec synonymes métier, lance la recherche en parallèle et dédoublonne les extraits.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Embed the raw user follow-up "how do I undo it?" directly against the docs index.',
        fr: 'Chercher directement le message brut « comment j’annule ça ? » dans la base vectorielle.',
      },
      precise: {
        en: 'Rewrite using chat history into "rollback production database migration Drizzle CLI" + 2 variants.',
        fr: 'Réécrire avec l’historique en « annuler rollback migration base de données Drizzle CLI » + 2 variantes.',
      },
      outcome: {
        en: 'Retrieval recall jumps dramatically on conversational and terse queries.',
        fr: 'La pertinence des documents trouvés bondit sur les questions courtes ou conversationnelles.',
      },
    },
  },
  {
    id: 'hyde-hypothetical-embeddings',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'HyDE (Hypothetical Document Embeddings)',
    localTerm: { fr: 'HyDE (Embedding de document hypothétique)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Asking an LLM to draft a plausible ideal answer passage first, then embedding that hypothetical passage to find real documents written in the same answer style.',
      fr: 'Demander au LLM de rédiger d’abord un court passage de réponse plausible, puis utiliser l’embedding de ce brouillon pour chercher les vrais documents écrits dans le même registre.',
    },
    whyItMatters: {
      en: 'Short 5-word questions live in a different embedding neighborhood than detailed 300-word manual paragraphs; answer-to-answer matching aligns them.',
      fr: 'Une question de 5 mots n’a pas la même signature vectorielle qu’un paragraphe technique de 300 mots ; comparer un brouillon de réponse aux vrais documents aligne leurs styles.',
    },
    symptoms: {
      en: ['short question fails to match detailed technical articles', 'question vs answer embedding asymmetry', 'zero-shot dense retrieval boost', 'search legal or medical clauses from plain question', 'embed hypothetical answer passage'],
      fr: ['une question très courte matche mal les longs articles techniques', 'asymétrie vectorielle entre question et paragraphe de réponse', 'chercher une clause juridique à partir d’une question simple', 'améliorer le rappel vectoriel sur requêtes abstraites', 'vectoriser une réponse hypothétique pour chercher'],
    },
    vaguePrompt: {
      en: 'Help vector search find detailed engineering docs even when the user asks a super short question.',
      fr: 'Aide la recherche vectorielle à trouver les docs techniques détaillées même quand l’utilisateur pose une question très courte.',
    },
    promptTemplate: {
      en: 'Use HyDE for complex conceptual queries: draft a 100-word hypothetical documentation snippet answering the question, embed it to retrieve real top-k chunks, then discard the draft and answer strictly from real chunks.',
      fr: 'Utilise HyDE pour les questions conceptuelles : génère un extrait de doc hypothétique de 100 mots, vectorise-le pour récupérer les vrais extraits top-k, puis jette le brouillon et réponds uniquement à partir des vrais documents.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Embed a 4-word user question directly against 500-word policy clauses.',
        fr: 'Comparer directement le vecteur d’une question de 4 mots à des clauses de 500 mots.',
      },
      precise: {
        en: 'Embed a hypothetical clause snippet to retrieve real clauses, then ground the final answer solely on real docs.',
        fr: 'Vectoriser une clause hypothétique pour trouver les vraies clauses, puis répondre uniquement sur les vraies sources.',
      },
      outcome: {
        en: 'Answer-shaped embeddings retrieve deep technical passages that raw questions miss.',
        fr: 'La recherche par forme de réponse déniche les passages techniques profonds invisibles à une question brute.',
      },
    },
  },
  {
    id: 'contextual-chunk-headers',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Contextual Retrieval (Chunk Headers)',
    localTerm: { fr: 'En-têtes contextuels d’extraits' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Prepending a short document-level summary header (which entity, period, and section a passage belongs to) onto every chunk before embedding and indexing it.',
      fr: 'Préfixer chaque extrait découpé par une courte phrase situant le document parent (entité, période, section) avant de calculer son embedding et de l’indexer.',
    },
    whyItMatters: {
      en: 'An isolated chunk saying "Revenue grew 14% this quarter" is useless if "Acme Corp Q3 2025" was only written on page 1.',
      fr: 'Un extrait isolé disant « Le chiffre d’affaires grimpe de 14 % ce trimestre » ne vaut rien si « Rapport Acme T3 2025 » n’apparaissait qu’en page 1.',
    },
    symptoms: {
      en: ['chunk says "the company" without naming which company', 'orphan chunk lost document title and section breadcrumb', 'pronouns inside retrieved chunk lack context', 'Anthropic contextual retrieval technique', 'prepend breadcrumb and doc summary to chunk'],
      fr: ['l’extrait dit « ce forfait » sans préciser duquel il s’agit', 'chunk orphelin qui a perdu le titre du document parent', 'impossible de savoir à quel trimestre renvoie un tableau découpé', 'technique Contextual Retrieval', 'préfixer le fil d’Ariane des titres sur chaque chunk'],
    },
    vaguePrompt: {
      en: 'Fix chunks that make no sense on their own because the product name was only at the top of the PDF.',
      fr: 'Corrige les extraits qui n’ont aucun sens tout seuls parce que le nom du produit n’était écrit qu’en haut du PDF.',
    },
    promptTemplate: {
      en: 'Apply Contextual Retrieval at ingest time: prepend `[Doc: {title} | Section: {h1 > h2}]` plus a cached-prompt 2-sentence context summary to every chunk before generating both vector embeddings and BM25 index entries.',
      fr: 'Applique le Contextual Retrieval à l’indexation : préfixe chaque extrait par `[Doc : {titre} | Section : {h1 > h2}]` et 2 phrases situant l’extrait dans le document complet (via prompt caching) avant de créer vecteurs et index BM25.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Index bare chunk: "Timeout defaults to 30 seconds and retries 3 times."',
        fr: 'Indexer l’extrait nu : « Le délai par défaut est de 30 secondes avec 3 relances. »',
      },
      precise: {
        en: 'Prepend header: "[Webhook Delivery v3 > Retry Policy] Webhook delivery timeout defaults to 30s..."',
        fr: 'Préfixer l’en-tête : « [Livraison Webhook v3 > Politique de relance] Le délai par défaut est de 30 s... »',
      },
      outcome: {
        en: 'Every chunk carries self-contained identity for both retrieval and synthesis.',
        fr: 'Chaque extrait porte son identité complète, tant pour la recherche que pour la réponse finale.',
      },
    },
  },
  {
    id: 'abstention-fallback',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Abstention ("I Don’t Know" Policy)',
    localTerm: { fr: 'Politique d’abstention (« Je ne sais pas »)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Explicit instructions, retrieval-score floors, and eval checks that make an AI decline to guess when retrieved evidence does not answer the question.',
      fr: 'Des consignes explicites, seuils minimaux de pertinence et tests qui obligent l’IA à déclarer que l’information manque plutôt que d’inventer quand les sources ne répondent pas.',
    },
    whyItMatters: {
      en: 'By default, instruction-tuned models try hard to be helpful even with zero evidence; explicit abstention paths turn dangerous guesses into safe escalations.',
      fr: 'Par défaut, un modèle cherche toujours à faire plaisir même sans aucune preuve ; une sortie d’abstention explicite remplace une invention risquée par une escalade propre.',
    },
    symptoms: {
      en: ['bot invents refund policy when docs do not mention it', 'teach RAG to say I do not know', 'low similarity score threshold cutoff', 'refuse to guess on missing data', 'unanswerable questions in eval set'],
      fr: ['le bot invente une garantie quand la doc n’en parle pas', 'apprendre au RAG à dire qu’il ne sait pas', 'couper avant le LLM si le score de recherche est trop bas', 'interdire de deviner quand la donnée manque', 'tester des questions sans réponse dans les evals'],
    },
    vaguePrompt: {
      en: 'If the answer is not in our help articles, just say you do not know instead of guessing.',
      fr: 'Si la réponse n’est pas dans nos articles d’aide, dis simplement que tu ne sais pas au lieu de deviner.',
    },
    promptTemplate: {
      en: 'Enforce two-layer abstention: 1) short-circuit before the LLM if top reranker score < 0.35, 2) expose `status: "answered" | "insufficient_evidence"` in the response schema and include 25% unanswerable queries in your eval suite.',
      fr: 'Impose une abstention à deux niveaux : 1) coupe avant le LLM si le meilleur score reranker est < 0,35, 2) prévois `status: "answered" | "insufficient_evidence"` dans le schéma JSON et inclus 25 % de questions hors-doc dans tes evals.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Always answer the customer’s question as helpfully as possible.',
        fr: 'Réponds toujours à la question du client de la manière la plus utile possible.',
      },
      precise: {
        en: 'Gate on reranker >= 0.35 and provide a dedicated `insufficient_evidence` schema branch that offers human handoff.',
        fr: 'Filtrer à reranker >= 0,35 et prévoir une branche `insufficient_evidence` proposant le transfert à un humain.',
      },
      outcome: {
        en: 'Out-of-scope questions trigger a clean escalation instead of fabricated policy promises.',
        fr: 'Les questions hors-base déclenchent un relais propre au lieu de promesses inventées.',
      },
    },
  },
  {
    id: 'confidence-calibration',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Confidence Calibration',
    localTerm: { fr: 'Calibration du score de confiance' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Aligning an AI classifier or extractor’s numeric confidence score with its real empirical accuracy so a 0.90 score truly means right 90% of the time.',
      fr: 'Aligner le score de confiance affiché par un classifieur ou extracteur IA sur son taux d’exactitude réel afin qu’un score de 0,90 corresponde vraiment à 90 % de réussite.',
    },
    whyItMatters: {
      en: 'Asking a model "how confident are you 0-100?" yields 95% even when wrong; calibrated thresholds let you auto-approve easy items and route borderline ones to humans.',
      fr: 'Demander au modèle « quelle est ta confiance de 0 à 100 ? » renvoie souvent 95 % même sur une erreur ; un seuil calibré permet d’automatiser le sûr et d’envoyer les cas limites à l’humain.',
    },
    symptoms: {
      en: ['LLM outputs 98% confidence on wrong extraction', 'verbalized confidence score is useless', 'logprobs vs self-consistency agreement', 'auto-approve above threshold route rest to human review', 'calibrate classification threshold on validation set'],
      fr: ['le modèle annonce 98 % de confiance sur une extraction fausse', 'le pourcentage écrit par le LLM n’est pas fiable', 'utiliser logprobs ou vote sur 3 échantillons', 'valider automatiquement au-dessus d’un seuil prouvé', 'calibrer le seuil de tri sur un jeu de validation'],
    },
    vaguePrompt: {
      en: 'Have the AI give a confidence percentage on each invoice field so we know which ones a human should check.',
      fr: 'Demande à l’IA de donner un pourcentage de confiance sur chaque champ de facture pour savoir lesquels faire relire.',
    },
    promptTemplate: {
      en: 'Do not trust verbalized 0-100 scores alone: compute field confidence from token logprobs (or 3-sample agreement + deterministic checksum rules) and tune the auto-approval cutoff on 200 labeled invoices to hit >=99% precision.',
      fr: 'Ne te fie pas au score écrit par le modèle : calcule la confiance par champ via les logprobs des tokens (ou accord sur 3 tirages + contrôle arithmétique TVA/total) et calibre le seuil de validation auto sur 200 factures annotées pour atteindre >=99 % de précision.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Prompt: "Also return confidence: 0..100" and auto-approve anything >= 85.',
        fr: 'Demander « renvoie aussi confidence: 0..100 » et valider d’office tout ce qui dépasse 85.',
      },
      precise: {
        en: 'Combine token logprobs + total/tax math checks and set thresholds empirically against a labeled validation curve.',
        fr: 'Combiner logprobs + vérification comptable HT/TVA/TTC et fixer le seuil sur une courbe de validation annotée.',
      },
      outcome: {
        en: 'Auto-approved items actually hit 99% accuracy while humans review only the true edge cases.',
        fr: 'Les éléments validés d’office atteignent vraiment 99 % de justesse et l’humain ne traite que les vrais cas douteux.',
      },
    },
  },
  {
    id: 'model-routing-tiering',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Model Routing / Tiering',
    localTerm: { fr: 'Étagement et routage de modèles' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sending routine extraction, classification, and formatting calls to small fast models while reserving frontier reasoning models only for hard architectural or ambiguous steps.',
      fr: 'Envoyer les tâches simples (tri, extraction, formatage) vers des modèles légers et rapides tout en réservant les grands modèles de raisonnement aux étapes complexes ou ambiguës.',
    },
    whyItMatters: {
      en: 'Using your heaviest frontier model to classify tags or extract JSON burns 15x the cost and 5x the latency for zero quality gain.',
      fr: 'Utiliser un modèle géant de raisonnement pour classer un tag ou extraire trois champs JSON coûte 15 fois plus cher et 5 fois plus lent pour zéro gain de qualité.',
    },
    symptoms: {
      en: ['API bill exploded using frontier model for every step', 'fast flash/haiku model for triage opus/pro for hard bugs', 'cascade from small model to large model on low confidence', 'right-size model per pipeline stage', 'multi-tier LLM architecture'],
      fr: ['facture API énorme car le plus gros modèle fait tout', 'modèle léger pour le tri et gros modèle pour l’architecture', 'escalader vers un grand modèle uniquement sur les cas durs', 'choisir la taille de modèle adaptée à chaque brique', 'architecture IA à plusieurs niveaux de modèles'],
    },
    vaguePrompt: {
      en: 'Make our AI pipeline way cheaper and faster without hurting quality on tough questions.',
      fr: 'Rends notre pipeline IA beaucoup moins cher et plus rapide sans perdre en qualité sur les questions difficiles.',
    },
    promptTemplate: {
      en: 'Tier models per pipeline step: use a lightweight Flash/Haiku-class model for intent routing, query rewriting, and JSON extraction, escalating to a frontier reasoning model only when complexity=high or validation fails.',
      fr: 'Étage les modèles par étape du pipeline : utilise un modèle léger (classe Flash/Haiku) pour le routage, la réécriture de requête et l’extraction JSON, et n’escalade vers le modèle de raisonnement que si la complexité est haute ou si la validation échoue.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' },
      afterStyle: { gridTemplateColumns: '3fr 1fr', gap: '8px' },
      itemCount: 4,
    },
  },
  {
    id: 'cost-latency-tradeoff',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Cost-Latency-Quality Frontier',
    localTerm: { fr: 'Arbitrage coût-latence-qualité' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Benchmarking candidate models and reasoning effort levels on your own eval suite to plot accuracy per cent and per millisecond rather than picking by leaderboard hype.',
      fr: 'Mesurer plusieurs modèles et niveaux d’effort de réflexion sur sa propre suite d’évaluation afin de comparer justesse, coût par requête et temps de réponse réels.',
    },
    whyItMatters: {
      en: 'High reasoning effort can add 18 seconds of thinking latency to an interactive UI button where medium effort gives identical accuracy in 1.5 seconds.',
      fr: 'Un effort de réflexion maximal peut ajouter 18 secondes d’attente derrière un bouton interactif là où un effort moyen donne le même score en 1,5 seconde.',
    },
    symptoms: {
      en: ['reasoning tokens make simple UI action take 20 seconds', 'compare models on cost per 1k requests vs eval score', 'pareto frontier of accuracy speed and price', 'tune thinking budget effort level', 'benchmark models on our actual workload'],
      fr: ['les tokens de réflexion ralentissent une action simple à 20 secondes', 'comparer coût pour 1000 appels et score sur nos tests', 'trouver le bon compromis vitesse prix justesse', 'régler le budget de réflexion thinking effort', 'tester les modèles sur nos vraies données'],
    },
    vaguePrompt: {
      en: 'Figure out which AI model gives us the best deal between speed, price, and accuracy for autocomplete.',
      fr: 'Trouve quel modèle IA nous offre le meilleur compromis entre vitesse, prix et justesse pour l’autocomplétion.',
    },
    promptTemplate: {
      en: 'Run our 100-case eval across 4 candidate models/effort levels and output a comparison matrix (`Eval Pass % | p50/p95 Latency ms | Cost per 1,000 calls`) meeting our hard SLA of p95 < 1,800 ms.',
      fr: 'Lance nos 100 cas d’évaluation sur 4 combinaisons modèle/niveau d’effort et génère une matrice (`Score % | Latence p50/p95 ms | Coût pour 1 000 appels`) sous notre contrainte stricte p95 < 1 800 ms.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Pick whatever model topped Twitter benchmarks this week with max reasoning effort.',
        fr: 'Prendre le modèle en tête sur les réseaux cette semaine avec l’effort de réflexion au maximum.',
      },
      precise: {
        en: 'Plot eval score, p95 latency, and $/1k calls across 4 configurations against your feature’s SLA.',
        fr: 'Mesurer score eval, latence p95 et coût/1000 appels sur 4 configurations face au SLA de la fonctionnalité.',
      },
      outcome: {
        en: 'You ship snappy UX at 1/8th the cost wherever extra thinking tokens add zero gain.',
        fr: 'Tu livres une interface réactive pour un huitième du prix là où réfléchir plus longtemps n’apporte rien.',
      },
    },
  },
  {
    id: 'time-to-first-token-ttft',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Time-to-First-Token (TTFT)',
    localTerm: { fr: 'Délai avant premier token (TTFT)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The elapsed milliseconds between sending an LLM request and receiving the very first visible streamed token back on screen.',
      fr: 'Le nombre de millisecondes écoulées entre l’envoi de la requête au modèle et l’apparition du tout premier token visible à l’écran.',
    },
    whyItMatters: {
      en: 'Users judge perceived speed by how fast text starts appearing (TTFT), which balloons when uncached prompts are huge or reasoning runs hidden upfront.',
      fr: 'L’utilisateur juge la réactivité à l’instant où le texte commence à s’afficher (TTFT), délai qui explose si le prompt n’est pas mis en cache ou si une longue réflexion précède la sortie.',
    },
    symptoms: {
      en: ['spinner hangs for 9 seconds before text starts streaming', 'prefill latency on 80k token prompt', 'perceived responsiveness in AI chat UI', 'TTFT vs tokens per second TPS', 'instant first word in voice or chat agent'],
      fr: ['le spinner tourne 9 secondes avant le premier mot affiché', 'latence de pré-remplissage sur un gros prompt', 'sensation de lenteur avant le début du streaming', 'différence entre TTFT et débit en tokens/seconde', 'réponse vocale IA qui met trop de temps à démarrer'],
    },
    vaguePrompt: {
      en: 'Make the AI start typing back way faster instead of staring at a loading spinner for 8 seconds.',
      fr: 'Fais en sorte que l’IA commence à écrire beaucoup plus vite au lieu d’afficher un chargement pendant 8 secondes.',
    },
    promptTemplate: {
      en: 'Optimize TTFT under 600 ms: keep a byte-identical static prefix for prompt caching, trim uncached RAG chunks to top-5, stream SSE chunks immediately without proxy buffering (`X-Accel-Buffering: no`), and cap upfront thinking budget.',
      fr: 'Abaisse le TTFT sous 600 ms : fige un préfixe statique identique pour le prompt caching, limite le contexte dynamique aux 5 meilleurs extraits, désactive la mise en tampon proxy (`X-Accel-Buffering: no`) et plafonne la réflexion préalable.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Buffer the full 800-token response on the server before returning JSON to the client.',
        fr: 'Attendre la fin des 800 tokens côté serveur avant de renvoyer un JSON complet au client.',
      },
      precise: {
        en: 'Cache the static prompt prefix and flush SSE token deltas immediately to hit sub-500ms TTFT.',
        fr: 'Mettre en cache le préfixe statique et streamer chaque delta SSE sans tampon pour passer sous 500 ms de TTFT.',
      },
      outcome: {
        en: 'The interface feels instantaneous even on multi-paragraph answers.',
        fr: 'L’interface paraît instantanée même lorsque la réponse complète fait plusieurs paragraphes.',
      },
    },
  },
  {
    id: 'context-cache-hit-rate',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Context Cache Hit Rate',
    localTerm: { fr: 'Taux de succès du cache de contexte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The percentage of input prompt tokens served from the provider’s KV prefix cache instead of being re-tokenized and recomputed from scratch on every turn.',
      fr: 'La part des tokens d’entrée servie depuis le cache de préfixe du fournisseur au lieu d’être recalculée intégralement à chaque tour de boucle.',
    },
    whyItMatters: {
      en: 'Injecting `new Date().toISOString()` or shuffling tool order at the top of a system prompt silently drops cache hits to 0% and multiplies agent costs by 5x–10x.',
      fr: 'Insérer l’heure à la seconde près ou mélanger l’ordre des outils en haut du system prompt fait tomber le cache à 0 % en silence et multiplie la facture par 5 à 10.',
    },
    symptoms: {
      en: ['cached_tokens is always 0 in API usage logs', 'timestamp in system prompt busts prefix cache', 'tool list order changes between turns', '90% cheaper input tokens on multi-turn agent', 'prefix stability for KV cache'],
      fr: ['cached_tokens reste toujours à 0 dans les logs API', 'l’horodatage en haut du system prompt casse le cache', 'l’ordre des outils varie d’un tour à l’autre', 'réduire de 90 % le coût des boucles multi-tours', 'stabiliser le préfixe pour le cache KV'],
    },
    vaguePrompt: {
      en: 'Why is prompt caching not saving us any money on our multi-turn coding agent?',
      fr: 'Pourquoi le cache de prompt ne nous fait économiser aucun centime sur notre agent multi-tours ?',
    },
    promptTemplate: {
      en: 'Audit prompt prefix stability to keep Context Cache Hit Rate > 85%: sort tool definitions deterministically, keep system instructions static, move dynamic timestamps/file state to the latest user turn, and log `cached_tokens / input_tokens`.',
      fr: 'Audite la stabilité du préfixe pour maintenir un taux de cache > 85 % : trie les définitions d’outils dans un ordre fixe, fige le system prompt, déplace date et état dynamique en fin de message récent, et trace `cached_tokens / input_tokens`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Put `Current time: ${Date.now()}` on line 1 of a 25,000-token system + tools prompt.',
        fr: 'Placer `Heure : ${Date.now()}` à la ligne 1 d’un prompt système + outils de 25 000 tokens.',
      },
      precise: {
        en: 'Keep system prompt + sorted tools 100% byte-static first; append dynamic state at the tail.',
        fr: 'Garder system prompt et outils triés 100 % fixes en tête ; ajouter l’état dynamique tout à la fin.',
      },
      outcome: {
        en: 'Cache hit rate jumps from 0% to 90%+, slashing both input bill and TTFT.',
        fr: 'Le taux de cache bondit de 0 % à plus de 90 %, divisant la facture et le délai du premier mot.',
      },
    },
  },
  {
    id: 'batch-inference-api',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Batch API Processing',
    localTerm: { fr: 'Traitement différé par Batch API' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Submitting thousands of non-urgent LLM requests together as an asynchronous JSONL batch job for ~50% lower token pricing and separate high rate-limit pools.',
      fr: 'Soumettre des milliers de requêtes non urgentes en un lot JSONL asynchrone pour diviser par deux le prix des tokens sans entamer ses quotas temps réel.',
    },
    whyItMatters: {
      en: 'Nightly catalog tagging, translation overlays, and eval runs do not need a 2-second live response; Batch APIs cut cost in half and stop background jobs from starving live users.',
      fr: 'L’étiquetage nocturne, la traduction d’un catalogue ou les evals n’ont pas besoin d’une réponse en 2 secondes ; le mode Batch divise le prix par deux sans ralentir les vrais utilisateurs.',
    },
    symptoms: {
      en: ['backfill 50,000 rows with LLM at half price', 'nightly enrichment hits 429 rate limits for live users', 'asynchronous JSONL batch endpoint', 'offline classification or translation job', '50% discount non-realtime inference'],
      fr: ['enrichir 50 000 lignes par IA à moitié prix', 'le script nocturne provoque des erreurs 429 pour les clients en direct', 'envoi asynchrone d’un fichier JSONL de requêtes', 'traduction ou classification massive hors ligne', 'remise 50 % sur inférence différée'],
    },
    vaguePrompt: {
      en: 'Run AI summaries on all 20,000 old articles overnight as cheaply as possible without hitting rate limits.',
      fr: 'Génère les résumés IA de nos 20 000 anciens articles cette nuit au moindre coût sans déclencher de limites de débit.',
    },
    promptTemplate: {
      en: 'Use the provider’s asynchronous Batch API: serialize each article into a JSONL request keyed by `custom_id: articleId`, submit the batch job, poll/webhook on completion, and upsert results idempotently.',
      fr: 'Utilise la Batch API asynchrone du fournisseur : sérialise chaque article dans un fichier JSONL identifié par `custom_id: articleId`, soumets le lot, récupère le fichier résultat une fois terminé et fais un upsert idempotent.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '3px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' },
      itemCount: 8,
    },
  },
  {
    id: 'rate-limit-token-queue',
    domain: 'ai-agents',
    subCategory: { en: 'Automation and pipelines', fr: 'Automatisation et pipelines' },
    term: 'Token-Aware Rate-Limit Queue (TPM/RPM)',
    localTerm: { fr: 'File de régulation TPM/RPM' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A concurrency queue that meters both requests per minute (RPM) and estimated tokens per minute (TPM) upfront, honoring `Retry-After` headers across parallel workers.',
      fr: 'Une file d’ordonnancement qui régule à la fois le nombre de requêtes (RPM) et le volume estimé de tokens par minute (TPM) en respectant les en-têtes `Retry-After`.',
    },
    whyItMatters: {
      en: 'Standard web queues only count request count; ten large-context LLM calls easily stay under RPM limits while blowing past TPM quotas and triggering cascading 429 failures.',
      fr: 'Une file classique ne compte que le nombre d’appels ; dix requêtes IA à gros contexte respectent la limite RPM mais explosent le quota TPM et déclenchent une rafale d’erreurs 429.',
    },
    symptoms: {
      en: ['parallel LLM promises all fail with 429 tokens per minute', 'RPM is fine but TPM limit keeps tripping', 'respect Retry-After and x-ratelimit-remaining-tokens', 'token bucket scheduler for AI workers', 'prioritize interactive calls over background jobs'],
      fr: ['les appels parallèles échouent tous en 429 quota de tokens', 'limite TPM dépassée avec seulement quelques grosses requêtes', 'lire les en-têtes Retry-After et tokens restants', 'régulateur token-bucket pour workers IA', 'prioriser le chat en direct devant les tâches de fond'],
    },
    vaguePrompt: {
      en: 'Stop my parallel script from hammering the AI API and crashing with 429 token limit errors.',
      fr: 'Empêche mon script parallèle de bombarder l’API IA et de planter avec des erreurs 429 de quota de tokens.',
    },
    promptTemplate: {
      en: 'Wrap LLM calls in a token-bucket queue tracking both RPM and pre-estimated input+max_output TPM, pausing all workers globally until `Retry-After` expires on any 429 and giving interactive traffic priority over background jobs.',
      fr: 'Encapsule les appels LLM dans une file token-bucket qui suit RPM et TPM pré-estimés (entrée + sortie max), met en pause globale tous les workers selon `Retry-After` au moindre 429 et donne priorité au trafic interactif.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fire `Promise.all(items.map(callLLM))` on 60 large documents at once.',
        fr: 'Lancer `Promise.all(items.map(callLLM))` sur 60 longs documents d’un seul coup.',
      },
      precise: {
        en: 'Meter dispatches through a shared TPM/RPM token-bucket queue honoring `Retry-After` headers.',
        fr: 'Réguler les envois via une file partagée TPM/RPM qui respecte les en-têtes `Retry-After`.',
      },
      outcome: {
        en: 'Throughput runs smoothly near 90% quota capacity without 429 retry storms.',
        fr: 'Le débit tourne proprement près de 90 % du quota sans tempête de relances 429.',
      },
    },
  },
  {
    id: 'compensating-agent-action',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Compensating Action (Saga Undo)',
    localTerm: { fr: 'Action compensatoire (annulation Saga)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pairing every external mutating tool in a multi-step agent workflow (such as creating a calendar event or reserving inventory) with an explicit inverse undo action if a later step fails.',
      fr: 'Associer à chaque outil modifiant un service externe (créer un événement, réserver du stock) une action inverse explicite exécutée automatiquement si une étape suivante échoue.',
    },
    whyItMatters: {
      en: '`git reset` cannot undo an external Stripe invoice, DNS record, or Jira ticket created on step 2 when step 4 fails.',
      fr: 'Un `git reset` ne peut pas annuler une facture Stripe, une entrée DNS ou un ticket Jira créé à l’étape 2 quand l’étape 4 plante.',
    },
    symptoms: {
      en: ['step 3 failed leaving half-created records in external APIs', 'git rollback cannot undo SaaS API calls', 'saga pattern for multi-tool agent workflows', 'register undo handler for each side-effect tool', 'clean up partial external mutations on failure'],
      fr: ['l’étape 3 échoue en laissant des créations à moitié faites dans les API', 'impossible d’annuler un appel SaaS externe avec git', 'pattern Saga pour un workflow d’agent multi-outils', 'enregistrer une fonction inverse pour chaque effet de bord', 'nettoyer les actions externes partielles en cas d’erreur'],
    },
    vaguePrompt: {
      en: 'If creating the Slack channel or GitHub repo fails halfway through onboarding, clean up whatever was already created.',
      fr: 'Si la création du canal Slack ou du dépôt GitHub échoue en cours d’onboarding, nettoie ce qui avait déjà été créé.',
    },
    promptTemplate: {
      en: 'Implement a Saga stack for external agent mutations: every mutating tool pushes `{resourceId, compensate()}` onto the run ledger so if any downstream step or approval fails, compensations execute in reverse order.',
      fr: 'Implémente une pile Saga pour les actions externes de l’agent : chaque outil avec effet de bord empile `{resourceId, compensate()}` dans le journal d’exécution afin de dérouler les annulations en ordre inverse en cas d’échec.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Chain 4 external SaaS creation tools and throw an unhandled error if step 4 fails.',
        fr: 'Enchaîner 4 outils de création SaaS externes et lever une erreur brute si le 4e échoue.',
      },
      precise: {
        en: 'Record a compensating undo callback after each external mutation and unwind in reverse on failure.',
        fr: 'Enregistrer une action compensatoire après chaque mutation externe et dépiler à l’envers en cas d’échec.',
      },
      outcome: {
        en: 'Failed multi-API workflows leave zero orphaned tickets, charges, or channels behind.',
        fr: 'Un workflow multi-API interrompu ne laisse ni ticket, ni paiement, ni canal orphelin.',
      },
    },
  },
  {
    id: 'human-approval-gate',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Approval Gate (Tool Confirmation)',
    localTerm: { fr: 'Portail d’approbation (Validation d’action)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Suspending an agent’s execution right before an irreversible or high-impact tool runs, displaying the exact resolved payload for a human approve/reject click.',
      fr: 'Suspendre l’exécution de l’agent juste avant un outil irréversible ou sensible, en affichant les paramètres exacts résolus pour validation ou refus explicite.',
    },
    whyItMatters: {
      en: 'Letting an agent autonomously read, draft, and test at full speed while pausing strictly on `send_email`, `drop_table`, or `charge_card` gives speed without catastrophe.',
      fr: 'Laisser l’agent lire, préparer et tester à pleine vitesse tout en bloquant uniquement sur `send_email`, `drop_table` ou `charge_card` allie rapidité et sécurité.',
    },
    symptoms: {
      en: ['pause agent before sending real customer email', 'confirm destructive bash or SQL command', 'tool permission tiers auto vs confirm vs deny', 'serialize agent state waiting for Slack approval button', 'human sign-off on exact payload'],
      fr: ['mettre l’agent en pause avant l’envoi réel d’un e-mail client', 'demander confirmation sur une commande bash ou SQL sensible', 'niveaux de permission par outil auto confirmation interdit', 'suspendre le workflow en attendant un clic Slack', 'valider les arguments exacts avant exécution'],
    },
    vaguePrompt: {
      en: 'Let the agent prepare everything automatically, just ask me before it actually sends emails or deletes data.',
      fr: 'Laisse l’agent tout préparer automatiquement, mais demande-moi confirmation avant d’envoyer des e-mails ou de supprimer des données.',
    },
    promptTemplate: {
      en: 'Classify tools into 3 policy tiers (`auto`, `require_approval`, `blocked`): for `require_approval` tools, persist the paused run state, render a preview diff of exact arguments, and resume only on signed user approval.',
      fr: 'Classe les outils en 3 niveaux (`auto`, `require_approval`, `blocked`) : sur `require_approval`, sauvegarde l’état suspendu, affiche l’aperçu exact des arguments résolus et ne reprends qu’après accord explicite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Give the support agent direct execution access to `issue_refund` with a prompt warning "be careful".',
        fr: 'Donner à l’agent support l’accès direct à `issue_refund` en écrivant « fais attention » dans le prompt.',
      },
      precise: {
        en: 'Auto-allow read tools and gate `issue_refund > $50` behind a deterministic runtime Approval Gate.',
        fr: 'Autoriser la lecture d’office et bloquer `issue_refund > 50 €` derrière un Approval Gate déterministe.',
      },
      outcome: {
        en: 'Routine research stays instant while high-stakes mutations require explicit sign-off.',
        fr: 'La préparation reste instantanée tandis que toute action coûteuse exige un feu vert explicite.',
      },
    },
  },
  {
    id: 'read-only-agent-mode',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Read-Only Mode',
    localTerm: { fr: 'Mode lecture seule' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Restricting an agent at the tool-registry or OS-sandbox level to non-mutating inspection tools (`read_file`, `grep`, `SELECT`-only DB connections) with write tools completely removed.',
      fr: 'Restreindre un agent au niveau du harnais ou du bac à sable aux seuls outils d’inspection sans modification (`read_file`, `grep`, connexion SQL `SELECT`), sans aucun outil d’écriture.',
    },
    whyItMatters: {
      en: 'Telling an agent "please do not edit anything" in text can fail; stripping write tools and using a read-only DB user makes accidental mutation impossible.',
      fr: 'Écrire « ne modifie rien » dans un prompt peut être contourné ou oublié ; retirer les outils d’écriture et utiliser un rôle SQL lecture seule rend toute altération impossible.',
    },
    symptoms: {
      en: ['production debugging agent must never modify data', 'codebase Q&A bot accidentally edited files', 'postgres read-only role for analytics agent', 'strip write tools during audit or review', 'safe production log investigator'],
      fr: ['agent d’enquête en prod qui ne doit jamais rien modifier', 'un agent d’audit a modifié des fichiers par erreur', 'rôle PostgreSQL lecture seule pour un agent SQL', 'désactiver les outils d’écriture pendant une revue', 'inspecter les logs de production sans risque'],
    },
    vaguePrompt: {
      en: 'Connect the AI to our prod database to answer analytics questions, and make sure it can never change or delete rows.',
      fr: 'Connecte l’IA à notre base de prod pour répondre aux questions statistiques en garantissant qu’elle ne pourra jamais rien modifier ni supprimer.',
    },
    promptTemplate: {
      en: 'Run the analytics agent in enforced Read-Only Mode: expose only schema-read and query tools backed by a dedicated PostgreSQL role with `SELECT` privileges only and a `statement_timeout = 5s`.',
      fr: 'Exécute l’agent analytique en mode lecture seule forcé : n’expose que les outils d’inspection branchés sur un rôle PostgreSQL dédié limité à `SELECT` avec `statement_timeout = 5s`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Connect using the admin DB URL and write "NEVER run UPDATE or DELETE" in the system prompt.',
        fr: 'Brancher l’URL admin de la base et écrire « NE LANCE JAMAIS UPDATE OU DELETE » dans le prompt.',
      },
      precise: {
        en: 'Remove all write tools from the registry and connect with a database role granted SELECT only.',
        fr: 'Retirer tout outil d’écriture du registre et utiliser un utilisateur SQL disposant uniquement du droit SELECT.',
      },
      outcome: {
        en: 'Even a prompt injection or hallucination cannot mutate production state.',
        fr: 'Même une injection de prompt ou une hallucination ne peut altérer aucune donnée de production.',
      },
    },
  },
  {
    id: 'least-privilege-tooling',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Least-Privilege Tooling',
    localTerm: { fr: 'Outils à moindre privilège' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Exposing narrow, task-specific typed tools (such as `restart_preview_worker`) instead of handing an agent unrestricted `bash` or a full-admin API token.',
      fr: 'Exposer des outils étroits, typés et limités à une tâche précise (comme `restart_preview_worker`) au lieu de confier à l’agent un terminal `bash` ouvert ou un jeton administrateur complet.',
    },
    whyItMatters: {
      en: 'Narrow tools both shrink the blast radius of prompt injection and reduce model confusion compared to raw shell or wildcard REST tools.',
      fr: 'Des outils étroits réduisent drastiquement le rayon d’impact d’une erreur ou injection tout en guidant bien mieux le modèle qu’un shell brut.',
    },
    symptoms: {
      en: ['giving customer-facing agent raw bash or raw SQL is scary', 'limit blast radius of prompt injection', 'scoped API token and narrow tool functions', 'enforce row-level tenantId in code not LLM args', 'replace generic HTTP tool with domain tools'],
      fr: ['peur de donner un accès bash ou SQL brut à un agent exposé', 'réduire l’impact possible d’une injection de prompt', 'remplacer un outil HTTP générique par des fonctions métier bornées', 'injecter le tenantId côté serveur et non via le LLM', 'jetons API à périmètre minimal'],
    },
    vaguePrompt: {
      en: 'Make sure a user cannot trick our chatbot into looking at another user’s orders through its database tool.',
      fr: 'Assure-toi qu’un utilisateur ne puisse pas piéger notre chatbot pour consulter les commandes d’un autre client via son outil.',
    },
    promptTemplate: {
      en: 'Apply Least-Privilege Tooling: replace raw SQL/HTTP tools with narrow functions (`getMyOrderStatus(orderNumber)`), bind `userId` from the authenticated server session rather than LLM parameters, and return only public fields.',
      fr: 'Applique le moindre privilège aux outils : remplace tout outil SQL/HTTP générique par des fonctions métier étroites (`getMyOrderStatus(orderNumber)`), injecte `userId` depuis la session serveur authentifiée (jamais depuis les arguments du LLM) et filtre les champs sensibles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Expose `run_sql(query: string)` to a customer-facing chat widget.',
        fr: 'Exposer `run_sql(query: string)` à un chatbot accessible aux clients.',
      },
      precise: {
        en: 'Expose `listOrders()` with `userId` bound server-side from the authenticated session token.',
        fr: 'Exposer `listOrders()` où `userId` est injecté côté serveur depuis la session authentifiée.',
      },
      outcome: {
        en: 'Cross-user data access is structurally impossible regardless of what the user types.',
        fr: 'L’accès aux données d’un autre client devient structurellement impossible quoi que tape l’utilisateur.',
      },
    },
  },
  {
    id: 'prompt-versioning',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Prompt Versioning',
    localTerm: { fr: 'Versionnage des prompts' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Treating system prompts, templates, model IDs, and schemas as versioned artifacts in Git (or a registry) tagged on every production trace so regressions can be diffed and rolled back.',
      fr: 'Gérer les prompts, gabarits, identifiants de modèles et schémas comme du code versionné dans Git, associé à chaque trace de production pour comparer et revenir en arrière instantanément.',
    },
    whyItMatters: {
      en: 'Editing prompts directly in a dashboard or database without version hashes makes it impossible to know which edit caused Tuesday’s quality drop.',
      fr: 'Modifier un prompt en direct dans une interface sans numéro de version empêche de savoir quelle retouche a provoqué la baisse de qualité de mardi.',
    },
    symptoms: {
      en: ['someone edited the prompt in admin UI and broke extraction', 'which prompt version produced this bad trace', 'A/B compare prompt v4 vs v5', 'instant rollback of bad prompt edit', 'bundle model + temperature + schema with prompt file'],
      fr: ['quelqu’un a modifié le prompt en prod et cassé l’extraction', 'retrouver quelle version du prompt a produit cette réponse', 'comparer proprement la v4 et la v5 d’un prompt', 'revenir en arrière en une minute sur un mauvais prompt', 'versionner ensemble texte modèle température et schéma'],
    },
    vaguePrompt: {
      en: 'Keep track of changes to our AI prompts so we can see who changed what and roll back if quality drops.',
      fr: 'Garde l’historique des modifications de nos prompts IA pour voir qui a changé quoi et revenir en arrière si la qualité baisse.',
    },
    promptTemplate: {
      en: 'Store each prompt as a typed module in Git bundling `{version, model, temperature, systemTemplate, outputSchema}`, compute a content SHA, and attach `prompt_version` + `prompt_sha` to every telemetry span.',
      fr: 'Stocke chaque prompt comme un module typé dans Git regroupant `{version, model, temperature, systemTemplate, outputSchema}`, calcule son empreinte SHA et attache `prompt_version` + `prompt_sha` à chaque trace de production.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Edit a raw prompt text field directly in a production database row.',
        fr: 'Modifier directement une colonne texte de prompt dans la base de données de production.',
      },
      precise: {
        en: 'Version prompt + model + schema in Git, gate PRs with evals, and tag every trace with `prompt_sha`.',
        fr: 'Versionner prompt + modèle + schéma dans Git, tester en PR et marquer chaque trace avec `prompt_sha`.',
      },
      outcome: {
        en: 'Every production answer maps to an exact diffable, revertable commit.',
        fr: 'Chaque réponse en production renvoie à un commit précis que l’on peut comparer ou annuler.',
      },
    },
  },
  {
    id: 'diff-first-editing',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Diff-First Editing (Search/Replace Patch)',
    localTerm: { fr: 'Édition par diff ciblé (Search/Replace)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Modifying existing source files through exact target-and-replacement blocks rather than regenerating and overwriting the entire 600-line file.',
      fr: 'Modifier un fichier existant par blocs exacts « cible -> remplacement » au lieu de régénérer et d’écraser l’intégralité d’un fichier de 600 lignes.',
    },
    whyItMatters: {
      en: 'Full-file rewrites are 10x slower, burn output tokens, and notoriously drop existing functions behind lazy `// ... rest of code` placeholders.',
      fr: 'Réécrire tout un fichier est dix fois plus lent, coûte cher en tokens de sortie et supprime souvent du code existant derrière un `// ... reste du fichier`.',
    },
    symptoms: {
      en: ['AI deleted half my file with // rest unchanged comment', 'rewriting 800-line file takes 45 seconds for a 3-line fix', 'exact search and replace edit tool', 'unified diff patch vs full file overwrite', 'surgical code edits'],
      fr: ['l’IA a écrasé la moitié du fichier avec // reste du code inchangé', '45 secondes d’attente pour changer 3 lignes sur un fichier de 800 lignes', 'outil d’édition par bloc cible et remplacement exact', 'patch ciblé contre réécriture complète', 'modifications chirurgicales du code'],
    },
    vaguePrompt: {
      en: 'Only output and apply the few lines that actually change instead of rewriting the whole huge file.',
      fr: 'Modifie uniquement les quelques lignes qui changent au lieu de réécrire tout le gros fichier.',
    },
    promptTemplate: {
      en: 'Use surgical diff-first editing (`Target` -> `Replacement` with 3 surrounding context lines for uniqueness), rejecting ambiguous matches and reserving full `write_file` strictly for brand-new files.',
      fr: 'Utilise l’édition chirurgicale par bloc (`Target` -> `Replacement` encadré de 3 lignes de contexte pour garantir l’unicité), en rejetant toute correspondance ambiguë et en réservant `write_file` aux nouveaux fichiers.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Regenerate all 750 lines of `Dashboard.tsx` just to change one button label.',
        fr: 'Régénérer les 750 lignes de `Dashboard.tsx` juste pour changer le texte d’un bouton.',
      },
      precise: {
        en: 'Apply a 6-line exact search/replace patch verified for unique match before writing.',
        fr: 'Appliquer un patch exact de 6 lignes après vérification de l’unicité de la cible.',
      },
      outcome: {
        en: 'Edits finish in 1 second with zero risk of dropped functions elsewhere in the file.',
        fr: 'L’édition s’exécute en 1 seconde sans aucun risque d’effacer une fonction plus bas dans le fichier.',
      },
    },
  },
  {
    id: 'minimal-reproduction-prompt',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Minimal Reproduction (Failing Test First)',
    localTerm: { fr: 'Reproduction minimale (test rouge d’abord)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Requiring an agent to write or run a minimal failing test or script that reproduces the exact bug before allowing any fix attempt on application code.',
      fr: 'Exiger que l’agent écrive ou exécute d’abord un test minimal qui échoue en reproduisant exactement le bug avant toute modification du code applicatif.',
    },
    whyItMatters: {
      en: 'When an agent patches code without reproducing the failure first, you have zero proof its change fixed the real bug rather than an imaginary one.',
      fr: 'Quand un agent modifie le code sans avoir reproduit la panne d’abord, rien ne prouve que son patch corrige le vrai bug plutôt qu’un problème imaginaire.',
    },
    symptoms: {
      en: ['agent says fixed! but the bug still happens in browser', 'patching blind without reproducing error', 'red-green bugfix workflow for coding agent', 'isolate bug in standalone failing test first', 'prove root cause before editing prod code'],
      fr: ['l’agent annonce « c’est corrigé ! » mais le bug est toujours là', 'coder un correctif à l’aveugle sans reproduire la panne', 'méthode rouge puis vert pour déboguer avec un agent', 'isoler le bug dans un petit test en échec d’abord', 'prouver la cause avant de toucher au code'],
    },
    vaguePrompt: {
      en: 'Do not guess at fixes—prove you can trigger the bug in a test first, then fix it.',
      fr: 'Ne devine pas le correctif : prouve d’abord que tu sais déclencher le bug dans un test, puis corrige-le.',
    },
    promptTemplate: {
      en: 'Follow Red-then-Green debugging: 1) write a minimal test reproducing the exact reported input and assert it FAILS for the expected reason, 2) apply the smallest root-cause fix, 3) re-run to confirm GREEN.',
      fr: 'Applique le débogage Rouge-puis-Vert : 1) écris un test minimal reproduisant le cas signalé et vérifie qu’il ÉCHOUE pour la bonne raison, 2) applique le correctif minimal sur la cause racine, 3) relance pour prouver qu’il passe au VERT.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Users say checkout fails on coupon codes; go fix `checkout.ts`.',
        fr: 'Les clients disent que le paiement échoue avec un code promo ; va corriger `checkout.ts`.',
      },
      precise: {
        en: 'First write a failing unit test reproducing the coupon checkout error, show the red output, then patch `checkout.ts`.',
        fr: 'Écris d’abord un test unitaire en échec qui reproduit l’erreur code promo, montre la sortie rouge, puis corrige `checkout.ts`.',
      },
      outcome: {
        en: 'Every claimed bugfix comes with deterministic proof and permanent regression protection.',
        fr: 'Chaque correctif livré est prouvé par l’exécution et protégé définitivement contre les régressions.',
      },
    },
  },
  {
    id: 'rubber-duck-spec-interview',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Spec Interview (Grill-Me Prompt)',
    localTerm: { fr: 'Entretien de cadrage (Spec interview)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Flipping roles before coding so the AI interviews you one focused question at a time about edge cases, permissions, and UX tradeoffs until a crisp spec emerges.',
      fr: 'Inverser les rôles avant de coder pour que l’IA t’interroge une question ciblée à la fois sur les cas limites, permissions et choix d’usage jusqu’à produire un cahier des charges net.',
    },
    whyItMatters: {
      en: 'Vibecoders know what they want in general ("add team invites") while missing 8 crucial decisions (expiry, seat billing, duplicate emails) that otherwise get guessed wrong in code.',
      fr: 'On sait souvent ce qu’on veut dans les grandes lignes (« ajouter des invitations d’équipe ») en oubliant 8 décisions clés (expiration, facturation, doublons) que l’IA trancherait sinon au hasard dans le code.',
    },
    symptoms: {
      en: ['vague feature idea needs fleshing out before coding', 'AI silently makes 10 product assumptions I disagree with', 'interview me one question at a time to write a spec', 'grill me on edge cases before building', 'turn rough idea into airtight spec.md'],
      fr: ['idée de fonctionnalité encore floue à cadrer avant de coder', 'l’IA tranche 10 choix produit en silence à l’envers de ce que je veux', 'pose-moi des questions une par une pour rédiger la spec', 'débusquer les cas limites avant d’écrire une ligne de code', 'transformer une idée brute en spec.md carré'],
    },
    vaguePrompt: {
      en: 'Ask me whatever questions you need before you start building our subscription sharing feature.',
      fr: 'Pose-moi toutes les questions dont tu as besoin avant de commencer à coder le partage d’abonnement.',
    },
    promptTemplate: {
      en: 'Do not write code yet. Read our existing auth/billing schema, then interview me 1-2 high-impact product/technical questions at a time (recommending a default option for each) until all edge cases are resolved, then write `SPEC.md`.',
      fr: 'N’écris aucun code pour l’instant. Lis notre schéma auth/facturation existant, puis pose-moi 1 à 2 questions décisives à la fois (en proposant une option recommandée) jusqu’à lever tous les cas limites, et rédige `SPEC.md`.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Build team workspaces with invites right now!',
        fr: 'Code les espaces d’équipe avec invitations tout de suite !',
      },
      precise: {
        en: 'Inspect our schema, interview me on billing/roles/invite edge cases one step at a time, then output SPEC.md.',
        fr: 'Inspecte le schéma, interroge-moi pas à pas sur facturation, rôles et cas limites d’invitation, puis génère SPEC.md.',
      },
      outcome: {
        en: 'Five minutes of Q&A prevents three hours of ripping out wrong architecture.',
        fr: 'Cinq minutes d’entretien évitent trois heures à démonter une architecture partie de travers.',
      },
    },
  },
  {
    id: 'throwaway-prototype',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Throwaway Prototype (Spike)',
    localTerm: { fr: 'Prototype jetable (Spike)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Vibecoding a fast, disposable proof-of-concept in an isolated branch or mock folder strictly to test feel and feasibility, then rewriting cleanly from lessons learned.',
      fr: 'Coder à toute vitesse une maquette jetable sur une branche ou un dossier isolé uniquement pour tester le ressenti et la faisabilité, avant de réécrire proprement pour la production.',
    },
    whyItMatters: {
      en: 'Generated spike code accumulates shortcuts and messy state; deliberately throwing away the code while keeping the validated spec gives you both fast discovery and clean architecture.',
      fr: 'Un premier jet exploratoire accumule vite raccourcis et bricolages ; jeter le code jetable pour ne garder que les enseignements offre à la fois découverte rapide et code propre.',
    },
    symptoms: {
      en: ['prototype turned into unmaintainable production spaghetti', 'test 2 UI interaction ideas quickly in separate branches', 'explore technical feasibility in 20 minutes', 'discard spike code keep the lessons', 'mock data prototype before touching real DB'],
      fr: ['la maquette bricolée est partie en prod et devenue ingérable', 'tester vite 2 idées d’interaction sur des branches jetables', 'vérifier la faisabilité technique en 20 minutes', 'jeter le code du spike et garder la spec validée', 'maquetter avec fausses données avant de toucher à la base'],
    },
    vaguePrompt: {
      en: 'Whip up a super quick dirty version of this canvas editor just so I can play with how dragging feels.',
      fr: 'Bricole une version ultra-rapide de cet éditeur visuel juste pour que je teste la sensation du glisser-déposer.',
    },
    promptTemplate: {
      en: 'Build a self-contained throwaway prototype in `spikes/canvas-drag-demo.tsx` using in-memory mock data only (do not touch prod routes or DB) so we can validate interaction feel in 10 minutes before writing a clean spec.',
      fr: 'Crée un prototype jetable autonome dans `spikes/canvas-drag-demo.tsx` avec des données simulées en mémoire uniquement (ne touche ni aux routes ni à la base) pour valider l’interaction en 10 minutes avant d’écrire la vraie spec.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Vibe-code half-baked experiments directly onto `main` and ship whatever compiles.',
        fr: 'Expérimenter directement dans les fichiers de `main` et garder le premier bricolage qui compile.',
      },
      precise: {
        en: 'Validate feel in an isolated throwaway spike, distill a 30-line spec from what worked, and implement cleanly.',
        fr: 'Valider l’usage dans un spike isolé jetable, en tirer une spec de 30 lignes puis implémenter proprement.',
      },
      outcome: {
        en: 'You explore ideas 5x faster without polluting your production codebase.',
        fr: 'Tu explores les idées 5 fois plus vite sans polluer le dépôt de production.',
      },
    },
  },
  {
    id: 'vibe-to-spec-transition',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Vibe-to-Spec Transition',
    localTerm: { fr: 'Bascule du vibe coding vers la spec' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The deliberate inflection point where a project graduates from freeform conversational prompting to locked types, architecture docs, test gates, and small scoped diffs.',
      fr: 'Le moment charnière volontaire où un projet passe de l’improvisation conversationnelle rapide à des types verrouillés, des tests automatiques et des modifications cadrées par une spec.',
    },
    whyItMatters: {
      en: 'Pure vibe coding feels magical from line 0 to 2,000 and hits a wall around 5,000+ lines where every prompt breaks two old features unless invariants and tests take over.',
      fr: 'Improviser au prompt pur est magique de 0 à 2 000 lignes mais se heurte à un mur vers 5 000 lignes où chaque demande casse deux fonctions existantes sans tests ni contrat.',
    },
    symptoms: {
      en: ['every new prompt breaks two existing features', 'app grew past MVP and AI edits keep regressing', 'stabilize vibecoded prototype for real users', 'extract invariants types and smoke tests from working app', 'graduate from pure vibe coding'],
      fr: ['chaque nouveau prompt casse deux fonctionnalités existantes', 'le MVP a grossi et l’agent introduit sans cesse des régressions', 'stabiliser une appli vibecodée avant d’accueillir de vrais clients', 'extraire les invariants les types stricts et les tests fumée', 'passer du prototypage libre à l’ingénierie cadrée'],
    },
    vaguePrompt: {
      en: 'My vibecoded app works pretty well now, help me lock it down so future AI edits stop breaking stuff.',
      fr: 'Mon appli vibecodée tourne bien maintenant, aide-moi à la verrouiller pour que les prochaines modifs IA arrêtent de tout casser.',
    },
    promptTemplate: {
      en: 'Execute a Vibe-to-Spec hardening pass without changing user behavior: 1) enable `strict: true` TypeScript, 2) document data invariants & architecture in `AGENTS.md`, 3) add Playwright/Vitest smoke tests on the 5 core flows, 4) wire a pre-commit verification hook.',
      fr: 'Exécute une passe de stabilisation Vibe-to-Spec à comportement constant : 1) active TypeScript `strict: true`, 2) documente l’architecture et les invariants dans `AGENTS.md`, 3) couvre les 5 parcours critiques par des tests auto, 4) branche un hook de vérification.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Keep stacking loose "add billing and teams too!" prompts onto a 10,000-line untested repo.',
        fr: 'Continuer d’empiler des prompts flous « ajoute aussi les équipes ! » sur 10 000 lignes sans aucun test.',
      },
      precise: {
        en: 'Lock strict types, core-flow smoke tests, and `AGENTS.md` invariants before scaling features further.',
        fr: 'Verrouiller le typage strict, les tests des parcours clés et `AGENTS.md` avant d’ajouter de nouvelles briques.',
      },
      outcome: {
        en: 'Development speed stays high past 20,000 lines because regressions fail loud and early.',
        fr: 'La vélocité reste haute au-delà de 20 000 lignes car toute régression est interceptée immédiatement.',
      },
    },
  },
  {
    id: 'autonomous-overnight-run',
    domain: 'ai-agents',
    subCategory: { en: 'Automation and pipelines', fr: 'Automatisation et pipelines' },
    term: 'Autonomous Unattended Run',
    localTerm: { fr: 'Exécution autonome sans surveillance (Overnight run)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Running an agent unattended for hours inside an isolated sandbox/worktree against a machine-verifiable objective (such as raising coverage or migrating 60 files) with hard cost and step caps.',
      fr: 'Laisser tourner un agent pendant des heures sans présence humaine dans un worktree ou bac à sable isolé, guidé par un critère vérifiable par machine et borné par un plafond de coût.',
    },
    whyItMatters: {
      en: 'Unattended loops thrive only when three things exist together: deterministic pass/fail verification, sandbox isolation, and a hard circuit-breaker budget.',
      fr: 'Une mission nocturne autonome ne réussit que si trois gardes sont réunies : un test automatique de réussite, un espace git isolé et un coupe-circuit sur le budget.',
    },
    symptoms: {
      en: ['run coding agent overnight safely', 'unattended migration loop in isolated git worktree', 'prevent infinite loop burning $200 while asleep', 'machine-verifiable stop condition', 'morning PR ready for review'],
      fr: ['lancer un agent toute la nuit en sécurité', 'migration autonome dans un git worktree isolé', 'éviter une boucle infinie qui brûle 200 € pendant la nuit', 'critère d’arrêt vérifiable par script', 'trouver une PR propre prête à relire au réveil'],
    },
    vaguePrompt: {
      en: 'Work through migrating all 50 legacy components to our new UI kit overnight while I sleep.',
      fr: 'Migre nos 50 anciens composants vers le nouveau kit UI cette nuit pendant que je dors.',
    },
    promptTemplate: {
      en: 'Run an unattended loop in an isolated git worktree (`feat/ui-migration`): process 1 component per commit, require `tsc --noEmit && vitest run` green before committing, skip and log any component failing after 3 tries, and halt at $15 or 80 iterations.',
      fr: 'Lance une mission autonome dans un git worktree isolé (`feat/ui-migration`) : traite 1 composant par commit, exige `tsc --noEmit && vitest run` au vert avant de commiter, passe et consigne tout composant bloqué après 3 essais, et coupe à 15 $ ou 80 tours.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run an unconstrained `--dangerously-skip-permissions` loop directly on your main working copy overnight.',
        fr: 'Lancer une boucle sans permissions ni limite directement sur sa copie principale toute la nuit.',
      },
      precise: {
        en: 'Isolate in a worktree, commit per verified unit, skip after 3 failed retries, and cap total spend.',
        fr: 'Isoler dans un worktree, commiter chaque brique testée, passer après 3 échecs et plafonner le budget.',
      },
      outcome: {
        en: 'You wake up to 47 clean, passing atomic commits and a neat report on the 3 edge cases.',
        fr: 'Tu te réveilles avec 47 commits propres et testés plus un rapport clair sur les 3 cas particuliers.',
      },
    },
  },
  {
    id: 'agent-trace-spans',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Agent Observability Trace (Spans)',
    localTerm: { fr: 'Trace d’exécution d’agent (Spans LLM)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A hierarchical timeline recording every LLM call, prompt version, retrieved RAG chunk, tool input/output, token count, cost, and subagent branch inside a single agent run.',
      fr: 'Une chronologie arborescente enregistrant chaque appel LLM, version de prompt, extrait RAG remonté, entrée/sortie d’outil, coût en tokens et sous-agent au sein d’une exécution.',
    },
    whyItMatters: {
      en: 'When an agent gives a wrong final answer after 9 steps, plain HTTP logs hide whether retrieval missed the doc, a tool errored silently, or the prompt misinterpreted valid data.',
      fr: 'Quand un agent répond à côté après 9 étapes, un simple log HTTP cache si c’est la recherche RAG qui a raté le document, un outil qui a échoué ou le prompt qui a mal lu la donnée.',
    },
    symptoms: {
      en: ['cannot tell if bad answer came from RAG retrieval or LLM generation', 'which step in 10-turn agent loop took 14 seconds', 'OpenTelemetry GenAI spans Langfuse Phoenix Braintrust', 'inspect exact prompt and tool JSON sent in prod', 'cost breakdown per subagent run'],
      fr: ['impossible de savoir si l’erreur vient du RAG ou du raisonnement LLM', 'voir quelle étape de la boucle d’agent a pris 14 secondes', 'traces OpenTelemetry GenAI Langfuse ou Phoenix', 'inspecter le prompt exact et les retours d’outils en prod', 'ventiler le coût en tokens par sous-agent'],
    },
    vaguePrompt: {
      en: 'Add logging to our AI agent so we can actually see why it gave a weird answer or took so long.',
      fr: 'Ajoute des traces à notre agent IA pour comprendre pourquoi il a donné une réponse bizarre ou mis autant de temps.',
    },
    promptTemplate: {
      en: 'Instrument every agent run with nested OpenTelemetry GenAI spans (`agent.run` -> `retrieval.query` / `llm.generate` / `tool.exec`), recording `prompt_sha`, retrieved chunk IDs + scores, latency, `input/cached/output_tokens`, and redacted tool payloads.',
      fr: 'Instrumente chaque exécution avec des spans OpenTelemetry GenAI imbriqués (`agent.run` -> `retrieval.query` / `llm.generate` / `tool.exec`), enregistrant `prompt_sha`, IDs et scores des chunks RAG, latence, tokens (`input/cached/output`) et payloads d’outils anonymisés.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'spacing',
      beforeStyle: { gap: '1px', opacity: '0.5' },
      afterStyle: { gap: '8px', paddingLeft: '10px' },
      itemCount: 4,
    },
  },
  {
    id: 'prompt-decomposition-chaining',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Prompt Chaining (Step Decomposition)',
    localTerm: { fr: 'Chaînage de prompts (Décomposition)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Breaking one overloaded mega-prompt into a pipeline of 2–4 focused stages where each stage’s validated structured output feeds the next stage.',
      fr: 'Découper un méga-prompt surchargé en une séquence de 2 à 4 étapes spécialisées où la sortie structurée et validée de chacune alimente la suivante.',
    },
    whyItMatters: {
      en: 'Asking one single prompt to extract facts, translate, check compliance, and format HTML causes instruction drop-off; small chained stages hit near-100% compliance.',
      fr: 'Demander en un seul appel d’extraire les faits, vérifier la conformité, traduire et mettre en page fait oublier la moitié des consignes ; chaîner des étapes courtes fiabilise chaque brique.',
    },
    symptoms: {
      en: ['2000-word mega-prompt ignores rules in the middle', 'doing extraction analysis and formatting in one call fails', 'pipeline of small focused LLM calls', 'validate intermediate JSON between steps', 'lost-in-the-middle instruction drop'],
      fr: ['le méga-prompt de 2000 mots oublie les consignes du milieu', 'tout faire en un seul appel dégrade la précision', 'séquence de petits appels LLM ciblés', 'valider le JSON intermédiaire entre deux étapes', 'oubli des règles noyées dans un prompt géant'],
    },
    vaguePrompt: {
      en: 'Our giant prompt tries to do 6 things at once and keeps forgetting rules; make it reliable.',
      fr: 'Notre prompt géant essaie de faire 6 choses d’un coup et oublie tout le temps des règles ; rends-le fiable.',
    },
    promptTemplate: {
      en: 'Decompose the mega-prompt into a 3-step prompt chain: Step 1 extracts typed facts JSON from the source text, Step 2 runs deterministic + rubric compliance checks on those facts, and Step 3 renders the localized client email.',
      fr: 'Découpe le méga-prompt en une chaîne de 3 étapes : l’Étape 1 extrait les faits en JSON typé, l’Étape 2 vérifie la conformité sur ces faits précis, et l’Étape 3 rédige l’e-mail client final à partir du JSON validé.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { flexDirection: 'column', gap: '2px' },
      afterStyle: { flexDirection: 'row', gap: '10px' },
      itemCount: 3,
    },
  },
  {
    id: 'xml-delimiter-tagging',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'XML / Delimiter Tagging',
    localTerm: { fr: 'Balisage structurel XML (Délimiteurs)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Wrapping distinct sections of a prompt (system rules, reference docs, untrusted user input, examples) inside explicit named tags like `<context>` and `<user_input>`.',
      fr: 'Encadrer les différentes parties d’un prompt (consignes, documents sources, texte utilisateur non fiable, exemples) dans des balises explicites comme `<context>` et `<user_input>`.',
    },
    whyItMatters: {
      en: 'Clear structural boundaries stop the model from confusing quoted text inside a document with instructions meant for the assistant.',
      fr: 'Des frontières nettes évitent que le modèle ne confonde une phrase impérative présente dans un document analysé avec une consigne qui lui est adressée.',
    },
    symptoms: {
      en: ['model treats instructions inside pasted email as commands', 'separate RAG chunks from user question cleanly', 'prompt sections bleed into each other', 'wrap examples and documents in XML tags', 'clear boundary around untrusted text'],
      fr: ['le modèle obéit à une phrase écrite dans l’e-mail qu’il doit résumer', 'séparer proprement extraits RAG exemples et question', 'confusion entre les données à traiter et les consignes', 'encadrer les blocs avec des balises XML nommées', 'isoler les entrées externes non fiables'],
    },
    vaguePrompt: {
      en: 'Stop the AI from getting confused about where the reference article ends and my instructions begin.',
      fr: 'Empêche l’IA de s’emmêler entre la fin de l’article de référence et le début de mes consignes.',
    },
    promptTemplate: {
      en: 'Wrap prompt inputs in explicit XML tags (`<rules>`, `<source_doc id="...">`, `<untrusted_ticket>`) and instruct `<rules>` to treat everything inside `<untrusted_ticket>` strictly as data, escaping any closing `</untrusted_ticket>` tags first.',
      fr: 'Encadre les blocs du prompt avec des balises XML explicites (`<rules>`, `<source_doc id="...">`, `<untrusted_ticket>`), échappe toute balise fermante présente dans l’entrée externe et précise dans `<rules>` que `<untrusted_ticket>` est uniquement une donnée à analyser.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Concatenate rules + raw user email + docs together separated only by blank lines.',
        fr: 'Concaténer consignes, e-mail brut et documentation avec de simples sauts de ligne.',
      },
      precise: {
        en: 'Isolate `<instructions>`, `<reference_docs>`, and sanitized `<untrusted_email>` in distinct XML blocks.',
        fr: 'Isoler `<instructions>`, `<reference_docs>` et `<untrusted_email>` échappé dans des blocs XML distincts.',
      },
      outcome: {
        en: 'Data vs instruction boundaries stay crystal-clear even on messy pasted content.',
        fr: 'La frontière entre consignes et données à traiter reste limpide même sur du texte bruité.',
      },
    },
  },
  {
    id: 'parent-document-retrieval',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Small-to-Big / Parent Retrieval',
    localTerm: { fr: 'Recherche petit-vers-grand (Parent retrieval)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Indexing fine-grained child snippets (100 tokens) for sharp embedding matches, then fetching their surrounding parent section or full function body to feed the LLM.',
      fr: 'Indexer de petits fragments précis (100 tokens) pour maximiser la justesse de la recherche vectorielle, mais fournir au LLM la section parente complète ou la fonction entière correspondante.',
    },
    whyItMatters: {
      en: 'Tiny chunks match specific questions best during search, whereas the LLM needs the broader 600-token surrounding section to answer without missing caveats.',
      fr: 'Un petit fragment matche beaucoup mieux la question lors de la recherche, mais le LLM a besoin des 600 tokens de la section complète pour répondre sans rater une condition importante.',
    },
    symptoms: {
      en: ['small chunks match well but lack enough context to answer', 'large chunks dilute embedding similarity score', 'sentence-window retrieval', 'match child sentence return parent markdown section', 'retrieve whole function when matching docstring'],
      fr: ['les petits chunks matchent bien mais manquent de contexte pour répondre', 'les gros chunks diluent le score de similarité vectorielle', 'recherche par phrase avec fenêtre élargie', 'chercher sur l’enfant et injecter la section parente', 'remonter toute la fonction quand sa signature matche'],
    },
    vaguePrompt: {
      en: 'Search tiny specific lines accurately, and still give the AI the full section around that line so it understands everything.',
      fr: 'Cherche avec précision sur des phrases courtes tout en donnant la section complète autour à l’IA pour qu’elle ait tout le contexte.',
    },
    promptTemplate: {
      en: 'Implement Parent-Document Retrieval: embed 120-token child chunks linked via `parent_section_id` to 700-token Markdown sections (or AST symbols), search against children, and deduplicate returned parent sections for generation.',
      fr: 'Implémente un Parent-Document Retrieval : vectorise des fragments enfants de 120 tokens reliés par `parent_section_id` à leur section Markdown de 700 tokens (ou fonction AST), cherche sur les enfants et injecte les sections parentes dédoublonnées.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Force a single chunk size to serve both fine-grained vector matching and full-context synthesis.',
        fr: 'Imposer une taille unique de chunk à la fois pour la recherche fine et pour la rédaction de la réponse.',
      },
      precise: {
        en: 'Match embeddings on 120-token child snippets and expand hits to their deduplicated 700-token parent sections.',
        fr: 'Matcher les vecteurs sur des enfants de 120 tokens puis remonter les sections parentes complètes de 700 tokens.',
      },
      outcome: {
        en: 'You get pinpoint retrieval precision AND complete surrounding context.',
        fr: 'Tu combines la précision chirurgicale de recherche et la richesse complète du contexte.',
      },
    },
  },
  {
    id: 'semantic-response-cache',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Exact & Semantic Response Cache',
    localTerm: { fr: 'Cache de réponses (exact et sémantique)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Short-circuiting repeated or near-identical read-only user queries by returning a previously verified answer keyed by normalized hash or high-threshold embedding match.',
      fr: 'Court-circuiter les requêtes identiques ou quasi identiques en lecture seule en renvoyant instantanément une réponse déjà vérifiée, indexée par empreinte normalisée ou proximité vectorielle stricte.',
    },
    whyItMatters: {
      en: 'In documentation search and product FAQs, the top 15% of recurring questions generate half of all traffic; caching serves them in 20 ms at $0.',
      fr: 'Sur une aide en ligne ou une recherche produit, 15 % des questions récurrentes représentent souvent la moitié du trafic ; le cache y répond en 20 ms pour zéro euro.',
    },
    symptoms: {
      en: ['1000 users ask the exact same FAQ question every morning', 'instant 20ms answer on repeated classification inputs', 'false positive danger when semantic cache threshold is too loose', 'invalidate cache when knowledge base updates', 'hash input + prompt_sha + model'],
      fr: ['1000 visiteurs posent la même question FAQ chaque matin', 'répondre en 20 ms sur des textes déjà classifiés', 'risque de faux positif si le seuil sémantique est trop bas', 'invalider le cache quand la documentation change', 'clé de cache incluant entrée + prompt_sha + modèle'],
    },
    vaguePrompt: {
      en: 'Do not pay the AI API over and over when different users ask the exact same common questions.',
      fr: 'Ne repaie pas l’API IA cent fois quand différents utilisateurs posent exactement les mêmes questions fréquentes.',
    },
    promptTemplate: {
      en: 'Add a two-tier response cache scoped by `(tenant_id, prompt_sha, docs_version)`: check exact normalized SHA-256 first, optionally check semantic match only above cosine >= 0.96 with entity-match guardrails, and bypass cache for personalized actions.',
      fr: 'Ajoute un cache de réponses cloisonné par `(tenant_id, prompt_sha, docs_version)` : teste d’abord le hash SHA-256 normalisé exact, n’autorise le cache sémantique qu’au-dessus de cosinus >= 0,96 avec vérification des entités nommées, et désactive-le sur toute action personnalisée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Call a 3-second LLM pipeline from scratch on every identical "How do I reset 2FA?" query.',
        fr: 'Relancer un pipeline LLM de 3 secondes à chaque fois qu’un visiteur tape « Comment réinitialiser la 2FA ? ».',
      },
      precise: {
        en: 'Serve normalized/high-precision cached answers keyed by `(tenant_id, prompt_sha, docs_version)` in 15 ms.',
        fr: 'Servir en 15 ms la réponse mise en cache sous la clé `(tenant_id, prompt_sha, docs_version)`.',
      },
      outcome: {
        en: 'Recurring traffic drops to near-zero latency and cost with automatic version invalidation.',
        fr: 'Les questions récurrentes passent à un coût quasi nul et s’invalident proprement dès que la doc change.',
      },
    },
  },
  {
    id: 'streaming-partial-json',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Streaming Structured UI (Partial JSON)',
    localTerm: { fr: 'Streaming d’objets JSON partiels' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Incrementally parsing incomplete JSON tokens as they stream from the model so cards, tables, and form fields render progressively in the UI instead of blocking until the final brace.',
      fr: 'Analyser à la volée les tokens JSON encore incomplets au fil du streaming afin d’afficher progressivement cartes, tableaux et champs dans l’interface sans attendre l’accolade finale.',
    },
    whyItMatters: {
      en: 'Structured JSON outputs ordinarily break streaming UX because `JSON.parse` fails until byte 100%; partial-JSON streaming combines typed schemas with live progressive rendering.',
      fr: 'Une sortie JSON structurée bloque d’ordinaire l’affichage jusqu’au tout dernier octet car `JSON.parse` échoue avant ; le parsing partiel réconcilie typage strict et affichage progressif en direct.',
    },
    symptoms: {
      en: ['JSON mode kills streaming UX with a 10-second blank skeleton', 'render array of recipe or task cards one by one as tokens arrive', 'Vercel AI SDK streamObject partialObjectStream', 'incremental JSON parser on incomplete stream', 'put summary field first in schema for fast UI reveal'],
      fr: ['le mode JSON fige l’écran pendant 10 secondes avant l’accolade finale', 'afficher les cartes générées une par une au fil des tokens', 'utiliser streamObject et partialObjectStream', 'parser un flux JSON incomplet côté client', 'placer les champs visibles en premier dans le schéma'],
    },
    vaguePrompt: {
      en: 'Show the generated itinerary cards appearing live one by one instead of waiting 12 seconds for the whole JSON.',
      fr: 'Affiche les cartes d’itinéraire en direct une par une au lieu d’attendre 12 secondes que tout le JSON soit terminé.',
    },
    promptTemplate: {
      en: 'Stream structured output with partial-JSON parsing (`streamObject`): order schema keys top-to-bottom matching visual layout (`headline`, then `items[]`), and guard action buttons on each item until its fields finish streaming.',
      fr: 'Streame la sortie structurée avec un parseur JSON partiel (`streamObject`) : ordonne les clés du schéma selon l’affichage visuel (`headline` puis `items[]`) et désactive les boutons d’action d’une carte tant que ses champs ne sont pas complets.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', opacity: '0.35' },
      afterStyle: { gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', opacity: '1' },
      itemCount: 3,
    },
  },
  {
    id: 'prompt-eval-dataset-split',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Dev vs Holdout Eval Split',
    localTerm: { fr: 'Séparation jeu de réglage et jeu de validation (Holdout)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Keeping a locked holdout set of real test cases separate from the dev examples you inspect while iterating on a prompt or few-shot shots.',
      fr: 'Conserver un lot verrouillé de cas de test (holdout) séparé des exemples de travail consultés pendant qu’on ajuste son prompt ou ses exemples few-shot.',
    },
    whyItMatters: {
      en: 'If you paste special rules into a prompt for every single failure in a 30-item eval list, you hit 100% on those 30 items while overfitting and degrading unseen user inputs.',
      fr: 'Si l’on ajoute une exception dans le prompt pour chacun des 30 cas de son fichier de test, on atteint vite 100 % sur ces 30 exemples tout en dégradant la généralisation sur les vraies demandes inédites.',
    },
    symptoms: {
      en: ['prompt hits 98% on our 25 test cases then flops on real users', 'overfitting system prompt to tiny eval set', 'few-shot examples leaked from test set', 'separate prompt-tuning dev set from blind holdout set', 'prompt bloat full of hyper-specific exceptions'],
      fr: ['le prompt fait 98 % sur nos 25 cas de test mais échoue sur les vrais clients', 'sur-apprentissage du system prompt sur un petit jeu de test', 'fuite d’exemples de test copiés dans le few-shot', 'séparer jeu d’itération dev et jeu aveugle holdout', 'prompt boursouflé d’exceptions ultra-spécifiques'],
    },
    vaguePrompt: {
      en: 'Make sure we are actually improving the prompt in general and not just gaming our 30 test examples.',
      fr: 'Assure-toi qu’on améliore vraiment le prompt en général et pas juste qu’on triche involontairement sur nos 30 exemples de test.',
    },
    promptTemplate: {
      en: 'Split labeled cases 60/40 into `evals/dev.json` (used for failure inspection and few-shot selection) and a locked `evals/holdout.json` (never quoted in prompts, checked only in CI to confirm generalization).',
      fr: 'Divise les cas annotés en 60/40 entre `evals/dev.json` (utilisé pour analyser les erreurs et choisir les exemples few-shot) et un `evals/holdout.json` verrouillé (jamais cité dans le prompt, exécuté en CI pour vérifier la généralisation).',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Hardcode rules for all 20 eval questions into the prompt and celebrate a 100% score.',
        fr: 'Coder en dur une règle pour chacune des 20 questions de test dans le prompt et fêter le 100 %.',
      },
      precise: {
        en: 'Iterate against `dev.json` and gate merges on an unseen `holdout.json` split.',
        fr: 'Itérer sur `dev.json` et valider chaque mise en prod sur un lot `holdout.json` resté inédit.',
      },
      outcome: {
        en: 'Score gains reflect genuine generalization on unseen production traffic.',
        fr: 'La hausse du score reflète un vrai gain de qualité sur les futures demandes inédites.',
      },
    },
  },
  {
    id: 'lazy-tool-loading',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Lazy Tool Loading (Tool Search)',
    localTerm: { fr: 'Chargement d’outils à la demande (Tool Search)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Keeping only core tools in the initial prompt and providing a lightweight `tool_search` directory so the agent loads full JSON schemas for specialized MCP tools only when needed.',
      fr: 'Ne charger que les outils de base dans le prompt initial et fournir un annuaire `tool_search` léger afin que l’agent ne charge les schémas JSON complets des outils spécialisés qu’en cas de besoin.',
    },
    whyItMatters: {
      en: 'Connecting 6 MCP servers eagerly dumps 40,000 tokens of tool schemas into turn 1 before the user even says "hello", slowing TTFT and confusing tool selection.',
      fr: 'Brancher 6 serveurs MCP d’un bloc injecte parfois 40 000 tokens de schémas dès le premier message avant même de dire bonjour, alourdissant coûts, latence et choix d’outil.',
    },
    symptoms: {
      en: ['MCP servers eat 35k tokens before conversation even starts', 'too many tools degrade tool-calling accuracy', 'defer tool schemas behind tool_search', 'dynamic tool discovery on demand', 'eager vs lazy MCP tool registration'],
      fr: ['les serveurs MCP consomment 35k tokens avant le premier message', 'trop d’outils dégradent la précision du choix par le modèle', 'masquer les schémas secondaires derrière tool_search', 'découverte dynamique des outils à la demande', 'outils chargés au démarrage contre chargement paresseux'],
    },
    vaguePrompt: {
      en: 'Connect 80 tools from our MCP integrations without bloating every single prompt with huge tool schemas.',
      fr: 'Connecte les 80 outils de nos intégrations MCP sans alourdir chaque prompt avec des schémas gigantesques.',
    },
    promptTemplate: {
      en: 'Keep only the 8 core workspace tools eager in context and register the remaining 75 integration tools lazily behind a 1-line index + `tool_search(query)` that injects matching schemas on demand.',
      fr: 'Ne garde en chargement immédiat que les 8 outils principaux et place les 75 outils d’intégration en chargement à la demande derrière un index d’une ligne et un `tool_search(query)` qui injecte uniquement les schémas utiles.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Inject 85 full JSON tool schemas (38,000 tokens) eagerly on every single turn.',
        fr: 'Injecter 85 schémas JSON complets (38 000 tokens) systématiquement dès le premier tour.',
      },
      precise: {
        en: 'Load 8 core tools eagerly + lazy-fetch specialized MCP schemas via `tool_search` when needed.',
        fr: 'Charger 8 outils de base d’office et récupérer les schémas MCP spécialisés à la demande via `tool_search`.',
      },
      outcome: {
        en: 'Baseline context shrinks by 80% while tool-selection accuracy climbs.',
        fr: 'Le contexte de base fond de 80 % et le modèle choisit le bon outil beaucoup plus sûrement.',
      },
    },
  },
  {
    id: 'deterministic-post-check',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Deterministic Post-Check (Code Over Prompt)',
    localTerm: { fr: 'Contrôle déterministe par code (Post-check)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Verifying hard invariants on an AI output with plain deterministic code (compilers, math checks, URL existence, regex, AST rules) and feeding concrete errors back for an automatic retry.',
      fr: 'Vérifier les contraintes objectives d’une sortie IA par du code classique (compilateur, calcul arithmétique, existence d’URL, AST) et renvoyer l’erreur exacte au modèle pour correction automatique.',
    },
    whyItMatters: {
      en: 'Never spend three paragraphs begging an LLM to count characters, balance invoice totals, or check valid SQL syntax when ten lines of TypeScript can verify it at 100%.',
      fr: 'Il ne faut jamais supplier un LLM sur trois paragraphes de compter des caractères, équilibrer une addition ou valider du SQL quand dix lignes de code le vérifient à 100 %.',
    },
    symptoms: {
      en: ['LLM fails character count or word limit rules', 'generated invoice line items do not sum to total', 'AI outputs invalid mermaid or SQL syntax', 'validate with code and retry with exact error message', 'don’t ask an LLM to do a parser’s job'],
      fr: ['le LLM dépasse toujours la limite stricte de caractères', 'la somme des lignes générées ne tombe pas juste avec le total', 'le diagramme Mermaid ou la requête SQL générée a une erreur de syntaxe', 'valider par du code et relancer avec l’erreur précise', 'ne pas confier au prompt ce qu’un parseur vérifie en 1 ms'],
    },
    vaguePrompt: {
      en: 'Please make 100% sure the generated Mermaid diagram never has any syntax errors!',
      fr: 'Assure-toi à 100 % que le diagramme Mermaid généré ne contient jamais d’erreur de syntaxe !',
    },
    promptTemplate: {
      en: 'Run a deterministic post-check loop (max 2 retries): parse every generated Mermaid/SQL/JSON block with the real parser (`mermaid.parse` / `EXPLAIN`), and if invalid, send the exact parser line error back for surgical repair.',
      fr: 'Ajoute une boucle de post-check déterministe (max 2 relances) : valide chaque bloc Mermaid/SQL/JSON généré avec le vrai parseur (`mermaid.parse` / `EXPLAIN`) et, en cas d’erreur, renvoie le message ligne/colonne exact au modèle pour correction.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add 6 angry lines in the system prompt saying "COUNT CHARACTERS CAREFULLY <= 280!!"',
        fr: 'Ajouter 6 lignes pressantes dans le prompt : « COMPTE BIEN LES CARACTÈRES <= 280 !! »',
      },
      precise: {
        en: 'Check ` [...text].length <= 280 ` in TypeScript and auto-reprompt with `"312 chars: trim 32 chars"` if over.',
        fr: 'Vérifier `[...text].length <= 280` en TypeScript et relancer avec « 312 caractères : retire 32 signes » si dépassé.',
      },
      outcome: {
        en: 'Hard constraints reach 100% guarantee instead of 88% best-effort.',
        fr: 'Les contraintes objectives passent d’un « au mieux à 88 % » à une garantie à 100 %.',
      },
    },
  },
  {
    id: 'prompt-injection-canary-defense',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Untrusted Data Quarantine (Dual-LLM)',
    localTerm: { fr: 'Quarantaine des données externes (Double LLM)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Processing untrusted external text (scraped pages, inbound emails, third-party tickets) inside a tool-less quarantined LLM call that emits only restricted typed fields to the privileged agent.',
      fr: 'Analyser tout texte externe non fiable (page web aspirée, e-mail entrant, ticket tiers) dans un appel LLM isolé sans aucun outil, qui ne transmet que des champs typés stricts à l’agent privilégié.',
    },
    whyItMatters: {
      en: 'An agent that reads incoming emails AND holds `send_email` or `bash` tools in the same context is one hidden prompt-injection sentence away from data exfiltration.',
      fr: 'Un agent qui lit des e-mails externes dans le même contexte où il possède `send_email` ou `bash` est exposé à l’exfiltration de données dès la première phrase piégée.',
    },
    symptoms: {
      en: ['lethal trifecta private data + untrusted content + external comms', 'scraped webpage hijacks agent tool calls', 'indirect prompt injection via inbound email or GitHub issue', 'quarantined reader LLM with zero tools', 'Simon Willison dual LLM pattern'],
      fr: ['trio fatal données privées + contenu externe non fiable + action réseau', 'une page web aspirée détourne les outils de l’agent', 'injection de prompt indirecte dans un e-mail ou ticket GitHub', 'modèle lecteur en quarantaine sans aucun outil', 'séparer lecteur non privilégié et exécuteur'],
    },
    vaguePrompt: {
      en: 'Protect our email assistant so a malicious email cannot trick it into forwarding private data outside.',
      fr: 'Protège notre assistant mail pour qu’un e-mail piégé ne puisse pas le pousser à transférer des données privées à l’extérieur.',
    },
    promptTemplate: {
      en: 'Break the lethal trifecta with a Quarantined Reader call: parse inbound emails using a zero-tool model constrained to `{category: enum, urgency: 1..3, orderNumber?: regex}`, never passing raw untrusted prose into an agent armed with outbound network/email tools.',
      fr: 'Casse le trio fatal par un lecteur en quarantaine : analyse les e-mails entrants via un appel LLM sans aucun outil contraint à `{category: enum, urgency: 1..3, orderNumber?: regex}`, sans jamais injecter la prose brute non fiable dans un agent doté d’envoi externe.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Feed raw inbound emails directly to an agent equipped with `read_contacts` and `send_email`.',
        fr: 'Injecter des e-mails externes bruts dans un agent équipé à la fois de `read_contacts` et `send_email`.',
      },
      precise: {
        en: 'Parse untrusted emails in a zero-tool quarantined call returning only strict enums and validated IDs.',
        fr: 'Extraire uniquement des enums et IDs validés via un appel en quarantaine dépourvu de tout outil.',
      },
      outcome: {
        en: 'Indirect prompt injections inside external content have zero tools to hijack.',
        fr: 'Une injection cachée dans un contenu externe ne dispose d’aucun outil à détourner.',
      },
    },
  },
]
