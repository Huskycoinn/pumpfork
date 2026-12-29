# PumpFork

Site Vite pour PumpFork.

## Avant le premier déploiement
Ajouter `src/app.js` et `src/app.css`.

## Développement
    npm ci
    npm run dev

## Déploiement
Pousser sur GitHub, puis importer le dépôt dans Vercel (preset Vite, sortie `dist`).

## API
`/api/*` renvoie des données figées (`public/mock/`), en lecture seule.
Aucun backend n'est inclus.
