<div align="center">
  <img src="public/logo.svg" alt="Logo : deux touches de clavier, L et B" width="96" />

  <h1>Portfolio de Louis Bedu</h1>

  <p>Développeur full stack à Lille.<br />Un portfolio néo-brutaliste où mon nom est un clavier.</p>

  <p><strong><a href="https://louisbedu.dev">Voir le site : louisbedu.dev</a></strong></p>

  <a href="https://louisbedu.dev">
    <img src="docs/preview.png" alt="Page d'accueil : LOUIS BEDU écrit avec de grosses touches de clavier sur fond vert" width="860" />
  </a>
</div>

## À voir sur le site

- **Un nom en touches de clavier** : chaque lettre s'enfonce au survol, et la touche Entrée mène aux projets.
- **Une stack cliquable** : appuyer sur une techno affiche les projets où je l'ai utilisée.
- **Un dessin par projet** : six illustrations SVG, codées en composants React.
- **Pensé pour tous** : responsive dès 320 px, navigable au clavier, animations coupées si le système le demande.

## Technologies

| Rôle | Outil |
| --- | --- |
| Interface | React 19, TypeScript |
| Style | Tailwind CSS 4 |
| Build | Vite 8 |
| Polices | Anybody et Schibsted Grotesk, hébergées avec le site |
| Déploiement | GitHub Actions, GitHub Pages |

## Lancer le projet

Il faut Node.js 20.19+ ou 22.12+.

```bash
git clone https://github.com/LouisBEDU/Portfolio.git
cd Portfolio
npm install
npm run dev
```

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Vérifie les types et génère le site dans `dist/` |
| `npm run preview` | Sert le site généré en local |
| `npm run lint` | Analyse le code avec ESLint |

## Organisation du code

```
src/
├── data/               Tout le contenu : profil, projets, stack, parcours
├── components/
│   ├── illustrations/  Les dessins SVG des projets
│   ├── layout/         En-tête et pied de page
│   ├── sections/       Une section de la page par fichier
│   └── ui/             Boutons, cartes, titres
└── styles/index.css    Couleurs, ombres, polices et effet de touche
```

### Ajouter un projet

1. Créer son illustration dans `src/components/illustrations/` et l'exporter depuis `index.ts`.
2. Ajouter le projet dans `src/data/projects.ts`.
3. Si une de ses technos est nouvelle, l'ajouter dans `src/data/stack.ts`.

Les technos de la stack utilisées par au moins un projet deviennent cliquables toutes seules.

## Déploiement

Chaque push sur `main` construit le site et le publie sur GitHub Pages avec le workflow [`deploy.yml`](.github/workflows/deploy.yml).

## Contact

[louis.bedu.pro@gmail.com](mailto:louis.bedu.pro@gmail.com) · [LinkedIn](https://www.linkedin.com/in/bedulouis/) · [GitHub](https://github.com/LouisBEDU)
