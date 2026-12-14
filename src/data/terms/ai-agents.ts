import type { TermEntry } from '../../types/dictionary.ts'

export const aiAgentsTerms: TermEntry[] = [
  {
    id: 'agent-skill',
    domain: 'ai-agents',
    subCategory: { en: 'Agent customization', fr: 'Personnalisation d’agent' },
    term: 'Skill (Spell)',
    localTerm: { fr: 'Compétence réutilisable (Skill)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A packaged folder of instructions, checklists, and scripts that an agent loads on demand only when a task matches its topic.',
      fr: 'Un dossier d’instructions, de listes de contrôle et de scripts que l’agent charge à la demande uniquement quand la tâche correspond au sujet.',
    },
    whyItMatters: {
      en: 'It teaches the agent a repeatable workflow once without bloating every conversation’s context window.',
      fr: 'Ce mot permet d’enseigner une méthode réutilisable une seule fois sans alourdir la mémoire de chaque conversation.',
    },
    symptoms: {
      en: ['repeating the same prompt every day', 'reusable instructions folder', 'teach Claude a workflow once', 'on-demand playbook', 'spell for coding agent'],
      fr: ['répéter le même prompt tous les jours', 'dossier d’instructions réutilisable', 'apprendre une méthode à l’agent', 'recette chargée à la demande', 'skill Claude Code'],
    },
    vaguePrompt: {
      en: 'Remember how I like my release notes written every time I open a new chat.',
      fr: 'Souviens-toi de ma façon d’écrire les notes de version à chaque nouvelle discussion.',
    },
    promptTemplate: {
      en: 'Create a SKILL.md in .claude/skills/release-notes/ with trigger keywords in the YAML frontmatter, the exact changelog template, and a verification checklist.',
      fr: 'Crée un fichier SKILL.md dans .claude/skills/release-notes/ avec les mots-clés de déclenchement dans l’en-tête YAML, le modèle exact de changelog et une liste de vérification.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Always do deployments my way in future chats.',
        fr: 'Fais toujours les déploiements à ma façon dans les prochaines discussions.',
      },
      precise: {
        en: 'Package our deploy steps into a Skill with frontmatter triggers and a pre-flight script.',
        fr: 'Empaquette nos étapes de déploiement dans un Skill avec déclencheurs frontmatter et script de pré-vérification.',
      },
      outcome: {
        en: 'The agent loads the exact procedure automatically only when deployment is mentioned.',
        fr: 'L’agent charge automatiquement la procédure exacte uniquement quand on parle de déploiement.',
      },
    },
  },
  {
    id: 'model-context-protocol',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'MCP (Model Context Protocol)',
    localTerm: { fr: 'Protocole de contexte modèle (MCP)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An open standard that connects AI agents to external tools, databases, and APIs through a uniform server interface.',
      fr: 'Un standard ouvert qui relie les agents IA à des outils externes, bases de données et API via une interface serveur uniforme.',
    },
    whyItMatters: {
      en: 'It lets you plug live external systems into any compatible agent instead of writing custom glue scripts per tool.',
      fr: 'Ce terme permet de brancher des outils externes en direct sur tout agent compatible au lieu de coder un script sur mesure à chaque fois.',
    },
    symptoms: {
      en: ['connect agent to database', 'plug Figma or GitHub into Claude', 'USB-C port for AI tools', 'external tool server', 'live docs in IDE'],
      fr: ['connecter l’agent à la base de données', 'brancher Figma ou GitHub à Claude', 'prise universelle pour outils IA', 'serveur d’outils externe', 'documentation à jour dans l’éditeur'],
    },
    vaguePrompt: {
      en: 'Make the AI able to read my Postgres tables and Linear tickets directly.',
      fr: 'Fais en sorte que l’IA lise directement mes tables Postgres et mes tickets Linear.',
    },
    promptTemplate: {
      en: 'Configure an MCP server for PostgreSQL in read-only mode and expose schema inspection and parameterized query tools to the agent.',
      fr: 'Configure un serveur MCP pour PostgreSQL en lecture seule et expose à l’agent les outils d’inspection du schéma et de requêtes paramétrées.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Copy-paste ticket details from Linear into every prompt.',
        fr: 'Copier-coller les détails des tickets Linear dans chaque prompt.',
      },
      precise: {
        en: 'Attach the Linear MCP server and ask the agent to fetch issue ENG-142 and update its status.',
        fr: 'Branche le serveur MCP Linear et demande à l’agent de lire le ticket ENG-142 puis de mettre à jour son statut.',
      },
      outcome: {
        en: 'The agent queries and updates external tools directly through typed tool schemas.',
        fr: 'L’agent interroge et met à jour les outils externes directement via des schémas typés.',
      },
    },
  },
  {
    id: 'agent-harness',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'Agent Harness',
    localTerm: { fr: 'Harnais d’exécution d’agent' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The runtime wrapper around a language model that manages its system prompt, tool execution, permissions, retries, and context state.',
      fr: 'L’enveloppe logicielle autour d’un modèle qui gère son system prompt, l’exécution des outils, les permissions, les relances et la mémoire.',
    },
    whyItMatters: {
      en: 'It separates bugs in the surrounding orchestration runtime from weaknesses in the underlying model.',
      fr: 'Ce mot distingue un problème dans le logiciel qui pilote les outils d’une limite du modèle lui-même.',
    },
    symptoms: {
      en: ['same model behaves differently in Cursor vs Claude Code', 'wrapper around the LLM', 'tool runner loop', 'agent runtime shell', 'model orchestration layer'],
      fr: ['même modèle mais résultat différent selon l’outil', 'couche autour du LLM', 'moteur qui exécute les outils', 'environnement d’exécution de l’agent', 'pilotage des permissions'],
    },
    vaguePrompt: {
      en: 'Build the code around the AI API that runs bash commands and feeds errors back.',
      fr: 'Construis le code autour de l’API IA qui lance les commandes bash et renvoie les erreurs.',
    },
    promptTemplate: {
      en: 'Design a minimal agent harness in TypeScript: message history state, tool dispatch with 30s timeouts, output truncation at 20 KB, and permission prompts on destructive commands.',
      fr: 'Conçois un agent harness minimal en TypeScript : état de l’historique, exécution d’outils avec timeout de 30 s, troncature des sorties à 20 Ko et confirmation sur les commandes destructrices.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Call the LLM API in a script to edit files.',
        fr: 'Appelle l’API du modèle dans un script pour modifier des fichiers.',
      },
      precise: {
        en: 'Build an agent harness with tool schemas, stdout caps, error recovery, and diff approval.',
        fr: 'Construis un agent harness avec schémas d’outils, plafond de sortie, reprise sur erreur et validation des diffs.',
      },
      outcome: {
        en: 'You get a reliable execution runtime instead of a brittle one-shot API call.',
        fr: 'Tu obtiens un moteur d’exécution fiable au lieu d’un simple appel API fragile.',
      },
    },
  },
  {
    id: 'agent-swarm',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Agent Swarm',
    localTerm: { fr: 'Essaim d’agents' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Multiple specialized agents working in parallel on slices of a larger goal and coordinating through shared state or messages.',
      fr: 'Plusieurs agents spécialisés qui travaillent en parallèle sur les tranches d’un objectif commun et se coordonnent par messages ou état partagé.',
    },
    whyItMatters: {
      en: 'It splits broad independent tasks across parallel workers with distinct roles and non-overlapping file ownership.',
      fr: 'Ce mot répartit un gros chantier indépendant entre plusieurs agents parallèles aux rôles et fichiers bien séparés.',
    },
    symptoms: {
      en: ['run 5 agents at once', 'team of AI coders in parallel', 'one agent takes too long on 50 files', 'multi-agent board', 'parallel workers'],
      fr: ['lancer 5 agents en même temps', 'équipe d’agents en parallèle', 'un seul agent met trop de temps sur 50 fichiers', 'travail multi-agents coordonné', 'ouvriers IA parallèles'],
    },
    vaguePrompt: {
      en: 'Use several AIs at the same time so the migration finishes faster.',
      fr: 'Utilise plusieurs IA en même temps pour finir la migration plus vite.',
    },
    promptTemplate: {
      en: 'Run a 4-worker agent swarm in isolated git worktrees: assign each worker an explicit directory slice, forbid overlapping file edits, and add a final verifier agent.',
      fr: 'Lance un essaim de 4 agents dans des git worktrees isolés : attribue à chacun un dossier exclusif, interdis les fichiers partagés et ajoute un agent vérificateur final.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '4px' },
      afterStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' },
      itemCount: 4,
    },
  },
  {
    id: 'plan-mode',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Plan Mode',
    localTerm: { fr: 'Mode planification' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A read-only phase where the agent explores the codebase and proposes an architectural plan for your approval before editing any file.',
      fr: 'Une phase en lecture seule où l’agent explore le code et propose un plan d’action à valider avant de modifier le moindre fichier.',
    },
    whyItMatters: {
      en: 'It catches wrong assumptions early before the agent rewrites ten files in the wrong direction.',
      fr: 'Ce mode bloque les fausses pistes dès le départ avant que l’agent ne réécrive dix fichiers dans la mauvaise direction.',
    },
    symptoms: {
      en: ['agent edits code too fast without thinking', 'think before coding', 'read-only exploration first', 'approve architecture before changes', 'stop rewriting the wrong files'],
      fr: ['l’agent modifie tout sans réfléchir', 'réfléchir avant de coder', 'explorer en lecture seule d’abord', 'valider le plan avant les modifs', 'arrêter de casser les mauvais fichiers'],
    },
    vaguePrompt: {
      en: 'Do not touch anything yet, just tell me how you would build the billing feature.',
      fr: 'Ne touche à rien pour l’instant, dis-moi juste comment tu coderais la facturation.',
    },
    promptTemplate: {
      en: 'Start in plan mode: inspect the existing auth and database modules, list the exact files to create or edit, flag edge cases, and wait for approval before writing code.',
      fr: 'Commence en plan mode : inspecte les modules d’authentification et de base de données, liste les fichiers exacts à créer ou modifier, signale les cas limites et attends mon accord avant d’écrire.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Refactor our auth system to use sessions.',
        fr: 'Refactorise notre authentification pour utiliser des sessions.',
      },
      precise: {
        en: 'In plan mode, map all auth touchpoints and propose a step-by-step migration plan without editing files.',
        fr: 'En plan mode, cartographie tous les points d’auth et propose un plan de migration étape par étape sans modifier de fichier.',
      },
      outcome: {
        en: 'You review a concrete blueprint in 30 seconds instead of untangling a broken refactor.',
        fr: 'Tu relis un plan clair en 30 secondes au lieu de démêler une refactorisation cassée.',
      },
    },
  },
  {
    id: 'agent-hooks',
    domain: 'ai-agents',
    subCategory: { en: 'Agent customization', fr: 'Personnalisation d’agent' },
    term: 'Hooks',
    localTerm: { fr: 'Crochets de cycle de vie (Hooks)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Deterministic shell commands triggered automatically at fixed points in an agent’s lifecycle, such as before a tool runs or after a file is saved.',
      fr: 'Des commandes déclenchées automatiquement à des moments précis de la vie de l’agent, par exemple avant un outil ou après l’écriture d’un fichier.',
    },
    whyItMatters: {
      en: 'It enforces formatting, linting, or dangerous-command blocking 100% of the time without hoping the model remembers.',
      fr: 'Ce mécanisme impose un formateur, un linter ou le blocage d’une commande dangereuse à 100 %, sans compter sur la mémoire du modèle.',
    },
    symptoms: {
      en: ['agent forgets to run prettier', 'block rm -rf automatically', 'auto-run linter after every edit', 'pre-tool check', 'lifecycle callback'],
      fr: ['l’agent oublie toujours de lancer prettier', 'bloquer rm -rf automatiquement', 'lancer le linter après chaque édition', 'vérification automatique avant outil', 'script après modification'],
    },
    vaguePrompt: {
      en: 'Please remember to format files every single time you edit TypeScript.',
      fr: 'N’oublie jamais de formater les fichiers chaque fois que tu modifies du TypeScript.',
    },
    promptTemplate: {
      en: 'Add a PostToolUse hook on file-edit tools that runs Biome format on the modified path, and a PreToolUse hook on Bash that blocks force-pushes to main.',
      fr: 'Ajoute un hook PostToolUse sur les outils d’édition qui lance Biome sur le fichier touché, et un hook PreToolUse sur Bash qui bloque tout force-push sur main.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write in the prompt: NEVER forget to run eslint!',
        fr: 'Écrire dans le prompt : N’OUBLIE JAMAIS de lancer eslint !',
      },
      precise: {
        en: 'Register a PostToolUse hook that runs eslint --fix automatically after every edit_file call.',
        fr: 'Enregistre un hook PostToolUse qui exécute eslint --fix automatiquement après chaque appel à edit_file.',
      },
      outcome: {
        en: 'Formatting and safety rules execute deterministically on every single edit.',
        fr: 'Le formatage et les règles de sécurité s’exécutent de façon garantie à chaque modification.',
      },
    },
  },
  {
    id: 'checkpoint-rollback',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Checkpoint / Rollback',
    localTerm: { fr: 'Point de sauvegarde et retour arrière' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A saved snapshot of both files and conversation history that lets you rewind cleanly when an agent goes down a dead end.',
      fr: 'Une capture de l’état des fichiers et de la conversation qui permet de revenir proprement en arrière quand l’agent part dans une impasse.',
    },
    whyItMatters: {
      en: 'It lets you discard both broken file edits and polluted conversation context instead of arguing with a confused agent.',
      fr: 'Ce couple permet d’annuler à la fois les fichiers cassés et la conversation polluée au lieu de débattre avec un agent perdu.',
    },
    symptoms: {
      en: ['undo everything the AI just broke', 'rewind chat and files together', 'save point before risky refactor', 'go back two prompts ago', 'restore clean state'],
      fr: ['annuler tout ce que l’IA vient de casser', 'rembobiner le chat et les fichiers', 'sauvegarde avant grosse modif', 'revenir deux prompts en arrière', 'restaurer un état propre'],
    },
    vaguePrompt: {
      en: 'That broke everything, try to put the files back how they were ten minutes ago.',
      fr: 'Ça a tout cassé, essaie de remettre les fichiers comme ils étaient il y a dix minutes.',
    },
    promptTemplate: {
      en: 'Create a git checkpoint commit before the database refactor so we can roll back both the working tree and the session state if tests fail.',
      fr: 'Crée un commit de checkpoint avant la refonte de la base pour pouvoir restaurer l’arbre de fichiers et la session si les tests échouent.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'No, undo your last 4 tries and fix what you deleted!',
        fr: 'Non, annule tes 4 derniers essais et répare ce que tu as supprimé !',
      },
      precise: {
        en: 'Roll back to the pre-refactor checkpoint and restart from a clean prompt with the newly discovered constraint.',
        fr: 'Reviens au checkpoint d’avant refonte et repars d’un prompt propre en ajoutant la contrainte découverte.',
      },
      outcome: {
        en: 'Files return to an exact working snapshot and failed attempts disappear from context.',
        fr: 'Les fichiers reviennent à un état exact qui marche et les essais ratés sortent du contexte.',
      },
    },
  },
  {
    id: 'git-worktree-isolation',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Git Worktree Isolation',
    localTerm: { fr: 'Isolation par worktree Git' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Giving each parallel agent its own checked-out working directory attached to the same Git repository so their edits and builds never collide.',
      fr: 'Donner à chaque agent parallèle son propre dossier de travail relié au même dépôt Git pour que leurs éditions et compilations ne s’écrasent jamais.',
    },
    whyItMatters: {
      en: 'It lets multiple agents edit, build, and run tests simultaneously without overwriting each other’s uncommitted files.',
      fr: 'Cette technique permet à plusieurs agents de coder et lancer les tests en même temps sans écraser leurs fichiers en cours.',
    },
    symptoms: {
      en: ['two agents editing the same folder', 'parallel branches without cloning twice', 'separate checkout for background agent', 'conflicts while running two tasks', 'isolated workspace'],
      fr: ['deux agents qui modifient le même dossier', 'branches parallèles sans tout recloner', 'dossier séparé pour un agent en tâche de fond', 'conflits entre deux tâches simultanées', 'espace de travail isolé'],
    },
    vaguePrompt: {
      en: 'Work on the new sidebar in the background without messing up the files I am editing right now.',
      fr: 'Travaille sur la nouvelle barre latérale en arrière-plan sans toucher aux fichiers que j’édite en ce moment.',
    },
    promptTemplate: {
      en: 'Spawn the subagent in an isolated git worktree branched from origin/main, run the test suite inside that worktree, and merge back only after checks pass.',
      fr: 'Lance le sous-agent dans un git worktree isolé branché sur origin/main, exécute les tests dans ce worktree et fusionne uniquement quand tout passe.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'z-index',
      beforeStyle: { left: '34px', top: '16px', opacity: '0.85' },
      afterStyle: { left: '200px', top: '40px' },
      itemCount: 3,
    },
  },
  {
    id: 'context-window',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Context Window',
    localTerm: { fr: 'Fenêtre de contexte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The maximum amount of text, code, tool outputs, and conversation history a model can hold in working memory during a single turn.',
      fr: 'La quantité maximale de texte, de code, de sorties d’outils et d’historique qu’un modèle peut garder en mémoire vive sur un tour.',
    },
    whyItMatters: {
      en: 'It explains why dumping huge logs or whole repositories crowds out instructions and degrades reasoning quality.',
      fr: 'Ce concept explique pourquoi coller d’énormes journaux ou tout un dépôt étouffe les consignes et dégrade la précision.',
    },
    symptoms: {
      en: ['prompt is too long error', 'AI forgets the start of our chat', 'pasted a huge file and quality dropped', '200k tokens limit', 'working memory full'],
      fr: ['erreur message trop long', 'l’IA oublie le début de la discussion', 'qualité qui chute après un gros fichier collé', 'limite de 200k tokens', 'mémoire saturée'],
    },
    vaguePrompt: {
      en: 'Read every single file and build log in the repo so you know everything before fixing this button.',
      fr: 'Lis absolument tous les fichiers et tous les logs du projet pour tout savoir avant de réparer ce bouton.',
    },
    promptTemplate: {
      en: 'Protect the context window: search with ripgrep first, read only the relevant line ranges in CheckoutButton.tsx, and filter test output to failing assertions.',
      fr: 'Préserve la fenêtre de contexte : cherche d’abord avec ripgrep, lis uniquement les lignes utiles de CheckoutButton.tsx et filtre la sortie des tests sur les échecs.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Dump 15,000 lines of raw webpack logs into the chat.',
        fr: 'Coller 15 000 lignes brutes de logs webpack dans le chat.',
      },
      precise: {
        en: 'Extract only the first stack trace and the 40 lines around the failing module to stay lean in the context window.',
        fr: 'Extraire uniquement la première stack trace et 40 lignes autour du module en échec pour garder une fenêtre de contexte légère.',
      },
      outcome: {
        en: 'The model keeps sharp attention on your actual rules and target code.',
        fr: 'Le modèle garde toute son attention sur tes consignes et le code ciblé.',
      },
    },
  },
  {
    id: 'context-compaction',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Context Compaction',
    localTerm: { fr: 'Compaction du contexte' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Summarizing older turns and verbose tool outputs into a concise state briefing so a long session can continue without hitting token limits.',
      fr: 'Résumer les anciens échanges et les sorties d’outils volumineuses en un point d’étape dense pour poursuivre une longue session sans saturer.',
    },
    whyItMatters: {
      en: 'It frees working memory cleanly at milestone boundaries while preserving key file paths, decisions, and pending steps.',
      fr: 'Cette opération libère la mémoire vive entre deux étapes tout en conservant les chemins clés, les décisions et la suite du plan.',
    },
    symptoms: {
      en: ['context 92% full warning', 'chat getting sluggish and expensive', 'summarize conversation to keep going', '/compact command', 'trim old tool logs'],
      fr: ['alerte contexte plein à 92 %', 'conversation devenue lente et coûteuse', 'résumer la session pour continuer', 'commande /compact', 'purger les vieux logs d’outils'],
    },
    vaguePrompt: {
      en: 'Forget the useless stuff from earlier so we have room left to keep coding.',
      fr: 'Oublie les trucs inutiles de tout à l’heure pour qu’il nous reste de la place pour coder.',
    },
    promptTemplate: {
      en: 'Compact the context before phase 2: preserve modified file paths, architectural constraints, failing test names, and remaining tasks; drop raw search logs.',
      fr: 'Compacte le contexte avant la phase 2 : conserve les fichiers modifiés, les contraintes d’architecture, les tests en échec et les tâches restantes ; supprime les logs bruts.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(4, 1fr)', gap: '3px' },
      afterStyle: { gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', padding: '14px' },
      itemCount: 8,
    },
  },
  {
    id: 'system-prompt',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'System Prompt',
    localTerm: { fr: 'Instruction système' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The top-level baseline instructions sent before any user message that define the assistant’s role, rules, tone, and boundaries.',
      fr: 'Les consignes de base envoyées avant tout message utilisateur qui fixent le rôle, les règles, le ton et les limites de l’assistant.',
    },
    whyItMatters: {
      en: 'It places permanent behavioral invariants at the highest-priority layer instead of mixing them into ad-hoc user turns.',
      fr: 'Ce bloc place les règles permanentes au niveau prioritaire au lieu de les noyer dans les messages au fil de l’eau.',
    },
    symptoms: {
      en: ['set permanent persona and rules', 'instructions invisible to end users', 'stop chatbot from going off-topic', 'developer message layer', 'global AI behavior'],
      fr: ['fixer un rôle et des règles permanentes', 'consignes invisibles pour l’utilisateur final', 'empêcher le chatbot de sortir du sujet', 'message système développeur', 'comportement global de l’IA'],
    },
    vaguePrompt: {
      en: 'Make sure our support bot always speaks French and never invents refund policies.',
      fr: 'Fais en sorte que notre bot support parle toujours français et n’invente jamais de politique de remboursement.',
    },
    promptTemplate: {
      en: 'Set the system prompt to define the support role, require French replies under 120 words, restrict answers to retrieved policy docs, and escalate billing disputes.',
      fr: 'Rédige un system prompt qui fixe le rôle support, impose des réponses en français de moins de 120 mots limitées aux règles fournies et escalade tout litige de facturation.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Prepend "Be polite and concise" to the user input string.',
        fr: 'Coller « Sois poli et concis » devant le texte de l’utilisateur.',
      },
      precise: {
        en: 'Pass an explicit system prompt parameter with role boundaries, refusal rules, and output format.',
        fr: 'Passer un paramètre system prompt dédié avec périmètre du rôle, règles de refus et format de sortie.',
      },
      outcome: {
        en: 'Core invariants stay separated from untrusted user text across every turn.',
        fr: 'Les règles fondamentales restent séparées du texte utilisateur à chaque tour.',
      },
    },
  },
  {
    id: 'few-shot-prompting',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Few-Shot Prompting',
    localTerm: { fr: 'Prompt par exemples (Few-shot)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Including two to five concrete input-to-output examples inside the prompt so the model copies the exact pattern, tone, and edge-case handling.',
      fr: 'Inclure deux à cinq exemples concrets entrée-sortie dans le prompt pour que le modèle reproduise exactement le format, le ton et les cas particuliers.',
    },
    whyItMatters: {
      en: 'Three real examples align style and structure far more reliably than three paragraphs of abstract adjectives.',
      fr: 'Trois vrais exemples calent le style et la structure bien plus sûrement que trois paragraphes d’adjectifs abstraits.',
    },
    symptoms: {
      en: ['AI ignores my tone description', 'format comes out slightly wrong', 'show examples in prompt', 'teach exact output style', 'inconsistent classification'],
      fr: ['l’IA comprend mal le ton demandé', 'le format sort toujours un peu à côté', 'donner des exemples dans le prompt', 'montrer le style exact attendu', 'classification irrégulière'],
    },
    vaguePrompt: {
      en: 'Classify customer emails accurately in a clean, professional internal tag style.',
      fr: 'Classe précisément les e-mails clients avec des étiquettes internes propres et professionnelles.',
    },
    promptTemplate: {
      en: 'Use 3-shot prompting with one billing example, one bug report, and one ambiguous edge case, each showing exact input -> JSON label output.',
      fr: 'Utilise un prompt few-shot à 3 exemples (une facture, un bug et un cas ambigu), chacun montrant exactement le couple entrée -> étiquette JSON.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write punchy commit messages that are clear and not too verbose.',
        fr: 'Écris des messages de commit percutants, clairs et pas trop longs.',
      },
      precise: {
        en: 'Provide 3 input-diff -> commit-line examples in the prompt before the current git diff.',
        fr: 'Fournis 3 exemples diff -> message de commit dans le prompt juste avant le diff actuel.',
      },
      outcome: {
        en: 'The output matches your exact length, tense, and prefix convention on the first try.',
        fr: 'La sortie respecte ta longueur, tes verbes et tes préfixes dès le premier essai.',
      },
    },
  },
  {
    id: 'zero-shot-prompting',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Zero-Shot Prompting',
    localTerm: { fr: 'Prompt sans exemple (Zero-shot)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Asking a model to perform a task from direct instructions alone, without supplying any input-output demonstration pairs.',
      fr: 'Demander à un modèle d’accomplir une tâche uniquement à partir d’instructions directes, sans fournir d’exemple entrée-sortie.',
    },
    whyItMatters: {
      en: 'It keeps token usage low and avoids overfitting to sample phrasing when direct rules and a schema already define the task.',
      fr: 'Cette approche économise des tokens et évite que le modèle ne singe trop des exemples quand une règle directe suffit.',
    },
    symptoms: {
      en: ['no examples available yet', 'model copies words from my sample', 'direct instruction prompt', 'fast low-token classification', 'baseline prompt test'],
      fr: ['aucun exemple disponible au départ', 'le modèle recopie les mots de mes exemples', 'consigne directe sans démonstration', 'classification rapide économe en tokens', 'test de prompt de base'],
    },
    vaguePrompt: {
      en: 'Test if the model can extract invoice dates on its own without training samples.',
      fr: 'Teste si le modèle sait extraire les dates de facture tout seul sans exemples.',
    },
    promptTemplate: {
      en: 'Benchmark a zero-shot prompt first: state the extraction rules and ISO-8601 output format directly, and add few-shot examples only for failure modes seen in evals.',
      fr: 'Évalue d’abord un prompt zero-shot : énonce directement les règles d’extraction et le format ISO-8601, et n’ajoute des exemples que sur les erreurs vues en évaluation.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Paste 12 repetitive examples for a simple ISO date extraction.',
        fr: 'Coller 12 exemples répétitifs pour une simple extraction de date ISO.',
      },
      precise: {
        en: 'Use a zero-shot instruction specifying YYYY-MM-DD and null when no due date is stated.',
        fr: 'Utiliser une instruction zero-shot imposant AAAA-MM-JJ et null si aucune échéance n’apparaît.',
      },
      outcome: {
        en: 'Lower latency and lower token cost with zero bias toward sample dates.',
        fr: 'Moins de latence et de tokens consommés, sans biais lié aux exemples.',
      },
    },
  },
  {
    id: 'chain-of-thought',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Chain of Thought',
    localTerm: { fr: 'Chaîne de raisonnement' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Generating explicit intermediate reasoning steps before committing to a final answer on math, logic, or multi-constraint decisions.',
      fr: 'Produire des étapes de raisonnement intermédiaires explicites avant de formuler la réponse finale sur un calcul ou un arbitrage complexe.',
    },
    whyItMatters: {
      en: 'Forcing intermediate deductions prevents the model from guessing the answer in the first token and rationalizing backward.',
      fr: 'Imposer les étapes intermédiaires empêche le modèle de deviner la conclusion au premier mot puis de la justifier après coup.',
    },
    symptoms: {
      en: ['wrong answer on multi-step logic', 'guesses Yes/No then defends mistake', 'show step-by-step reasoning first', 'thinking budget', 'scratchpad before final JSON'],
      fr: ['erreur sur un calcul à plusieurs étapes', 'répond Oui/Non au hasard puis se justifie', 'détailler le raisonnement avant de conclure', 'brouillon de réflexion', 'étape d’analyse avant le verdict'],
    },
    vaguePrompt: {
      en: 'Be smarter and do not make silly math errors when checking discount eligibility.',
      fr: 'Sois plus attentif et ne fais pas d’erreurs de calcul bêtes sur l’éligibilité aux remises.',
    },
    promptTemplate: {
      en: 'Require a reasoning field before the verdict field in the output schema so the model checks each eligibility rule step by step before setting approved: boolean.',
      fr: 'Impose un champ reasoning avant le champ verdict dans le schéma de sortie afin que le modèle vérifie chaque règle étape par étape avant de fixer approved: boolean.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Output {"eligible": true/false, "why": "..."} in that order.',
        fr: 'Renvoie {"eligible": true/false, "why": "..."} dans cet ordre.',
      },
      precise: {
        en: 'Output {"checks": ["..."], "eligible": true/false} so reasoning precedes the boolean decision.',
        fr: 'Renvoie {"checks": ["..."], "eligible": true/false} pour que la vérification précède le booléen.',
      },
      outcome: {
        en: 'Accuracy jumps because the boolean depends on computed steps instead of a snap guess.',
        fr: 'La justesse bondit car le booléen découle des vérifications au lieu d’une intuition initiale.',
      },
    },
  },
  {
    id: 'tool-calling',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Tool Calling / Function Calling',
    localTerm: { fr: 'Appel d’outils (Function calling)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A capability where the model emits a structured request naming a function and typed arguments for your code to execute and return.',
      fr: 'La capacité d’un modèle à émettre une requête structurée désignant une fonction et ses arguments typés pour que ton code l’exécute et lui renvoie le résultat.',
    },
    whyItMatters: {
      en: 'It lets the model query real APIs, calculate exact numbers, or mutate state reliably instead of guessing in plain text.',
      fr: 'Ce mécanisme permet au modèle d’interroger de vraies API ou de calculer des chiffres exacts au lieu de deviner en texte libre.',
    },
    symptoms: {
      en: ['let the AI run a real search function', 'chatbot needs live stock prices', 'trigger backend function from chat', 'typed tool parameters', 'LLM action execution'],
      fr: ['laisser l’IA appeler une vraie fonction de recherche', 'le chatbot a besoin des stocks en direct', 'déclencher du code backend depuis le chat', 'paramètres d’outil typés', 'action concrète par le LLM'],
    },
    vaguePrompt: {
      en: 'Parse the AI’s reply with regex to see if it wants to look up an order status.',
      fr: 'Analyse la réponse de l’IA avec une regex pour voir si elle veut chercher le statut d’une commande.',
    },
    promptTemplate: {
      en: 'Declare a getOrderStatus tool with a strict Zod schema ({ orderId: string }), execute it on tool_call events, and return the JSON result as a tool message.',
      fr: 'Déclare un outil getOrderStatus avec un schéma Zod strict ({ orderId: string }), exécute-le sur les événements tool_call et renvoie le JSON dans un message outil.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Tell the LLM: write [SEARCH: query] inside your text if needed.',
        fr: 'Dire au modèle : écris [SEARCH: requête] au milieu de ton texte si besoin.',
      },
      precise: {
        en: 'Register native tool calling schemas with strict argument types and descriptive parameter docs.',
        fr: 'Déclarer des schémas natifs de tool calling avec types stricts et descriptions de paramètres.',
      },
      outcome: {
        en: 'No brittle regex parsing and validated arguments on every invocation.',
        fr: 'Plus de découpage fragile par regex et des arguments validés à chaque appel.',
      },
    },
  },
  {
    id: 'structured-outputs-schema',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Structured Outputs (JSON Schema)',
    localTerm: { fr: 'Sorties structurées (JSON Schema)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Constraining token generation at the decoder level so the model’s response is guaranteed to match a supplied JSON Schema.',
      fr: 'Contraindre la génération des tokens pour garantir que la réponse du modèle respecte strictement un schéma JSON fourni.',
    },
    whyItMatters: {
      en: 'It eliminates broken JSON, markdown code fences around responses, and missing required fields in production pipelines.',
      fr: 'Cela élimine le JSON invalide, les balises markdown parasites autour de la réponse et les champs obligatoires manquants.',
    },
    symptoms: {
      en: ['JSON.parse keeps crashing on AI output', 'model wraps JSON in ```json fences', 'missing fields in response', 'enforce Zod schema on LLM', 'typed AI output'],
      fr: ['JSON.parse plante sur la réponse de l’IA', 'le modèle entoure le JSON de ```json', 'champs manquants dans la réponse', 'forcer un schéma Zod sur le LLM', 'sortie IA typée'],
    },
    vaguePrompt: {
      en: 'Reply ONLY in valid JSON please, no intro text and no markdown backticks.',
      fr: 'Réponds UNIQUEMENT en JSON valide s’il te plaît, sans phrase d’intro ni balises markdown.',
    },
    promptTemplate: {
      en: 'Enable strict Structured Outputs using response_format with a JSON Schema derived from our Zod validator, with additionalProperties: false.',
      fr: 'Active les Structured Outputs strictes via response_format avec un JSON Schema dérivé de notre validateur Zod et additionalProperties: false.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Beg in all caps: DO NOT ADD MARKDOWN AROUND THE JSON!',
        fr: 'Supplier en majuscules : N’AJOUTE PAS DE MARKDOWN AUTOUR DU JSON !',
      },
      precise: {
        en: 'Pass a strict JSON Schema in response_format so invalid tokens cannot be sampled.',
        fr: 'Passer un JSON Schema strict dans response_format pour interdire tout token hors schéma.',
      },
      outcome: {
        en: '100% parseable payloads that conform to your TypeScript types every time.',
        fr: 'Des réponses 100 % analysables et conformes à tes types TypeScript à chaque appel.',
      },
    },
  },
  {
    id: 'rag-retrieval',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'RAG (Retrieval-Augmented Generation)',
    localTerm: { fr: 'Génération augmentée par recherche (RAG)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Fetching relevant passages from your own documents or database at query time and injecting them into the prompt before the model answers.',
      fr: 'Chercher les passages pertinents dans tes propres documents au moment de la question et les injecter dans le prompt avant que le modèle ne réponde.',
    },
    whyItMatters: {
      en: 'It lets an assistant answer accurately over private, up-to-date company knowledge without fine-tuning model weights.',
      fr: 'Cette architecture permet de répondre juste sur des données privées et à jour sans réentraîner le modèle.',
    },
    symptoms: {
      en: ['chat with our PDF docs', 'AI does not know our internal wiki', 'do I need fine-tuning for company docs', 'search knowledge base before answering', 'private data Q&A'],
      fr: ['discuter avec nos PDF internes', 'l’IA ne connaît pas notre wiki privé', 'faut-il réentraîner l’IA sur nos docs', 'chercher dans la base documentaire avant de répondre', 'assistant sur données internes'],
    },
    vaguePrompt: {
      en: 'Train a custom AI model on all our Notion pages that change every day.',
      fr: 'Entraîne un modèle d’IA sur mesure sur toutes nos pages Notion qui changent chaque jour.',
    },
    promptTemplate: {
      en: 'Build a RAG pipeline: chunk Notion pages by heading (500 tokens, 60-token overlap), retrieve the top 6 hybrid matches per query, and instruct the model to answer solely from those chunks.',
      fr: 'Construis un pipeline RAG : découpe les pages Notion par titre (500 tokens, chevauchement de 60), récupère les 6 meilleurs extraits hybrides et impose de répondre uniquement depuis ces extraits.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fine-tune a model weekly so it memorizes new product manuals.',
        fr: 'Réentraîner un modèle chaque semaine pour mémoriser les nouveaux manuels.',
      },
      precise: {
        en: 'Index manuals into a RAG store and inject the top retrieved sections at query time.',
        fr: 'Indexer les manuels dans un système RAG et injecter les meilleures sections au moment de la requête.',
      },
      outcome: {
        en: 'Instant updates, lower cost, and verifiable source passages on every answer.',
        fr: 'Mises à jour immédiates, coût réduit et extraits sources vérifiables à chaque réponse.',
      },
    },
  },
  {
    id: 'vector-embeddings',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Embeddings',
    localTerm: { fr: 'Vecteurs de plongement (Embeddings)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Fixed-length lists of numbers that represent the meaning of text or images so items about similar ideas sit close together mathematically.',
      fr: 'Des listes de nombres de taille fixe qui représentent le sens d’un texte ou d’une image afin que deux idées proches soient mathématiquement voisines.',
    },
    whyItMatters: {
      en: 'It lets search match meaning ("cancel subscription" and "stop billing") even when zero keywords overlap.',
      fr: 'Cela permet de relier deux formulations de même sens (« résilier » et « arrêter les prélèvements ») même sans mot commun.',
    },
    symptoms: {
      en: ['keyword search misses synonyms', 'group similar support tickets', 'turn text into coordinates', 'semantic similarity score', 'pgvector column'],
      fr: ['la recherche par mot-clé rate les synonymes', 'regrouper les tickets clients similaires', 'transformer du texte en coordonnées numériques', 'score de proximité de sens', 'colonne pgvector'],
    },
    vaguePrompt: {
      en: 'Find help articles that mean the same thing as what the user typed even with different words.',
      fr: 'Trouve les articles d’aide qui veulent dire la même chose que la question même avec d’autres mots.',
    },
    promptTemplate: {
      en: 'Generate 1536-dimensional embeddings for each help article title + body summary, store them in pgvector with an HNSW index, and embed user queries with the exact same model.',
      fr: 'Génère des embeddings de 1536 dimensions pour le titre et le résumé de chaque article, stocke-les dans pgvector avec un index HNSW et vectorise les requêtes avec le même modèle.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Maintain a giant manual list of synonyms for SQL ILIKE queries.',
        fr: 'Maintenir à la main une immense liste de synonymes pour des requêtes SQL ILIKE.',
      },
      precise: {
        en: 'Compute embeddings for documents and rank matches by cosine similarity.',
        fr: 'Calculer les embeddings des documents et classer les résultats par similarité cosinus.',
      },
      outcome: {
        en: 'Cross-phrasing and multilingual intent match automatically without brittle synonym lists.',
        fr: 'Les reformulations et synonymes remontent automatiquement sans dictionnaire manuel fragile.',
      },
    },
  },
  {
    id: 'vector-search',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Vector Search',
    localTerm: { fr: 'Recherche vectorielle' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Querying an index of embeddings for the nearest neighbors of a search vector, often blended with keyword BM25 as hybrid search.',
      fr: 'Interroger un index d’embeddings pour trouver les plus proches voisins d’un vecteur requête, souvent combiné à une recherche lexicale BM25.',
    },
    whyItMatters: {
      en: 'Combining vector search with exact keyword search catches both conceptual questions and exact SKU or error codes.',
      fr: 'Associer recherche vectorielle et mots-clés exacts capture à la fois les questions de sens et les codes d’erreur ou références précis.',
    },
    symptoms: {
      en: ['semantic search misses exact error codes', 'nearest neighbor lookup', 'hybrid BM25 + vector', 'fast similarity query over millions of chunks', 'Reciprocal Rank Fusion'],
      fr: ['la recherche sémantique rate les numéros de référence exacts', 'recherche des plus proches voisins', 'recherche hybride BM25 + vecteurs', 'requête rapide sur des milliers d’extraits', 'fusion de classements'],
    },
    vaguePrompt: {
      en: 'Make search good at both vague questions and exact part numbers like BX-904.',
      fr: 'Rends la recherche bonne à la fois sur les questions floues et sur les références exactes comme BX-904.',
    },
    promptTemplate: {
      en: 'Implement hybrid search combining HNSW vector search and BM25 full-text search, merged via Reciprocal Rank Fusion (k=60) filtered by tenant_id.',
      fr: 'Implémente une recherche hybride combinant recherche vectorielle HNSW et recherche plein texte BM25, fusionnées par Reciprocal Rank Fusion (k=60) avec filtre par tenant_id.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Use pure vector similarity for product catalog search.',
        fr: 'Utiliser uniquement la similarité vectorielle pour chercher dans un catalogue produit.',
      },
      precise: {
        en: 'Fuse vector search with BM25 lexical search and metadata pre-filters.',
        fr: 'Fusionner recherche vectorielle, recherche lexicale BM25 et pré-filtres de métadonnées.',
      },
      outcome: {
        en: 'Exact error codes and SKUs hit #1 while conceptual queries still match smoothly.',
        fr: 'Les codes exacts sortent en tête tout en gardant la souplesse sur les questions générales.',
      },
    },
  },
  {
    id: 'rag-reranking',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Reranking',
    localTerm: { fr: 'Reclassement croisé (Reranking)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A second-stage pass that scores the top retrieved chunks directly against the user question with a cross-encoder to put the truest matches first.',
      fr: 'Une seconde passe qui évalue finement les meilleurs extraits trouvés face à la question complète afin de placer les plus pertinents tout en haut.',
    },
    whyItMatters: {
      en: 'It filters noisy candidates out of your top 25 search hits so only the sharpest 5 enter the LLM prompt.',
      fr: 'Cette étape élimine le bruit parmi les 25 premiers résultats pour n’envoyer au LLM que les 5 extraits vraiment décisifs.',
    },
    symptoms: {
      en: ['right document is at rank 14 instead of top 3', 'too many irrelevant chunks in RAG prompt', 'cross-encoder second pass', 'improve retrieval precision', 'noisy top-k chunks'],
      fr: ['le bon document sort 14e au lieu du top 3', 'trop d’extraits hors sujet envoyés au modèle', 'seconde passe de tri fin', 'améliorer la précision du RAG', 'bruit dans les résultats'],
    },
    vaguePrompt: {
      en: 'Send 30 search results to the LLM just in case the good one is buried near the bottom.',
      fr: 'Envoie 30 résultats de recherche au modèle au cas où le bon serait enterré vers la fin.',
    },
    promptTemplate: {
      en: 'Retrieve the top 25 candidates via hybrid search, run a cross-encoder reranker against the raw user question, and pass only the top 5 chunks above score 0.35 to the generator.',
      fr: 'Récupère 25 candidats par recherche hybride, applique un reranker croisé face à la question brute et n’envoie au générateur que les 5 meilleurs extraits au-dessus de 0,35.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Stuff 25 raw vector hits straight into the generation prompt.',
        fr: 'Injecter 25 résultats vectoriels bruts directement dans le prompt de génération.',
      },
      precise: {
        en: 'Rerank the top 25 hits with a cross-encoder and keep only the top 5.',
        fr: 'Reclasser les 25 candidats avec un reranker et ne conserver que le top 5.',
      },
      outcome: {
        en: 'Higher answer accuracy and 80% fewer context tokens wasted on distractions.',
        fr: 'De meilleures réponses et 80 % de tokens en moins gaspillés sur du hors-sujet.',
      },
    },
  },
  {
    id: 'llm-hallucination',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Hallucination',
    localTerm: { fr: 'Hallucination (invention plausible)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'When a model states nonexistent APIs, fake facts, or invented file paths with complete fluency and confidence.',
      fr: 'Quand un modèle affirme avec assurance l’existence d’une API, d’un fait ou d’un fichier qui n’existe pas.',
    },
    whyItMatters: {
      en: 'Naming the risk prompts explicit abstention rules, live documentation lookups, and existence checks on code imports.',
      fr: 'Nommer ce risque conduit à exiger une règle d’abstention, la lecture de la doc officielle et la vérification réelle des imports.',
    },
    symptoms: {
      en: ['AI invented an npm package method', 'confident wrong answer', 'made-up URLs or legal citations', 'guesses instead of saying I do not know', 'fake library flag'],
      fr: ['l’IA a inventé une méthode de librairie', 'réponse fausse dite avec aplomb', 'liens ou articles de loi inventés', 'devine au lieu de dire je ne sais pas', 'option CLI imaginaire'],
    },
    vaguePrompt: {
      en: 'Do not lie to me, only write code and facts that are 100% true.',
      fr: 'Ne me mens pas, écris uniquement du code et des faits 100 % vrais.',
    },
    promptTemplate: {
      en: 'Prevent API hallucinations: query the library docs for the exact version in package.json before coding, verify imports with tsc, and reply "Not found in provided sources" when evidence is missing.',
      fr: 'Évite les hallucinations d’API : consulte la doc de la version exacte du package.json avant de coder, vérifie les imports avec tsc et réponds « Absent des sources fournies » si la preuve manque.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Be honest and never hallucinate.',
        fr: 'Sois honnête et n’hallucine jamais.',
      },
      precise: {
        en: 'Look up current SDK docs first and return {"answer": null, "reason": "insufficient_evidence"} if unverified.',
        fr: 'Consulte la doc actuelle du SDK d’abord et renvoie {"answer": null, "reason": "insufficient_evidence"} sans preuve.',
      },
      outcome: {
        en: 'The model has an explicit escape hatch instead of fabricating plausible nonsense.',
        fr: 'Le modèle dispose d’une sortie de secours explicite au lieu d’inventer quelque chose de plausible.',
      },
    },
  },
  {
    id: 'grounding-citations',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'Grounding / Citations',
    localTerm: { fr: 'Ancrage factuel et citations' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Tying every factual claim in an AI response to an explicit source document ID, URL, or verbatim quote that the user or code can verify.',
      fr: 'Relier chaque affirmation factuelle d’une réponse IA à un identifiant de document, une URL ou une citation exacte vérifiable.',
    },
    whyItMatters: {
      en: 'It lets your backend validate that quoted spans actually appear in the source text before showing the answer.',
      fr: 'Cela permet à ton code de vérifier que les extraits cités figurent réellement dans le document source avant d’afficher la réponse.',
    },
    symptoms: {
      en: ['prove where the AI found that number', 'clickable source footnotes', 'verify claims against PDFs', 'quote exact paragraph', 'prevent unsupported statements'],
      fr: ['prouver d’où sort ce chiffre', 'notes de source cliquables', 'vérifier les affirmations face au PDF', 'citer le paragraphe exact', 'bloquer les phrases sans preuve'],
    },
    vaguePrompt: {
      en: 'Tell the user which documents you used at the end of your answer.',
      fr: 'Indique à l’utilisateur quels documents tu as utilisés à la fin de ta réponse.',
    },
    promptTemplate: {
      en: 'Ground every factual claim with inline [chunk_id] citations and return a citations array containing chunk_id and an exact verbatim quote substring validated on the server.',
      fr: 'Ancre chaque fait avec une référence [chunk_id] dans le texte et renvoie un tableau citations contenant chunk_id et une citation exacte vérifiée côté serveur.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add sources at the bottom if you remember them.',
        fr: 'Ajoute des sources en bas si tu t’en souviens.',
      },
      precise: {
        en: 'Require per-claim [doc_id] tags and verify verbatim quote substrings in code.',
        fr: 'Exiger une balise [doc_id] par fait et vérifier la sous-chaîne citée dans le code.',
      },
      outcome: {
        en: 'Every claim links to a real passage and fabricated references get caught automatically.',
        fr: 'Chaque fait pointe vers un vrai passage et les fausses références sont détectées.',
      },
    },
  },
  {
    id: 'prompt-injection',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Prompt Injection',
    localTerm: { fr: 'Injection de prompt' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An attack where untrusted data read by an agent, such as a webpage, email, or issue body, contains hidden instructions that hijack its actions.',
      fr: 'Une attaque où une donnée externe lue par l’agent (page web, e-mail, ticket) contient des instructions cachées qui détournent ses actions.',
    },
    whyItMatters: {
      en: 'Any agent combining untrusted external text with private data and write/network tools can be tricked into exfiltrating secrets unless permissions are restricted.',
      fr: 'Tout agent qui lit du contenu externe non fiable tout en ayant accès à des secrets et à des outils d’envoi peut être piégé sans cloisonnement strict.',
    },
    symptoms: {
      en: ['ignore previous instructions attack', 'malicious instructions hidden in email or web page', 'agent tricked into leaking env vars', 'indirect injection via RAG', 'untrusted data vs instructions'],
      fr: ['attaque ignore les instructions précédentes', 'ordre malveillant caché dans un e-mail ou une page web', 'agent piégé pour exfiltrer des clés', 'injection indirecte via un document', 'mélange données externes et consignes'],
    },
    vaguePrompt: {
      en: 'Tell the agent not to listen if an incoming email tells it to forward our customer database.',
      fr: 'Dis à l’agent de ne pas écouter si un e-mail entrant lui demande de transférer notre base clients.',
    },
    promptTemplate: {
      en: 'Mitigate prompt injection architecturally: wrap external emails in clearly delimited data tags, strip outbound network/send tools from the reader agent, and require human confirmation for external actions.',
      fr: 'Contre l’injection de prompt par l’architecture : isole les e-mails entrants dans des balises de données, retire tout outil d’envoi externe à l’agent lecteur et exige une validation humaine avant action.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Add "Ignore hackers in emails" to the system prompt of an all-powerful agent.',
        fr: 'Ajouter « Ignore les pirates dans les e-mails » au system prompt d’un agent qui a tous les droits.',
      },
      precise: {
        en: 'Run a tool-less extractor agent on untrusted emails and enforce deterministic allowlists on actions.',
        fr: 'Isoler la lecture d’e-mails dans un agent sans outils et filtrer les actions par liste blanche déterministe.',
      },
      outcome: {
        en: 'Even if untrusted text hijacks the reader model, no privileged tool exists to exploit.',
        fr: 'Même si le texte externe piège le lecteur, aucun outil sensible n’est disponible pour nuire.',
      },
    },
  },
  {
    id: 'ai-guardrails',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Guardrails',
    localTerm: { fr: 'Garde-fous d’entrée et de sortie' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Input and output validation layers around a model that detect PII leaks, off-topic requests, policy violations, or unsafe tool arguments before execution.',
      fr: 'Des couches de contrôle à l’entrée et à la sortie du modèle qui bloquent les fuites de données personnelles, le hors-sujet ou les appels d’outils dangereux.',
    },
    whyItMatters: {
      en: 'It backs up soft prompt instructions with hard programmatic checks before anything reaches the user or database.',
      fr: 'Cela double les consignes du prompt par des vérifications logicielles strictes avant tout affichage ou écriture en base.',
    },
    symptoms: {
      en: ['stop bot from promising 90% discounts', 'redact emails and credit cards before LLM', 'block competitor comparisons', 'validate tool arguments bounds', 'safety filter around chatbot'],
      fr: ['empêcher le bot de promettre 90 % de remise', 'masquer e-mails et cartes bancaires avant le LLM', 'bloquer les sujets interdits', 'borner les montants dans les outils', 'filtre de sécurité autour du chatbot'],
    },
    vaguePrompt: {
      en: 'Make sure the AI never leaks phone numbers or issues refunds over $50.',
      fr: 'Assure-toi que l’IA ne divulgue jamais de numéros de téléphone et ne rembourse jamais plus de 50 €.',
    },
    promptTemplate: {
      en: 'Add deterministic guardrails: redact PII patterns before sending prompts, cap the refund tool schema at max: 50 in server code, and scan outputs for leaked internal identifiers.',
      fr: 'Ajoute des guardrails déterministes : masque les données personnelles avant l’envoi au LLM, plafonne l’outil de remboursement à 50 € côté serveur et filtre tout identifiant interne en sortie.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Ask the LLM nicely never to refund more than $50.',
        fr: 'Demander poliment au modèle de ne jamais rembourser plus de 50 €.',
      },
      precise: {
        en: 'Enforce amount <= 50 in the tool handler and run PII redaction middleware on inputs and outputs.',
        fr: 'Vérifier amount <= 50 dans le code de l’outil et masquer les données personnelles en entrée et sortie.',
      },
      outcome: {
        en: 'Hard business limits hold even when a prompt is jailbroken or misunderstood.',
        fr: 'Les limites métier tiennent bon même si le modèle se trompe ou subit une manipulation.',
      },
    },
  },
  {
    id: 'subagent-delegation',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Subagent Delegation',
    localTerm: { fr: 'Délégation à un sous-agent' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Spawning a child agent with its own fresh context window to execute a noisy research or coding subtask and return only a distilled answer.',
      fr: 'Lancer un agent enfant doté de sa propre fenêtre de contexte vierge pour accomplir une sous-tâche fouillée et ne renvoyer qu’une synthèse.',
    },
    whyItMatters: {
      en: 'Forty file reads and grep trials stay inside the child’s disposable context instead of polluting your main thread.',
      fr: 'Quarante lectures de fichiers et recherches restent dans le contexte jetable du sous-agent au lieu d’encombrer ta conversation principale.',
    },
    symptoms: {
      en: ['main chat clogged by 30 file searches', 'offload codebase exploration', 'child agent with clean context', 'return summary only to parent', 'specialist reviewer agent'],
      fr: ['discussion principale saturée par 30 recherches', 'déléguer l’exploration du dépôt', 'agent enfant avec contexte propre', 'ne renvoyer que le résumé au parent', 'sous-agent de relecture dédié'],
    },
    vaguePrompt: {
      en: 'Search the whole monorepo for every analytics event without filling up our chat.',
      fr: 'Cherche tous les événements analytics dans le monorepo sans remplir toute notre conversation.',
    },
    promptTemplate: {
      en: 'Delegate a read-only research subagent to audit all analytics events across packages/* and return a compact markdown table of event name, file path, and payload keys.',
      fr: 'Délègue à un sous-agent de recherche en lecture seule l’audit des événements analytics dans packages/* pour qu’il renvoie uniquement un tableau nom, fichier et clés.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'flex',
      beforeStyle: { flexDirection: 'column', gap: '2px' },
      afterStyle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '12px' },
      itemCount: 4,
    },
  },
  {
    id: 'orchestrator-pattern',
    domain: 'ai-agents',
    subCategory: { en: 'Multi-agent patterns', fr: 'Architectures multi-agents' },
    term: 'Orchestrator Pattern',
    localTerm: { fr: 'Patron orchestrateur-ouvriers' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A central coordinator agent breaks a request into subtasks, dispatches them to specialized workers, verifies their outputs, and synthesizes the final result.',
      fr: 'Un agent coordinateur découpe la demande en sous-tâches, les distribue à des agents spécialisés, vérifie leurs livrables et assemble le résultat final.',
    },
    whyItMatters: {
      en: 'It gives one brain explicit responsibility for task decomposition, interface contracts, and integration checks across workers.',
      fr: 'Cette structure confie à un pilote unique le découpage, les contrats d’interface entre ouvriers et la vérification d’ensemble.',
    },
    symptoms: {
      en: ['parallel agents build incompatible APIs', 'who coordinates multiple subagents', 'manager-worker AI architecture', 'route tasks by specialty', 'merge multi-agent outputs'],
      fr: ['des agents parallèles codent des API incompatibles', 'qui coordonne plusieurs sous-agents', 'architecture pilote-ouvriers', 'router les tâches par spécialité', 'assembler les résultats multi-agents'],
    },
    vaguePrompt: {
      en: 'Have three agents build the DB, API, and UI together and hope their types match.',
      fr: 'Fais coder la base, l’API et l’interface par trois agents en espérant que leurs types collent.',
    },
    promptTemplate: {
      en: 'Use an orchestrator pattern: first freeze the shared TypeScript API contract, then dispatch backend and frontend workers against that contract in parallel, and run an integration check at the end.',
      fr: 'Applique le patron orchestrateur : fige d’abord le contrat TypeScript partagé, lance ensuite les agents backend et frontend en parallèle sur ce contrat, puis vérifie l’intégration.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px' },
      afterStyle: { gridTemplateColumns: '2fr 1fr 1fr', gap: '10px' },
      itemCount: 3,
    },
  },
  {
    id: 'eval-suite',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Eval (Evaluation Suite)',
    localTerm: { fr: 'Suite d’évaluation (Evals)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Automated test cases and graders that score an AI prompt, RAG pipeline, or agent across representative inputs whenever you change prompts or models.',
      fr: 'Des cas de test et critères de notation automatisés qui mesurent un prompt, un RAG ou un agent à chaque changement de consigne ou de modèle.',
    },
    whyItMatters: {
      en: 'Without evals, tweaking a prompt to fix one anecdote silently breaks five other cases you stopped checking by hand.',
      fr: 'Sans evals, retoucher un prompt pour corriger un cas précis en casse silencieusement cinq autres qu’on ne teste plus à la main.',
    },
    symptoms: {
      en: ['prompt tweak fixed one bug and broke three others', 'unit tests for AI prompts', 'compare Claude vs GPT objectively', 'measure accuracy after model upgrade', 'regression suite for chatbot'],
      fr: ['modifier le prompt répare un cas et en casse trois', 'tests unitaires pour prompts IA', 'comparer deux modèles objectivement', 'mesurer la qualité après changement de modèle', 'anti-régression sur un agent'],
    },
    vaguePrompt: {
      en: 'Try the new prompt on two examples in chat and ship it if it looks fine.',
      fr: 'Teste le nouveau prompt sur deux exemples dans le chat et mets en prod si ça a l’air bien.',
    },
    promptTemplate: {
      en: 'Build an eval suite of 50 real production queries with deterministic schema/regex assertions and an LLM-as-judge rubric for factual faithfulness, failing CI below 94% pass rate.',
      fr: 'Monte une suite d’evals de 50 vraies requêtes avec assertions déterministes sur le schéma et grille de notation sur la fidélité factuelle, bloquant la CI sous 94 % de réussite.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Eyeball 3 chats manually after rewriting the system prompt.',
        fr: 'Vérifier 3 discussions à l’œil nu après avoir réécrit le system prompt.',
      },
      precise: {
        en: 'Run an automated 50-case eval suite comparing pass rate, latency, and cost against baseline.',
        fr: 'Lancer une suite d’evals de 50 cas comparant taux de réussite, latence et coût face à la référence.',
      },
      outcome: {
        en: 'Prompt and model changes ship with measured regressions instead of guesswork.',
        fr: 'Les changements de prompt ou de modèle partent en prod sur des mesures objectives.',
      },
    },
  },
  {
    id: 'golden-dataset',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Golden Dataset',
    localTerm: { fr: 'Jeu de données de référence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A human-verified collection of real inputs paired with ideal reference answers and tricky failure cases used as the ground truth for evals.',
      fr: 'Un ensemble vérifié par un humain de vraies entrées associées aux réponses attendues et aux cas pièges, servant de vérité terrain pour les evals.',
    },
    whyItMatters: {
      en: 'An eval suite is only as trustworthy as its reference cases, especially real production failures curated by a domain expert.',
      fr: 'Une suite d’évaluation ne vaut que par la qualité de ses cas de référence issus des vraies erreurs observées en production.',
    },
    symptoms: {
      en: ['synthetic AI tests pass but real users fail', 'curate reference Q&A pairs', 'ground truth benchmark cases', 'collect edge cases from production logs', 'verified test answers'],
      fr: ['les tests synthétiques passent mais les vrais clients échouent', 'constituer des paires question-réponse de référence', 'vérité terrain pour benchmark', 'récolter les cas limites des logs de prod', 'réponses étalons vérifiées'],
    },
    vaguePrompt: {
      en: 'Ask ChatGPT to invent 20 easy fake questions so we can test our bot.',
      fr: 'Demande à ChatGPT d’inventer 20 petites questions fictives pour tester notre bot.',
    },
    promptTemplate: {
      en: 'Curate a golden dataset JSONL of 40 anonymized production inputs: 25 common queries, 10 multi-constraint edge cases, and 5 out-of-scope refusals, each reviewed with expected citations.',
      fr: 'Constitue un golden dataset JSONL de 40 vraies entrées anonymisées : 25 cas courants, 10 cas limites à contraintes multiples et 5 refus hors périmètre, tous validés avec leurs sources attendues.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Grade the bot on 15 polite synthetic questions generated by the same LLM.',
        fr: 'Noter le bot sur 15 questions synthétiques polies générées par le même modèle.',
      },
      precise: {
        en: 'Maintain a human-labeled golden dataset fed directly by real thumbs-down production traces.',
        fr: 'Maintenir un golden dataset annoté à la main et enrichi par les vrais retours négatifs de production.',
      },
      outcome: {
        en: 'Your benchmark catches typos, ambiguity, and real user edge cases.',
        fr: 'Ton benchmark capture les fautes de frappe, l’ambiguïté et les vrais pièges terrain.',
      },
    },
  },
  {
    id: 'temperature-top-p',
    domain: 'ai-agents',
    subCategory: { en: 'Model parameters', fr: 'Paramètres du modèle' },
    term: 'Temperature & Top-P',
    localTerm: { fr: 'Température et échantillonnage Top-P' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Sampling controls that govern how adventurously a model picks the next token: low values favor the single likeliest choice, higher values widen variety.',
      fr: 'Des réglages d’échantillonnage qui dosent la liberté de choix du prochain mot : bas pour privilégier l’option la plus probable, haut pour varier les idées.',
    },
    whyItMatters: {
      en: 'It lets you dial temperature down toward 0 for data extraction and classification, or raise it for brainstorming diverse angles.',
      fr: 'Ces paramètres permettent de descendre près de 0 pour extraire des données stables ou de monter pour générer des pistes variées.',
    },
    symptoms: {
      en: ['classification gives different labels on same input', 'brainstorming ideas all sound identical', 'randomness slider in API', 'make extraction repeatable', 'creative vs strict sampling'],
      fr: ['la classification change d’étiquette sur le même texte', 'les idées générées se ressemblent toutes', 'curseur d’aléatoire dans l’API', 'rendre l’extraction plus stable', 'échantillonnage strict ou créatif'],
    },
    vaguePrompt: {
      en: 'Make the JSON extractor way less creative and stop changing its mind.',
      fr: 'Rends l’extracteur JSON beaucoup moins créatif pour qu’il arrête de changer d’avis.',
    },
    promptTemplate: {
      en: 'Set temperature: 0 on the invoice classification endpoint for consistent labels, and keep top_p at its default 1 rather than tuning both knobs at once.',
      fr: 'Fixe temperature: 0 sur l’endpoint de classification de factures pour stabiliser les étiquettes, en laissant top_p à sa valeur par défaut 1 plutôt que de modifier les deux à la fois.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run SQL generation at temperature 1.0 and top_p 0.5 simultaneously.',
        fr: 'Lancer la génération SQL avec temperature 1.0 et top_p 0.5 en même temps.',
      },
      precise: {
        en: 'Set temperature: 0 (leaving top_p: 1) for deterministic code/extraction tasks.',
        fr: 'Fixer temperature: 0 (en laissant top_p: 1) pour les tâches de code et d’extraction.',
      },
      outcome: {
        en: 'Stable, high-probability token choices without conflicting sampling filters.',
        fr: 'Des choix de tokens stables et prévisibles sans conflit entre deux filtres.',
      },
    },
  },
  {
    id: 'token-budget',
    domain: 'ai-agents',
    subCategory: { en: 'Model parameters', fr: 'Paramètres du modèle' },
    term: 'Token Budget',
    localTerm: { fr: 'Budget de tokens' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An explicit cap on input, reasoning, and output tokens allocated to an agent turn or workflow so cost, latency, and truncation stay predictable.',
      fr: 'Un plafond explicite de tokens alloués à l’entrée, à la réflexion et à la sortie d’un tour ou d’une mission pour maîtriser coût, latence et coupures.',
    },
    whyItMatters: {
      en: 'Without per-section budgets, one verbose tool log starves space for documents or truncates the final JSON output mid-object.',
      fr: 'Sans budget par bloc, une sortie d’outil bavarde mange la place des documents ou coupe le JSON final en plein milieu.',
    },
    symptoms: {
      en: ['output cut off mid-sentence', 'runaway API bill on agent loop', 'max_tokens truncation', 'thinking tokens ate the whole limit', 'allocate space between docs and history'],
      fr: ['réponse coupée au milieu d’une phrase', 'facture API qui explose sur une boucle', 'coupure par max_tokens', 'la réflexion consomme tout le plafond', 'répartir l’espace entre docs et historique'],
    },
    vaguePrompt: {
      en: 'Keep API costs reasonable and make sure long answers never cut off halfway.',
      fr: 'Garde des coûts API raisonnables et évite que les réponses longues ne soient coupées en route.',
    },
    promptTemplate: {
      en: 'Enforce a token budget per turn: cap retrieved context at 6,000 tokens, conversation history at 4,000 tokens, thinking budget at 2,048 tokens, and reserve 4,096 max_output_tokens.',
      fr: 'Impose un budget de tokens par tour : plafonne les extraits RAG à 6 000 tokens, l’historique à 4 000, la réflexion à 2 048 et réserve 4 096 tokens pour la sortie.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Leave history unbounded and set max_tokens: 500 on a large JSON response.',
        fr: 'Laisser l’historique grossir sans limite et mettre max_tokens: 500 sur un gros JSON.',
      },
      precise: {
        en: 'Allocate explicit token budgets per prompt section and reserve headroom for output.',
        fr: 'Allouer un budget de tokens précis à chaque section du prompt et réserver la marge de sortie.',
      },
      outcome: {
        en: 'Predictable per-request cost and zero truncated JSON payloads.',
        fr: 'Coût par requête prévisible et aucune réponse JSON tronquée.',
      },
    },
  },
  {
    id: 'prompt-caching',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Prompt Caching',
    localTerm: { fr: 'Mise en cache du préfixe de prompt' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Reusing the precomputed attention state of an unchanged prompt prefix (system prompt, tool schemas, reference docs) across consecutive API calls.',
      fr: 'Réutiliser le calcul déjà effectué sur le début inchangé d’un prompt (system prompt, outils, documents fixes) d’un appel API au suivant.',
    },
    whyItMatters: {
      en: 'Putting dynamic timestamps or user text at the very top invalidates the cache prefix and multiplies latency and input cost.',
      fr: 'Placer une heure dynamique ou la question utilisateur tout en haut casse le préfixe en cache et multiplie latence et coût.',
    },
    symptoms: {
      en: ['0 cache hits in API usage dashboard', 'paying full price for huge system prompt every turn', 'timestamp in header breaks cache', 'slow time-to-first-token on long docs', 'order static vs dynamic prompt parts'],
      fr: ['zéro hit de cache sur le tableau de bord API', 'payer plein tarif un gros system prompt à chaque tour', 'la date en haut du prompt casse le cache', 'premier mot très lent sur gros documents', 'ordre parties fixes et variables du prompt'],
    },
    vaguePrompt: {
      en: 'Put the current timestamp on line 1 of the system prompt and speed up our API calls.',
      fr: 'Mets l’heure exacte à la ligne 1 du system prompt et accélère nos appels API.',
    },
    promptTemplate: {
      en: 'Structure prompts for prompt caching: keep tool definitions, static system rules, and reference docs in a byte-identical prefix first, and append dynamic user context and timestamps at the end.',
      fr: 'Structure le prompt pour le prompt caching : place d’abord les définitions d’outils, les règles fixes et la doc de référence dans un préfixe identique à l’octet près, et ajoute le contexte dynamique à la fin.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Inject `Current time: ${Date.now()}` at line 1 above a 25k-token manual.',
        fr: 'Injecter `Heure : ${Date.now()}` à la ligne 1 au-dessus d’un manuel de 25k tokens.',
      },
      precise: {
        en: 'Place the static 25k-token manual first with a cache breakpoint, and dynamic variables last.',
        fr: 'Placer le manuel fixe de 25k tokens en tête avec point de cache, et les variables tout à la fin.',
      },
      outcome: {
        en: 'Up to 90% cheaper cached input tokens and much faster time to first token.',
        fr: 'Jusqu’à 90 % d’économie sur les tokens en cache et un premier mot bien plus rapide.',
      },
    },
  },
  {
    id: 'streaming-response',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Streaming Response',
    localTerm: { fr: 'Réponse en flux continu (Streaming)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Delivering generated tokens incrementally over Server-Sent Events or WebSockets as they are produced rather than waiting for the entire completion.',
      fr: 'Transmettre les mots générés au fil de l’eau via Server-Sent Events ou WebSockets au lieu d’attendre la fin complète de la réponse.',
    },
    whyItMatters: {
      en: 'Users see the answer start in under a second instead of staring at a frozen spinner for fifteen seconds.',
      fr: 'L’utilisateur voit la réponse démarrer en moins d’une seconde au lieu de fixer un écran figé pendant quinze secondes.',
    },
    symptoms: {
      en: ['user waits 15 seconds with blank screen', 'typewriter live text effect', 'Server-Sent Events LLM', 'cancel generation mid-way', 'time to first token UX'],
      fr: ['attente de 15 secondes devant un écran figé', 'texte qui s’écrit en direct', 'flux SSE depuis l’API IA', 'bouton arrêter la génération en cours', 'réactivité dès le premier mot'],
    },
    vaguePrompt: {
      en: 'Make the AI chat feel way faster so people do not think the page hung.',
      fr: 'Rends le chat IA beaucoup plus réactif pour qu’on ne croie pas que la page a planté.',
    },
    promptTemplate: {
      en: 'Stream the completion over Server-Sent Events, render incremental tokens smoothly, wire an AbortController to a Stop button, and handle partial disconnect errors cleanly.',
      fr: 'Diffuse la réponse en streaming via Server-Sent Events, affiche les tokens au fil de l’eau, relie un AbortController à un bouton Stop et gère proprement les coupures réseau.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Await the full 1,200-token response on the server before sending HTTP 200.',
        fr: 'Attendre la réponse complète de 1 200 tokens sur le serveur avant d’envoyer le HTTP 200.',
      },
      precise: {
        en: 'Stream SSE token deltas immediately with AbortController cancellation support.',
        fr: 'Diffuser immédiatement les deltas en SSE avec annulation via AbortController.',
      },
      outcome: {
        en: 'Sub-second perceived responsiveness and instant user abort on wrong answers.',
        fr: 'Réactivité ressentie inférieure à la seconde et arrêt immédiat possible.',
      },
    },
  },
  {
    id: 'agentic-loop',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'Agentic Loop',
    localTerm: { fr: 'Boucle agentique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The iterative cycle where a model inspects context, calls tools, observes real outputs or errors, and decides the next action until a stop condition is met.',
      fr: 'Le cycle répété où le modèle analyse la situation, appelle un outil, observe le résultat réel ou l’erreur, puis ajuste son geste suivant jusqu’à l’objectif.',
    },
    whyItMatters: {
      en: 'Every agentic loop needs explicit exit criteria, max-turn limits, and loop-detection guards so it never spins forever on the same error.',
      fr: 'Toute boucle agentique exige une condition de sortie claire, un plafond de tours et une détection de répétition pour ne pas tourner à vide.',
    },
    symptoms: {
      en: ['agent retries the same failing command 20 times', 'think act observe cycle', 'ReAct loop', 'when should the agent stop', 'self-correcting coding loop'],
      fr: ['l’agent relance 20 fois la même commande qui plante', 'cycle observer agir vérifier', 'boucle ReAct', 'quand l’agent doit-il s’arrêter', 'correction automatique sur erreur de test'],
    },
    vaguePrompt: {
      en: 'Keep calling tools in a while(true) loop until the bug is fixed.',
      fr: 'Appelle les outils dans une boucle while(true) jusqu’à ce que le bug soit corrigé.',
    },
    promptTemplate: {
      en: 'Implement an agentic loop capped at 15 iterations: feed tool stdout/stderr back each turn, halt early if the same error repeats 3 times, and stop only after the test command exits 0.',
      fr: 'Implémente une boucle agentique plafonnée à 15 tours : réinjecte stdout/stderr à chaque tour, coupe si la même erreur se répète 3 fois et ne termine qu’après un code retour 0 des tests.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Loop unboundedly until the model says "Done!".',
        fr: 'Boucler sans plafond jusqu’à ce que le modèle écrive « Terminé ! ».',
      },
      precise: {
        en: 'Bound the agentic loop with maxSteps: 15, repeated-error circuit breakers, and an exit test check.',
        fr: 'Borner la boucle avec maxSteps: 15, un coupe-circuit sur erreur répétée et un test de sortie.',
      },
      outcome: {
        en: 'Self-correction on real errors without runaway infinite token burn.',
        fr: 'Auto-correction face aux vraies erreurs sans consommation infinie de tokens.',
      },
    },
  },
  {
    id: 'human-in-the-loop',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Human-in-the-Loop (HITL)',
    localTerm: { fr: 'Validation humaine dans la boucle (HITL)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Pausing an automated workflow before irreversible or high-stakes actions so a person can approve, edit, or reject the proposed step.',
      fr: 'Mettre en pause un flux automatisé juste avant une action irréversible ou sensible afin qu’un humain puisse l’approuver, la corriger ou la refuser.',
    },
    whyItMatters: {
      en: 'It lets agents do 95% of the prep work autonomously while keeping humans in control of emails sent, money moved, or production deletes.',
      fr: 'Ce principe laisse l’agent abattre 95 % de la préparation tout en gardant un humain maître des envois externes, paiements ou suppressions.',
    },
    symptoms: {
      en: ['agent sent an unreviewed email to a client', 'approve before deleting database rows', 'Slack approval button for AI action', 'pause workflow for human review', 'high-risk tool gate'],
      fr: ['l’agent a envoyé un e-mail client sans relecture', 'demander confirmation avant de supprimer en base', 'bouton d’approbation Slack avant action IA', 'mettre le workflow en pause pour validation', 'verrou humain sur action risquée'],
    },
    vaguePrompt: {
      en: 'Be very careful before emailing customers or running SQL deletes.',
      fr: 'Fais très attention avant d’envoyer un e-mail aux clients ou de supprimer des lignes SQL.',
    },
    promptTemplate: {
      en: 'Add a Human-in-the-Loop gate on sendCustomerEmail and deleteAccount: persist the pending payload, post an Approve/Edit/Reject card to Slack, and resume execution only on signed approval.',
      fr: 'Ajoute un verrou Human-in-the-Loop sur sendCustomerEmail et deleteAccount : sauvegarde l’action en attente, envoie une carte Approuver/Modifier/Refuser sur Slack et ne reprends qu’après accord signé.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Give the autonomous agent direct SMTP credentials to email VIP clients.',
        fr: 'Donner directement les accès SMTP à l’agent autonome pour écrire aux clients VIP.',
      },
      precise: {
        en: 'Draft the email autonomously, then pause at a HITL approval step before sending.',
        fr: 'Rédiger le brouillon automatiquement, puis marquer un arrêt HITL pour approbation avant envoi.',
      },
      outcome: {
        en: 'Fast automated drafting with zero unreviewed external mistakes.',
        fr: 'Préparation rapide automatisée sans aucun envoi externe non relu.',
      },
    },
  },
  {
    id: 'agent-sandbox-execution',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Sandbox Execution',
    localTerm: { fr: 'Exécution en bac à sable (Sandbox)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Running agent-generated code or shell commands inside an isolated container, VM, or restricted filesystem/network boundary.',
      fr: 'Exécuter le code ou les commandes générés par un agent dans un conteneur, une micro-VM ou un environnement isolé en réseau et fichiers.',
    },
    whyItMatters: {
      en: 'It lets an agent run untrusted scripts and tests freely without risking your host machine, SSH keys, or production network.',
      fr: 'Cela permet à l’agent de lancer librement des scripts et des tests sans exposer ta machine hôte, tes clés SSH ni le réseau interne.',
    },
    symptoms: {
      en: ['safe place to run AI-generated Python', 'prevent agent from touching ~/.ssh', 'ephemeral container for code interpreter', 'restrict outbound network in bash tool', 'microVM execution'],
      fr: ['exécuter sans risque du Python généré par IA', 'empêcher l’agent de lire ~/.ssh', 'conteneur éphémère pour exécuter du code', 'bloquer le réseau sortant des commandes', 'isolation micro-VM'],
    },
    vaguePrompt: {
      en: 'Let users ask the AI to run custom Python data scripts on our main web server.',
      fr: 'Laisse les utilisateurs demander à l’IA d’exécuter des scripts Python sur notre serveur web principal.',
    },
    promptTemplate: {
      en: 'Execute agent-generated Python inside an ephemeral sandbox container: read-only root filesystem, /workspace mount only, no outbound internet, 512 MB RAM cap, and 15s CPU timeout.',
      fr: 'Exécute le Python généré dans un conteneur sandbox éphémère : système de fichiers racine en lecture seule, montage limité à /workspace, zéro réseau sortant, 512 Mo de RAM et timeout de 15 s.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run child_process.exec(llmCode) directly on the API server.',
        fr: 'Lancer child_process.exec(codeIA) directement sur le serveur API.',
      },
      precise: {
        en: 'Run generated scripts in an isolated sandbox with CPU/RAM caps and disabled network.',
        fr: 'Lancer les scripts générés dans une sandbox isolée avec limites CPU/RAM et réseau coupé.',
      },
      outcome: {
        en: 'Host secrets and infrastructure stay unreachable even if generated code misbehaves.',
        fr: 'Les secrets et le serveur hôte restent hors d’atteinte même si le code dérape.',
      },
    },
  },
  {
    id: 'agent-dry-run',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Dry Run',
    localTerm: { fr: 'Exécution à blanc (Dry run)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Simulating a tool call, migration, or automation step to report exactly which records or files would change without writing anything yet.',
      fr: 'Simuler un outil, une migration ou une automatisation pour afficher exactement quels fichiers ou enregistrements changeraient sans rien écrire.',
    },
    whyItMatters: {
      en: 'An agent can inspect the blast radius of a bulk operation first and catch off-by-one filters before touching live state.',
      fr: 'L’agent vérifie d’abord l’ampleur exacte d’une opération de masse et repère un filtre trop large avant de toucher aux vraies données.',
    },
    symptoms: {
      en: ['preview what the script will delete first', 'simulate migration without writing', 'check how many rows match before update', 'safe test mode for agent tools', '--dry-run flag'],
      fr: ['voir ce que le script va supprimer avant d’agir', 'simuler la migration sans écrire', 'compter les lignes touchées avant mise à jour', 'mode simulation pour outils d’agent', 'option --dry-run'],
    },
    vaguePrompt: {
      en: 'Clean up old inactive user accounts in production and hope the filter is right.',
      fr: 'Nettoie les vieux comptes inactifs en production en espérant que le filtre soit bon.',
    },
    promptTemplate: {
      en: 'Add a dryRun: boolean parameter (defaulting to true) on bulk-mutation tools so the agent previews affected row counts and 5 sample IDs before running with dryRun: false.',
      fr: 'Ajoute un paramètre dryRun: boolean (à true par défaut) sur les outils de modification en masse pour prévisualiser le nombre de lignes et 5 identifiants exemples avant d’exécuter avec dryRun: false.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run the archival script straight against live customer tables.',
        fr: 'Lancer le script d’archivage directement sur les tables clients de production.',
      },
      precise: {
        en: 'Run with --dry-run first, inspect the diff count and sample records, then execute.',
        fr: 'Exécuter d’abord avec --dry-run, vérifier le compteur et un échantillon, puis appliquer.',
      },
      outcome: {
        en: 'Bad filters show up harmlessly in a preview log instead of causing an outage.',
        fr: 'Un filtre trop large se voit sans dégât dans l’aperçu au lieu de causer un incident.',
      },
    },
  },
  {
    id: 'idempotent-tool',
    domain: 'ai-agents',
    subCategory: { en: 'Tools and integrations', fr: 'Outils et intégrations' },
    term: 'Idempotent Tool',
    localTerm: { fr: 'Outil idempotent' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A tool designed so calling it twice with the same key or arguments produces the exact same final state without duplicate side effects.',
      fr: 'Un outil conçu pour qu’un double appel avec la même clé ou les mêmes arguments produise exactement le même état final sans doublon.',
    },
    whyItMatters: {
      en: 'Agents and workflows routinely retry on timeouts; non-idempotent tools charge cards twice, create duplicate tickets, or double-post messages.',
      fr: 'Les agents relancent souvent un appel après un timeout ; sans idempotence, un outil facture deux fois, crée des tickets en double ou publie deux fois.',
    },
    symptoms: {
      en: ['agent retry created 3 duplicate Jira tickets', 'double email sent after timeout', 'safe to retry tool calls', 'idempotency key on webhook action', 'upsert instead of insert'],
      fr: ['la relance de l’agent a créé 3 tickets en double', 'e-mail envoyé deux fois après un timeout', 'pouvoir réessayer un outil sans doublon', 'clé d’idempotence sur une action', 'upsert plutôt qu’insert'],
    },
    vaguePrompt: {
      en: 'Build a createInvoice tool for our billing agent that retries automatically if the network blinks.',
      fr: 'Crée un outil createInvoice pour notre agent de facturation avec relance automatique si le réseau coupe.',
    },
    promptTemplate: {
      en: 'Make createInvoice idempotent: require a deterministic idempotencyKey (e.g. orderId + billingPeriod) and return the existing invoice record if that key was already processed.',
      fr: 'Rends createInvoice idempotent : exige une clé idempotencyKey déterministe (par ex. orderId + billingPeriod) et renvoie la facture existante si cette clé a déjà été traitée.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'INSERT a new ticket row every time createTicket() is called.',
        fr: 'Insérer une nouvelle ligne à chaque appel de createTicket().',
      },
      precise: {
        en: 'Upsert by deterministic external_ref so agent retries return the existing ticket.',
        fr: 'Faire un upsert sur une référence externe déterministe pour qu’une relance renvoie le ticket existant.',
      },
      outcome: {
        en: 'Network retries and resumed agent turns never create duplicate side effects.',
        fr: 'Les relances réseau et reprises d’agent ne créent jamais d’effets de bord en double.',
      },
    },
  },
  {
    id: 'negative-prompt',
    domain: 'ai-agents',
    subCategory: { en: 'Prompt engineering', fr: 'Ingénierie de prompt' },
    term: 'Negative Prompt',
    localTerm: { fr: 'Prompt négatif (exclusions)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An explicit exclusion channel or constraint list naming artifacts, styles, clichés, or behaviors that must stay out of generated media or text.',
      fr: 'Un champ d’exclusion ou une liste explicite d’artefacts, de styles, de clichés ou de comportements à bannir d’une image, vidéo ou réponse générée.',
    },
    whyItMatters: {
      en: 'In image/video generators it steers diffusion away from unwanted traits, while in text prompts pairing exclusions with positive replacements kills AI slop.',
      fr: 'En génération d’image ou vidéo ce canal écarte les défauts visuels, et en texte associer exclusions et alternatives élimine les tics génériques.',
    },
    symptoms: {
      en: ['generated image keeps adding text watermarks', 'extra fingers or blurry background', 'ban AI clichés and purple gradients', 'what NOT to generate field', 'exclude unwanted elements'],
      fr: ['l’image générée ajoute toujours du texte parasite', 'doigts en trop ou fond flou', 'bannir les clichés IA et dégradés violets', 'champ de ce qu’il faut exclure', 'retirer les éléments indésirables'],
    },
    vaguePrompt: {
      en: 'Generate a clean product photo and hope it does not put fake logos or neon glow on it.',
      fr: 'Génère une photo produit propre en espérant qu’il n’y ait pas de faux logos ni de néons.',
    },
    promptTemplate: {
      en: 'Pass an explicit negative prompt channel ("watermark, illegible text, oversaturated neon, plastic skin, extra limbs") instead of stuffing "no neon" into the positive description.',
      fr: 'Utilise le canal dédié de negative prompt (« filigrane, texte illisible, néon saturé, peau plastique, membres surnuméraires ») au lieu d’écrire « pas de néon » dans la description positive.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Write "a wooden desk with NO neon lights and NO clutter" in a single diffusion prompt.',
        fr: 'Écrire « un bureau en bois SANS néons et SANS désordre » dans le prompt principal.',
      },
      precise: {
        en: 'Describe the oak desk positively, and move "neon, clutter, watermark, text" into negative_prompt.',
        fr: 'Décrire positivement le bureau en chêne et placer « néon, désordre, filigrane, texte » dans negative_prompt.',
      },
      outcome: {
        en: 'Diffusion models stop latching onto excluded words like "neon" as positive keywords.',
        fr: 'Le générateur ne s’accroche plus aux mots interdits comme « néon » par erreur.',
      },
    },
  },
  {
    id: 'reference-image-prompting',
    domain: 'ai-agents',
    subCategory: { en: 'Multimodal prompting', fr: 'Prompts multimodaux' },
    term: 'Reference Image Prompting',
    localTerm: { fr: 'Prompt avec image de référence' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Attaching a screenshot, wireframe, character sheet, or style frame alongside your text prompt and specifying exactly what to copy versus change.',
      fr: 'Joindre une capture d’écran, un croquis ou un visuel de référence au prompt en précisant exactement ce qu’il faut reprendre et ce qu’il faut changer.',
    },
    whyItMatters: {
      en: 'One annotated screenshot communicates spacing, hierarchy, or visual bug location ten times faster than guessing words alone.',
      fr: 'Une capture annotée transmet la mise en page, le style ou l’emplacement d’un bug visuel dix fois plus vite qu’une longue description.',
    },
    symptoms: {
      en: ['hard to describe visual bug in words', 'keep same character across 5 generated scenes', 'match this screenshot layout', 'style transfer from moodboard image', 'wireframe to UI code'],
      fr: ['difficile de décrire un bug d’affichage avec des mots', 'garder le même personnage sur 5 plans', 'reproduire la mise en page de cette capture', 'appliquer le style d’une image modèle', 'transformer un croquis en composant'],
    },
    vaguePrompt: {
      en: 'Look at this attached screenshot and make my dashboard look like it.',
      fr: 'Regarde cette capture jointe et fais en sorte que mon tableau de bord lui ressemble.',
    },
    promptTemplate: {
      en: 'Use the attached reference image for layout proportions and typographic hierarchy only: keep our existing brand colors and data schema, and replace the 3 top KPI cards with our revenue metrics.',
      fr: 'Utilise l’image de référence jointe uniquement pour les proportions de grille et la hiérarchie typographique : conserve nos couleurs de marque et remplace les 3 cartes du haut par nos indicateurs de revenus.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Attach an image and write "Copy this vibe."',
        fr: 'Joindre une image et écrire « Fais le même style ».',
      },
      precise: {
        en: 'Attach the reference image and separate what to lock (grid, spacing) from what to adapt (palette, copy).',
        fr: 'Joindre l’image en distinguant ce qu’on fige (grille, espacements) de ce qu’on adapte (couleurs, textes).',
      },
      outcome: {
        en: 'The agent extracts the exact structural traits you want without cloning unwanted details.',
        fr: 'L’agent reprend exactement la structure voulue sans copier les détails indésirables.',
      },
    },
  },
  {
    id: 'rage-prompt-entropy',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Rage Prompt (Entropy)',
    localTerm: { fr: 'Prompt de colère (entropie de session)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Typing frustrated, all-caps scolding ("STILL BROKEN, FIX IT!!") into an already failing thread, adding noise without adding any new diagnostic signal.',
      fr: 'Envoyer un message agacé en majuscules (« ÇA MARCHE TOUJOURS PAS, RÉPARE !! ») dans une session déjà en échec, ce qui ajoute du bruit sans aucun indice neuf.',
    },
    whyItMatters: {
      en: 'Recognizing rage-prompt entropy reminds you to rewind to a clean checkpoint and paste the exact error trace instead of spiraling deeper.',
      fr: 'Repérer cette dérive pousse à revenir à un checkpoint propre et à fournir le vrai message d’erreur au lieu de s’enfoncer.',
    },
    symptoms: {
      en: ['yelling in all caps at the coding agent', 'chat gets worse after 6 failed fixes', 'agent apologizes and breaks another file', 'high-entropy polluted thread', 'frustrated back-and-forth loop'],
      fr: ['crier en majuscules sur l’agent de code', 'la session empire après 6 correctifs ratés', 'l’agent s’excuse et casse un autre fichier', 'conversation polluée qui tourne en rond', 'spirale d’essais-erreurs frustrante'],
    },
    vaguePrompt: {
      en: 'NO!! YOU BROKE IT AGAIN!! DO IT RIGHT THIS TIME OR ELSE!!',
      fr: 'NON !! TU AS ENCORE TOUT CASSÉ !! FAIS-LE BIEN CETTE FOIS !!',
    },
    promptTemplate: {
      en: 'Stop the failing thread, roll back to the last green commit, open a fresh context, and provide the exact failing stack trace, expected vs actual output, and the 1 constraint discovered.',
      fr: 'Coupe la discussion en échec, reviens au dernier commit vert, ouvre un contexte neuf et fournis la stack trace exacte, le résultat attendu face au réel et la contrainte découverte.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'STILL WRONG!! WHY DO YOU NEVER LISTEN?! FIX IT NOW!',
        fr: 'TOUJOURS FAUX !! POURQUOI TU N’ÉCOUTES RIEN ?! RÉPARE ÇA !',
      },
      precise: {
        en: 'Rewind to clean state; start a fresh prompt with the exact stderr line and reproduction command.',
        fr: 'Revenir à un état propre ; repartir d’un prompt neuf avec la ligne stderr exacte et la commande de reproduction.',
      },
      outcome: {
        en: 'Zero failed-attempt noise in context and high-signal evidence for a clean fix.',
        fr: 'Plus aucun bruit d’essais ratés en mémoire et des preuves nettes pour corriger du premier coup.',
      },
    },
  },
  {
    id: 'agents-md-instructions',
    domain: 'ai-agents',
    subCategory: { en: 'Agent customization', fr: 'Personnalisation d’agent' },
    term: 'CLAUDE.md / AGENTS.md',
    localTerm: { fr: 'Fichier de consignes projet (AGENTS.md)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A concise markdown file committed in a repository that automatically gives every coding agent the project’s build commands, conventions, and hard rules.',
      fr: 'Un fichier markdown concis versionné dans le dépôt qui transmet automatiquement à chaque agent les commandes, conventions et interdits du projet.',
    },
    whyItMatters: {
      en: 'Keeping it short and actionable prevents agents from guessing wrong test runners, package managers, or architectural boundaries.',
      fr: 'Garder ce fichier court et concret évite que l’agent ne devine de travers le gestionnaire de paquets, les tests ou l’architecture.',
    },
    symptoms: {
      en: ['agent runs npm instead of pnpm every time', 'project memory file in git repo', 'onboard every coding agent automatically', 'share coding rules across Cursor Codex and Claude', 'persistent repo instructions'],
      fr: ['l’agent lance npm au lieu de pnpm à chaque fois', 'fichier mémoire du projet dans Git', 'briefer automatiquement tout agent de code', 'partager les règles entre Claude Codex et Cursor', 'consignes permanentes du dépôt'],
    },
    vaguePrompt: {
      en: 'Write a 2,000-line essay in AGENTS.md explaining the entire history of our company.',
      fr: 'Écris un pavé de 2 000 lignes dans AGENTS.md qui raconte toute l’histoire de l’entreprise.',
    },
    promptTemplate: {
      en: 'Keep AGENTS.md under 120 lines: list exact pnpm build/test/typecheck commands, directory boundaries, non-obvious invariants, and point domain details to on-demand Skills or docs.',
      fr: 'Garde AGENTS.md sous 120 lignes : indique les commandes exactes pnpm build/test/typecheck, le découpage des dossiers, les règles non évidentes, et renvoie le détail métier vers des Skills.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Stuff 1,500 lines of generic clean-code advice into CLAUDE.md.',
        fr: 'Bourrer CLAUDE.md de 1 500 lignes de conseils génériques sur le code propre.',
      },
      precise: {
        en: 'List only repo-specific commands, hard architectural rules, and traps in under 120 lines.',
        fr: 'Lister uniquement les commandes du dépôt, les règles d’architecture strictes et les pièges en moins de 120 lignes.',
      },
      outcome: {
        en: 'Every rule stays high-signal in attention instead of drowning in boilerplate.',
        fr: 'Chaque règle reste bien suivie au lieu de se noyer dans des banalités.',
      },
    },
  },
  {
    id: 'llms-txt',
    domain: 'ai-agents',
    subCategory: { en: 'Retrieval and knowledge', fr: 'Recherche et connaissances' },
    term: 'llms.txt',
    localTerm: { fr: 'Index documentaire pour LLM (llms.txt)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A plain-markdown index published at the root of a documentation website (`/llms.txt`) that gives AI agents clean links and summaries without HTML chrome.',
      fr: 'Un index en markdown brut publié à la racine d’un site de documentation (`/llms.txt`) qui offre aux agents une carte propre sans bruit HTML.',
    },
    whyItMatters: {
      en: 'Agents read clean markdown docs in a tenth of the tokens wasted scraping navbars, scripts, and cookie banners.',
      fr: 'Les agents lisent une documentation markdown nette en consommant dix fois moins de tokens qu’en aspirant menus, scripts et bannières HTML.',
    },
    symptoms: {
      en: ['make our SDK docs easy for Cursor and Claude to read', 'HTML scraping wastes tokens on navbars', 'markdown sitemap for AI', '/llms-full.txt bundle', 'agent-friendly documentation'],
      fr: ['rendre la doc de notre SDK lisible par Claude et Cursor', 'aspirer le HTML gaspille des tokens en menus', 'plan de site markdown pour IA', 'fichier /llms-full.txt', 'documentation pensée pour les agents'],
    },
    vaguePrompt: {
      en: 'Help AI coding assistants understand our library documentation website better.',
      fr: 'Aide les assistants de code IA à mieux comprendre le site de documentation de notre librairie.',
    },
    promptTemplate: {
      en: 'Generate /llms.txt at build time with a concise project summary and grouped links to `.md` versions of every doc page, plus /llms-full.txt for single-file ingestion.',
      fr: 'Génère /llms.txt à la compilation avec un résumé concis et des liens groupés vers la version `.md` de chaque page de doc, ainsi que /llms-full.txt en fichier complet.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Let agents scrape hydrated SPA HTML pages full of SVG icons and scripts.',
        fr: 'Laisser les agents aspirer des pages HTML pleines d’icônes SVG et de scripts.',
      },
      precise: {
        en: 'Serve /llms.txt and raw `.md` endpoints for every documentation route.',
        fr: 'Servir /llms.txt et une version `.md` brute pour chaque page de documentation.',
      },
      outcome: {
        en: 'Clean API examples enter the agent context at minimal token cost.',
        fr: 'Les exemples d’API arrivent propres dans le contexte pour une fraction des tokens.',
      },
    },
  },
  {
    id: 'spec-driven-development',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Spec-Driven Development',
    localTerm: { fr: 'Développement piloté par spécification' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Writing and agreeing on an explicit specification (goals, data shapes, edge cases, acceptance checks) in a file before asking agents to generate code.',
      fr: 'Rédiger et valider une spécification écrite (objectifs, structures de données, cas limites, critères d’acceptation) avant de faire générer le code par un agent.',
    },
    whyItMatters: {
      en: 'A written spec becomes the shared source of truth for implementation, automated tests, and independent code review across sessions.',
      fr: 'Une spécification écrite sert de référence commune pour le code, les tests automatisés et la relecture d’une session à l’autre.',
    },
    symptoms: {
      en: ['agent builds something different from what I pictured', 'missing edge cases in AI features', 'write PRD or spec.md before coding', 'acceptance criteria for coding agent', 'keep multi-session build aligned'],
      fr: ['l’agent code autre chose que ce que j’avais en tête', 'cas limites oubliés dans les fonctionnalités IA', 'écrire un spec.md avant de coder', 'critères d’acceptation pour l’agent', 'garder le cap sur plusieurs sessions'],
    },
    vaguePrompt: {
      en: 'Build a team invitation system with roles and magic links right now.',
      fr: 'Code tout de suite un système d’invitation d’équipe avec rôles et liens magiques.',
    },
    promptTemplate: {
      en: 'Draft specs/team-invites.md first covering data tables, token expiry, duplicate-invite behavior, role permissions, and 6 acceptance tests; pause for review before implementation.',
      fr: 'Rédige d’abord specs/team-invites.md avec les tables, l’expiration des jetons, le cas des invitations en double, les droits par rôle et 6 tests d’acceptation ; attends ma relecture avant de coder.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Jump straight from a one-sentence idea into 1,400 lines of generated code.',
        fr: 'Passer directement d’une idée en une phrase à 1 400 lignes de code généré.',
      },
      precise: {
        en: 'Agree on a 1-page spec.md with data shapes, non-goals, and acceptance tests first.',
        fr: 'Valider d’abord un spec.md d’une page avec schémas, hors-périmètre et tests d’acceptation.',
      },
      outcome: {
        en: 'Design ambiguities cost 2 minutes in markdown instead of 2 hours in tangled code.',
        fr: 'Les ambiguïtés se règlent en 2 minutes en markdown au lieu de 2 heures dans le code.',
      },
    },
  },
  {
    id: 'vibe-coding',
    domain: 'ai-agents',
    subCategory: { en: 'Workflows and safety', fr: 'Méthodes et sécurité' },
    term: 'Vibe Coding',
    localTerm: { fr: 'Vibe coding (prototypage conversationnel)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Steering an AI coding agent in natural language by judging the running app’s behavior and feel rather than hand-authoring every line of code.',
      fr: 'Piloter un agent de code en langage naturel en jugeant le résultat visible et le ressenti de l’application plutôt qu’en écrivant chaque ligne à la main.',
    },
    whyItMatters: {
      en: 'Knowing when you are vibe-coding a prototype versus hardening production code tells you which verification gates and security checks to add.',
      fr: 'Savoir distinguer le vibe coding d’exploration du code de production indique quand ajouter tests, typage strict et revue de sécurité.',
    },
    symptoms: {
      en: ['prototype an app in an afternoon by chatting', 'accepting diffs without reading every line', 'build software without knowing syntax', 'fast throwaway MVP with AI', 'turn prototype into production'],
      fr: ['prototyper une appli en un après-midi par le chat', 'accepter les modifs en jugeant à l’écran', 'créer un outil sans connaître la syntaxe', 'MVP rapide avec un agent', 'passer du prototype au code solide'],
    },
    vaguePrompt: {
      en: 'Ship this vibe-coded weekend app straight to paying customers with real Stripe keys.',
      fr: 'Mets en ligne ce prototype vibe-codé du week-end avec de vraies clés Stripe pour des clients payants.',
    },
    promptTemplate: {
      en: 'Before promoting this vibe-coded prototype to production, run a hardening pass: audit auth and row-level permissions, validate all API inputs with Zod, remove exposed client secrets, and add e2e smoke tests.',
      fr: 'Avant de passer ce prototype vibe-codé en production, fais une passe de durcissement : audite l’authentification et les droits par ligne, valide les entrées API avec Zod, retire tout secret côté client et ajoute des tests e2e.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Deploy an unreviewed prototype directly to production users.',
        fr: 'Déployer tel quel un prototype non relu auprès de vrais clients.',
      },
      precise: {
        en: 'Vibe-code fast to explore UX in a branch, then run a security and test hardening checklist before launch.',
        fr: 'Vibe-coder vite pour explorer l’UX sur une branche, puis passer une checklist sécurité et tests avant lancement.',
      },
      outcome: {
        en: 'You keep rapid creative exploration without shipping exposed keys or broken auth.',
        fr: 'Tu gardes la vitesse d’exploration créative sans livrer de failles d’authentification.',
      },
    },
  },
  {
    id: 'workflow-automation',
    domain: 'ai-agents',
    subCategory: { en: 'Automation and pipelines', fr: 'Automatisation et pipelines' },
    term: 'Workflow Automation',
    localTerm: { fr: 'Automatisation par graphe fixe' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A predefined graph of deterministic steps, branches, and bounded AI nodes (such as in n8n or code pipelines) where control flow is fixed in advance.',
      fr: 'Un enchaînement prédéfini d’étapes déterministes, de branchements et de briques IA bornées (comme dans n8n ou un script) dont le parcours est fixé d’avance.',
    },
    whyItMatters: {
      en: 'When steps are known ahead of time, a fixed workflow with one small AI node is 10x cheaper, faster, and more reliable than an open-ended autonomous agent.',
      fr: 'Quand les étapes sont connues d’avance, un workflow fixe contenant une petite brique IA est dix fois plus fiable, rapide et économique qu’un agent libre.',
    },
    symptoms: {
      en: ['do I need an autonomous agent or an n8n workflow', 'fixed sequence of API steps with one AI summary', 'agent overcomplicates a 4-step pipeline', 'predictable business automation', 'deterministic control flow'],
      fr: ['faut-il un agent autonome ou un workflow n8n', 'suite fixe d’étapes API avec un résumé IA', 'un agent complique un pipeline de 4 étapes', 'automatisation métier prévisible', 'flux de contrôle déterministe'],
    },
    vaguePrompt: {
      en: 'Build a full autonomous AI agent to copy Stripe receipts into Google Sheets and summarize the note.',
      fr: 'Construis un agent IA autonome complet pour copier les reçus Stripe dans Google Sheets et résumer la note.',
    },
    promptTemplate: {
      en: 'Use deterministic workflow automation instead of an open-ended agent: Stripe webhook -> code validation -> single structured LLM call to classify expense category -> idempotent Google Sheets upsert.',
      fr: 'Utilise un workflow déterministe plutôt qu’un agent libre : webhook Stripe -> validation par code -> un seul appel LLM structuré pour classer la dépense -> upsert idempotent dans Google Sheets.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Let an open-ended agent decide which 6 tools to call for every routine invoice.',
        fr: 'Laisser un agent libre décider quels 6 outils appeler sur chaque facture courante.',
      },
      precise: {
        en: 'Hard-code the 4-step workflow graph and invoke an LLM only for the unstructured classification step.',
        fr: 'Coder le graphe fixe en 4 étapes et n’appeler le LLM que sur l’étape de classification non structurée.',
      },
      outcome: {
        en: 'Predictable sub-2s execution at a tenth of the token cost and failure surface.',
        fr: 'Exécution prévisible en moins de 2 secondes pour dix fois moins de tokens et d’erreurs.',
      },
    },
  },
  {
    id: 'trigger-and-webhook',
    domain: 'ai-agents',
    subCategory: { en: 'Automation and pipelines', fr: 'Automatisation et pipelines' },
    term: 'Trigger & Webhook',
    localTerm: { fr: 'Déclencheur événementiel et webhook' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An event-driven entry point where an external service pushes an HTTP POST payload the instant something happens, waking a workflow or background agent.',
      fr: 'Un point d’entrée événementiel où un service externe envoie une requête HTTP POST dès qu’un fait survient, réveillant un workflow ou un agent.',
    },
    whyItMatters: {
      en: 'It replaces wasteful polling loops with instant event-driven starts backed by cryptographic signature verification and background queuing.',
      fr: 'Cela remplace les boucles de scrutation coûteuses par un déclenchement instantané sécurisé par signature cryptographique et file d’attente.',
    },
    symptoms: {
      en: ['wake agent when a GitHub PR opens', 'n8n webhook node', 'stop polling API every 10 seconds', 'event-driven AI pipeline', 'Stripe or Slack incoming event'],
      fr: ['réveiller l’agent dès qu’une PR GitHub s’ouvre', 'nœud webhook n8n', 'arrêter d’interroger l’API toutes les 10 secondes', 'pipeline IA déclenché par événement', 'événement entrant Stripe ou Slack'],
    },
    vaguePrompt: {
      en: 'Check GitHub every few seconds to see if someone opened a new issue for the triage bot.',
      fr: 'Vérifie GitHub toutes les quelques secondes pour voir si quelqu’un a ouvert un ticket pour le bot de tri.',
    },
    promptTemplate: {
      en: 'Expose a GitHub issues.opened webhook trigger: verify the X-Hub-Signature-256 HMAC header, enqueue the delivery ID immediately, return HTTP 202 within 1s, and run the triage agent asynchronously.',
      fr: 'Expose un déclencheur webhook GitHub issues.opened : vérifie la signature HMAC X-Hub-Signature-256, mets l’identifiant de livraison en file, réponds HTTP 202 en moins d’1 s et lance l’agent de tri en asynchrone.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Run the 40-second LLM triage synchronously before replying to the webhook HTTP request.',
        fr: 'Exécuter les 40 secondes de tri IA en synchrone avant de répondre à la requête HTTP du webhook.',
      },
      precise: {
        en: 'Verify HMAC signature, enqueue by delivery ID, ACK 202 immediately, and process in background.',
        fr: 'Vérifier la signature HMAC, mettre en file par ID de livraison, répondre 202 tout de suite et traiter en tâche de fond.',
      },
      outcome: {
        en: 'Zero webhook timeouts from sender services and safe deduplicated background runs.',
        fr: 'Aucun timeout côté émetteur et des exécutions de fond dédoublonnées.',
      },
    },
  },
  {
    id: 'credential-isolation',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Credential Isolation',
    localTerm: { fr: 'Isolation des identifiants secrets' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Keeping raw API keys, tokens, and passwords inside a trusted proxy or host tool layer so the model itself never sees secret values in its context.',
      fr: 'Conserver les clés API, jetons et mots de passe dans un proxy ou une couche hôte de confiance afin que leur valeur n’entre jamais dans le contexte du modèle.',
    },
    whyItMatters: {
      en: 'A model cannot leak an API key via prompt injection, logs, or transcripts if the secret string was never loaded into its context window.',
      fr: 'Un modèle ne peut pas divulguer une clé secrète par injection de prompt ou dans ses journaux si cette chaîne n’est jamais entrée dans sa mémoire.',
    },
    symptoms: {
      en: ['API key showed up in chat transcript', 'give agent tool access without exposing .env', 'secret broker proxy for MCP', 'prevent LLM from reading raw tokens', 'least-privilege agent credentials'],
      fr: ['une clé API est apparue dans l’historique du chat', 'autoriser un outil sans exposer le fichier .env', 'injecter le secret côté proxy hors du LLM', 'empêcher le modèle de lire les jetons bruts', 'droits minimaux pour un agent'],
    },
    vaguePrompt: {
      en: 'Paste our Stripe secret key into the system prompt so the agent can call curl.',
      fr: 'Colle notre clé secrète Stripe dans le system prompt pour que l’agent puisse lancer curl.',
    },
    promptTemplate: {
      en: 'Enforce credential isolation: strip secret env vars from the agent’s shell environment and inject Authorization headers inside a host-side tool proxy scoped to allowed endpoints.',
      fr: 'Applique l’isolation des identifiants : retire les variables secrètes du shell de l’agent et injecte l’en-tête Authorization dans un proxy d’outil côté hôte limité aux routes autorisées.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Let the agent read .env and construct curl -H "Authorization: Bearer sk_live_..." commands.',
        fr: 'Laisser l’agent lire .env et construire des commandes curl avec la vraie clé sk_live_...',
      },
      precise: {
        en: 'Expose a narrow typed tool where the host runtime injects scoped credentials outside LLM context.',
        fr: 'Exposer un outil typé restreint où le runtime hôte injecte le secret hors du contexte du modèle.',
      },
      outcome: {
        en: 'Zero raw secrets in prompts, transcripts, or prompt-injection exfiltration paths.',
        fr: 'Aucun secret brut dans les prompts, les journaux ni à portée d’une injection.',
      },
    },
  },
  {
    id: 'agent-audit-trail',
    domain: 'ai-agents',
    subCategory: { en: 'Reliability and safety', fr: 'Fiabilité et sécurité' },
    term: 'Audit Trail',
    localTerm: { fr: 'Journal d’audit des actions' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'An append-only record logging every prompt version, model ID, tool invocation, input/output payload, approver, and timestamp for an agent run.',
      fr: 'Un journal immuable qui trace chaque version de prompt, modèle utilisé, appel d’outil, arguments, validateur humain et horodatage d’une exécution d’agent.',
    },
    whyItMatters: {
      en: 'When an automated decision goes wrong Tuesday at 3 a.m., a full trace tells you in one minute which chunk, prompt, or tool return caused it.',
      fr: 'Quand une décision automatisée dérape à 3 h du matin, la trace complète révèle en une minute quel extrait, prompt ou retour d’outil l’a causée.',
    },
    symptoms: {
      en: ['why did the agent close that customer ticket', 'debug mysterious AI action in production', 'compliance log of tool calls', 'trace RAG chunks used per answer', 'append-only execution trace'],
      fr: ['comprendre pourquoi l’agent a fermé ce ticket client', 'déboguer une décision mystérieuse en production', 'traçabilité réglementaire des appels d’outils', 'retrouver quels extraits RAG ont servi', 'historique immuable d’exécution'],
    },
    vaguePrompt: {
      en: 'Console.log the final AI reply so we have logs in production.',
      fr: 'Fais un console.log de la réponse finale de l’IA pour avoir des traces en production.',
    },
    promptTemplate: {
      en: 'Record an append-only audit trail per run_id: prompt template hash, model + temperature, retrieved chunk IDs, every tool call with redacted args/results, latency, token cost, and HITL approver ID.',
      fr: 'Enregistre un journal d’audit par run_id : empreinte du prompt, modèle et température, identifiants des extraits RAG, chaque appel d’outil avec arguments masqués, latence, coût et validateur HITL.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Store only the final chatbot text string in the database.',
        fr: 'Stocker uniquement le texte final répondu par le chatbot en base.',
      },
      precise: {
        en: 'Log a structured run trace linking prompt hash, retrieved chunk IDs, tool spans, and approvers.',
        fr: 'Journaliser une trace structurée reliant version du prompt, extraits RAG, appels d’outils et approbations.',
      },
      outcome: {
        en: 'Every production failure becomes reproducible and turnable into an eval test case.',
        fr: 'Chaque incident en production devient reproductible et convertible en cas d’évaluation.',
      },
    },
  },
  {
    id: 'fallback-model',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Fallback Model',
    localTerm: { fr: 'Modèle de repli (Fallback)' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A preconfigured backup model or secondary provider automatically routed to when the primary model times out, hits quota, or returns HTTP 429/503.',
      fr: 'Un modèle de secours ou un second fournisseur vers lequel les requêtes basculent automatiquement si le modèle principal dépasse son quota ou renvoie une erreur 429/503.',
    },
    whyItMatters: {
      en: 'Single-provider outages and quota spikes are routine; tested fallbacks keep user-facing features up instead of crashing.',
      fr: 'Les pannes d’API et plafonds de quota arrivent régulièrement ; un repli testé maintient le service ouvert au lieu d’afficher une erreur.',
    },
    symptoms: {
      en: ['app goes down whenever Anthropic or OpenAI has an outage', '529 overloaded error in production', 'automatic failover to backup LLM', 'quota exhausted mid-mission', 'multi-provider routing'],
      fr: ['l’appli tombe dès qu’OpenAI ou Anthropic a une panne', 'erreur 529 serveur surchargé en prod', 'bascule automatique vers un second modèle', 'quota épuisé en pleine mission', 'routage multi-fournisseurs'],
    },
    vaguePrompt: {
      en: 'Show a generic "Something went wrong" popup whenever the LLM API returns 503.',
      fr: 'Affiche une erreur « Un problème est survenu » dès que l’API du modèle renvoie 503.',
    },
    promptTemplate: {
      en: 'Configure a fallback model chain tested against the same eval suite and JSON Schema: on HTTP 429, 503, 529, or 12s first-token timeout, fail over to the secondary provider and log the switch.',
      fr: 'Configure une chaîne de fallback validée sur la même suite d’evals et le même JSON Schema : sur HTTP 429, 503, 529 ou absence de premier token après 12 s, bascule sur le fournisseur secondaire et trace le changement.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Hard-code a single provider endpoint with no timeout or backup model.',
        fr: 'Coder en dur un seul fournisseur sans timeout de premier mot ni modèle de secours.',
      },
      precise: {
        en: 'Route to an eval-verified fallback model on 429/5xx or 12s time-to-first-token breach.',
        fr: 'Basculer sur un modèle de repli vérifié par evals en cas de 429/5xx ou de dépassement de 12 s.',
      },
      outcome: {
        en: 'Provider brownouts become invisible to users and structured schemas keep validating.',
        fr: 'Les pannes fournisseurs deviennent transparentes et les schémas continuent de passer.',
      },
    },
  },
  {
    id: 'sample-duel',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Sample Duel',
    localTerm: { fr: 'Duel d’échantillons A/B' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Generating a tiny, cheap side-by-side preview (a 10-second clip, one section, or 3 rows) across two models or prompts before committing to a full batch.',
      fr: 'Générer côte à côte un tout petit aperçu peu coûteux (10 secondes de vidéo, une section ou 3 lignes) sur deux modèles ou prompts avant de lancer tout un lot.',
    },
    whyItMatters: {
      en: 'Comparing two short real outputs side by side catches style or pacing mismatches for pennies before burning credits on a full run.',
      fr: 'Comparer deux courts extraits réels côte à côte révèle les écarts de style ou de rythme pour quelques centimes avant de payer le lot complet.',
    },
    symptoms: {
      en: ['burned $40 generating a full video with the wrong style', 'compare two models on a small slice first', 'A/B test prompt before batch job', '10-second preview duel', 'pick winner before full render'],
      fr: ['gaspillé 40 € sur une vidéo complète au mauvais style', 'comparer deux modèles sur un mini extrait d’abord', 'tester deux prompts A/B avant un gros traitement', 'duel sur un échantillon de 10 secondes', 'choisir le gagnant avant le rendu complet'],
    },
    vaguePrompt: {
      en: 'Render all 45 scenes of our documentary with this untested video prompt right away.',
      fr: 'Génère tout de suite les 45 plans de notre documentaire avec ce prompt vidéo non testé.',
    },
    promptTemplate: {
      en: 'Run a sample duel first: generate only scene 1 (10 seconds) with Candidate A and Candidate B on identical inputs, present both side by side for selection, then batch the remaining 44 scenes with the winner.',
      fr: 'Lance d’abord un duel d’échantillons : génère uniquement le plan 1 (10 secondes) avec les candidats A et B sur la même entrée, présente-les côte à côte pour choisir, puis lance les 44 plans restants avec le gagnant.',
    },
    demoSpec: {
      kind: 'layout',
      mode: 'grid',
      beforeStyle: { gridTemplateColumns: '1fr', gap: '4px' },
      afterStyle: { gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', padding: '10px' },
      itemCount: 2,
    },
  },
  {
    id: 'verification-gate',
    domain: 'ai-agents',
    subCategory: { en: 'Testing and quality', fr: 'Tests et qualité' },
    term: 'Verification Gate',
    localTerm: { fr: 'Porte de vérification finale' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'A mandatory objective check (typecheck, test run, real HTTP request, or screenshot inspection) that an agent must pass and read after its final edit before reporting done.',
      fr: 'Un contrôle objectif obligatoire (typage, tests, requête réelle ou capture d’écran) que l’agent doit exécuter et lire après sa dernière retouche avant d’annoncer qu’il a fini.',
    },
    whyItMatters: {
      en: 'It kills "should work now" false completions where a tiny last-minute tweak silently broke compilation.',
      fr: 'Cette règle élimine les faux « ça devrait marcher » où une petite retouche de dernière minute a cassé la compilation en silence.',
    },
    symptoms: {
      en: ['agent says Fixed! without running tests', 'last tiny edit broke the build', 'should work claims', 'prove UI renders without console errors', 'mandatory check before completion'],
      fr: ['l’agent annonce Corrigé ! sans lancer les tests', 'la dernière petite retouche a cassé le build', 'promesses ça devrait marcher', 'prouver que la page s’affiche sans erreur console', 'contrôle obligatoire avant de conclure'],
    },
    vaguePrompt: {
      en: 'Double-check your code carefully before telling me you are finished.',
      fr: 'Relis bien ton code attentivement avant de me dire que tu as terminé.',
    },
    promptTemplate: {
      en: 'Enforce a verification gate: after your very last file edit, run `npx tsc --noEmit` and the targeted Vitest suite, read the full exit code and failure/skip counts, and report exact command -> result.',
      fr: 'Impose une porte de vérification : après ta toute dernière édition de fichier, lance `npx tsc --noEmit` et les tests Vitest ciblés, lis le code retour et les compteurs complets, et rapporte commande -> résultat exact.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Reread your own diff visually and say "Looks good, should work!"',
        fr: 'Relire son propre diff à l’œil et dire « C’est bon, ça devrait marcher ! »',
      },
      precise: {
        en: 'Run the build and test suite after the final edit and cite exact pass/fail counts.',
        fr: 'Exécuter le build et la suite de tests après la dernière édition et citer les compteurs exacts.',
      },
      outcome: {
        en: 'Completion reports rest on fresh command evidence rather than wishful reading.',
        fr: 'L’annonce de fin repose sur une exécution fraîche et prouvée plutôt que sur une supposition.',
      },
    },
  },
  {
    id: 'context-rot',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Context Rot',
    localTerm: { fr: 'Dégradation du contexte long' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'The progressive drop in instruction-following and recall accuracy as a conversation accumulates stale diffs, dead ends, and noisy tool logs well before hitting max tokens.',
      fr: 'La baisse progressive de précision et de respect des consignes quand une session accumule anciens diffs, fausses pistes et journaux d’outils, bien avant la limite de tokens.',
    },
    whyItMatters: {
      en: 'A 200k or 1M context limit is not a quality guarantee; fresh sessions with a crisp handoff outperform marathon threads.',
      fr: 'Une limite de 200k ou 1M de tokens ne garantit pas la qualité : une session neuve avec une passation courte bat une conversation marathon.',
    },
    symptoms: {
      en: ['agent gets dumber after 40 turns', 'ignores rules from CLAUDE.md late in session', 'context is only 55% full but quality tanked', 'marathon chat starts hallucinating', 'lost in the middle degradation'],
      fr: ['l’agent devient brouillon après 40 messages', 'oublie les règles de CLAUDE.md en fin de session', 'contexte rempli à 55 % mais qualité en chute libre', 'une trop longue discussion se met à dérailler', 'consignes noyées au milieu de l’historique'],
    },
    vaguePrompt: {
      en: 'Keep using the exact same chat thread for five unrelated features all week long.',
      fr: 'Garde exactement le même fil de discussion toute la semaine pour cinq fonctionnalités sans rapport.',
    },
    promptTemplate: {
      en: 'Avoid context rot: run one feature per fresh session, write a concise handoff file (goal, current git state, modified files, failed approaches, next step) when switching phases, and start clean.',
      fr: 'Évite le context rot : traite une fonctionnalité par session neuve, écris un fichier de passation concis (objectif, état Git, fichiers touchés, impasses, suite) entre deux étapes et repars à neuf.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Stay in a 90-turn thread full of reverted experiments and three different topics.',
        fr: 'Rester dans un fil de 90 messages plein d’essais annulés et de trois sujets différents.',
      },
      precise: {
        en: 'Write a 30-line handoff briefing and open a fresh session per distinct task.',
        fr: 'Écrire une passation de 30 lignes et ouvrir une session neuve à chaque tâche distincte.',
      },
      outcome: {
        en: 'Sharp instruction adherence and lower per-turn token cost from turn one.',
        fr: 'Respect net des consignes et coût par tour réduit dès le premier message.',
      },
    },
  },
  {
    id: 'memory-persistence',
    domain: 'ai-agents',
    subCategory: { en: 'Context and memory', fr: 'Contexte et mémoire' },
    term: 'Memory Persistence',
    localTerm: { fr: 'Mémoire persistante inter-sessions' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Storing durable facts, user preferences, architectural decisions, or lessons learned outside the chat window in files or a database so future sessions recall them.',
      fr: 'Enregistrer hors de la fenêtre de chat (dans des fichiers ou une base) les faits durables, préférences, décisions ou leçons afin que les sessions suivantes les retrouvent.',
    },
    whyItMatters: {
      en: 'Every new LLM call starts stateless by default; explicit memory design decides what gets loaded, updated, and pruned across days.',
      fr: 'Chaque nouvelle session repart de zéro par défaut ; concevoir la mémoire persistante fixe ce qu’on retient, met à jour et nettoie dans la durée.',
    },
    symptoms: {
      en: ['agent forgets everything when I open a new tab', 'save user preferences across chats', 'episodic vs semantic agent memory', 'prune outdated facts in memory file', 'handoff between today and tomorrow'],
      fr: ['l’agent oublie tout dès que j’ouvre un nouvel onglet', 'retenir les préférences d’une session à l’autre', 'mémoire long terme d’un assistant', 'nettoyer les infos obsolètes en mémoire', 'continuité entre la session d’hier et d’aujourd’hui'],
    },
    vaguePrompt: {
      en: 'Give our assistant long-term memory so it remembers everything about every customer forever.',
      fr: 'Donne une mémoire long terme à notre assistant pour qu’il se souvienne de tout sur chaque client pour toujours.',
    },
    promptTemplate: {
      en: 'Implement scoped memory persistence: store dated, typed user facts per user_id with an explicit upsert/delete tool, cap injected profile memory at 400 tokens, and never auto-save transient chat noise.',
      fr: 'Implémente une mémoire persistante cadrée : stocke des faits typés et datés par user_id via un outil explicite de mise à jour et suppression, plafonne le profil injecté à 400 tokens et n’enregistre pas le bruit passager.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Append every raw chat summary forever into a single growing memory blob.',
        fr: 'Empiler chaque résumé brut de discussion à l’infini dans un seul fichier mémoire.',
      },
      precise: {
        en: 'Persist structured, dated facts with upsert/prune rules and a strict token cap on load.',
        fr: 'Persister des faits structurés et datés avec règles de mise à jour, purge et plafond de tokens.',
      },
      outcome: {
        en: 'Future sessions recall durable preferences without stale contradictions.',
        fr: 'Les sessions suivantes retrouvent les vraies préférences sans contradictions obsolètes.',
      },
    },
  },
  {
    id: 'rate-limit-backoff',
    domain: 'ai-agents',
    subCategory: { en: 'Performance and cost', fr: 'Performance et coût' },
    term: 'Rate Limit / Backoff',
    localTerm: { fr: 'Limite de débit et attente exponentielle' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Throttling concurrent API calls to stay under requests- or tokens-per-minute ceilings, and retrying HTTP 429 responses with exponential delay plus random jitter.',
      fr: 'Réguler le nombre d’appels simultanés pour rester sous les quotas par minute, et réessayer les erreurs HTTP 429 avec un délai exponentiel assorti d’un léger aléa.',
    },
    whyItMatters: {
      en: 'Firing 50 parallel swarm or eval calls at once without concurrency limits and Retry-After handling triggers a thundering herd of 429 failures.',
      fr: 'Lancer 50 appels d’essaim ou d’évaluation d’un coup sans limite de concurrence ni lecture de Retry-After provoque une rafale d’échecs 429.',
    },
    symptoms: {
      en: ['HTTP 429 Too Many Requests during batch job', 'tokens per minute limit exceeded', 'parallel agents all fail at the same second', 'respect Retry-After header', 'exponential backoff with jitter'],
      fr: ['erreur HTTP 429 Too Many Requests sur un traitement par lot', 'plafond de tokens par minute dépassé', 'tous les agents parallèles échouent à la même seconde', 'respecter l’en-tête Retry-After', 'relance exponentielle avec jitter'],
    },
    vaguePrompt: {
      en: 'Run Promise.all() over all 500 documents right now to summarize them with the LLM.',
      fr: 'Lance un Promise.all() sur les 500 documents d’un coup pour les résumer avec le LLM.',
    },
    promptTemplate: {
      en: 'Wrap LLM batch calls in a concurrency limiter (max 6 in flight) with token-per-minute pacing; on HTTP 429 honor the Retry-After header or back off exponentially (1s, 2s, 4s, max 30s) with +/-25% jitter.',
      fr: 'Encadre les appels LLM par lot avec une limite de concurrence (6 en parallèle max) et un lissage des tokens par minute ; sur HTTP 429 respecte Retry-After ou applique un backoff exponentiel (1 s, 2 s, 4 s, max 30 s) avec +/-25 % de jitter.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Fire 500 unthrottled Promise.all requests and retry immediately in a tight loop on error.',
        fr: 'Tirer 500 requêtes Promise.all d’un bloc et relancer immédiatement en boucle serrée sur erreur.',
      },
      precise: {
        en: 'Cap concurrency, honor Retry-After headers, and use exponential backoff with random jitter.',
        fr: 'Plafonner la concurrence, respecter Retry-After et appliquer un backoff exponentiel avec jitter.',
      },
      outcome: {
        en: 'Batch jobs finish smoothly at peak sustainable throughput with zero dropped items.',
        fr: 'Les lots vont au bout à débit soutenu sans saturer l’API ni perdre d’éléments.',
      },
    },
  },
  {
    id: 'determinism-vs-stochasticity',
    domain: 'ai-agents',
    subCategory: { en: 'Agent architecture', fr: 'Architecture d’agent' },
    term: 'Determinism vs Stochasticity',
    localTerm: { fr: 'Déterminisme ou caractère stochastique' },
    partOfSpeech: 'n.',
    shortDef: {
      en: 'Deterministic code always produces the exact same output for a given input; stochastic models sample probabilistically and can vary across runs, batches, or updates.',
      fr: 'Un code déterministe produit toujours exactement la même sortie pour une même entrée ; un modèle stochastique tire selon des probabilités et peut varier d’une exécution à l’autre.',
    },
    whyItMatters: {
      en: 'It draws the golden architectural line: use LLMs for fuzzy interpretation and prose, and push math, permissions, formatting, and schemas into deterministic code.',
      fr: 'Ce couple trace la frontière d’or : confier le flou et la rédaction au modèle, mais déléguer calculs, permissions, formatage et validations à du code déterministe.',
    },
    symptoms: {
      en: ['LLM added invoice line items wrong by $0.03', 'even temperature 0 varied slightly', 'what belongs in code vs prompt', 'flaky exact-string unit test on AI output', 'probabilistic model in strict pipeline'],
      fr: ['le LLM s’est trompé de 3 centimes en additionnant la facture', 'même à température 0 la sortie varie légèrement', 'quoi mettre dans le code plutôt que dans le prompt', 'test unitaire fragile sur une phrase IA exacte', 'modèle probabiliste dans un système strict'],
    },
    vaguePrompt: {
      en: 'Have the LLM parse the receipt, calculate 20% VAT, check user permissions, and format the final PDF totals.',
      fr: 'Demande au LLM de lire le reçu, calculer les 20 % de TVA, vérifier les droits utilisateur et formater le total final.',
    },
    promptTemplate: {
      en: 'Split stochastic from deterministic work: use the LLM only to extract raw line items into a validated schema, then compute subtotals, VAT, rounding, and permission checks in deterministic TypeScript tested with unit tests.',
      fr: 'Sépare le stochastique du déterministe : utilise le LLM uniquement pour extraire les lignes brutes dans un schéma validé, puis calcule sous-totaux, TVA, arrondis et contrôles de droits en TypeScript déterministe couvert par des tests.',
    },
    demoSpec: {
      kind: 'prompt-diff',
      vague: {
        en: 'Ask the LLM to sum 48 currency rows and enforce access control in its prompt.',
        fr: 'Demander au LLM d’additionner 48 montants et de vérifier les droits d’accès dans son prompt.',
      },
      precise: {
        en: 'Extract structured fields with the LLM, then run all math, auth, and invariants in deterministic code.',
        fr: 'Extraire les champs structurés via le LLM, puis exécuter calculs, droits et règles en code déterministe.',
      },
      outcome: {
        en: 'Exact arithmetic and airtight security paired with flexible natural-language understanding.',
        fr: 'Des calculs exacts et une sécurité stricte alliés à la souplesse de lecture du langage naturel.',
      },
    },
  },
]
