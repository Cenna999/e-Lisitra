# e-Lisitra

> **Plan it. Write it. Track it.**

**e-Lisitra** réunit vos tâches, projets, notes et calendrier dans une seule application web, installable et utilisable hors ligne.

**Application : https://e-lisitra.github.io/**

Version : **1.2.15**

## Sommaire

- [Présentation](#présentation)
- [Fonctionnalités](#fonctionnalités)
- [Installation](#installation)
- [Prise en main](#prise-en-main)
- [Vos données](#vos-données)
- [Technique](#technique)
- [Architecture](#architecture)
- [Modèle de données](#modèle-de-données)
- [Identité visuelle](#identité-visuelle)
- [Contribuer](#contribuer)
- [Pistes d'évolution](#pistes-dévolution)

## Présentation

e-Lisitra s'adresse à toute personne qui veut organiser ses études, son travail ou ses projets personnels au même endroit. Ses principes :

- **Local d'abord :** vos données restent sur votre appareil.
- **Sans compte :** vous ouvrez le lien et vous commencez.
- **Hors ligne :** après une première visite, l'application fonctionne sans connexion.
- **Sobre :** une identité en noir et blanc, la couleur servant à signaler.

## Fonctionnalités

| Domaine | Contenu |
|---|---|
| **Today** | Tâches restantes, échéances proches, retards et projets. |
| **Projets et tâches** | Vues Liste, Tableau et Timeline, organisation par projet. |
| **Notes** | Markdown (titres, listes, cases à cocher, tableaux, code), images, aperçu et export PDF. |
| **Calendrier** | Événements et échéances. |
| **Progression** | Suivi par semaine, mois ou semestre, et série de jours actifs. |

### Éditeur de notes

- Trois modes : **Source**, **Split** (côte à côte) et **Preview**.
- Barre d'outils : image, titre, gras, italique, barré, listes, cases à cocher, citation, lien, tableau, code et séparateur.
- Annuler, rétablir et plein écran.
- Images JPEG, PNG ou WebP, affichées à 25, 50, 75 ou 100 %, avec texte alternatif.
- Duplication, export en PDF et suppression.

### Suppression sécurisée

Une confirmation précède la suppression. Pour un projet qui contient des tâches, vous pouvez les déplacer vers un autre projet avant de le supprimer.

### Général

- Trois langues : anglais, français et malgache.
- Thèmes clair, sombre ou automatique.
- Interface adaptée au mobile, à la tablette et à l'ordinateur.
- Export et import d'une sauvegarde, images comprises.

Les formules écrites entre `$$` s'affichent en texte mis en évidence, sans rendu mathématique.

## Installation

- **Android et ordinateur :** ouvrez le lien, puis choisissez **Installer** (aussi disponible dans les Réglages). Selon le navigateur, passez par son menu.
- **iPhone et iPad :** dans Safari, **Partager → Sur l'écran d'accueil**.

## Prise en main

1. Choisissez votre langue sur l'écran d'accueil.
2. Touchez **+** pour créer une tâche, avec son projet et son échéance.
3. Ouvrez **Notes** pour rédiger en Markdown.
4. Ajoutez vos événements dans **Calendar**.
5. Suivez votre avancement dans **Progress**.

## Vos données

Tout est stocké **sur votre appareil**, dans le navigateur. Il n'y a ni compte ni synchronisation.

> Effacer les données du navigateur supprime vos tâches et notes. Exportez régulièrement une sauvegarde depuis les Réglages.

## Technique

HTML, CSS et JavaScript, sans étape de compilation.

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (interface, styles et logique) |
| `sw.js` | Service worker pour le mode hors ligne |
| `manifest.webmanifest` | Installation de l'application |
| `icon-*.png` | Icônes |

Les données sont enregistrées avec `localStorage`, les images avec `IndexedDB`.

### Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

### Publier

Le site est hébergé par **GitHub Pages**, depuis la branche `main`. Envoyer les fichiers modifiés sur cette branche suffit à le mettre à jour.

## Architecture

```mermaid
flowchart TB
    U[Utilisateur] --> UI["Interface (index.html)"]
    UI --> LS[("localStorage : tâches, projets, notes, événements")]
    UI --> IDB[("IndexedDB : images")]
    SW["Service worker (sw.js)"] --> UI
    GH["GitHub Pages"] --> SW
    SW <--> C[("Cache hors ligne")]
```

Le service worker demande d'abord la version en ligne, puis utilise le cache si le réseau est absent.

## Modèle de données

| Élément | Contenu principal |
|---|---|
| Projet | Nom, couleur |
| Tâche | Titre, projet, échéance, état |
| Note | Texte Markdown, date de modification |
| Événement | Titre, date, heure de début et de fin |

## Identité visuelle

- Style monochrome et minimaliste, conçu d'abord pour le mobile.
- Le rouge est réservé aux suppressions.
- Navigation flottante sur mobile et tablette, barre latérale sur grand écran.

## Contribuer

1. Créez une copie (fork) du dépôt et une branche pour votre changement.
2. Testez en local, sur mobile et sur ordinateur, en thème clair et sombre.
3. Vérifiez les textes dans les trois langues.
4. Ouvrez une *pull request* qui décrit le changement.

Avant de publier une modification de `sw.js`, changez le nom du cache (`elisitra-vNN`).

## Pistes d'évolution

Non disponibles à ce jour :

- Rendu des formules (KaTeX) et des diagrammes (Mermaid)
- Synchronisation entre appareils
- Espaces d'équipe
- 
