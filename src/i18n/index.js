import { ref } from 'vue'

const messages = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    'nav.accueil': 'Accueil',
    'nav.projets': 'Projets',
    'nav.competences': 'Compétences',
    'nav.apropos': 'À propos',
    'nav.contact': 'Contact',
    'footer': 'Alexis Bollengier · Développeur full stack',
    'theme.toDark': 'Passer au thème sombre',
    'theme.toLight': 'Passer au thème clair',
    'lang.switch': 'Passer en anglais',
    'lang.label': 'EN',

    'accueil.lead': 'Étudiant en BUT Informatique, je développe des applications web, de l’interface jusqu’à la base de données.',
    'accueil.voirProjets': 'Voir mes projets',
    'accueil.contact': 'Me contacter',
    'accueil.projetsRecents': 'Projets récents',
    'accueil.tousProjets': 'Tous les projets →',
    'accueil.ceQueJeFais': 'Ce que je fais',
    'accueil.frontTitre': 'Front-end',
    'accueil.frontTexte': 'Je construis des interfaces avec Vue.js, en découpant l’application en composants réutilisables.',
    'accueil.backTitre': 'Back-end',
    'accueil.backTexte': 'Je développe des API REST et la logique côté serveur, avec Node.js ou Symfony, ainsi que les bases de données qui vont avec.',
    'accueil.qualiteTitre': 'Qualité',
    'accueil.qualiteTexte': 'Je versionne mon code avec Git, j’écris des tests unitaires et je prends le temps de comprendre un bug avant de le corriger.',

    'projets.titre': 'Projets',
    'projets.lead': 'Voici les projets sur lesquels j’ai travaillé pendant mes études et mon stage. Cliquez sur un projet pour en voir le détail.',
    'projets.voir': 'Voir le projet',
    'projets.techno': 'Technologies',

    'comp.titre': 'Compétences',
    'comp.lead': 'Voici les langages, frameworks et outils que j’utilise. Les filtres permettent de n’afficher qu’une seule catégorie.',
    'comp.savoirFaire': 'Savoir-faire',
    'comp.filtrer': 'Filtrer les compétences par catégorie',
    'comp.tout': 'Tout',
    'comp.glisser': 'Glisser pour faire tourner',

    'apropos.titre': 'À propos',
    'apropos.lead': 'Étudiant en BUT Informatique à Belfort, je développe des applications et des sites web.',
    'apropos.p1': 'Je suis en 3e année de BUT Informatique, dans le parcours développement logiciel et web, à l’IUT de Belfort. Ce que j’aime en informatique, c’est trouver des solutions à des problèmes réels et construire un projet à partir de zéro. Le développement web me plaît particulièrement, parce qu’il est très visuel : on voit tout de suite ce qu’on a créé.',
    'apropos.p2': 'J’aime travailler des deux côtés d’une application : l’interface que voit l’utilisateur, et la logique qui tourne sur le serveur et dans la base de données. J’attache aussi de l’importance à la qualité du code : je le versionne avec Git, je le teste, et je prends le temps de comprendre un bug avant de le corriger.',
    'apropos.veille': 'Pour ma veille technologique, je regarde des vidéos et je lis des articles sur le développement quand ils apparaissent dans mon fil d’actualité. Dès que j’entends parler d’une technologie que je ne connais pas, je fais des recherches pour comprendre à quoi elle sert.',
    'apropos.interets': 'En dehors de l’informatique, je suis les événements automobiles, et je pratique la musculation et la plongée.',
    'apropos.parcours': 'Parcours',
    'apropos.experiences': 'Expériences',
    'apropos.formation': 'Formation',
    'apropos.langues': 'Langues',

    'contact.titre': 'Contact',
    'contact.lead': 'Merci de votre visite ! Pour une question sur un projet, une proposition ou simplement pour échanger, vous pouvez m’écrire avec le formulaire ci-dessous, ou me retrouver sur GitHub et LinkedIn.',
    'contact.email': 'Email',
    'contact.code': 'GitHub',
    'contact.cv': 'CV',
    'contact.telecharger': 'Télécharger le CV (PDF)',
    'contact.form.titre': 'Envoyer un message',
    'contact.form.nom': 'Nom',
    'contact.form.email': 'Votre email',
    'contact.form.sujet': 'Sujet (facultatif)',
    'contact.form.message': 'Message',
    'contact.form.envoyer': 'Envoyer le message',
    'contact.form.envoi': 'Envoi en cours…',
    'contact.form.ok': 'Merci, votre message a bien été envoyé. Je vous réponds dès que possible.',
    'contact.form.erreur': 'L’envoi n’a pas fonctionné. Vous pouvez écrire directement à alexisbollengier2@gmail.com.',
    'contact.form.requis': 'Ce champ est obligatoire.',
    'contact.form.emailInvalide': 'Adresse email invalide.',
    'contact.form.minMessage': 'Le message doit contenir au moins 10 caractères.',
    'contact.form.rgpd': 'Vos informations servent uniquement à répondre à votre message.',
    'contact.autres': 'Autres moyens de me joindre',
    'contact.directement': 'Ou écrivez-moi directement :',

    'projets.voirDetail': 'Voir le détail →',
    'detail.retour': '← Tous les projets',
    'detail.technos': 'Technologies',
    'detail.captures': 'Illustrations',
    'detail.capturesAVenir': 'Captures d’écran à venir.',
    'detail.fonctionnalites': 'Fonctionnalités principales',
    'detail.defis': 'Défis et solutions',
    'detail.role': 'Mon rôle',
    'detail.liens': 'Liens',
    'detail.code': 'Code source',
    'detail.demo': 'Démonstration',
    'detail.introuvable': 'Ce projet n’existe pas.',
    'contact.piege': 'Ne pas remplir ce champ',
    'projets.enCours': 'En cours',
    'detail.architecture': 'Architecture',
    'notfound.titre': 'Page introuvable',
    'notfound.texte': 'Cette page n’existe pas ou a été déplacée.',
    'notfound.retour': '← Retour à l’accueil',
    'comp.outils': 'Méthodes et outils',
    'comp.versionnement': 'Versionnement',
    'comp.versionnementTexte': 'J’utilise Git pour garder l’historique de mon code, travailler sur des branches et collaborer à plusieurs sur un même dépôt.',
    'comp.environnements': 'Environnements de développement',
    'comp.environnementsTexte': 'J’utilise un environnement adapté à chaque langage : IntelliJ IDEA pour Java, PyCharm pour Python, DataGrip pour SQL, et VS Code.',
    'comp.conteneurs': 'Conteneurs et tests',
    'comp.conteneursTexte': 'J’ai découvert Docker pendant mon stage et je l’utilise aujourd’hui pour conteneuriser des services. J’écris aussi des tests unitaires pour vérifier mon code.',
    'comp.methodes': 'Méthodes et conception',
    'comp.methodesListe': 'Méthodologie agile, MVC, POO',
    'comp.methodesTexte': 'Je structure mon code selon le modèle MVC, et je travaille en méthode agile, par itérations courtes.',
    'hint.glisser': 'Glisser pour faire tourner',
    'typed.nom': 'Alexis Bollengier',
    'apropos.qualites': 'Je me considère comme curieux, persévérant, adaptable et autonome.',
    'contact.cvTexte': 'Télécharger mon CV (PDF)',
    'detail.figure': 'Figure',
    'detail.fonctionnalitesPrevues': 'Fonctionnalités prévues',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    'nav.accueil': 'Home',
    'nav.projets': 'Projects',
    'nav.competences': 'Skills',
    'nav.apropos': 'About',
    'nav.contact': 'Contact',
    'footer': 'Alexis Bollengier · Full stack developer',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',
    'lang.switch': 'Switch to French',
    'lang.label': 'FR',

    'accueil.lead': 'A Computer Science student (BUT), I build web applications, from the interface down to the database.',
    'accueil.voirProjets': 'See my projects',
    'accueil.contact': 'Get in touch',
    'accueil.projetsRecents': 'Recent projects',
    'accueil.tousProjets': 'All projects →',
    'accueil.ceQueJeFais': 'What I do',
    'accueil.frontTitre': 'Front-end',
    'accueil.frontTexte': 'I build interfaces with Vue.js, splitting the application into reusable components.',
    'accueil.backTitre': 'Back-end',
    'accueil.backTexte': 'I develop REST APIs and server-side logic with Node.js or Symfony, along with the databases behind them.',
    'accueil.qualiteTitre': 'Quality',
    'accueil.qualiteTexte': 'I version my code with Git, write unit tests and take the time to understand a bug before fixing it.',

    'projets.titre': 'Projects',
    'projets.lead': 'Here are the projects I have worked on during my studies and my internship. Click on a project to see the details.',
    'projets.voir': 'View project',
    'projets.techno': 'Technologies',

    'comp.titre': 'Skills',
    'comp.lead': 'Here are the languages, frameworks and tools I use. The filters let you show a single category.',
    'comp.savoirFaire': 'Know-how',
    'comp.filtrer': 'Filter skills by category',
    'comp.tout': 'All',
    'comp.glisser': 'Drag to rotate',

    'apropos.titre': 'About',
    'apropos.lead': 'A Computer Science student (BUT) in Belfort, France, I build applications and websites.',
    'apropos.p1': 'I am in my third year of the BUT Computer Science programme, on the software and web development track, at IUT Belfort. What I enjoy in computing is finding solutions to real problems and building a project from scratch. I particularly like web development because it is very visual: you see what you have created straight away.',
    'apropos.p2': 'I like working on both sides of an application: the interface the user sees, and the logic that runs on the server and in the database. I also care about code quality: I version my code with Git, I test it, and I take the time to understand a bug before fixing it.',
    'apropos.veille': 'To keep up with technology, I watch videos and read articles about development when they show up in my feed. Whenever I hear about a technology I do not know, I look it up to understand what it is used for.',
    'apropos.interets': 'Outside of computing, I follow motorsport events, and I do weight training and scuba diving.',
    'apropos.parcours': 'Background',
    'apropos.experiences': 'Experience',
    'apropos.formation': 'Education',
    'apropos.langues': 'Languages',

    'contact.titre': 'Contact',
    'contact.lead': 'Thank you for your visit! For a question about a project, a proposal or simply to talk, you can write to me with the form below, or find me on GitHub and LinkedIn.',
    'contact.email': 'Email',
    'contact.code': 'GitHub',
    'contact.cv': 'CV',
    'contact.telecharger': 'Download CV (PDF, in French)',
    'contact.form.titre': 'Send a message',
    'contact.form.nom': 'Name',
    'contact.form.email': 'Your email',
    'contact.form.sujet': 'Subject (optional)',
    'contact.form.message': 'Message',
    'contact.form.envoyer': 'Send message',
    'contact.form.envoi': 'Sending…',
    'contact.form.ok': 'Thank you, your message has been sent. I will reply as soon as possible.',
    'contact.form.erreur': 'The message could not be sent. You can also write directly to alexisbollengier2@gmail.com.',
    'contact.form.requis': 'This field is required.',
    'contact.form.emailInvalide': 'Invalid email address.',
    'contact.form.minMessage': 'The message must be at least 10 characters long.',
    'contact.form.rgpd': 'Your details are only used to reply to your message.',
    'contact.autres': 'Other ways to reach me',
    'contact.directement': 'Or write to me directly:',

    'projets.voirDetail': 'View details →',
    'detail.retour': '← All projects',
    'detail.technos': 'Technologies',
    'detail.captures': 'Illustrations',
    'detail.capturesAVenir': 'Screenshots coming soon.',
    'detail.fonctionnalites': 'Main features',
    'detail.defis': 'Challenges and solutions',
    'detail.role': 'My role',
    'detail.liens': 'Links',
    'detail.code': 'Source code',
    'detail.demo': 'Demo',
    'detail.introuvable': 'This project does not exist.',
    'contact.piege': 'Leave this field empty',
    'projets.enCours': 'In progress',
    'detail.architecture': 'Architecture',
    'notfound.titre': 'Page not found',
    'notfound.texte': 'This page does not exist or has moved.',
    'notfound.retour': '← Back to home',
    'comp.outils': 'Methods and tools',
    'comp.versionnement': 'Version control',
    'comp.versionnementTexte': 'I use Git to keep the history of my code, work on branches and collaborate with others on the same repository.',
    'comp.environnements': 'Development environments',
    'comp.environnementsTexte': 'I use an environment suited to each language: IntelliJ IDEA for Java, PyCharm for Python, DataGrip for SQL, and VS Code.',
    'comp.conteneurs': 'Containers and testing',
    'comp.conteneursTexte': 'I discovered Docker during my internship and now use it to containerise services. I also write unit tests to check my code.',
    'comp.methodes': 'Methods and design',
    'comp.methodesListe': 'Agile methodology, MVC, OOP',
    'comp.methodesTexte': 'I structure my code following the MVC pattern, and I work with an agile method, in short iterations.',
    'hint.glisser': 'Drag to rotate',
    'typed.nom': 'Alexis Bollengier',
    'apropos.qualites': 'I see myself as curious, persevering, adaptable and independent.',
    'contact.cvTexte': 'Download my CV (PDF, in French)',
    'detail.figure': 'Figure',
    'detail.fonctionnalitesPrevues': 'Planned features',
  },
}

const KEY = 'lang'
const initial = (() => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch (e) { /* stockage indisponible */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr'
})()

export const locale = ref(initial)

export function t(key) {
  return messages[locale.value][key] ?? messages.fr[key] ?? key
}

// Champ traduit d'un objet de données : champ_en si la langue est l'anglais.
export function pick(obj, field) {
  if (locale.value === 'en' && obj[field + '_en']) return obj[field + '_en']
  return obj[field]
}

export function setLocale(l) {
  locale.value = l
  document.documentElement.lang = l
  try { localStorage.setItem(KEY, l) } catch (e) { /* ignoré */ }
}

export function toggleLocale() {
  setLocale(locale.value === 'fr' ? 'en' : 'fr')
}

document.documentElement.lang = initial
