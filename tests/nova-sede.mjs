// Testes automáticos da maquete 3D da nova sede (nova-sede/):
// CSP estrita, arquitetura modular, privacidade/higiene, regressão V8 (18 janelas),
// V1–V11, 4 modos + ?modo=familias#v10 + ?passo=N, V10 WC + Clã m²/elemento,
// teclado orbital, ARIA, alvos mobile >= 44px, PNG anotado, impressão e axe WCAG 2.1 AA.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { ROOT, VIEWPORTS, startServer, launch } from './lib.mjs';

const WEBGL_ARGS = [
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--enable-unsafe-swiftshader'
];

const failures = [];
const fail = (ctx, msg) => { failures.push(`${ctx}: ${msg}`); console.log(`  ✗ ${ctx}: ${msg}`); };
const ok = (msg) => console.log(`  ✓ ${msg}`);

/* 1. Verificações estáticas (arquitetura modular, CSP estrita, privacidade, regressão V8/V10) */
console.log('\nnova-sede (estático e dados)');
const html = await readFile(join(ROOT, 'nova-sede/index.html'), 'utf8');
const layoutsRaw = await readFile(join(ROOT, 'nova-sede/data/layouts.json'), 'utf8');
const appRaw = await readFile(join(ROOT, 'nova-sede/js/app.js'), 'utf8');
const layouts = JSON.parse(layoutsRaw);

if (html.length > 20 * 1024) fail('estático', `nova-sede/index.html demasiado grande (${Math.round(html.length / 1024)} KB > 20 KB)`);
else ok(`nova-sede/index.html modular e leve (${(html.length / 1024).toFixed(1)} KB)`);

if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i.test(html)) fail('estático', 'falta noindex, nofollow');
else ok('noindex, nofollow presente');

if (!/<html\s+lang="pt-PT">/i.test(html)) fail('estático', 'falta lang="pt-PT"');
else ok('lang="pt-PT" presente');

const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
if (!cspMatch || !cspMatch[1].includes("default-src 'none'") || cspMatch[1].includes('unsafe-inline')) {
  fail('estático', `CSP estrita em falta ou com unsafe-inline: ${cspMatch?.[1] || 'ausente'}`);
} else ok('CSP estrita sem unsafe-inline presente');

if (!html.includes('id="vidx-title"')) fail('estático', '#vidx-title ausente do DOM inicial');
else ok('#vidx-title estático no <dialog> (sem aria-labelledby órfão)');

if (/mochos|ribeira\s+dos\s+mochos/i.test(html + layoutsRaw + appRaw)) {
  fail('estático', 'encontrada referência externa removida (Mochos/Ribeira)');
} else ok('sem referências externas indevidas');

const v8Wins = layouts.versions['8']?.windows?.length || 0;
if (v8Wins < 18) fail('regressão-V8', `V8 tem apenas ${v8Wins} janelas (esperado >= 18)`);
else ok(`regressão V8: ${v8Wins} janelas presentes em data/layouts.json`);

const v10Wch = layouts.versions['10']?.notes?.wch?.[1] || '';
if (!v10Wch.includes('cabine acessível')) fail('V10-WC', 'nota de WC na V10 não refere espaço previsto para cabine acessível');
else ok('V10 notas WC alinhadas com o discurso do Modo CMC');

/* 2. Testes de navegador (WebGL, 11 versões, modos, teclado orbital, PNG, mobile >= 44px, axe) */
const { server, base } = await startServer();
const browser = await launch({ args: WEBGL_ARGS });

async function abrir(query = '', vp = VIEWPORTS.desktop) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const erros = [];
  const externos = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push(`pageerror: ${e.message}`));
  page.on('request', r => {
    const u = r.url();
    if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) externos.push(u);
  });
  await page.goto(`${base}/nova-sede/${query}`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.body.classList.contains('ready') && !!window.__sede, { timeout: 25000 });
  return { ctx, page, erros, externos };
}

async function auditarAxe(page, ctxNome) {
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const graves = res.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  if (graves.length) {
    for (const v of graves) fail(ctxNome, `axe ${v.id} (${v.impact}) em ${v.nodes.length} nó(s): ${v.nodes[0].target.join(' ')}`);
  } else {
    ok(`${ctxNome}: axe 0 violações graves (${res.violations.length} menores)`);
  }
}

try {
  /* 2a. Desktop — 11 versões, teclado orbital, ARIA, V10 WC + Clã, PNG anotado, impressão, axe */
  console.log('\nnova-sede (desktop · 11 versões, teclado, PNG e acessibilidade)');
  {
    const { ctx, page, erros, externos } = await abrir('', VIEWPORTS.desktop);
    if (externos.length) fail('rede', `pedidos externos detetados: ${externos.join(', ')}`);
    else ok('zero pedidos externos (100% self-hosted)');

    const baseCheck = await page.evaluate(() => {
      const c = document.querySelector('#c canvas');
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        h1: document.querySelectorAll('h1').length,
        canvasW: c ? c.clientWidth : 0,
        canvasH: c ? c.clientHeight : 0,
        ariaLabel: c ? c.getAttribute('aria-label') : '',
        tourLabel: document.querySelector('#btn-tour')?.getAttribute('aria-label') || '',
        tourPressed: document.querySelector('#btn-tour')?.getAttribute('aria-pressed')
      };
    });
    if (baseCheck.overflow) fail('desktop', 'overflow horizontal');
    else ok('sem overflow horizontal');
    if (baseCheck.h1 !== 1) fail('desktop', `${baseCheck.h1} elementos <h1>`);
    if (baseCheck.canvasW < 200 || baseCheck.canvasH < 200) fail('desktop', `canvas WebGL inválido (${baseCheck.canvasW}x${baseCheck.canvasH})`);
    else ok(`canvas WebGL ativo (${baseCheck.canvasW}×${baseCheck.canvasH})`);
    if (!baseCheck.ariaLabel.includes('Maquete 3D')) fail('desktop', 'canvas sem aria-label descritivo');
    if (!baseCheck.tourLabel || baseCheck.tourPressed !== 'false') fail('aria', `#btn-tour ARIA incorreto: ${JSON.stringify(baseCheck)}`);
    else ok('#btn-tour com aria-label explícito e aria-pressed="false"');

    // Percorrer as 11 versões (V1 a V11)
    for (const v of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']) {
      const info = await page.evaluate(ver => {
        window.__sede.loadVersion(ver, { instant: true });
        return {
          views: Object.keys(window.__sede.VIEWS || {}),
          label: document.querySelector('#bver button.on')?.textContent || ''
        };
      }, v);
      if (!info.label.includes(`V${v}`)) fail(`V${v}`, `botão ativo não mostra V${v}`);
      if (!info.views.includes('aerea') || !info.views.includes('aberta') || !info.views.includes('planta')) {
        fail(`V${v}`, `vistas base em falta: ${info.views.join(', ')}`);
      }
      if (v === '8' && !info.views.includes('mezz')) fail('V8', 'falta vista mezz');
      if (v === '9' && !info.views.includes('natal_pano')) fail('V9', 'falta vista natal_pano');
      if (v === '10' && !info.views.includes('deck')) fail('V10', 'falta vista deck');
    }
    ok('11 versões (V1 a V11) carregam instantaneamente com vistas esperadas');

    // Navegação por teclado em modo orbital exterior (ArrowRight + '+')
    await page.evaluate(() => window.__sede.loadVersion('10', { instant: true }));
    const posBefore = await page.evaluate(() => ({ ...window.__sede.camera.position }));
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('+');
    const posAfter = await page.evaluate(() => ({ ...window.__sede.camera.position }));
    const moved = Math.hypot(posAfter.x - posBefore.x, posAfter.y - posBefore.y, posAfter.z - posBefore.z);
    if (moved < 0.5) fail('teclado-orbital', `setas/+ em modo exterior não moveram a câmara (delta=${moved.toFixed(3)})`);
    else ok(`teclado orbital exterior funcional (deslocamento ${moved.toFixed(1)} m)`);

    // Verificar Clã (m²/elemento) e V10 WC (alinhamento CMC)
    await page.evaluate(() => window.__sede.goto('cla', { instant: true }));
    const claCard = await page.locator('#card').textContent();
    if (!claCard.includes('Elementos') || !claCard.includes('m² por elemento')) {
      fail('Clã', `cartão do Clã não mostra m² por elemento: ${claCard}`);
    } else ok('Clã mostra métrica de elementos e m² por elemento');

    await page.evaluate(() => window.__sede.goto('wch', { instant: true }));
    const wchCard = await page.locator('#card').textContent();
    if (!wchCard.includes('espaço previsto para cabine acessível')) {
      fail('V10-WC', `cartão WC na V10 contradiz Modo CMC: ${wchCard}`);
    } else ok('WC na V10 consistente com Modo CMC');

    // Estudo solar + Limite CMC + ARIA states
    await page.evaluate(() => window.__sede.goto('aerea', { instant: true }));
    if ((await page.getAttribute('[data-view="aerea"]', 'aria-current')) !== 'true') {
      fail('aria', 'vista ativa sem aria-current="true"');
    } else ok('vistas ativas expõem aria-current="true"');

    const solCiclo = [];
    for (let i = 0; i < 4; i++) {
      solCiclo.push((await page.locator('#sun-lbl').textContent()).trim());
      if (i < 3) await page.click('#btn-sun');
    }
    if (solCiclo.join('>') !== '15h>18h>10h>15h') fail('sol', `ciclo solar inesperado: ${solCiclo.join(' > ')}`);
    else ok('estudo solar cicla 15h → 18h → 10h → 15h');

    const cmcBtn = page.locator('[data-tog="cmcRect"]');
    const pBefore = await cmcBtn.getAttribute('aria-pressed');
    await cmcBtn.click();
    const pAfter = await cmcBtn.getAttribute('aria-pressed');
    if (pBefore === pAfter) fail('aria-tog', 'toggle Limite CMC não atualiza aria-pressed');
    else ok('toggles atualizam aria-pressed="true|false"');

    // Captura PNG anotada (em vista Planta com etiquetas ligadas)
    await page.evaluate(() => window.__sede.goto('planta', { instant: true }));
    const pngUrl = await page.evaluate(() => window.__sede.renderAnnotatedPng());
    if (!pngUrl || !pngUrl.startsWith('data:image/png;base64,') || pngUrl.length < 8000) {
      fail('png', `exportação PNG inválida (len=${pngUrl?.length || 0})`);
    } else ok(`captura PNG anotada gerada (${Math.round(pngUrl.length * 0.75 / 1024)} KB)`);

    // Modal <dialog id="vidx">
    await page.click('#bver button.on');
    const modalInfo = await page.evaluate(() => ({
      open: document.querySelector('#vidx')?.open,
      itens: document.querySelectorAll('#vidx button.vit').length,
      current: document.querySelector('#vidx button.vit[aria-current="true"]')?.dataset.k
    }));
    if (!modalInfo.open || modalInfo.itens !== 11 || modalInfo.current !== '10') {
      fail('vidx', `modal inválido: ${JSON.stringify(modalInfo)}`);
    } else ok('índice <dialog> abre com 11 versões e aria-current="true"');
    await auditarAxe(page, 'desktop/modal-vidx');
    await page.keyboard.press('Escape');

    await auditarAxe(page, 'desktop/completo');

    // Impressão A4
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: 'print' });
    const pr = await page.evaluate(() => ({
      barHidden: getComputedStyle(document.querySelector('#bar')).display === 'none',
      toolsHidden: getComputedStyle(document.querySelector('.htools')).display === 'none'
    }));
    if (!pr.barHidden || !pr.toolsHidden) fail('impressão', `controlos visíveis em print: ${JSON.stringify(pr)}`);
    else ok('impressão esconde barras e ferramentas');

    if (erros.length) fail('desktop', `erros de consola → ${erros.slice(0, 3).join(' | ')}`);
    else ok('consola limpa em desktop (CSP sem violações)');
    await ctx.close();
  }

  /* 2b. Modos de apresentação + regressão ?modo=familias#v10 e ?passo=N */
  console.log('\nnova-sede (modos de apresentação e partilha de links)');
  {
    // Regressão direta do bug: abrir ?modo=familias#v10 DEVE abrir a visita guiada!
    const { ctx, page, erros } = await abrir('?modo=familias#v10', VIEWPORTS.desktop);
    const fam = await page.evaluate(() => ({
      tourOpen: document.querySelector('#tour')?.classList.contains('open'),
      tourPressed: document.querySelector('#btn-tour')?.getAttribute('aria-pressed'),
      shareUrl: window.__sede.getShareUrl()
    }));
    if (!fam.tourOpen || fam.tourPressed !== 'true') {
      fail('familias#v10', `visita guiada não arrancou em ?modo=familias#v10: ${JSON.stringify(fam)}`);
    } else ok('?modo=familias#v10 inicia visita guiada automaticamente');
    if (!fam.shareUrl.includes('modo=familias') || !fam.shareUrl.includes('passo=1')) {
      fail('shareUrl', `link partilhado em visita guiada inesperado: ${fam.shareUrl}`);
    } else ok('Copiar link durante visita guiada gera ?modo=familias&passo=1');

    await page.click('#tour-next');
    const step2 = (await page.locator('#tour-step').textContent()).trim();
    if (!step2.startsWith('Passo 2')) fail('familias', `tour não avançou (${step2})`);
    await auditarAxe(page, 'modo=familias/tour');
    await page.click('#tour-close');
    if ((await page.getAttribute('#btn-tour', 'aria-pressed')) !== 'false') fail('familias', 'fechar guia não repôs aria-pressed="false"');

    if (erros.length) fail('familias', `erros de consola → ${erros.slice(0, 2).join(' | ')}`);
    await ctx.close();
  }
  {
    // Deep link direto para passo 3 do Modo CMC (?modo=cmc&passo=3 -> V10 + limite CMC)
    const { ctx, page, erros } = await abrir('?modo=cmc&passo=3', VIEWPORTS.desktop);
    const cmc = await page.evaluate(() => ({
      tourOpen: document.querySelector('#tour')?.classList.contains('open'),
      step: document.querySelector('#tour-step')?.textContent || '',
      verBtn: document.querySelector('#bver button.on')?.textContent || '',
      cmcRect: window.__sede.state.cmcRect
    }));
    if (!cmc.tourOpen || !cmc.step.startsWith('Passo 3') || !cmc.verBtn.includes('V10') || !cmc.cmcRect) {
      fail('cmc&passo=3', `estado inesperado: ${JSON.stringify(cmc)}`);
    } else ok('?modo=cmc&passo=3 abre diretamente no Passo 3 (V10 + limite CMC)');
    await auditarAxe(page, 'modo=cmc/tour');
    if (erros.length) fail('cmc', `erros de consola → ${erros.slice(0, 2).join(' | ')}`);
    await ctx.close();
  }

  /* 2c. Mobile (390x844) — gaveta, alvos táteis >= 44px, sem overflow, axe */
  console.log('\nnova-sede (mobile · alvos >= 44px e gaveta)');
  {
    const { ctx, page, erros } = await abrir('', VIEWPORTS.mobile);
    const mob = await page.evaluate(() => {
      const box = sel => {
        const el = document.querySelector(sel);
        if (!el) return { w: 0, h: 0 };
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      };
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        drawerBtnVisible: getComputedStyle(document.querySelector('#drawer-btn')).display !== 'none',
        drawerHidden: getComputedStyle(document.querySelector('#drawer')).display === 'none',
        sun: box('#btn-sun'),
        tour: box('#btn-tour'),
        png: box('#btn-png'),
        vstep: box('.vstep'),
        cardHead: box('#card .card-head')
      };
    });
    if (mob.overflow) fail('mobile', 'overflow horizontal');
    else ok('mobile sem overflow horizontal');
    if (!mob.drawerBtnVisible || !mob.drawerHidden) fail('mobile', 'gaveta inicial incorreta');
    for (const [name, b] of [['#btn-sun', mob.sun], ['#btn-tour', mob.tour], ['#btn-png', mob.png], ['.vstep', mob.vstep], ['#card .card-head', mob.cardHead]]) {
      if (b.h < 44 || b.w < 44) fail('mobile-target', `${name} abaixo de 44×44 px (${b.w}×${b.h})`);
    }
    ok('todos os alvos táteis principais em mobile >= 44×44 px');

    await page.click('#drawer-btn');
    if ((await page.getAttribute('#drawer-btn', 'aria-expanded')) !== 'true') fail('mobile', 'gaveta não abriu');
    else ok('gaveta mobile abre com aria-expanded="true"');

    await auditarAxe(page, 'mobile/gaveta-aberta');

    await page.click('#drawer-btn');
    if (erros.length) fail('mobile', `erros de consola → ${erros.slice(0, 2).join(' | ')}`);
    else ok('consola limpa em mobile');
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(failures.length ? `\n${failures.length} falha(s)` : '\nTudo OK (nova-sede)');
process.exit(failures.length ? 1 : 0);
