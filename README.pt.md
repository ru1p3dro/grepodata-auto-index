# GrepoData Auto Index

Userscript para o Grepolis que carrega automaticamente no botão **Index +** do GrepoData City Indexer oficial nos relatórios que abre.

**Idiomas:** [English](README.md) | Português | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md)

## Funcionalidades

- **Relatórios da caixa de entrada:** o relatório é indexado assim que o abre.
- **Tópicos do fórum:** todos os relatórios partilhados na página são indexados em sequência, com 1,5 segundos entre cada um.
- **Interruptores:** ao lado do botão do GrepoData. O "Auto" serve para ataques, espionagens e restantes relatórios e vem ligado por omissão. Nos relatórios de apoio aparece outro, "Apoios", desligado por omissão: numa revolta não servem para nada, mas num cerco pode ligá-lo. As duas escolhas ficam guardadas.
- **Sessão:** sem sessão iniciada no GrepoData, o script pára após o primeiro pedido de login (o botão mostra "Auto !") e retoma quando iniciar sessão e recarregar a página.

## Requisitos

- Um gestor de userscripts: [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
- O [GrepoData City Indexer](https://api.grepodata.com/script/indexer.user.js) oficial.
- Uma conta GrepoData (o script oficial pede o login na primeira vez que indexa um relatório).

## Instalação

1. Instale o GrepoData City Indexer oficial e inicie sessão no GrepoData.
2. Abra a [ligação de instalação](https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js) e confirme a instalação no gestor de userscripts.

O gestor de userscripts mantém o script atualizado automaticamente.

## O que não faz

- Não abre relatórios por si. Só indexa os relatórios que abre.
- Não envia nada ao jogo nem ao GrepoData. Apenas carrega no botão do script oficial, que faz o envio exatamente como se tivesse carregado.
- Nunca carrega duas vezes no mesmo relatório, nem num relatório já indexado.

## Privacidade e compatibilidade

O script não tem servidor, não recolhe dados e não faz pedidos de rede próprios. O código completo tem cerca de 100 linhas. Funciona em todos os servidores do Grepolis.

Projeto independente, sem qualquer ligação ao GrepoData ou à InnoGames.
