/* Lógica da página única leve (QR) — reutiliza AGR1246 (js/agr-data.js) e DEMO.idades (roteiro/js/idades.js).
   Zero dados guardados, zero dependências externas, compatível com CSP estrita. */
(function (root) {
  'use strict';

  var I = root.DEMO && root.DEMO.idades;
  var D = root.AGR1246;
  if (!I || !D) return;

  var formIdade = document.getElementById('form-idade');
  var inpIdade = document.getElementById('idade');
  var outResposta = document.getElementById('idade-resposta');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.sec-card[data-sec]'));
  var boxDetalhe = document.getElementById('seccao-detalhe');
  var elEtapas = document.getElementById('detalhe-etapas');
  var elTexto = document.getElementById('detalhe-texto');
  var elEmail = document.getElementById('detalhe-email');
  var txtMsg = document.getElementById('mensagem-email');
  var btnEmail = document.getElementById('btn-abrir-email');
  var elDestino = document.getElementById('email-destino');
  var elLinkPagina = document.getElementById('link-pagina');
  var btnImprimir = document.getElementById('btn-imprimir');

  var seccaoAtiva = null;
  var mensagemEditada = false;
  var ultimoAviso = '';
  var timers = new WeakMap();

  if (elLinkPagina && root.location && /^https?:/.test(root.location.protocol)) {
    elLinkPagina.textContent = root.location.href.split('#')[0];
  }

  function emailDestinoAtual() {
    if (seccaoAtiva && D.SECTIONS[seccaoAtiva]) return D.SECTIONS[seccaoAtiva].email;
    return D.EMAILS.geral;
  }

  function gerarRascunho(idadeTxt, secId, estado) {
    var sec = secId && D.SECTIONS[secId];
    if (estado === 'adulto') {
      return 'Olá,\n\nGostava de saber mais sobre como colaborar como voluntário/dirigente no Agrupamento 1246.\n\nPodem indicar-me os próximos passos?\n\nObrigado(a).\n';
    }
    var linhaIdade;
    if (sec && idadeTxt) {
      linhaIdade = 'A criança/o jovem tem ' + idadeTxt + ' anos (' + sec.nome + ' · ' + sec.membros + ').';
    } else if (sec) {
      linhaIdade = 'Interessa-nos a secção ' + sec.nome + ' (' + sec.idades + ').';
    } else if (estado === 'cedo' && idadeTxt) {
      linhaIdade = 'A criança tem ' + idadeTxt + ' anos e gostávamos de saber quando e como podemos preparar a entrada na Alcateia.';
    } else {
      linhaIdade = 'A criança/o jovem tem ___ anos.';
    }
    return 'Olá,\n\nChegámos pelo código QR / redes sociais e gostávamos de conhecer o Agrupamento 1246. ' + linhaIdade + '\n\nPodem dizer-nos como podemos visitar uma reunião de sábado?\n\nObrigado(a).\n';
  }

  function atualizarMailto(estado) {
    var destino = emailDestinoAtual();
    if (!mensagemEditada) {
      txtMsg.value = gerarRascunho(inpIdade.value.trim(), seccaoAtiva, estado);
    }
    var assunto = seccaoAtiva && D.SECTIONS[seccaoAtiva]
      ? 'Quero conhecer o Agrupamento 1246 — ' + D.SECTIONS[seccaoAtiva].nome
      : 'Quero conhecer o Agrupamento 1246';
    btnEmail.setAttribute('href', 'mailto:' + destino + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(txtMsg.value));
    elDestino.textContent = destino;
  }

  function marcarSeccao(secId) {
    seccaoAtiva = secId || null;
    cards.forEach(function (btn) {
      var ativo = btn.getAttribute('data-sec') === seccaoAtiva;
      btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      if (ativo) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    if (seccaoAtiva && D.SECTIONS[seccaoAtiva]) {
      var s = D.SECTIONS[seccaoAtiva];
      elEtapas.textContent = s.ordinal + ' · ' + s.nome + ' (' + s.membros + ', ' + s.idades + ')';
      elTexto.textContent = 'Etapas de progresso CNE: ' + D.etapasEmTexto(seccaoAtiva) + '.';
      elEmail.textContent = s.email;
      elEmail.setAttribute('href', 'mailto:' + s.email);
      boxDetalhe.hidden = false;
    } else {
      boxDetalhe.hidden = true;
    }
  }

  function avaliarIdade(mostrarErro) {
    var bruto = inpIdade.value.trim();
    if (!bruto) {
      inpIdade.removeAttribute('aria-invalid');
      marcarSeccao(null);
      outResposta.textContent = 'Escreve uma idade (6 a 22) ou toca numa secção abaixo.';
      atualizarMailto(null);
      return;
    }
    var r = I.secaoPorIdade(bruto);
    if (r.estado === 'seccao') {
      inpIdade.removeAttribute('aria-invalid');
      marcarSeccao(r.seccao);
      var s = D.SECTIONS[r.seccao];
      outResposta.textContent = 'Com ' + bruto + ' anos, o lugar é na ' + s.nome + ' (' + s.membros + ', ' + s.idades + ').';
      atualizarMailto('seccao');
    } else if (r.estado === 'cedo') {
      inpIdade.removeAttribute('aria-invalid');
      marcarSeccao(null);
      outResposta.textContent = 'Ainda é cedo: a Alcateia começa aos ' + r.entraAos + ' anos. Fala connosco e avisamos quando abrir vaga.';
      atualizarMailto('cedo');
    } else if (r.estado === 'adulto') {
      inpIdade.removeAttribute('aria-invalid');
      marcarSeccao(null);
      outResposta.textContent = 'Acima dos 22 anos também há lugar: os dirigentes voluntários acompanham as secções.';
      atualizarMailto('adulto');
    } else {
      marcarSeccao(null);
      if (mostrarErro) {
        inpIdade.setAttribute('aria-invalid', 'true');
        outResposta.textContent = 'Escreve apenas um número inteiro, por exemplo 9 ou 14.';
      }
      atualizarMailto(null);
    }
  }

  formIdade.addEventListener('submit', function (e) {
    e.preventDefault();
    avaliarIdade(true);
  });
  inpIdade.addEventListener('input', function () {
    var bruto = inpIdade.value.trim();
    if (!bruto || /^\d{1,2}$/.test(bruto)) {
      avaliarIdade(false);
    } else {
      inpIdade.removeAttribute('aria-invalid');
    }
  });
  inpIdade.addEventListener('blur', function () {
    if (inpIdade.value.trim()) avaliarIdade(true);
  });

  cards.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-sec');
      var jaAtivo = seccaoAtiva === id;
      inpIdade.value = '';
      inpIdade.removeAttribute('aria-invalid');
      if (jaAtivo) {
        marcarSeccao(null);
        outResposta.textContent = 'Escreve uma idade (6 a 22) ou toca numa secção abaixo.';
        atualizarMailto(null);
      } else {
        marcarSeccao(id);
        var s = D.SECTIONS[id];
        outResposta.textContent = 'Secção selecionada: ' + s.nome + ' (' + s.membros + ', ' + s.idades + ').';
        atualizarMailto('seccao');
      }
    });
  });

  txtMsg.addEventListener('input', function () {
    mensagemEditada = true;
    atualizarMailto(null);
  });

  /* Copiar (Invoker Commands com fallback + live region com prevenção de repetição VoiceOver) */
  function avisarCopia(btn, ok, msgOk) {
    var status = btn.nextElementSibling;
    if (!status) return;
    clearTimeout(timers.get(btn));
    btn.removeAttribute('data-copied');
    btn.removeAttribute('data-failed');
    var msg = ok ? msgOk : 'Não foi possível copiar automaticamente.';
    if (msg === ultimoAviso) msg += '\u00A0';
    ultimoAviso = msg;
    status.textContent = '';
    btn.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    root.requestAnimationFrame(function () { status.textContent = msg; });
    timers.set(btn, setTimeout(function () {
      btn.removeAttribute('data-copied');
      btn.removeAttribute('data-failed');
      status.textContent = '';
    }, 2600));
  }

  function executarCopia(btn, alvo) {
    var texto = alvo.matches('input, textarea') ? alvo.value : alvo.textContent.trim();
    if (!texto) return;
    var msgOk = alvo.id === 'link-pagina' ? 'Ligação copiada.' : 'Mensagem copiada.';
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) {
      root.navigator.clipboard.writeText(texto).then(
        function () { avisarCopia(btn, true, msgOk); },
        function () { avisarCopia(btn, false, msgOk); }
      );
    } else {
      avisarCopia(btn, false, msgOk);
    }
  }

  if ('CommandEvent' in root) {
    document.addEventListener('command', function (e) {
      if (e.command === '--copy' && e.source && e.target) executarCopia(e.source, e.target);
    }, true);
  } else {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented) return;
      var btn = e.target.closest('button[command="--copy"]');
      if (!btn) return;
      var alvo = document.getElementById(btn.getAttribute('commandfor'));
      if (alvo) executarCopia(btn, alvo);
    });
  }

  if (btnImprimir) {
    btnImprimir.addEventListener('click', function () { root.print(); });
  }

  atualizarMailto(null);
})(window);
