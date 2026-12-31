// Testes automáticos da maquete 3D da nova sede (nova-sede/):
// privacidade/higiene, zero dependências externas, WebGL + 11 versões (V1–V11),
// 4 modos de apresentação, visita guiada, estudo solar, mobile, impressão e axe WCAG 2.1 AA.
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

/* 1. Verificações estáticas (privacidade, higiene, regressão V8) */
console.log('\nnova-sede (estático)');
const html = await readFile(join(ROOT, 'nova-sede/index.html'), 'utf8');
if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i.test(html)) {
  fail('estático', 'falta <meta name="robots" content="noindex, nofollow">');
} else ok('noindex, nofollow presente');

if (!/<html\s+lang="pt-PT">/i.test(html)) {
  fail('estático', 'falta lang="pt-PT" em <html>');
} else ok('lang="pt-PT" presente');

if (/mochos|ribeira\s+dos\s+mochos/i.test(html)) {
  fail('estático', 'encontrada referência externa removida (Mochos/Ribeira)');
} else ok('sem referências externas indevidas');

const v8Start = html.indexOf('ver:"v8"');
const v8End = html.indexOf('};var ', v8Start);
const v8Slice = v8Start >= 0 ? html.slice(v8Start, v8End > v8Start ? v8End : v8Start + 15000) : '';
const v8WinBlock = (v8Slice.match(/windows:\[(.*?)\],(?:doors|furniture|cantos|lofts|movable|anexo|gross|site|decks|notes|texts)/) || [])[1] || '';
const v8Wins = (v8WinBlock.match(/\{/g) || []).length;
if (v8Wins < 18) {
  fail('regressão-V8', `V8 tem apenas ${v8Wins} janelas (esperado >= 18)`);
} else ok(`regressão V8: ${v8Wins} janelas presentes`);

/* 2. Testes de navegador (WebGL, 11 versões, modos, mobile, acessibilidade) */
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
  await page.waitForFunction(() => document.body.classList.contains('ready') && !!window.__sede, { timeout: 20000 });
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
  /* 2a. Desktop — Modo Completo + 11 versões + sol + índice + impressão + axe */
  console.log('\nnova-sede (desktop · 11 versões e controlos)');
  {
    const { ctx, page, erros, externos } = await abrir('', VIEWPORTS.desktop);
    if (externos.length) fail('rede', `pedidos externos detetados: ${externos.join(', ')}`);
    else ok('zero pedidos externos (autónoma)');

    const baseCheck = await page.evaluate(() => {
      const c = document.querySelector('#c canvas');
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        h1: document.querySelectorAll('h1').length,
        canvasW: c ? c.clientWidth : 0,
        canvasH: c ? c.clientHeight : 0,
        ariaLabel: c ? c.getAttribute('aria-label') : ''
      };
    });
    if (baseCheck.overflow) fail('desktop', 'overflow horizontal');
    else ok('sem overflow horizontal');
    if (baseCheck.h1 !== 1) fail('desktop', `${baseCheck.h1} elementos <h1>`);
    else ok('1 elemento <h1>');
    if (baseCheck.canvasW < 200 || baseCheck.canvasH < 200) fail('desktop', `canvas WebGL inválido (${baseCheck.canvasW}x${baseCheck.canvasH})`);
    else ok(`canvas WebGL ativo (${baseCheck.canvasW}×${baseCheck.canvasH})`);
    if (!baseCheck.ariaLabel || !baseCheck.ariaLabel.includes('Maquete 3D')) fail('desktop', 'canvas sem aria-label descritivo');
    else ok('canvas com aria-label descritivo');

    // Percorrer as 11 versões (V1 a V11)
    for (const v of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']) {
      const info = await page.evaluate(ver => {
        window.__sede.loadVersion(ver, { instant: true });
        const views = Object.keys(window.__sede.VIEWS || {});
        const label = document.querySelector('#bver button.on')?.textContent || '';
        const canvasLabel = document.querySelector('#c canvas')?.getAttribute('aria-label') || '';
        return { views, label, canvasLabel };
      }, v);
      if (!info.label.includes(`V${v}`)) fail(`V${v}`, `botão ativo não mostra V${v} (${info.label})`);
      if (!info.views.includes('aerea') || !info.views.includes('aberta') || !info.views.includes('planta')) {
        fail(`V${v}`, `vistas base em falta: ${info.views.join(', ')}`);
      }
      if (v === '8' && !info.views.includes('mezz')) fail('V8', 'falta vista mezz');
      if (v === '9' && !info.views.includes('natal_pano')) fail('V9', 'falta vista natal_pano');
      if (v === '10' && !info.views.includes('deck')) fail('V10', 'falta vista deck');
    }
    ok('11 versões (V1 a V11) carregam instantaneamente com vistas esperadas');

    // Voltar a V10 e testar estudo solar (15h -> 18h -> 10h -> 15h)
    await page.evaluate(() => window.__sede.loadVersion('10', { instant: true }));
    const solCiclo = [];
    for (let i = 0; i < 4; i++) {
      solCiclo.push((await page.locator('#sun-lbl').textContent()).trim());
      if (i < 3) await page.click('#btn-sun');
    }
    if (solCiclo.join('>') !== '15h>18h>10h>15h') fail('sol', `ciclo solar inesperado: ${solCiclo.join(' > ')}`);
    else ok('estudo solar cicla 15h → 18h → 10h → 15h');

    // Testar alternância de Limite CMC 150 m²
    const cmcBtn = page.locator('[data-tog="cmcRect"]');
    const beforeCmc = await page.evaluate(() => window.__sede.state.cmcRect);
    await cmcBtn.click();
    const afterCmc = await page.evaluate(() => window.__sede.state.cmcRect);
    if (beforeCmc === afterCmc) fail('cmcRect', 'botão Limite CMC não alterna estado');
    else ok('Limite CMC 150 m² alterna estado');

    // Testar modal <dialog id="vidx">
    await page.click('#bver button.on');
    const modalInfo = await page.evaluate(() => ({
      open: document.querySelector('#vidx')?.open,
      itens: document.querySelectorAll('#vidx button.vit').length,
      titulo: document.querySelector('#vidx-title')?.textContent
    }));
    if (!modalInfo.open || modalInfo.itens !== 11 || !modalInfo.titulo) {
      fail('vidx', `modal inválido: ${JSON.stringify(modalInfo)}`);
    } else ok('índice de versões (<dialog>) abre com as 11 versões');
    await auditarAxe(page, 'desktop/modal-vidx');
    await page.keyboard.press('Escape');
    if (await page.evaluate(() => document.querySelector('#vidx')?.open)) fail('vidx', 'Escape não fecha o modal');
    else ok('Escape fecha o índice de versões');

    await auditarAxe(page, 'desktop/completo');

    // Impressão A4: controlos escondidos
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: 'print' });
    const pr = await page.evaluate(() => ({
      barHidden: getComputedStyle(document.querySelector('#bar')).display === 'none',
      toolsHidden: getComputedStyle(document.querySelector('.htools')).display === 'none'
    }));
    if (!pr.barHidden || !pr.toolsHidden) fail('impressão', `controlos visíveis em print: ${JSON.stringify(pr)}`);
    else ok('impressão esconde barras e ferramentas');

    if (erros.length) fail('desktop', `erros de consola → ${erros.slice(0, 3).join(' | ')}`);
    else ok('consola limpa em desktop');
    await ctx.close();
  }

  /* 2b. Modos de apresentação (cmc, equipa, familias) */
  console.log('\nnova-sede (modos de apresentação)');
  const MODOS = [
    { id: 'cmc', ver: '11', nVers: 5, autoTour: false, sub: 'PARQUE DA QUINTA DA CARREIRA' },
    { id: 'equipa', ver: '11', nVers: 11, autoTour: false, sub: 'ESTUDO INTERNO' },
    { id: 'familias', ver: '10', nVers: 4, autoTour: true, sub: 'PROJETO FINAL A CARGO DA CMC' }
  ];
  for (const m of MODOS) {
    const { ctx, page, erros } = await abrir(`?modo=${m.id}`, VIEWPORTS.desktop);
    const st = await page.evaluate(() => ({
      sub: document.querySelector('#hsub')?.textContent || '',
      verBtn: document.querySelector('#bver button.on')?.textContent || '',
      tourOpen: document.querySelector('#tour')?.classList.contains('open'),
      step: document.querySelector('#tour-step')?.textContent || ''
    }));
    if (!st.sub.includes(m.sub)) fail(`modo=${m.id}`, `subtítulo inesperado: ${st.sub}`);
    if (!st.verBtn.includes(`V${m.ver}`)) fail(`modo=${m.id}`, `versão inicial esperada V${m.ver}, obtida ${st.verBtn}`);
    if (!!st.tourOpen !== m.autoTour) fail(`modo=${m.id}`, `autoTour esperado ${m.autoTour}, obtido ${st.tourOpen}`);

    // Abrir tour se ainda não estiver aberto e avançar 2 passos
    if (!st.tourOpen) await page.click('#btn-tour');
    await page.waitForSelector('#tour.open');
    await page.click('#tour-next');
    const step2 = (await page.locator('#tour-step').textContent()).trim();
    if (!step2.startsWith('Passo 2')) fail(`modo=${m.id}`, `tour não avançou para Passo 2 (${step2})`);
    await page.click('#tour-prev');
    const step1 = (await page.locator('#tour-step').textContent()).trim();
    if (!step1.startsWith('Passo 1')) fail(`modo=${m.id}`, `tour não recuou para Passo 1 (${step1})`);

    await auditarAxe(page, `modo=${m.id}/tour`);
    await page.click('#tour-close');

    // Verificar número de versões permitidas no índice
    await page.click('#bver button.on');
    const nVers = await page.locator('#vidx button.vit').count();
    if (nVers !== m.nVers) fail(`modo=${m.id}`, `esperadas ${m.nVers} versões no índice, obtidas ${nVers}`);
    await page.keyboard.press('Escape');

    if (erros.length) fail(`modo=${m.id}`, `erros de consola → ${erros.slice(0, 2).join(' | ')}`);
    else ok(`modo=${m.id}: versão V${m.ver}, ${m.nVers} versões permitidas, guia e consola OK`);
    await ctx.close();
  }

  /* 2c. Mobile (390x844) — gaveta recolhível, sem overflow, axe */
  console.log('\nnova-sede (mobile)');
  {
    const { ctx, page, erros } = await abrir('', VIEWPORTS.mobile);
    const mob = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      drawerBtnVisible: getComputedStyle(document.querySelector('#drawer-btn')).display !== 'none',
      drawerHidden: getComputedStyle(document.querySelector('#drawer')).display === 'none'
    }));
    if (mob.overflow) fail('mobile', 'overflow horizontal');
    else ok('mobile sem overflow horizontal');
    if (!mob.drawerBtnVisible || !mob.drawerHidden) fail('mobile', `gaveta inicial inesperada: ${JSON.stringify(mob)}`);
    else ok('mobile inicia com gaveta recolhida');

    await page.click('#drawer-btn');
    const expanded = await page.getAttribute('#drawer-btn', 'aria-expanded');
    const drawerShown = await page.evaluate(() => getComputedStyle(document.querySelector('#drawer')).display !== 'none');
    if (expanded !== 'true' || !drawerShown) fail('mobile', 'gaveta não abriu ao clicar');
    else ok('gaveta mobile abre com aria-expanded="true"');

    await auditarAxe(page, 'mobile/gaveta-aberta');

    await page.click('#drawer-btn');
    if ((await page.getAttribute('#drawer-btn', 'aria-expanded')) !== 'false') fail('mobile', 'gaveta não fechou');
    else ok('gaveta mobile fecha corretamente');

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
