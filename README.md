# Daily Question

Site officiel du bot Discord Daily Question, disponible en [français](https://daily-question.netlify.app/) et en [anglais](https://daily-question.netlify.app/en/).

[Aperçu mobile](docs/mobile.jpg) · [Aperçu ordinateur](docs/desktop.jpg)

![Accueil de Daily Question sur ordinateur](docs/desktop.jpg)

## Développement

Le projet utilise React, Vite et Tailwind CSS. La version testée utilise Node.js 24 et pnpm 11.25.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Compilation et vérification

```sh
pnpm build
pnpm test
pnpm preview
```

La compilation génère six pages HTML dans `dist/`, les fichiers de référencement et les ressources statiques. Les tests contrôlent le contenu généré dans les deux langues. Le site utilise `/` en français et `/en/` en anglais. Les URL des pages légales françaises restent disponibles.

Netlify construit le site à partir des sources et publie le dossier `dist/`. La variable `SITE_URL` définit le domaine des liens canoniques, des aperçus et du sitemap. Sans cette variable, la compilation utilise le domaine Netlify (`URL`) ou `https://daily-question.netlify.app` en local.

## Contenu

- Les textes et les statistiques se trouvent dans `src/lib/translations.js`.
- Les commandes, les étapes de démarrage et la FAQ se trouvent dans `src/data/content.jsx`.
- Les 13 cartes bilingues se trouvent dans `src/data/features.js`. Six sont visibles au départ. Les fiches de configuration, questions personnalisées, gestion du classement et modération sont accessibles depuis les cartes et les commandes.
- Les liens d’invitation, de vote et de support se trouvent dans `src/lib/links.js`.

Les noms anglais reprennent les commandes déclarées dans le code du bot. Les noms français suivent son traducteur Discord. La langue de l’interface Discord détermine les noms affichés, tandis que `/langue` règle la langue du bot sur le serveur. Le code du bot reste indépendant du site.
