// Liste des projets affichés sur le site.
// publie: false → le projet n'apparaît pas sur le site (à passer à true quand il est prêt).
// resume : une ou deux phrases affichées sur la carte du projet.
// description : présentation affichée en tête de la fiche détail.
// fonctionnalitesPrevues: true → la section s'intitule « Fonctionnalités prévues ».
// Les sections vides (defis, role, architecture…) ne s'affichent pas.
// captures : [{ src, alt, legende }] → numérotées automatiquement « Figure 1 », « Figure 2 »…
export const projets = [
  {
    id: 'suivi-plantes',
    titre: 'Leafy : suivi de la santé des plantes',
    titre_en: 'Leafy: plant health monitoring',
    contexte: 'SAÉ de 3e année de BUT · équipe de 5 personnes · 2026 – 2027',
    contexte_en: 'Third-year BUT project (SAÉ) · team of 5 · 2026 – 2027',
    resume:
      'Une application que je développe avec mon groupe pour suivre la santé de ses plantes, grâce à des capteurs et à l’analyse de photos.',
    resume_en:
      'An application I am building with my group to monitor the health of plants, using sensors and photo analysis.',
    description:
      'Avec mon groupe, je travaille sur Leafy, une application qui aide un particulier à suivre la santé de ses plantes. Des boîtiers ESP32 équipés de capteurs mesurent l’humidité, la luminosité et la température, et l’utilisateur peut aussi photographier une plante avec son téléphone pour estimer son état. Toutes ces informations seront ensuite consultables sur un site, sous forme de graphiques. Le projet vient de commencer.',
    description_en:
      'With my group, I am working on Leafy, an application that helps people keep track of the health of their plants. ESP32 boards fitted with sensors measure humidity, light and temperature, and users can also take a photo of a plant with their phone to estimate its condition. All of this information will then be available on a website, as charts. The project has just started.',
    technologies: ['ESP32', 'Java', 'Node.js', 'MongoDB', 'Python', 'Vue.js', 'Android', 'Docker', 'GitLab'],
    fonctionnalitesPrevues: true,
    fonctionnalites: [
      'Les boîtiers ESP32 envoient leurs mesures à un serveur qui les centralise.',
      'Une photo prise avec le téléphone est analysée pour repérer les signes d’une plante en mauvaise santé.',
      'Le site affiche les mesures et les résultats d’analyse sous forme de graphiques et de statistiques.',
    ],
    fonctionnalites_en: [
      'The ESP32 boards send their measurements to a server that collects them.',
      'A photo taken with the phone is analysed to spot signs that a plant is unhealthy.',
      'The website shows the measurements and analysis results as charts and statistics.',
    ],
    architecture:
      'L’architecture est imposée par le sujet de la SAÉ (figure 1). Les boîtiers ESP32 envoient leurs mesures à un serveur Java multi-threadé, par des sockets TCP. L’application mobile envoie les photos à un serveur d’analyse, qui transmet ses résultats au serveur Java. Les données sont stockées dans une base MongoDB, en passant par une API REST en Node.js, qui lance aussi les scripts Python d’intelligence artificielle. Le site en Vue.js récupère les données par cette même API. Nous partons d’un prototype fourni par nos enseignants, que nous adaptons à notre sujet, et chaque service est déployé dans un conteneur Docker.',
    architecture_en:
      'The architecture is set by the project brief (figure 1). The ESP32 boards send their measurements to a multi-threaded Java server over TCP sockets. The mobile app sends photos to an analysis server, which passes its results on to the Java server. Data is stored in a MongoDB database through a Node.js REST API, which also runs the Python artificial intelligence scripts. The Vue.js website fetches the data through the same API. We are starting from a prototype provided by our teachers, which we are adapting to our subject, and each service is deployed in a Docker container.',
    defis: '',
    defis_en: '',
    role: 'Pour l’instant, je me suis occupé de la conteneurisation des services avec Docker.',
    role_en: 'So far, I have taken care of containerising the services with Docker.',
    enCours: true,
    illustration: '/projets/suivi-plantes.webp',
    illustration_alt: 'Page de connexion de l’application Leafy',
    illustration_alt_en: 'Login page of the Leafy application',
    captures: [
      {
        src: '/projets/suivi-plantes-architecture.webp',
        alt: 'Schéma de l’architecture : boîtiers ESP32 et capteurs, serveur TCP Java, serveur d’analyse des médias, API Node.js et scripts Python, base MongoDB et site Vue.js',
        alt_en: 'Architecture diagram: ESP32 boards and sensors, Java TCP server, media analysis server, Node.js API and Python scripts, MongoDB database and Vue.js website',
        legende: 'Architecture de l’application. Les blocs grisés sont les services conteneurisés avec Docker.',
        legende_en: 'Architecture of the application. The grey blocks are the services containerised with Docker.',
      },
      {
        src: '/projets/suivi-plantes.webp',
        alt: 'Page de connexion de l’application Leafy, avec la barre de navigation',
        alt_en: 'Login page of the Leafy application, with the navigation bar',
        legende: 'La page de connexion de Leafy, encore en développement.',
        legende_en: 'The Leafy login page, still in development.',
      },
    ],
    code: null,
    demo: null,
    publie: true,
  },
  {
    id: 'segmentation-clients',
    titre: 'Segmentation de clientèle avec un assistant IA',
    titre_en: 'Customer segmentation with an AI assistant',
    contexte: 'Projet en binôme · novembre – décembre 2026',
    contexte_en: 'Project in pairs · November – December 2026',
    resume:
      'Une application qui regroupe automatiquement des clients selon leur profil, avec un assistant IA qui répond aux questions sur ces groupes.',
    resume_en:
      'An application that automatically groups customers by profile, with an AI assistant that answers questions about these groups.',
    description:
      'Cette application aide à mieux connaître une clientèle dans un but marketing. Les clients sont d’abord regroupés automatiquement selon leurs caractéristiques, grâce à un algorithme de clustering. Un assistant basé sur un modèle de langage (LLM) répond ensuite aux questions posées en langage courant, par exemple « décris le groupe 1 » ou « compare les groupes 1 et 2 ».',
    description_en:
      'This application helps to understand a customer base for marketing purposes. Customers are first grouped automatically according to their characteristics, using a clustering algorithm. An assistant based on a large language model (LLM) then answers questions asked in plain language, such as “describe group 1” or “compare groups 1 and 2”.',
    technologies: ['Python', 'Streamlit', 'Clustering', 'LLM'],
    fonctionnalites: [
      'Les clients sont regroupés automatiquement par clustering.',
      'L’assistant décrit un groupe de clients ou compare deux groupes entre eux.',
      'À partir des données d’un nouveau client, l’application prédit le groupe auquel il appartient.',
      'Toute l’interface est réalisée avec Streamlit.',
    ],
    fonctionnalites_en: [
      'Customers are grouped automatically by clustering.',
      'The assistant describes a group of customers or compares two groups.',
      'From a new customer’s data, the application predicts which group they belong to.',
      'The whole interface is built with Streamlit.',
    ],
    architecture:
      'L’assistant n’invente pas ses réponses : il appelle trois fonctions Python que nous avons écrites. describe_group(id) décrit un groupe, compare_groups(id1, id2) compare deux groupes et predict_group(data) prédit le groupe d’un client. Le modèle de langage s’appuie sur leurs résultats pour répondre.',
    architecture_en:
      'The assistant does not make up its answers: it calls three Python functions that we wrote. describe_group(id) describes a group, compare_groups(id1, id2) compares two groups and predict_group(data) predicts a customer’s group. The language model relies on their results to answer.',
    defis: '',
    defis_en: '',
    role:
      'Nous avons réalisé ce projet à deux. J’ai créé l’interface, réalisé le clustering des données et écrit les fonctions que l’assistant appelle pour répondre.',
    role_en:
      'We built this project as a pair. I created the interface, clustered the data and wrote the functions the assistant calls to answer.',
    enCours: true,
    illustration: '/projets/segmentation-clients.webp',
    illustration_alt: 'Interface de l’assistant de segmentation, avec la liste des groupes de clients',
    illustration_alt_en: 'Segmentation assistant interface, with the list of customer groups',
    captures: [
      {
        src: '/projets/segmentation-clients.webp',
        alt: 'Assistant de segmentation : la liste des groupes, et une réponse de l’assistant qui compare deux groupes dans un tableau',
        alt_en: 'Segmentation assistant: the list of groups, and an answer comparing two groups in a table',
        legende: 'L’assistant répond à une question sur un client, puis compare deux groupes dans un tableau. Les données proviennent du jeu de données public Telco.',
        legende_en: 'The assistant answers a question about a customer, then compares two groups in a table. The data comes from the public Telco dataset.',
      },
    ],
    code: 'https://github.com/Alxisb0/IA_projet',
    demo: null,
    publie: true,
  },
  {
    id: 'stage-md-tools',
    titre: 'TaskMaster NG : gestion de projets et de tâches',
    titre_en: 'TaskMaster NG: project and task management',
    contexte: 'Stage de 2e année de BUT · MD Tools, Lure · avril – juin 2026',
    contexte_en: 'Second-year BUT internship · MD Tools, Lure · April – June 2026',
    resume:
      'Pendant mon stage chez MD Tools, j’ai développé le front-end d’un outil de gestion de projets, de tâches et d’équipes, dont son planning interactif.',
    resume_en:
      'During my internship at MD Tools, I built the front-end of a project, task and team management tool, including its interactive planning.',
    description:
      'Pendant mon stage de deuxième année chez MD Tools, j’ai travaillé sur TaskMaster NG, une application web de gestion de projets, de tâches et d’équipes destinée aux entreprises. Elle permet de découper un projet en tâches et en sous-tâches, de les ordonnancer, de les affecter à des équipes, puis de répartir le travail de chacun sur un planning hebdomadaire.',
    description_en:
      'During my second-year internship at MD Tools, I worked on TaskMaster NG, a web application for managing projects, tasks and teams in companies. It lets users split a project into tasks and subtasks, schedule them, assign them to teams, and then spread everyone’s work across a weekly planning.',
    technologies: ['Vue.js', 'Pinia', 'Vuestic', 'PHP', 'Symfony', 'Docker', 'Git'],
    fonctionnalites: [
      'On peut créer des modèles de projets et de tâches, puis les modifier et les réutiliser.',
      'Chaque tâche peut être découpée en sous-tâches, sur trois niveaux.',
      'Les tâches peuvent être ordonnancées entre elles, et le planning affiche ces liens sous forme de flèches.',
      'Les projets et les tâches sont affectés à des équipes.',
      'Le planning hebdomadaire se manipule par glisser-déposer, et chaque modification s’affiche immédiatement dans toute la page.',
    ],
    fonctionnalites_en: [
      'Users can create project and task templates, then edit and reuse them.',
      'Each task can be split into subtasks, across three levels.',
      'Tasks can be scheduled relative to each other, and the planning shows these links as arrows.',
      'Projects and tasks are assigned to teams.',
      'The weekly planning works by drag and drop, and every change appears immediately across the whole page.',
    ],
    defis:
      'C’était la première fois que j’utilisais Docker, et j’ai dû comprendre un backend Symfony existant avant de pouvoir le modifier et le compléter. Le planning a été la partie la plus difficile. Il gère trois niveaux de tâches imbriquées, et une sous-tâche ne doit jamais sortir de la plage de sa tâche parente. À chaque déplacement, il fallait vérifier cette règle en tenant compte à la fois des zones déjà occupées et de l’ordonnancement, y compris dans des cas incohérents comme des dépendances en boucle. Chaque nouvelle fonctionnalité provoquait aussi des décalages visuels ou des comportements inattendus pendant les déplacements, que j’ai repérés et corrigés un par un.',
    defis_en:
      'It was the first time I used Docker, and I had to understand an existing Symfony backend before I could modify and complete it. The planning was the hardest part. It handles three levels of nested tasks, and a subtask must never go outside the time range of its parent task. On every move, this rule had to be checked against both the zones already taken and the scheduling order, including inconsistent cases such as circular dependencies. Each new feature also caused visual offsets or unexpected behaviour while moving tasks, which I tracked down and fixed one by one.',
    role:
      'J’ai réalisé tout le front-end de l’application, et j’ai modifié puis complété le backend existant. Le planning m’a occupé environ 70 % du temps de mon stage. J’ai utilisé un store Pinia central pour que chaque modification soit répercutée immédiatement dans toute la page.',
    role_en:
      'I built the entire front-end of the application, and I modified and then completed the existing backend. The planning took about 70% of my internship. I used a central Pinia store so that every change is reflected immediately across the whole page.',
    illustration: '/projets/stage-planning.webp',
    illustration_alt: 'Planning interactif de TaskMaster NG, avec le glisser-déposer des tâches',
    illustration_alt_en: 'Interactive planning of TaskMaster NG, with drag and drop of tasks',
    captures: [
      {
        src: '/projets/stage-planning.webp',
        alt: 'Planning hebdomadaire de TaskMaster NG : glisser-déposer des tâches, zones bloquées et tâche non affectée',
        alt_en: 'Weekly planning of TaskMaster NG: drag and drop of tasks, blocked zones and an unassigned task',
        legende: 'Le planning hebdomadaire. L’encadré bleu montre les zones occupées ou indisponibles, l’encadré violet une tâche pas encore affectée et l’encadré rouge une tâche en train d’être glissée sur le planning. Le rond vert entoure les flèches d’ordonnancement entre les tâches.',
        legende_en: 'The weekly planning. The blue box shows busy or unavailable zones, the purple box a task that is not assigned yet, and the red box a task being dragged onto the planning. The green circle surrounds the scheduling arrows between tasks.',
      },
    ],
    code: null,
    demo: null,
    publie: true,
  },
  {
    id: 'evenement-sportif',
    titre: 'Wuhu Games : gestion d’un événement sportif',
    titre_en: 'Wuhu Games: sports event management',
    contexte: 'SAÉ de 2e année de BUT · équipe de 4 personnes · octobre 2025 – avril 2026',
    contexte_en: 'Second-year BUT project (SAÉ) · team of 4 · October 2025 – April 2026',
    resume:
      'Un site pour organiser un événement sportif, avec un espace pour les visiteurs, un pour les prestataires et un pour l’organisateur.',
    resume_en:
      'A website for organising a sports event, with separate areas for visitors, service providers and the organiser.',
    description:
      'Avec mon équipe, nous avons créé Wuhu Games, un site qui sert à organiser un événement sportif. Les visiteurs peuvent s’inscrire aux épreuves et réserver un hôtel ou des places, les prestataires proposent leurs services, et l’organisateur valide leurs demandes.',
    description_en:
      'With my team, we built Wuhu Games, a website for organising a sports event. Visitors can sign up for events and book a hotel or seats, service providers offer their services, and the organiser approves their requests.',
    technologies: ['Vue.js', 'Pinia', 'Vue Router', 'Chart.js', 'Node.js', 'Express', 'MySQL', 'Swagger'],
    fonctionnalites: [
      'Le site propose un espace différent selon que l’on est visiteur, prestataire ou organisateur.',
      'Les visiteurs s’inscrivent aux épreuves et reçoivent un numéro d’inscription.',
      'Ils peuvent aussi réserver un hôtel ou des places de spectateur, et passer commande auprès des stands.',
      'Les prestataires envoient une demande, que l’organisateur doit valider.',
      'Une carte interactive situe les emplacements, et le site comprend aussi un livre d’or et des statistiques.',
    ],
    fonctionnalites_en: [
      'The website offers a different area depending on whether you are a visitor, a service provider or the organiser.',
      'Visitors sign up for events and receive a registration number.',
      'They can also book a hotel or spectator seats, and order from the food stalls.',
      'Service providers send a request, which the organiser has to approve.',
      'An interactive map shows the locations, and the website also includes a guestbook and statistics.',
    ],
    defis: '',
    defis_en: '',
    role:
      'J’ai développé l’ensemble du site en méthode agile, en le construisant d’abord sans le backend, puis avec.',
    role_en:
      'I developed the whole website using an agile method, building it first without the backend, then with it.',
    illustration: '/projets/evenement-sportif.webp',
    illustration_alt: 'Page d’accueil du site Wuhu Games',
    illustration_alt_en: 'Home page of the Wuhu Games website',
    captures: [
      {
        src: '/projets/evenement-sportif.webp',
        alt: 'Page d’accueil du site Wuhu Games, avec la barre de navigation et le titre sur un décor tropical',
        alt_en: 'Home page of the Wuhu Games website, with the navigation bar and the title over a tropical scene',
        legende: 'La page d’accueil de Wuhu Games.',
        legende_en: 'The Wuhu Games home page.',
      },
    ],
    code: 'https://github.com/maevatomvil/SAE.S3-S4',
    demo: null,
    publie: true,
  },
  {
    id: 'puissance-x',
    titre: 'Puissance X',
    titre_en: 'Connect X',
    contexte: 'SAÉ de 1re année de BUT · équipe de 6 personnes · avril – juin 2025',
    contexte_en: 'First-year BUT project (SAÉ) · team of 6 · April – June 2025',
    resume:
      'Un jeu de Puissance X en Java, jouable dans le terminal ou avec une interface graphique, à deux ou contre l’ordinateur.',
    resume_en:
      'A Connect X game in Java, playable in the terminal or with a graphical interface, against another player or against the computer.',
    description:
      'Avec mon équipe, nous avons développé un jeu de Puissance X en Java. Le principe est celui du Puissance 4 : deux joueurs font tomber tour à tour des pions dans les colonnes d’une grille, et le premier qui en aligne assez a gagné. La différence, c’est que l’on choisit avant la partie la taille de la grille et le nombre de pions à aligner. Le jeu existe en deux versions : une version texte qui se joue dans le terminal, et une version graphique réalisée avec JavaFX.',
    description_en:
      'With my team, we developed a Connect X game in Java. It works like Connect 4: two players take turns dropping pieces into the columns of a grid, and the first to line up enough of them wins. The difference is that the grid size and the number of pieces to line up are chosen before the game. The game comes in two versions: a text version played in the terminal, and a graphical version built with JavaFX.',
    technologies: ['Java', 'JavaFX', 'boardifier'],
    fonctionnalites: [
      'On peut jouer à deux, contre l’ordinateur, ou regarder deux ordinateurs s’affronter.',
      'Avant la partie, on choisit le nombre de lignes et de colonnes, ainsi que le nombre de pions à aligner pour gagner.',
      'L’ordinateur peut jouer au hasard, ou suivre une stratégie plus réfléchie : il gagne dès qu’il le peut, bloque son adversaire quand celui-ci est sur le point de gagner, et joue sinon vers le centre.',
      'Le jeu détecte automatiquement les alignements à l’horizontale, à la verticale et en diagonale.',
      'Dans la version graphique, on choisit un pion puis une colonne à la souris, et le pion se déplace avec une animation. Un coup dans une colonne pleine est refusé.',
    ],
    fonctionnalites_en: [
      'You can play against another player, against the computer, or watch two computer players compete.',
      'Before the game, you choose the number of rows and columns, and how many pieces must be lined up to win.',
      'The computer can play randomly, or follow a smarter strategy: it wins as soon as it can, blocks its opponent when they are about to win, and otherwise plays towards the centre.',
      'The game automatically detects horizontal, vertical and diagonal lines.',
      'In the graphical version, you pick a piece and then a column with the mouse, and the piece moves with an animation. A move into a full column is refused.',
    ],
    architecture:
      'Les deux versions s’appuient sur boardifier, un framework Java pour les jeux de plateau, qui impose une architecture modèle-vue-contrôleur. Le modèle gère la grille, les pions et les règles, la vue affiche le plateau, et le contrôleur transforme les actions du joueur en coups. La version texte utilise boardifier-console, qui n’a besoin que des classes de base de Java, tandis que la version graphique utilise boardifier avec JavaFX.',
    architecture_en:
      'Both versions are built on boardifier, a Java framework for board games that enforces a model-view-controller architecture. The model handles the grid, the pieces and the rules, the view draws the board, and the controller turns the player’s actions into moves. The text version uses boardifier-console, which only needs the standard Java classes, while the graphical version uses boardifier with JavaFX.',
    defis: '',
    defis_en: '',
    role: '',
    role_en: '',
    illustration: '/projets/puissance-x.webp',
    illustration_alt: 'Plateau du jeu Puissance X',
    illustration_alt_en: 'Board of the Connect X game',
    captures: [
      {
        src: '/projets/puissance-x.webp',
        alt: 'Plateau du jeu Puissance X',
        alt_en: 'Board of the Connect X game',
        legende: 'Le plateau du jeu.',
        legende_en: 'The game board.',
      },
    ],
    code: null,
    demo: null,
    publie: true,
  },
  {
    id: 'e-commerce',
    titre: 'Site e-commerce',
    titre_en: 'E-commerce website',
    contexte: 'Projet en équipe de 4 personnes · janvier – mai 2025',
    contexte_en: 'Team project (4 people) · January – May 2025',
    resume: 'Un site de vente en ligne complet, avec une base de données.',
    resume_en: 'A complete online shop, with a database.',
    description: 'Un site de vente en ligne complet, réalisé avec Flask et une base de données SQL.',
    description_en: 'A complete online shop, built with Flask and an SQL database.',
    technologies: ['Python', 'Flask', 'SQL', 'HTML', 'CSS'],
    fonctionnalites: [],
    fonctionnalites_en: [],
    defis: '',
    defis_en: '',
    role: '',
    role_en: '',
    captures: [],
    code: null,
    demo: null,
    publie: false,
  },
]
