// Liste des projets affichés sur le site.
// publie: false → le projet n'apparaît pas sur le site (à passer à true quand il est prêt).
// resume : une ou deux phrases affichées sur la carte du projet.
// description : présentation affichée en tête de la fiche détail.
// fonctionnalitesPrevues: true → la section s'intitule « Fonctionnalités prévues ».
// realisations : liste « Ce que j'ai réalisé » (facultative), avec realisationsIntro en phrase d'introduction.
// Les sections vides (defis, architecture, realisations…) ne s'affichent pas.
// captures : [{ src, alt, legende }] → numérotées automatiquement « Figure 1 », « Figure 2 »…
export const projets = [
  {
    id: 'suivi-plantes',
    titre: 'Leafy : suivi de la santé des plantes',
    titre_en: 'Leafy: plant health monitoring',
    contexte: 'Projet de 3e année de BUT · équipe de 5 personnes · 2026 – 2027',
    contexte_en: 'Third-year BUT project · team of 5 · 2026 – 2027',
    resume:
      'Une application pour suivre la santé de ses plantes, grâce à des capteurs connectés et à l’analyse de photos.',
    resume_en:
      'An application to monitor the health of plants, using connected sensors and photo analysis.',
    description:
      'Leafy aide un particulier à suivre la santé de ses plantes. Des boîtiers ESP32 équipés de capteurs mesurent l’humidité, la luminosité et la température, et l’utilisateur peut photographier une plante avec son téléphone pour estimer son état. Toutes ces informations seront consultables sur un site, sous forme de graphiques.',
    description_en:
      'Leafy helps people keep track of the health of their plants. ESP32 boards fitted with sensors measure humidity, light and temperature, and users can take a photo of a plant with their phone to estimate its condition. All of this information will be available on a website, as charts.',
    technologies: ['ESP32', 'Java', 'Node.js', 'MongoDB', 'Python', 'Vue.js', 'Android', 'Docker', 'GitLab'],
    fonctionnalites: [
      'Ajout de plantes avec une photo et un nom personnalisé (figure 1)',
      'Gestion des microcontrôleurs et association des plantes à chacun d’eux (figure 2)',
      'Envoi des mesures des boîtiers ESP32 vers un serveur qui les centralise (en cours)',
      'Analyse des photos prises avec le téléphone, pour repérer une plante en mauvaise santé (en cours)',
      'Affichage des mesures et des résultats d’analyse sous forme de graphiques et de statistiques (en cours)',
    ],
    fonctionnalites_en: [
      'Adding plants with a photo and a custom name (figure 1)',
      'Managing microcontrollers and linking plants to each of them (figure 2)',
      'Sending the ESP32 measurements to a server that collects them (in progress)',
      'Analysing photos taken with the phone, to spot an unhealthy plant (in progress)',
      'Displaying the measurements and analysis results as charts and statistics (in progress)',
    ],
    architecture:
      'Les boîtiers ESP32 envoient leurs mesures à un serveur Java multi-threadé, par des sockets TCP (figure 3). L’application mobile envoie les photos à un serveur d’analyse, qui transmet ses résultats au serveur Java. Les données sont stockées dans une base MongoDB, en passant par une API REST en Node.js, qui lance aussi les scripts Python d’intelligence artificielle. Le site en Vue.js récupère les données par cette même API, et chaque service est déployé dans un conteneur Docker.',
    architecture_en:
      'The ESP32 boards send their measurements to a multi-threaded Java server over TCP sockets (figure 3). The mobile app sends photos to an analysis server, which passes its results on to the Java server. Data is stored in a MongoDB database through a Node.js REST API, which also runs the Python artificial intelligence scripts. The Vue.js website fetches the data through the same API, and each service is deployed in a Docker container.',
    defis: '',
    defis_en: '',
    enCours: true,
    illustration: '/projets/leafy-plantes.webp',
    illustration_alt: 'Page « Mes plantes » de l’application Leafy',
    illustration_alt_en: 'The “My plants” page of the Leafy application',
    captures: [
      {
        src: '/projets/leafy-plantes.webp',
        alt: 'Page « Mes plantes » : formulaire d’ajout d’une plante, et trois plantes affichées avec leur photo et leur nom',
        alt_en: '“My plants” page: form to add a plant, and three plants shown with their photo and name',
        legende: 'La page « Mes plantes » : on ajoute une plante avec une photo et, si on le souhaite, un nom personnalisé. Capture prise en cours de développement.',
        legende_en: 'The “My plants” page: you add a plant with a photo and, if you wish, a custom name. Screenshot taken during development.',
      },
      {
        src: '/projets/leafy-microcontroleurs.webp',
        alt: 'Page « Mes microcontrôleurs » : liste des modules avec leurs informations et les plantes qui leur sont reliées',
        alt_en: '“My microcontrollers” page: list of modules with their details and the plants linked to them',
        legende: 'La page « Mes microcontrôleurs » : chaque module (ESP32 ou ESP8266) apparaît avec ses informations, et on peut lui associer des plantes. Capture prise en cours de développement.',
        legende_en: 'The “My microcontrollers” page: each module (ESP32 or ESP8266) is shown with its details, and plants can be linked to it. Screenshot taken during development.',
      },
      {
        src: '/projets/suivi-plantes-architecture.webp',
        alt: 'Schéma de l’architecture : boîtiers ESP32 et capteurs, serveur TCP Java, serveur d’analyse des médias, API Node.js et scripts Python, base MongoDB et site Vue.js',
        alt_en: 'Architecture diagram: ESP32 boards and sensors, Java TCP server, media analysis server, Node.js API and Python scripts, MongoDB database and Vue.js website',
        legende: 'Architecture de l’application. Les blocs grisés sont les services conteneurisés avec Docker.',
        legende_en: 'Architecture of the application. The grey blocks are the services containerised with Docker.',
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
    contexte: 'Projet de cours de 3e année de BUT · en binôme · novembre – décembre 2026',
    contexte_en: 'Third-year BUT course project · in pairs · November – December 2026',
    resume:
      'Une application qui regroupe automatiquement des clients selon leur profil, avec un assistant IA qui répond aux questions sur ces groupes.',
    resume_en:
      'An application that automatically groups customers by profile, with an AI assistant that answers questions about these groups.',
    description:
      'Cette application aide à mieux connaître une clientèle dans un but marketing. Les clients sont d’abord regroupés automatiquement selon leurs caractéristiques, grâce à un algorithme de clustering. Un assistant basé sur un modèle de langage (LLM) répond ensuite aux questions posées en langage courant, par exemple « décris le groupe 1 » ou « compare les groupes 1 et 2 ».',
    description_en:
      'This application helps a business get to know its customers better, for marketing purposes. Customers are first grouped automatically according to their characteristics, using a clustering algorithm. An assistant based on a large language model (LLM) then answers questions asked in plain language, such as “describe group 1” or “compare groups 1 and 2”.',
    technologies: ['Python', 'Streamlit', 'Clustering', 'LLM'],
    fonctionnalites: [
      'Regroupement automatique des clients par clustering',
      'Description d’un groupe de clients par l’assistant',
      'Comparaison de deux groupes',
      'Prédiction du groupe d’un nouveau client à partir de ses données',
      'Interface web réalisée avec Streamlit',
    ],
    fonctionnalites_en: [
      'Automatic grouping of customers by clustering',
      'Description of a customer group by the assistant',
      'Comparison of two groups',
      'Prediction of a new customer’s group from their data',
      'Web interface built with Streamlit',
    ],
    architecture:
      'L’assistant n’invente pas ses réponses : il appelle trois fonctions Python que nous avons écrites. describe_group(id) décrit un groupe, compare_groups(id1, id2) compare deux groupes et predict_group(data) prédit le groupe d’un client. Le modèle de langage s’appuie sur leurs résultats pour répondre.',
    architecture_en:
      'The assistant does not make up its answers: it calls three Python functions that we wrote. describe_group(id) describes a group, compare_groups(id1, id2) compares two groups and predict_group(data) predicts a customer’s group. The language model relies on their results to answer.',
    defis: '',
    defis_en: '',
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
    contexte: 'Stage de 2e année de BUT · MD Tools, Lure · seul et à distance, encadré par mon tuteur · avril – juin 2026',
    contexte_en: 'Second-year BUT internship · MD Tools, Lure · on my own and remotely, supervised by my mentor · April – June 2026',
    resume:
      'Pendant mon stage chez MD Tools, j’ai développé le front-end d’un outil de gestion de projets, de tâches et d’équipes, dont son planning interactif.',
    resume_en:
      'During my internship at MD Tools, I built the front-end of a project, task and team management tool, including its interactive schedule.',
    description:
      'Pendant mon stage de deuxième année chez MD Tools, j’ai travaillé sur TaskMaster NG, une application web de gestion de projets, de tâches et d’équipes destinée aux entreprises, qui sera proposée à terme sous forme d’abonnements payants. Le responsable découpe un projet en tâches et en sous-tâches, les ordonnance, les affecte à des équipes et répartit le travail de chacun sur un planning de gestion, en tenant compte de la charge et des congés. Chaque personne retrouve ensuite ses propres tâches dans son planning du jour. Mon travail a surtout porté sur le planning et sur les pages de gestion ; la partie abonnements ne faisait pas partie de mon stage.',
    description_en:
      'During my second-year internship at MD Tools, I worked on TaskMaster NG, a web application for managing projects, tasks and teams in companies, which will eventually be offered through paid subscriptions. The manager splits a project into tasks and subtasks, schedules them, assigns them to teams and spreads each person’s work across a management schedule, taking workload and days off into account. Each person then finds their own tasks in their daily schedule. My work focused mainly on the schedule and the management pages; the subscription side was not part of my internship.',
    technologies: ['Vue.js', 'Pinia', 'Vuestic', 'PHP', 'Symfony', 'Docker', 'Git'],
    fonctionnalites: [
      'Pages de gestion des entreprises, des sites, des équipes, des ressources et des projets (figure 2)',
      'Vues imbriquées : chaque bloc du planning contient ceux du niveau suivant, du projet jusqu’aux sous-tâches (figure 3)',
      'Création, modification et réutilisation de modèles de projets et de tâches',
      'Découpage des tâches en sous-tâches, sur trois niveaux',
      'Ordonnancement des tâches, affiché sous forme de flèches sur le planning',
      'Affectation des projets et des tâches à des équipes',
      'Planning hebdomadaire en glisser-déposer, mis à jour immédiatement dans toute la page',
      'Vue de la charge de travail de chaque équipe',
      'Pose de jours de congés et d’absences, affichés sur le planning',
      'Planning du jour pour chaque personne, avec uniquement ses propres tâches',
    ],
    fonctionnalites_en: [
      'Management pages for companies, sites, teams, resources and projects (figure 2)',
      'Nested views: each schedule block contains those of the next level, from the project down to subtasks (figure 3)',
      'Creating, editing and reusing project and task templates',
      'Splitting tasks into subtasks, across three levels',
      'Task scheduling, shown as arrows on the schedule',
      'Assigning projects and tasks to teams',
      'Drag-and-drop weekly schedule, updated immediately across the whole page',
      'Workload view for each team',
      'Adding days off and absences, shown on the schedule',
      'Daily schedule for each person, showing only their own tasks',
    ],
    defis: [
      {
        titre: 'Comprendre le projet existant',
        texte: 'Le code et l’API REST en PHP avaient été écrits par d’autres, avec des technologies que je ne connaissais pas encore, comme Symfony et Docker. Il fallait comprendre les données renvoyées pour chaque type d’élément et gérer les erreurs de requête.',
        solution: 'Une semaine d’adaptation pour prendre le projet en main.',
      },
      {
        titre: 'La complexité du planning',
        texte: 'Des tâches imbriquées sur trois niveaux et des règles multiples : une sous-tâche ne doit jamais sortir de la plage de sa tâche parente, en tenant compte à la fois des zones occupées, des congés et de l’ordonnancement, y compris des dépendances en boucle.',
        solution: 'Environ 70 % de mon temps de stage.',
      },
      {
        titre: 'Les bugs en cascade',
        texte: 'Un correctif en créait parfois un autre : décalages visuels sur le planning, listes qui ne se mettaient pas à jour après un ajout, filtres bloqués par un problème côté serveur.',
        solution: 'Des branches Git séparées, et des retours précis à l’équipe quand le problème venait du serveur.',
      },
      {
        titre: 'Travailler seul, à distance',
        texte: 'Les échanges avec mon tuteur se faisaient en visio, avec des revues régulières de mon travail.',
        solution: 'Chercher d’abord une solution par moi-même, puis la faire valider.',
      },
    ],
    defis_en: [
      {
        titre: 'Understanding the existing project',
        texte: 'The code and the PHP REST API had been written by other people, with technologies I did not know yet, such as Symfony and Docker. I had to understand the data returned for each type of item and handle request errors.',
        solution: 'One week of adjustment to get to grips with the project.',
      },
      {
        titre: 'The complexity of the schedule',
        texte: 'Tasks nested on three levels and many rules: a subtask must never go outside the time range of its parent task, taking into account occupied zones, days off and scheduling order at the same time, including circular dependencies.',
        solution: 'About 70% of my internship time.',
      },
      {
        titre: 'Cascading bugs',
        texte: 'A fix sometimes created another bug: visual offsets on the schedule, lists not refreshing after an addition, filters blocked by a server-side issue.',
        solution: 'Separate Git branches, and precise feedback to the team when the issue came from the server.',
      },
      {
        titre: 'Working alone, remotely',
        texte: 'I talked with my mentor through video calls, with regular reviews of my work.',
        solution: 'First look for a solution on my own, then have it approved.',
      },
    ],
    realisationsIntro:
      'J’ai réalisé tout le front-end de l’application, et j’ai modifié et complété le back-end existant.',
    realisationsIntro_en:
      'I built the entire front-end of the application, and I modified and extended the existing back-end.',
    realisations: [
      'Pages de gestion de l’application, reliées à l’API REST, pendant la première phase du stage',
      'Planning interactif, qui a représenté environ 70 % de mon stage',
      'Store Pinia central, pour répercuter chaque modification immédiatement dans toute la page',
      'Évolutions du back-end Symfony, conteneurisé avec Docker',
    ],
    realisations_en: [
      'Management pages of the application, connected to the REST API, during the first phase of the internship',
      'Interactive schedule, which took up about 70% of my internship',
      'Central Pinia store, so that every change is reflected immediately across the whole page',
      'Changes to the Symfony back-end, containerised with Docker',
    ],
    illustration: '/projets/stage-planning-equipe.webp',
    illustration_alt: 'Planning d’une équipe dans TaskMaster NG, avec les tâches de chaque personne sur la semaine',
    illustration_alt_en: 'A team schedule in TaskMaster NG, with each person’s tasks over the week',
    captures: [
      {
        src: '/projets/stage-planning-equipe.webp',
        alt: 'Planning de l’équipe Maçonnerie sur une semaine : une ligne par personne, des tâches reliées par des flèches, des zones hachurées et des modèles de tâches en bas',
        alt_en: 'Weekly schedule of the Masonry team: one row per person, tasks linked by arrows, hatched zones and task templates at the bottom',
        legende: 'Le planning de gestion d’une équipe sur une semaine, utilisé par la personne qui répartit les tâches, avec des données d’exemple. Chaque ligne correspond à une personne, et les flèches relient les tâches ordonnancées. Les zones hachurées grises indiquent un congé ou une absence, les rouges une période hors de la plage de la tâche parente. Les modèles de tâches se trouvent en bas.',
        legende_en: 'The management schedule of a team over a week, used by the person who assigns tasks, with sample data. Each row is a person, and the arrows link scheduled tasks. Grey hatched zones show a day off or an absence, red ones a period outside the parent task’s range. Task templates are at the bottom.',
      },
      {
        src: '/projets/stage-gestion-entreprise.webp',
        alt: 'Page de gestion de l’entreprise BTP Solutions : formulaire d’adresse, onglets Projects, Sites, Administrators et Regulators, et menu de choix d’un régulateur',
        alt_en: 'Management page of the company BTP Solutions: address form, Projects, Sites, Administrators and Regulators tabs, and a menu to choose a regulator',
        legende: 'Une page de gestion d’entreprise. Cette capture a été prise en cours de développement, pendant la première phase du stage : l’interface n’avait pas encore reçu sa mise en forme finale. Ces pages servent à configurer les entreprises, leurs sites, leurs équipes, leurs ressources et leurs projets, avant de les retrouver dans le planning. En rouge, le formulaire de modification de l’adresse ; en bleu, les onglets de la page ; en vert, le choix d’un régulateur parmi les utilisateurs, chargés depuis le serveur.',
        legende_en: 'A company management page. This screenshot was taken during development, in the first phase of the internship: the interface had not yet received its final styling. These pages are used to set up companies, their sites, teams, resources and projects, before they appear in the schedule. In red, the address editing form; in blue, the page tabs; in green, choosing a regulator among the users, loaded from the server.',
      },
    ],
    // Arbre d'organisation des données (données d'exemple), affiché comme figure.
    arbre: {
      nom: 'Projet Horizon', nom_en: 'Horizon Project', niveau: 'projet',
      enfants: [
        {
          nom: 'BTP Solutions', niveau: 'entreprise',
          enfants: [
            {
              nom: 'Chantier Lyon', nom_en: 'Lyon site', niveau: 'site',
              enfants: [
                {
                  nom: 'Maçonnerie', nom_en: 'Masonry', niveau: 'equipe',
                  enfants: [
                    {
                      nom: 'Fondations', nom_en: 'Foundations', niveau: 'tache',
                      enfants: [
                        { nom: 'Coffrage', nom_en: 'Formwork', niveau: 'soustache' },
                        { nom: 'Coulage', nom_en: 'Pouring', niveau: 'soustache' },
                      ],
                    },
                    { nom: 'Élévation', nom_en: 'Walls', niveau: 'tache' },
                  ],
                },
                { nom: 'Électricité', nom_en: 'Electrical', niveau: 'equipe' },
              ],
            },
            { nom: 'Chantier Dijon', nom_en: 'Dijon site', niveau: 'site' },
          ],
        },
        { nom: 'ACME BTP', niveau: 'entreprise' },
      ],
    },
    // Vue affichée à chaque niveau de l'arbre : entrer dans un bloc ouvre la vue du niveau suivant.
    vues: [
      { niveau: 1, titre: 'Vue Projet', titre_en: 'Project view', texte: 'Les entreprises du projet', texte_en: 'The companies on the project' },
      { niveau: 2, titre: 'Vue Company', titre_en: 'Company view', texte: 'Les sites de l’entreprise', texte_en: 'The company’s sites' },
      { niveau: 3, titre: 'Vue Teams', titre_en: 'Teams view', texte: 'Les équipes du site', texte_en: 'The teams on the site' },
      { niveau: 4, titre: 'Vue Team', titre_en: 'Team view', texte: ['Les tâches réparties entre les personnes,', 'leur ordonnancement et les jours de congés'], texte_en: ['Tasks assigned to each person,', 'their scheduling and days off'] },
      { niveau: 5, titre: 'Vue Tâche', titre_en: 'Task view', texte: 'Les sous-tâches, réparties entre les personnes', texte_en: 'The subtasks, assigned to each person' },
    ],
    arbreLegende: 'Les vues imbriquées du planning de gestion. Chaque bloc contient les blocs du niveau en dessous : en entrant dans un bloc, on passe à la vue de ce niveau. Données d’exemple.',
    arbreLegende_en: 'The nested views of the management schedule. Each block contains the blocks of the level below: entering a block opens the view of that level. Sample data.',
    code: null,
    demo: null,
    publie: true,
  },
  {
    id: 'evenement-sportif',
    titre: 'Wuhu Games : gestion d’un événement sportif',
    titre_en: 'Wuhu Games: sports event management',
    contexte: 'Projet de 2e année de BUT · équipe de 4 personnes · octobre 2025 – avril 2026',
    contexte_en: 'Second-year BUT project · team of 4 · October 2025 – April 2026',
    resume:
      'Le site de l’événement sportif Wuhu Games, avec un espace pour les visiteurs, un pour les prestataires et un pour l’organisateur.',
    resume_en:
      'The website of the Wuhu Games sports event, with separate areas for visitors, service providers and the organiser.',
    description:
      'Wuhu Games est le site de l’événement sportif du même nom, et sert à l’organiser. Les visiteurs peuvent s’inscrire aux épreuves et réserver un hôtel ou des places, les prestataires proposent leurs services avec des outils adaptés, et l’organisateur gère l’ensemble des prestations.',
    description_en:
      'Wuhu Games is the website of the sports event of the same name, used to organise it. Visitors can sign up for events and book a hotel or seats, service providers offer their services with dedicated tools, and the organiser manages all the services.',
    technologies: ['Vue.js', 'Pinia', 'Vue Router', 'Chart.js', 'Node.js', 'Express', 'MySQL', 'Swagger'],
    fonctionnalites: [
      'Espaces distincts pour les visiteurs, les prestataires et l’organisateur',
      'Inscription aux épreuves, avec un code de réservation',
      'Réservation d’hôtel et de places de spectateur, commandes auprès des stands',
      'Carte interactive des emplacements, livre d’or et statistiques',
    ],
    fonctionnalites_en: [
      'Separate areas for visitors, service providers and the organiser',
      'Registration for events, with a booking code',
      'Hotel and spectator seat booking, orders from the stalls',
      'Interactive map of locations, guestbook and statistics',
    ],
    defis: '',
    defis_en: '',
    realisationsIntro:
      'J’ai travaillé sur la plupart des fonctionnalités du site, en méthode agile, notamment :',
    realisationsIntro_en:
      'I worked on most of the website’s features, using an agile method, including:',
    realisations: [
      'Ajout de nouveaux prestataires, chacun avec ses propres outils sélectionnables et configurables : planning pour y placer des éléments, boutique personnalisée, page d’hôtel',
      'Page interactive de présentation des prestataires',
      'Espace prestataire, avec les statistiques de ses outils et la modification de ses services',
      'Espace organisateur, pour accepter ou refuser les demandes de prestation et supprimer des prestataires',
    ],
    realisations_en: [
      'Adding new service providers, each with their own selectable and configurable tools: a schedule to place items on, a custom shop, a hotel page',
      'Interactive page presenting the service providers',
      'Provider area, with statistics on their tools and editing of their services',
      'Organiser area, to accept or reject service requests and remove providers',
    ],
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
      {
        src: '/projets/wuhu-planning.webp',
        alt: 'Planning des compétitions, jour par jour, avec les épreuves auxquelles on peut s’inscrire',
        alt_en: 'Competition schedule, day by day, with the events open for registration',
        legende: 'Le planning des compétitions : le visiteur choisit une épreuve et réserve sa place pour y participer.',
        legende_en: 'The competition schedule: the visitor picks an event and books a place to take part in it.',
      },
      {
        src: '/projets/wuhu-reservations.webp',
        alt: 'Page Mes réservations, avec les places de spectateur, les inscriptions aux compétitions et leurs codes',
        alt_en: 'My bookings page, with spectator seats, competition sign-ups and their codes',
        legende: 'Mes réservations : les places et les inscriptions aux compétitions, chacune avec un code. Le visiteur présente ce code à l’entrée et règle sur place, le jour de l’événement.',
        legende_en: 'My bookings: seats and competition sign-ups, each with a code. The visitor shows this code at the entrance and pays on site, on the day of the event.',
      },
      {
        src: '/projets/wuhu-prestataire.webp',
        alt: 'Formulaire de modification de la page d’un prestataire, avec le nom, la description, l’image et les services',
        alt_en: 'Form for editing a service provider’s page, with the name, description, image and services',
        legende: 'La page de modification d’un prestataire : son nom, sa description, son image et les services qu’il propose.',
        legende_en: 'The service provider page editor: name, description, image and the services offered.',
      },
      {
        src: '/projets/wuhu-statistiques.webp',
        alt: 'Statistiques d’un prestataire : panier moyen, articles les plus vendus et consultations de sa page',
        alt_en: 'Service provider statistics: average basket, best-selling items and page visits',
        legende: 'Les statistiques d’un prestataire : panier moyen, articles les plus vendus et évolution des consultations de sa page.',
        legende_en: 'A service provider’s statistics: average basket, best-selling items and page visits over time.',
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
    contexte: 'Projet de 1re année de BUT · équipe de 6 personnes · avril – juin 2025',
    contexte_en: 'First-year BUT project · team of 6 · April – June 2025',
    resume:
      'Un jeu de Puissance X en Java, jouable dans le terminal ou avec une interface graphique, à deux ou contre l’ordinateur.',
    resume_en:
      'A Connect X game in Java, playable in the terminal or with a graphical interface, against another player or against the computer.',
    description:
      'Puissance X est l’un de mes premiers projets en Java, réalisé en première année de BUT. Le principe est celui du Puissance 4 : deux joueurs font tomber tour à tour des pions dans les colonnes d’une grille, et le premier qui en aligne assez a gagné. Ici, la taille de la grille et le nombre de pions à aligner se choisissent avant chaque partie. Le jeu existe en deux versions : une version texte qui se joue dans le terminal, et une version graphique réalisée avec JavaFX.',
    description_en:
      'Connect X is one of my first Java projects, built in my first year of BUT. It works like Connect 4: two players take turns dropping pieces into the columns of a grid, and the first to line up enough of them wins. Here, the grid size and the number of pieces to line up are chosen before each game. The game comes in two versions: a text version played in the terminal, and a graphical version built with JavaFX.',
    technologies: ['Java', 'JavaFX', 'boardifier', 'JUnit'],
    fonctionnalites: [
      'Trois modes de jeu : joueur contre joueur, joueur contre ordinateur, ordinateur contre ordinateur',
      'Choix du nombre de lignes, de colonnes et de pions à aligner',
      'Deux stratégies pour l’ordinateur : jeu au hasard, ou jeu réfléchi qui gagne dès qu’il le peut, bloque l’adversaire et vise le centre',
      'Détection automatique des alignements, à l’horizontale, à la verticale et en diagonale',
      'Version graphique jouable à la souris, avec l’animation des pions',
    ],
    fonctionnalites_en: [
      'Three game modes: player against player, player against computer, computer against computer',
      'Choice of the number of rows, columns and pieces to line up',
      'Two strategies for the computer: random play, or smarter play that wins when it can, blocks the opponent and aims for the centre',
      'Automatic detection of horizontal, vertical and diagonal lines',
      'Graphical version played with the mouse, with animated pieces',
    ],
    architecture:
      'Les deux versions s’appuient sur boardifier, un framework Java pour les jeux de plateau, qui suit une architecture modèle-vue-contrôleur. Le modèle gère la grille, les pions et les règles, la vue affiche le plateau, et le contrôleur transforme les actions du joueur en coups. La version texte utilise boardifier-console, qui n’a besoin que des classes de base de Java, tandis que la version graphique utilise boardifier avec JavaFX.',
    architecture_en:
      'Both versions are built on boardifier, a Java framework for board games that follows a model-view-controller architecture. The model handles the grid, the pieces and the rules, the view draws the board, and the controller turns the player’s actions into moves. The text version uses boardifier-console, which only needs the standard Java classes, while the graphical version uses boardifier with JavaFX.',
    defis: '',
    defis_en: '',
    illustration: '/projets/puissance-x.webp',
    illustration_alt: 'Plateau du jeu Puissance X',
    illustration_alt_en: 'Board of the Connect X game',
    captures: [
      {
        src: '/projets/puissance-x.webp',
        alt: 'Version graphique de Puissance X en début de partie : grille vide de 5 × 5 cases, et pions jaunes et rouges sur la droite',
        alt_en: 'Graphical version of Connect X at the start of a game: empty 5 × 5 grid, with yellow and red pieces on the right',
        legende: 'La version graphique du jeu, réalisée avec JavaFX, en début de partie : une grille de 5 × 5 cases, avec à droite les pions jaunes et rouges des deux joueurs.',
        legende_en: 'The graphical version of the game, built with JavaFX, at the start of a game: a 5 × 5 grid, with the two players’ yellow and red pieces on the right.',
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
    captures: [],
    code: null,
    demo: null,
    publie: false,
  },
]
