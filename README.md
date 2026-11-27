# Portfolio d'Alexis Bollengier

Mon portfolio de développeur, réalisé pendant ma 3e année de BUT Informatique à l'IUT de Belfort. Il présente mes projets, mes compétences et mon parcours, et propose un formulaire de contact ainsi que mon CV à télécharger.

## Fonctionnalités

- Pages Accueil, Projets (avec une fiche détaillée par projet), Compétences, À propos et Contact, ainsi qu'une page 404.
- Site en français et en anglais, avec un bouton pour changer de langue.
- Thème clair et thème sombre.
- Sphère interactive des compétences, filtrable par catégorie, remplacée par une liste sur mobile.
- Formulaire de contact géré par Netlify Forms.
- Animations légères, désactivées si l'utilisateur préfère réduire les animations.

## Technologies

Vue.js 3, Vue Router et Vite. Le site est déployé sur Netlify.

## Lancer le projet

```bash
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:5173.

Pour générer la version de production dans le dossier `dist` :

```bash
npm run build
npm run preview
```

## Structure

- `src/pages` : les pages du site.
- `src/components` : les composants réutilisables (carte de projet, sphère des compétences, bouton de thème…).
- `src/data` : le contenu (projets, parcours, compétences).
- `src/i18n` : les textes de l'interface en français et en anglais.
- `public` : les images des projets, le CV et les icônes.
