# GrepoData Auto Index

A userscript for Grepolis that automatically clicks the **Index +** button of the official GrepoData City Indexer on the reports you open.

**Languages:** English | [Português](README.pt.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md)

## Features

- **Inbox reports:** a report is indexed as soon as you open it.
- **Forum threads:** every shared report on the page is indexed in sequence, 1.5 seconds apart.
- **On/off switches:** next to the GrepoData button. "Auto" covers attacks, spy reports and every other report, and is on by default. On support reports a separate "Support" switch shows instead, off by default: they are useless during a revolt, but you can turn them on during a siege. Both settings are remembered.
- **Login handling:** without an active GrepoData session, the script stops after the first login prompt (the button shows "Auto !") and resumes once you log in and reload the page.

## Requirements

- A userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
- The official [GrepoData City Indexer](https://api.grepodata.com/script/indexer.user.js).
- A GrepoData account (the official script asks you to log in the first time you index a report).

## Installation

1. Install the official GrepoData City Indexer and log in to GrepoData.
2. Open the [installation link](https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js) and confirm the installation in your userscript manager.

Your userscript manager keeps the script up to date automatically.

## What it does not do

- It does not open reports for you. It only indexes the reports you open yourself.
- It sends nothing to the game and nothing to GrepoData. It only clicks the button of the official script, which performs the upload exactly as if you had clicked it.
- It never clicks the same report twice, nor a report that is already indexed.

## Privacy and compatibility

The script has no server, collects no data and makes no network requests of its own. The complete source is about 100 lines. It works on every Grepolis server.

This is an independent project and is not affiliated with GrepoData or InnoGames.

License: [MIT](LICENSE)
