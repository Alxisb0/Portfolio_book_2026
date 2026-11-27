// Catégories affichées dans les filtres de la page Compétences.
export const categories = [
  { id: 'langages', label: 'Langages', label_en: 'Languages', color: '#2563eb' },
  { id: 'web', label: 'Web & frameworks', label_en: 'Web & frameworks', color: '#0f9f8a' },
  { id: 'donnees', label: 'Bases de données', label_en: 'Databases', color: '#0891b2' },
  { id: 'outils', label: 'Outils', label_en: 'Tools', color: '#d97706' },
  { id: 'architecture', label: 'Architecture', label_en: 'Architecture', color: '#7c3aed' },
  { id: 'systemes', label: 'Systèmes', label_en: 'Systems', color: '#e11d48' },
]

// Compétences tirées du CV. weight (1 à 3) règle la taille de l'étiquette dans le nuage.
export const nuage = [
  { label: 'Java', cat: 'langages', weight: 2 },
  { label: 'Python', cat: 'langages', weight: 3 },
  { label: 'JavaScript', cat: 'langages', weight: 3 },
  { label: 'SQL', cat: 'langages', weight: 2 },
  { label: 'C', cat: 'langages', weight: 1 },
  { label: 'PHP', cat: 'langages', weight: 1 },

  { label: 'Vue.js', cat: 'web', weight: 3 },
  { label: 'Nuxt', cat: 'web', weight: 2 },
  { label: 'Symfony', cat: 'web', weight: 2 },
  { label: 'Flask', cat: 'web', weight: 2 },
  { label: 'Node.js', cat: 'web', weight: 2 },
  { label: 'HTML', cat: 'web', weight: 2 },
  { label: 'CSS', cat: 'web', weight: 2 },
  { label: 'Pinia', cat: 'web', weight: 1 },
  { label: 'Vuestic', cat: 'web', weight: 1 },
  { label: 'Express', cat: 'web', weight: 1 },
  { label: 'Chart.js', cat: 'web', weight: 1 },
  { label: 'Streamlit', cat: 'web', weight: 1 },
  { label: 'JavaFX', cat: 'web', weight: 1 },

  { label: 'MySQL', cat: 'donnees', weight: 2 },
  { label: 'MongoDB', cat: 'donnees', weight: 1 },

  { label: 'Git', cat: 'outils', weight: 3 },
  { label: 'GitHub', cat: 'outils', weight: 2 },
  { label: 'GitLab', cat: 'outils', weight: 1 },
  { label: 'Swagger', cat: 'outils', weight: 1 },
  { label: 'Docker', cat: 'outils', weight: 2 },
  { label: 'VS Code', cat: 'outils', weight: 2 },
  { label: 'IntelliJ IDEA', cat: 'outils', weight: 1 },
  { label: 'PyCharm', cat: 'outils', weight: 1 },
  { label: 'DataGrip', cat: 'outils', weight: 1 },

  { label: 'MVC', cat: 'architecture', weight: 2 },
  { label: 'POO', cat: 'architecture', weight: 2 },
  { label: 'Tests unitaires', cat: 'architecture', weight: 2 },

  { label: 'Linux', cat: 'systemes', weight: 2 },
  { label: 'Windows', cat: 'systemes', weight: 1 },
  { label: 'Android', cat: 'systemes', weight: 1 },
  { label: 'iOS', cat: 'systemes', weight: 1 },
]

// Savoir-faire : compétences générales, tirées du CV et des cours du BUT.
export const savoirEtre = [
  'Travailler en équipe et en méthode agile.',
  'Analyser des besoins et rédiger un cahier des charges.',
  'Développer des interfaces avec un framework moderne comme Vue.js.',
  'Concevoir et utiliser des API REST.',
  'Programmer en orienté objet et créer des interfaces graphiques.',
  'Développer pour le web et pour le mobile (iOS et Android).',
  'Modéliser et exploiter des bases de données SQL et NoSQL.',
  'Analyser et visualiser des données.',
  'Écrire un code maintenable, testé et versionné.',
  'Déboguer, gérer les exceptions et optimiser les performances d’une application.',
  'Installer et configurer des systèmes d’exploitation et des services réseau.',
  'Appliquer les bases de la sécurité et de la cryptographie.',
  'Automatiser des tâches et utiliser la virtualisation, notamment avec Docker.',
  'Utiliser l’IA générative comme outil d’aide au développement.',
]

export const savoirEtreEn = [
  'Working in a team, using an agile method.',
  'Analysing needs and writing specifications.',
  'Building interfaces with a modern framework such as Vue.js.',
  'Designing and using REST APIs.',
  'Object-oriented programming and building graphical interfaces.',
  'Developing for the web and for mobile (iOS and Android).',
  'Modelling and using SQL and NoSQL databases.',
  'Analysing and visualising data.',
  'Writing maintainable, tested and version-controlled code.',
  'Debugging, handling exceptions and optimising application performance.',
  'Installing and configuring operating systems and network services.',
  'Applying the basics of security and cryptography.',
  'Automating tasks and using virtualisation, especially with Docker.',
  'Using generative AI as a development aid.',
]
