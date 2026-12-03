// ==UserScript==
// @name         GrepoData Auto Index
// @namespace    grepodata-auto-index
// @author       ru1p3dro
// @version      0.2.0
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
 *
 * Dois interruptores, cada um aparece ao lado do botao no seu tipo de relatorio:
 *  - "Auto": ataques, espionagens e restantes relatorios (ligado por omissao);
 *  - "Apoios": relatorios de apoio (desligado por omissao: em revolta nao interessam; em cerco pode-se ligar).
 */
(function () {
  'use strict';

  var CHAVE = { auto: 'gdAutoIndex.ligado', apoios: 'gdAutoIndex.apoios' };
  var PAUSA_FORUM_MS = 1500; // entre botoes da mesma pagina do forum
  var ESPERA_LOGIN_MS = 4000; // tempo para ver se o oficial pediu login

  var pt = /^pt/i.test((window.Game && Game.locale_lang) || navigator.language || '');
  var T = pt
    ? {
        auto: { nome: 'Auto', ligado: 'Indexar sozinho: ligado', desligado: 'Indexar sozinho: desligado' },
        apoios: { nome: 'Apoios', ligado: 'Indexar apoios sozinho: ligado', desligado: 'Indexar apoios sozinho: desligado' },
        semSessao: 'Indexar sozinho parado: inicia sessão no GrepoData e recarrega a página'
      }
    : {
        auto: { nome: 'Auto', ligado: 'Auto index: on', desligado: 'Auto index: off' },
        apoios: { nome: 'Support', ligado: 'Auto index support reports: on', desligado: 'Auto index support reports: off' },
        semSessao: 'Auto index stopped: log in to GrepoData and reload the page'
      };

  var ligado = {
    auto: localStorage.getItem(CHAVE.auto) !== '0', // ligado por omissao
    apoios: localStorage.getItem(CHAVE.apoios) === '1' // desligado por omissao
  };
  var semSessao = false;
  var vistos = new WeakSet(); // botoes ja tratados (nunca se carrega duas vezes no mesmo)
  var fila = [];
  var aCorrer = false;

  // Relatorio de apoio? Caixa de entrada: classe do corpo (#report_game_body, ex. "send_support_units_back").
  // Forum (relatorio publicado, sem classe de tipo): nao e combate nem espionagem e o cabecalho fala em apoio.
  var RE_APOIO_TEXTO = /apoi|support|unterst|soutien|apoy/i;
  function tipoDe(botao) {
    for (var el = botao.parentNode; el && el !== document.body; el = el.parentNode) {
      var corpo = el.querySelector('#report_game_body');
      if (corpo) return /support/i.test(corpo.className) ? 'apoios' : 'auto';
      var pub = el.classList.contains('published_report') ? el : el.querySelector('.published_report');
      if (pub) {
        if (pub.querySelector('.fight_report_classic, [class*="espionage"]')) return 'auto';
        if (pub.querySelector('[class*="support"]')) return 'apoios';
        var cab = pub.querySelector('.published_report_header');
        return cab && RE_APOIO_TEXTO.test(cab.textContent) ? 'apoios' : 'auto';
      }
    }
    return 'auto';
  }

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
      if (!botao || semSessao) { aCorrer = false; return; }
      if (ligado[tipoDe(botao)] && document.body.contains(botao) && porIndexar(botao)) clicar(botao);
      setTimeout(seguinte, PAUSA_FORUM_MS);
    })();
  }

  function procurar() {
    var botoes = document.querySelectorAll('a.gd_btn_index');
    for (var i = 0; i < botoes.length; i++) {
      var b = botoes[i];
      var tipo = tipoDe(b);
      juntarInterruptor(b, tipo);
      if (!ligado[tipo] || semSessao || vistos.has(b)) continue;
      vistos.add(b);
      if (porIndexar(b)) fila.push(b);
    }
    if (fila.length) correrFila();
  }

  // Interruptor ao lado de cada botao do GrepoData: "Auto" ou "Apoios", conforme o relatorio.
  function juntarInterruptor(botao, tipo) {
    var pai = botao.parentNode;
    if (!pai || pai.querySelector('.gd_auto_toggle')) return;
    var a = document.createElement('a');
    a.href = '#';
    a.className = 'button gd_auto_toggle';
    a.setAttribute('data-tipo', tipo);
    a.style.cssFloat = 'right';
    a.innerHTML = '<span class="left"><span class="right"><span class="middle" style="min-width:40px;margin:0 3px;"></span></span></span>';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      ligado[tipo] = !ligado[tipo];
      localStorage.setItem(CHAVE[tipo], ligado[tipo] ? '1' : '0');
      atualizarInterruptores();
      avisar(ligado[tipo] ? T[tipo].ligado : T[tipo].desligado);
      if (ligado[tipo]) procurar();
    });
    pai.insertBefore(a, botao.nextSibling);
    pintar(a);
  }

  function pintar(a) {
    var tipo = a.getAttribute('data-tipo'), on = ligado[tipo];
    var m = a.querySelector('span.middle');
    m.textContent = T[tipo].nome + (semSessao ? ' !' : on ? ' ✓' : ' -');
    a.title = semSessao ? T.semSessao : on ? T[tipo].ligado : T[tipo].desligado;
    a.style.color = semSessao ? '#ea6153' : on ? '#36cd5b' : '';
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
