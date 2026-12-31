// Testes automáticos da página única leve (QR) em conhecer/:
// peso mobile <= 100 KB, zero pedidos externos, CSP/noindex, idade -> secção,
// cartões clicáveis, email pré-preenchido, FAQ, impressão A4 e acessibilidade WCAG 2.1 AA.
import AxeBuilder from '@axe-core/playwright';
import { VIEWPORTS, startServer, launch } from './lib.mjs';

const BUDGET_MOBILE_KB = 100;
const failures = [];
const fail = (ctx, msg) => { failures.push(`${ctx}: ${msg}`); console.log(`  ✗ ${ctx}: ${msg}`); };
const ok = (msg) => console.log(`  ✓ ${msg}`);

const { server, base } = await startServer();
const browser = await launch();

try {
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    console.log(`\nconhecer (${vpName})`);
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();
    const erros = [];
    const externos = [];
    let bytes = 0;
    page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
    page.on('pageerror', e => erros.push(`pageerror: ${e.message}`));
    page.on('request', r => {
      const u = r.url();
      if (!u.startsWith(base) && !u.startsWith('data:')) externos.push(u);
    });
    page.on('response', async r => { try { bytes += (await r.body()).length; } catch {} });

    await page.goto(`${base}/conhecer/`, { waitUntil: 'load' });
    await page.waitForSelector('h1');

    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      h1: document.querySelectorAll('h1').length,
      noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
      noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
      csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.getAttribute('content') || ''
    }));
    const kb = Math.round(bytes / 1024);

    if (externos.length) fail(vpName, `pedidos externos: ${externos.join(', ')}`);
    else ok('zero pedidos externos');
    if (m.overflow) fail(vpName, 'overflow horizontal');
    else ok('sem overflow horizontal');
    if (m.h1 !== 1) fail(vpName, `${m.h1} elementos <h1>`);
    else ok('1 elemento <h1>');
    if (m.noAlt) fail(vpName, `${m.noAlt} imagem(ns) sem alt`);
    if (!m.noindex) fail(vpName, 'falta meta noindex');
    if (!m.csp.includes("default-src 'none'") || m.csp.includes('unsafe-inline')) fail(vpName, `CSP fraca: ${m.csp}`);
    else ok('CSP estrita sem unsafe-inline');

    if (vpName === 'mobile') {
      if (kb > BUDGET_MOBILE_KB) fail('mobile', `peso ${kb} KB > orçamento ${BUDGET_MOBILE_KB} KB`);
      else ok(`peso mobile ultraleve: ${kb} KB (<= ${BUDGET_MOBILE_KB} KB)`);
    }

    // Testar interações em desktop
    if (vpName === 'desktop') {
      const casos = [
        ['7', 'Alcateia', 'alcateia.1246@escutismo.pt'],
        ['12', 'Expedição', 'expedicao.1246@escutismo.pt'],
        ['16', 'Comunidade', 'comunidade.1246@escutismo.pt'],
        ['20', 'Clã', 'cla.1246@escutismo.pt']
      ];
      for (const [idade, nome, email] of casos) {
        await page.fill('#idade', idade);
        const resp = (await page.locator('#idade-resposta').textContent()).trim();
        const dest = (await page.locator('#email-destino').textContent()).trim();
        const href = await page.getAttribute('#btn-abrir-email', 'href');
        if (!resp.includes(nome) || dest !== email || !href.startsWith(`mailto:${email}`)) {
          fail('idade', `idade ${idade} → resp="${resp}", dest="${dest}"`);
        }
      }
      ok('idade → secção (6–22) atualiza cartão, texto e destino mailto');

      await page.fill('#idade', '4');
      if (!(await page.locator('#idade-resposta').textContent()).includes('Ainda é cedo')) fail('idade', 'idade 4 não devolveu mensagem de espera');
      await page.fill('#idade', '28');
      if (!(await page.locator('#idade-resposta').textContent()).includes('dirigentes')) fail('idade', 'idade 28 não sugeriu voluntariado');
      await page.fill('#idade', 'ab');
      await page.click('#form-idade button[type="submit"]');
      if ((await page.getAttribute('#idade', 'aria-invalid')) !== 'true') fail('idade', 'entrada inválida não marcou aria-invalid="true"');
      else ok('validação de idade (cedo, adulto e inválido) OK');

      // Clicar num cartão de secção
      await page.click('.sec-card[data-sec="comunidade"]');
      if ((await page.getAttribute('.sec-card[data-sec="comunidade"]', 'aria-pressed')) !== 'true') fail('seccao', 'cartão não marcou aria-pressed="true"');
      if (await page.locator('#seccao-detalhe').isHidden()) fail('seccao', 'detalhe da secção não ficou visível');
      else ok('seleção rápida por cartão de secção OK');

      // FAQ <details>
      const firstSummary = page.locator('.faq summary').first();
      await firstSummary.click();
      if (!(await page.locator('.faq details').first().evaluate(d => d.open))) fail('faq', '<details> não abriu ao clicar');
      else ok('FAQ (<details>) abre corretamente');

      // Impressão A4
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.emulateMedia({ media: 'print' });
      const pr = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        const btn = [...document.querySelectorAll('button')].find(b => getComputedStyle(b).display !== 'none');
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          color: h1 ? getComputedStyle(h1).color : null,
          visibleButton: !!btn
        };
      });
      if (pr.overflow || pr.color !== 'rgb(0, 0, 0)' || pr.visibleButton) fail('impressão', `falha print A4: ${JSON.stringify(pr)}`);
      else ok('impressão A4 limpa (sem overflow, texto preto, sem botões)');
      await page.emulateMedia({ media: 'screen' });
      await page.setViewportSize(VIEWPORTS.desktop);
    }

    // Axe WCAG 2.1 A/AA
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    if (res.violations.length) {
      for (const v of res.violations) fail(vpName, `axe ${v.id} (${v.impact}) em ${v.nodes.length} nó(s): ${v.nodes[0].target.join(' ')}`);
    } else ok('axe WCAG 2.1 AA: 0 violações');

    if (erros.length) fail(vpName, `consola → ${erros.slice(0, 3).join(' | ')}`);
    else ok('consola limpa');
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(failures.length ? `\n${failures.length} falha(s)` : '\nTudo OK (conhecer)');
process.exit(failures.length ? 1 : 0);
