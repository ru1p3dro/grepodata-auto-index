// ==UserScript==
// @name         GrepoData Auto Index
// @namespace    grepodata-auto-index
// @author       ru1p3dro
// @version      0.1.0
// @description  Clicks the GrepoData City Indexer "Index +" button for you on the reports you open. Sends nothing to the game.
// @match        https://*.grepolis.com/game/*
// @grant        none
// @license      MIT
// @run-at       document-idle
// @icon         https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/icon.png
// @homepageURL  https://github.com/ru1p3dro/grepodata-auto-index
// @updateURL    https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js
// @downloadURL  https://raw.githubusercontent.com/ru1p3dro/grepodata-auto-index/main/grepodata-auto-index.user.js
// ==/UserScript==

/*
 * Complemento do userscript oficial "GrepoData City Indexer" (https://grepodata.com/indexer).
 * Sem o oficial instalado e com sessao iniciada no GrepoData, nao faz nada.
 *
 * O que faz: quando abres um relatorio (caixa de entrada) ou uma pagina do forum com
 * relatorios, carrega no botao "Index +" que o script oficial ali poe, como farias a mao.
 * Nao abre relatorios sozinho, nao envia nada ao jogo e nao fala com o GrepoData diretamente.
 */
(function () {
  'use strict';

  var CHAVE = 'gdAutoIndex.ligado';
  var PAUSA_FORUM_MS = 1500; // entre botoes da mesma pagina do forum
  var ESPERA_LOGIN_MS = 4000; // tempo para ver se o oficial pediu login

  var pt = /^pt/i.test((window.Game && Game.locale_lang) || navigator.language || '');
  var T = pt
    ? { auto: 'Auto', ligado: 'Indexar sozinho: ligado', desligado: 'Indexar sozinho: desligado', semSessao: 'Indexar sozinho parado: inicia sessão no GrepoData e recarrega a página' }
    : { auto: 'Auto', ligado: 'Auto index: on', desligado: 'Auto index: off', semSessao: 'Auto index stopped: log in to GrepoData and reload the page' };

  var ligado = localStorage.getItem(CHAVE) !== '0'; // ligado por omissao
  var semSessao = false;
  var vistos = new WeakSet(); // botoes ja tratados (nunca se carrega duas vezes no mesmo)
  var fila = [];
  var aCorrer = false;

  function porIndexar(botao) {
    var txt = (botao.querySelector('span.middle') || botao).textContent.trim();
    return /\+$/.test(txt); // "Index +" por indexar; "Indexed" ja indexado; "sending.." a enviar
  }

  function clicar(botao) {
    (botao.querySelector('span.middle') || botao).click();
    // Sem sessao, o oficial mostra o pedido de login e volta a por "Index +": paramos ate recarregar.
    setTimeout(function () {
      if (document.body.contains(botao) && porIndexar(botao)) {
        semSessao = true;
        fila.length = 0;
        avisar(T.semSessao);
        atualizarInterruptores();
      }
    }, ESPERA_LOGIN_MS);
  }

  function correrFila() {
    if (aCorrer) return;
    aCorrer = true;
    (function seguinte() {
      var botao = fila.shift();
      if (!botao || !ligado || semSessao) { aCorrer = false; return; }
      if (document.body.contains(botao) && porIndexar(botao)) clicar(botao);
      setTimeout(seguinte, PAUSA_FORUM_MS);
    })();
  }

  function procurar() {
    var botoes = document.querySelectorAll('a.gd_btn_index');
    for (var i = 0; i < botoes.length; i++) {
      var b = botoes[i];
      juntarInterruptor(b);
      if (!ligado || semSessao || vistos.has(b)) continue;
      vistos.add(b);
      if (porIndexar(b)) fila.push(b);
    }
    if (fila.length) correrFila();
  }

  // Interruptor "Auto" ao lado de cada botao do GrepoData.
  function juntarInterruptor(botao) {
    var pai = botao.parentNode;
    if (!pai || pai.querySelector('.gd_auto_toggle')) return;
    var a = document.createElement('a');
    a.href = '#';
    a.className = 'button gd_auto_toggle';
    a.style.cssFloat = 'right';
    a.innerHTML = '<span class="left"><span class="right"><span class="middle" style="min-width:40px;margin:0 3px;"></span></span></span>';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      ligado = !ligado;
      localStorage.setItem(CHAVE, ligado ? '1' : '0');
      atualizarInterruptores();
      avisar(ligado ? T.ligado : T.desligado);
      if (ligado) procurar();
    });
    pai.insertBefore(a, botao.nextSibling);
    pintar(a);
  }

  function pintar(a) {
    var m = a.querySelector('span.middle');
    m.textContent = T.auto + (semSessao ? ' !' : ligado ? ' ✓' : ' -');
    a.title = semSessao ? T.semSessao : ligado ? T.ligado : T.desligado;
    a.style.color = semSessao ? '#ea6153' : ligado ? '#36cd5b' : '';
  }

  function atualizarInterruptores() {
    var t = document.querySelectorAll('.gd_auto_toggle');
    for (var i = 0; i < t.length; i++) pintar(t[i]);
  }

  function avisar(msg) {
    try { window.HumanMessage.success(msg); } catch (e) { console.log('[GrepoData Auto Index] ' + msg); }
  }

  var agendado = null;
  new MutationObserver(function () {
    if (agendado) return;
    agendado = setTimeout(function () { agendado = null; procurar(); }, 300);
  }).observe(document.body, { childList: true, subtree: true });
  procurar();
})();
