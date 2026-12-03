# GrepoData Auto Index

Un userscript pour Grepolis qui clique automatiquement sur le bouton **Index +** du GrepoData City Indexer officiel pour les rapports que vous ouvrez.

**Langues :** [English](README.md) | [Português](README.pt.md) | [Español](README.es.md) | [Deutsch](README.de.md) | Français

## Fonctionnalités

- **Rapports de la boîte de réception :** un rapport est indexé dès que vous l'ouvrez.
- **Sujets du forum :** tous les rapports partagés de la page sont indexés à la suite, avec 1,5 seconde d'intervalle.
- **Interrupteurs :** à côté du bouton GrepoData. « Auto » couvre les attaques, les espionnages et tous les autres rapports, et il est activé par défaut. Sur les rapports de soutien, un interrupteur distinct « Support » apparaît à la place, désactivé par défaut : inutiles pendant une révolte, vous pouvez l'activer pendant un siège. Les deux réglages sont mémorisés.
- **Connexion :** sans session GrepoData active, le script s'arrête après la première demande de connexion (le bouton affiche « Auto ! ») et reprend lorsque vous vous connectez et rechargez la page.

## Prérequis

- Un gestionnaire de userscripts : [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
- Le [GrepoData City Indexer](https://api.grepodata.com/script/indexer.user.js) officiel.
- Un compte GrepoData (le script officiel demande la connexion la première fois que vous indexez un rapport).

## Installation

1. Installez le GrepoData City Indexer officiel et connectez-vous à GrepoData.
2. Ouvrez le [lien d'installation](https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js) et confirmez l'installation dans votre gestionnaire de userscripts.

Le gestionnaire de userscripts maintient le script à jour automatiquement.

## Ce qu'il ne fait pas

- Il n'ouvre pas les rapports à votre place. Il indexe uniquement les rapports que vous ouvrez vous-même.
- Il n'envoie rien au jeu ni à GrepoData. Il clique seulement sur le bouton du script officiel, qui effectue l'envoi exactement comme si vous aviez cliqué.
- Il ne clique jamais deux fois sur le même rapport, ni sur un rapport déjà indexé.

## Confidentialité et compatibilité

Le script n'a pas de serveur, ne collecte aucune donnée et n'effectue aucune requête réseau propre. Le code source complet fait environ 100 lignes. Il fonctionne sur tous les serveurs Grepolis.

Projet indépendant, sans lien avec GrepoData ni InnoGames.
