<div align="center">

# 🛣️ La Papeterie — FlenixRoads

**Tracez vos routes Minecraft avec différentes hauteurs, des pentes lissées, des trottoirs et des marquages au sol.**

![Minecraft](https://img.shields.io/badge/Minecraft-1.20.1-62B47A)
![Forge](https://img.shields.io/badge/Forge-47.x-E04E14)
![Fabric](https://img.shields.io/badge/Fabric-0.14%2B-DBD0B4)
![Java](https://img.shields.io/badge/Java-17-007396)
![Version](https://img.shields.io/badge/version-1.2.4-6C5CE7)

Portage 1.20.1 de FlenixRoads 0.10.0.

![Licence](https://img.shields.io/badge/licence-All%20Rights%20Reserved-lightgrey)

</div>

---

## Sommaire

- [Fonctionnalités](#-fonctionnalités)
- [Installation](#-installation)
- [Prise en main](#-prise-en-main)
- [Outils](#-outils)
- [Commandes et configuration](#-commandes-et-configuration)
- [Compiler depuis les sources](#-compiler-depuis-les-sources)
- [La suite La Papeterie](#-la-suite-la-papeterie)
- [Crédits et licence](#-crédits-et-licence)

## ✨ Fonctionnalités

### 🛣️ Routes
- 14 revêtements : enrobés (base, clair, fin, foncé, pâle), bétons (2 teintes), enrobés colorés (rouge, bleu, blanc, jaune, vert), boue et boue séchée.
- Routes en surfaces naturelles : pierre, herbe, terre, gravier et sable.
- **Hauteur réglable** de 1/16 au bloc plein (16 niveaux), chaque hauteur disponible dans l’onglet créatif.
- **Accroupi + molette** avec un bloc en main : change sa hauteur (affichée dans la barre d’action).
- Pentes lissées automatiquement entre blocs voisins de hauteurs différentes, y compris à côté de blocs pleins non moddés (pas de vue à travers).
- Pas de pente sous un bloc recouvert (pas de double texture).

### 🧱 Blocs Minecraft comme surfaces
- **182 blocs Minecraft** à hauteur réglable (pierres, deepslate, briques, bois, cuivre, quartz, béton, terre cuite, laine…) dans l’onglet « Blocs Minecraft ».

### 🚶 Trottoirs et bordures
- 4 trottoirs et une bordure herbeuse, à hauteur réglable, avec raccords visuels.
- 16 blocs de rue décoratifs.

### 🎨 Peintures et marquages
- Lignes simples (4), lignes doubles (2), pictogrammes, grand marquage, lettres et chiffres au sol.
- Les marquages suivent la surface et la pente de la route et disparaissent avec leur support.

### 🧰 Outils
- Coupe-tarmac et clé à choc pour retirer ou ajouter un niveau d’enrobé (voir [Outils](#-outils)).
- Fragments de tarmac, marteau-piqueur.

### 🖼️ Textures
- 6 niveaux de qualité (16x16 à 512x512) avec La Papeterie - Qualité ; 64x64 par défaut.
- Mode **Réaliste** redessiné de zéro : plusieurs variantes par revêtement tirées au hasard par bloc, qui se raccordent sans couture.

### 🗂️ Interface
- 5 onglets créatifs : Routes, Blocs Minecraft, Peintures, Trottoirs, Outils.

## 📦 Installation

Le mod existe pour **Forge** et pour **Fabric**, en Minecraft 1.20.1, avec les mêmes fonctionnalités.

### Forge
1. Installez **Minecraft 1.20.1 avec Forge 47.x**.
2. Téléchargez [`lapapeterie_flenixroads-1.2.2.jar`](../../releases/latest) depuis les [Releases](../../releases).
3. Placez le JAR dans `mods/`.

### Fabric
1. Installez **Minecraft 1.20.1 avec Fabric Loader 0.14 ou plus** et [Fabric API](https://modrinth.com/mod/fabric-api).
2. Téléchargez `lapapeterie_flenixroads-fabric-1.2.2.jar` depuis les [Releases](../../releases).
3. Placez le JAR et Fabric API dans `mods/`.

En multijoueur, installez le mod sur le serveur et sur chaque client, avec le même loader et la même version.

## 🎮 Prise en main

- Choisissez une variante de route dans l’onglet créatif et placez-la pour créer le tracé.
- Accroupi + molette avec le bloc en main pour augmenter ou réduire sa hauteur (affichée dans la barre d’action).
- Les hauteurs disponibles permettent de réaliser des chaussées plus basses ou plus élevées qu’un bloc standard.
- Les blocs voisins compatibles forment des transitions et pentes visuelles.
- Posez les marquages sur la surface d’une route; ils sont supprimés avec leur support.
- Placez des trottoirs et bordures pour terminer les accotements.

## 🧰 Outils

| Outil | Utilisation constatée |
|---|---|
| Coupe-tarmac | Clic gauche sur une route de tarmac pour la réduire d’un niveau et obtenir un fragment. |
| Clé à choc | Clic droit sur une route de tarmac pour ajouter un niveau; un fragment est consommé hors mode créatif. |

Certains outils enregistrés dans le mod peuvent ne pas avoir d’interaction complète dans cette version du port.

## 💬 Commandes et configuration

Aucune commande dédiée ni configuration propre au mod n’est déclarée.

### 🖼️ Qualité des textures

> **Réaliste dessiné de zéro** : enrobés, bétons, boue et enrobés colorés dessinés en 512 px avec 4 versions chacun (fissures, taches, granulats différents) tirées au hasard par bloc ; pavés et dalles redessinés pavé par pavé ; marquages au sol en peinture routière usée. Dans `lapapeterie_quality/realistic/`.

> En **Réaliste**, chaque bloc de route/trottoir tire au hasard (selon sa position) une des 4 variantes de texture et une rotation : les fissures et taches ne se répètent plus d'un bloc à l'autre.

Les textures sont en **64x64 par défaut** (qualité Moyenne). Avec [La Papeterie - Qualité](https://github.com/La-Papeterie/LaPapeterie-Qualite), chaque joueur choisit la qualité de ce mod : très basse (16x16), basse (32x32), moyenne (64x64), haute (128x128), très haute (256x256) ou ultra (512x512).
Les textures d'origine sont gardées dans `src/main/resources/lapapeterie_quality/very_low/` (16x16) et `low/` (32x32) ; une texture faite à la main pour un niveau se range dans `lapapeterie_quality/<niveau>/assets/...`. Les autres niveaux sont générés par La Papeterie - Qualité.
Pour repasser une texture ajoutée en 64x64 : `java tools/Upscale64.java .` (l'original est sauvegardé automatiquement dans le bon niveau).

## 🛠️ Compiler depuis les sources

Prérequis : **JDK 17**.

```bash
./gradlew build             # Forge  → build/libs/lapapeterie_flenixroads-1.2.2.jar
./gradlew -p fabric build   # Fabric → fabric/build/libs/lapapeterie_flenixroads-fabric-1.2.2.jar
```

Sous Windows, utilisez `./gradlew.bat`.

Le code commun et les ressources sont dans `src/main/`. Seules les entrées propres au loader diffèrent : le paquet `co.uk.silvania.roads.forge` pour Forge, et le sous-projet `fabric/` pour Fabric.

## 🧩 La suite La Papeterie

La Papeterie est une suite de mods développée par **Bready**, en collaboration avec **Yahiito**. Les projets restent indépendants : leurs dépendances sont indiquées dans chaque dépôt.

| Mod | Auteur | Description |
|---|---|---|
| [La Papeterie - ArchitectureCraft](https://github.com/Bready214/LaPapeterie-ArchitectureCraft) | Bready | Portage 1.20.1 d'ArchitectureCraft : toits, colonnes, arches, fenêtres, escaliers… |
| [La Papeterie - Casino](https://github.com/Bready214/LaPapeterie-Casino) | Bready | Jetons de casino et caisse de change pour MineVegas Casino. |
| [La Papeterie - Multimédia and More](https://github.com/La-Papeterie/LaPapeterie-MultimediaAndMore) | Bready | Téléphones, ordinateurs, télévisions et écrans de cinéma avec un vrai navigateur (ex-MinePhone et CinemaTV). |
| [La Papeterie - ColonyLife](https://github.com/Bready214/LaPapeterie-ColonyLife) | Bready | Citoyens MineColonies vivants : discussions par IA, mémoire, affinité. |
| [La Papeterie - EarthHudFix](https://github.com/Bready214/LaPapeterie-EarthHudFix) | Bready | Masque les lignes de debug d'Earth Platform quand l'écran F3 est fermé. |
| [La Papeterie - Économie](https://github.com/La-Papeterie/LaPapeterie-Economie) | Yahiito | Euros, comptes bancaires, cartes bancaires avec code, distributeurs. |
| [La Papeterie - Electricity](https://github.com/Bready214/LaPapeterie-Electricity) | Bready | Électricité réaliste : volts, ampères, câbles, générateurs, batteries et machines. |
| [La Papeterie - EssentialsX](https://github.com/La-Papeterie/LaPapeterie-EssentialsX) | Yahiito | Commandes essentielles (téléportation, admin, chat, modération) avec rôles et permissions. |
| [La Papeterie - FlenixRoads](https://github.com/Bready214/LaPapeterie-FlenixRoads) | Bready | Portage 1.20.1 de FlenixRoads : routes à hauteur variable, peintures au sol, trottoirs. |
| [La Papeterie - MalisisDoors](https://github.com/Bready214/LaPapeterie-MalisisDoors) | Bready | Portage 1.20.1 de MalisisDoors : portes animées et coulissantes, rideaux, digicode… |
| [La Papeterie - MTR](https://github.com/La-Papeterie/LaPapeterie-MTR) | Yahiito | Addon Minecraft Transit Railway : rails tout droit et rapides, styles de voie, rames, écrans et annonces de gare. |
| [La Papeterie - NoCraft](https://github.com/La-Papeterie/LaPapeterie-NoCraft) | Yahiito | Désactivation des recettes de craft en jeu, par recette ou par mod. |
| [La Papeterie - PersoManager](https://github.com/Bready214/LaPapeterie-PersoManager) | Bready | Création et personnalisation du personnage (taille, carrure, tête, couleur, nom RP). |
| [La Papeterie - Qualité](https://github.com/La-Papeterie/LaPapeterie-Qualite) | Yahiito | Un seul écran pour choisir la qualité des textures de chaque mod, de 16x16 à 512x512. |
| [La Papeterie - Temps](https://github.com/La-Papeterie/LaPapeterie-Temps) | Yahiito | Durée des journées réglable, soleil qui se couche plus tard l'été, calendrier du monde commun aux mods. |
| [La Papeterie - Véhicules](https://github.com/La-Papeterie/LaPapeterie-Vehicules) | Yahiito | Addon Immersive Vehicles : stations-service, radars, avis de contravention, cartes grises. |
| [La Papeterie - WorldGuard](https://github.com/La-Papeterie/LaPapeterie-WorldGuard) | Yahiito | Régions protégées avec flags, membres et règles pour chaque mod installé. |

## 📄 Crédits et licence

Portage Minecraft 1.20.1 par **Bready**, basé sur **FlenixRoads 0.10.0** de Flenix. Le projet d’origine est indiqué comme « All Rights Reserved »; consultez ses crédits et conditions avant toute redistribution ou réutilisation.
