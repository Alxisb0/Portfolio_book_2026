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
// niveau : 'frequent' (régulièrement), 'assez' (assez régulièrement), 'utilise' (déjà utilisé), 'decouverte' (les bases).
export const nuage = [
  { label: 'Java', cat: 'langages', weight: 2 , niveau: 'frequent' },
  { label: 'Python', cat: 'langages', weight: 3 , niveau: 'assez' },
  { label: 'JavaScript', cat: 'langages', weight: 3 , niveau: 'frequent' },
  { label: 'SQL', cat: 'langages', weight: 2 , niveau: 'frequent' },
  { label: 'C', cat: 'langages', weight: 1 , niveau: 'decouverte' },
  { label: 'PHP', cat: 'langages', weight: 1 , niveau: 'utilise' },

  { label: 'Vue.js', cat: 'web', weight: 3 , niveau: 'frequent' },
  { label: 'Nuxt', cat: 'web', weight: 2 , niveau: 'utilise' },
  { label: 'Symfony', cat: 'web', weight: 2 , niveau: 'decouverte' },
  { label: 'Flask', cat: 'web', weight: 2 , niveau: 'utilise' },
  { label: 'Node.js', cat: 'web', weight: 2 , niveau: 'frequent' },
  { label: 'HTML', cat: 'web', weight: 2 , niveau: 'frequent' },
  { label: 'CSS', cat: 'web', weight: 2 , niveau: 'frequent' },
  { label: 'Pinia', cat: 'web', weight: 1 , niveau: 'assez' },
  { label: 'Vuestic', cat: 'web', weight: 1 , niveau: 'utilise' },
  { label: 'Express', cat: 'web', weight: 1 , niveau: 'assez' },
  { label: 'Chart.js', cat: 'web', weight: 1 , niveau: 'utilise' },
  { label: 'Streamlit', cat: 'web', weight: 1 , niveau: 'utilise' },
  { label: 'JavaFX', cat: 'web', weight: 1 , niveau: 'utilise' },

  { label: 'MySQL', cat: 'donnees', weight: 2 , niveau: 'assez' },
  { label: 'MongoDB', cat: 'donnees', weight: 1 , niveau: 'utilise' },

  { label: 'Git', cat: 'outils', weight: 3 , niveau: 'frequent' },
  { label: 'GitHub', cat: 'outils', weight: 2 , niveau: 'frequent' },
  { label: 'GitLab', cat: 'outils', weight: 1 , niveau: 'assez' },
  { label: 'Swagger', cat: 'outils', weight: 1 , niveau: 'utilise' },
  { label: 'Docker', cat: 'outils', weight: 2 , niveau: 'assez' },
  { label: 'VS Code', cat: 'outils', weight: 2 , niveau: 'frequent' },
  { label: 'IntelliJ IDEA', cat: 'outils', weight: 1 , niveau: 'frequent' },
  { label: 'PyCharm', cat: 'outils', weight: 1 , niveau: 'utilise' },
  { label: 'DataGrip', cat: 'outils', weight: 1 , niveau: 'utilise' },

  { label: 'MVC', cat: 'architecture', weight: 2 , niveau: 'decouverte' },
  { label: 'POO', label_en: 'OOP', cat: 'architecture', weight: 2 , niveau: 'assez' },
  { label: 'Tests unitaires', label_en: 'Unit testing', cat: 'architecture', weight: 2 , niveau: 'assez' },

  { label: 'Linux', cat: 'systemes', weight: 2 , niveau: 'frequent' },
  { label: 'Windows', cat: 'systemes', weight: 1 , niveau: 'frequent' },
  { label: 'Android', cat: 'systemes', weight: 1 , niveau: 'utilise' },
  { label: 'iOS', cat: 'systemes', weight: 1 , niveau: 'utilise' },
]

// Savoir-faire : compétences générales, tirées du CV et des cours du BUT.
export const savoirEtre = [
  'Travail en équipe, en méthode agile',
  'Analyse des besoins et rédaction d’un cahier des charges',
  'Développement d’interfaces avec un framework moderne comme Vue.js',
  'Conception et utilisation d’API REST',
  'Programmation orientée objet et interfaces graphiques',
  'Développement web et mobile (iOS et Android)',
  'Modélisation et exploitation de bases de données SQL et NoSQL',
  'Analyse et visualisation de données',
  'Code maintenable, testé et versionné',
  'Débogage, gestion des exceptions et optimisation des performances',
  'Installation et configuration de systèmes d’exploitation et de services réseau',
  'Bases de la sécurité et de la cryptographie',
  'Automatisation et virtualisation, notamment avec Docker',
  'Utilisation de l’IA générative comme aide au développement',
]

export const savoirEtreEn = [
  'Teamwork, using an agile method',
  'Needs analysis and writing specifications',
  'Building interfaces with a modern framework such as Vue.js',
  'Designing and using REST APIs',
  'Object-oriented programming and graphical interfaces',
  'Web and mobile development (iOS and Android)',
  'Modelling and using SQL and NoSQL databases',
  'Data analysis and visualisation',
  'Maintainable, tested and version-controlled code',
  'Debugging, exception handling and performance optimisation',
  'Installing and configuring operating systems and network services',
  'Basics of security and cryptography',
  'Automation and virtualisation, especially with Docker',
  'Using generative AI as a development aid',
]
