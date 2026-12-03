# GrepoData Auto Index

Userscript para Grepolis que pulsa automáticamente el botón **Index +** del GrepoData City Indexer oficial en los informes que abres.

**Idiomas:** [English](README.md) | [Português](README.pt.md) | Español | [Deutsch](README.de.md) | [Français](README.fr.md)

## Funciones

- **Informes de la bandeja de entrada:** el informe se indexa en cuanto lo abres.
- **Hilos del foro:** todos los informes compartidos de la página se indexan en secuencia, con 1,5 segundos entre cada uno.
- **Interruptores:** junto al botón de GrepoData. "Auto" cubre ataques, espionajes y el resto de informes, y viene activado por defecto. En los informes de apoyo aparece otro, "Support", desactivado por defecto: en una revuelta no sirven de nada, pero en un asedio puedes activarlo. Ambos ajustes se guardan.
- **Sesión:** sin sesión iniciada en GrepoData, el script se detiene tras el primer aviso de inicio de sesión (el botón muestra "Auto !") y se reanuda cuando inicias sesión y recargas la página.

## Requisitos

- Un gestor de userscripts: [Tampermonkey](https://www.tampermonkey.net/) o [Violentmonkey](https://violentmonkey.github.io/).
- El [GrepoData City Indexer](https://api.grepodata.com/script/indexer.user.js) oficial.
- Una cuenta de GrepoData (el script oficial pide iniciar sesión la primera vez que indexas un informe).

## Instalación

1. Instala el GrepoData City Indexer oficial e inicia sesión en GrepoData.
2. Abre el [enlace de instalación](https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js) y confirma la instalación en tu gestor de userscripts.

El gestor de userscripts mantiene el script actualizado automáticamente.

## Lo que no hace

- No abre informes por ti. Solo indexa los informes que abres tú.
- No envía nada al juego ni a GrepoData. Solo pulsa el botón del script oficial, que realiza el envío exactamente como si lo hubieras pulsado tú.
- Nunca pulsa dos veces el mismo informe, ni un informe ya indexado.

## Privacidad y compatibilidad

El script no tiene servidor, no recopila datos y no realiza peticiones de red propias. El código completo tiene unas 100 líneas. Funciona en todos los servidores de Grepolis.

Proyecto independiente, sin relación con GrepoData ni con InnoGames.
