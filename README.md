<p align="center">
  <img src="public/icon-192.png" alt="Logo Repster" width="72">
</p>

<h1 align="center">Repster, le site</h1>

<p align="center">La page de présentation de Repster, le carnet de bord de musculation.</p>

<p align="center">
  <a href="https://repster-app.com"><b>Ouvrir l'app</b></a> ·
  <a href="#démarrer">Démarrer</a> ·
  <a href="#la-3d">La 3D</a>
</p>

<img src="public/share-fr.jpg" alt="Accueil du site : « Tu soulèves. Repster compte. », à côté d'un téléphone affichant une séance en cours" width="100%">

| | | |
|---|---|---|
| <img src="docs/readme/repos.jpg" alt="Un disque de 20 kg dont l'anneau sert de minuteur de repos"> | <img src="docs/readme/progression.jpg" alt="Des marches qui montent jusqu'à un record de 107,5 kg au squat"> | <img src="docs/readme/fin.jpg" alt="L'icône de Repster en verre noir"> |

## Stack

| Domaine | Outils |
|---|---|
| **Site** | Astro, entièrement statique |
| **Style** | Tailwind CSS 4 |
| **3D** | Three.js, sans framework d'interface |

## Démarrer

Il faut Node 22.23 ou plus récent.

```bash
npm install
npm run dev        # serveur local
npm run build      # vérifie les types, puis génère dist/
npm run posters    # refait les images fixes de la 3D (Chrome requis)
```

## Où changer quoi

| Fichier | Contenu |
|---|---|
| `src/config.ts` | Adresse de l'app, liens des stores, contact |
| `src/i18n/` | Tous les textes, un fichier par langue |
| `src/components/` | Une section de la page par fichier |
| `src/scripts/scene/` | Le téléphone, le disque et l'icône en 3D |

## La 3D

- **L'image d'abord.** Chaque scène a une image fixe, rendue par le même code. Elle reste
  en place si la 3D ne peut pas tourner.
- **Chargée à part.** Three.js n'arrive qu'à l'approche d'une scène, sans retenir le texte.
- **Au repos par défaut.** Rien n'est redessiné quand rien ne bouge, et tout reste fixe si
  les animations sont désactivées sur l'appareil.

> [!NOTE]
> Après un changement dans `src/scripts/scene/`, relancer `npm run posters` pour que
> l'image et la 3D coïncident.

---

Conçu et développé par **Aëvon**. © 2026, tous droits réservés.<br>
Police [Manrope](src/assets/fonts/OFL.txt) (OFL) et emojis [Fluent](src/assets/images/LICENSE-fluent-emoji.txt) (MIT), sous leurs propres licences.
