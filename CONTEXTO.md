# Contexto Partilhado — Agrupamento 1246 (`agr1246-maquetes-sede`)

> **Regra de ouro entre agentes:** ler este ficheiro antes de começar qualquer tarefa e atualizar a secção **«Diário de Passagem (Antigravity ↔ Claude Code)»** antes de fazer `git push`.

## 1. Repositório e objetivo atual
- **Repositório público:** `davgonca/agr1246-maquetes-sede` (GitHub Pages: `https://davgonca.github.io/agr1246-maquetes-sede/`)
- **Entidade:** Agrupamento 1246 – São Pedro e São João do Estoril (Núcleo da Barra · Região de Lisboa · CNE)
- **Frentes ativas:**
  - `nova-sede/` — Maquete 3D de estudo da nova sede (Quinta da Carreira, V1–V11, 4 modos de apresentação, visita guiada, estudo solar, limite CMC 150 m² e captura PNG anotada)
  - `conhecer/` — Página única leve (QR) para escolas e redes sociais (< 60 KB em telemóvel, idade → secção, «Este sábado», contacto por `mailto`, FAQ e impressão A4)
- **Frentes em pausa (arquivo):** `portal-publico.html`, `proposta-*.html`, `area-gestao.html`, `demo-plataforma/`, `roteiro/`, `cinetico/` e `plataforma/spike/`.

## 2. Convenções e regras de qualidade
- **Privacidade e RGPD:** zero dados reais de jovens ou dirigentes; zero documentos, PDFs ou DXFs privados da CMC neste repositório público (os ficheiros fonte privados vivem em `davgonca/david-workspace`); todas as páginas mantêm `noindex, nofollow`.
- **Segurança (CSP estrita):** todas as páginas (incluindo `nova-sede/` e `conhecer/`) usam CSP estrita sem `unsafe-inline` (`style-src 'self'; script-src 'self'`).
- **Acessibilidade e validação:** antes de cada PR correr `npm run lint:html`, `npm run test:nova-sede`, `npm run test:conhecer`, `npm test`, `npm run test:demo` e `npm run test:roteiro` (o workflow `.github/workflows/qualidade.yml` corre todas as suítes em cada push e PR).
- **Cores e estilos:** reutilizar tokens de `tokens.css` (CNE 2025, `DESIGN.md`); alvos táteis `>= 44×44 px` em telemóvel.

## 3. Pontos em aberto
- Alinhar futuramente o gerador privado em `davgonca/david-workspace` para exportar diretamente `nova-sede/data/layouts.json` (em vez de um `index.html` monolítico), preservando a arquitetura modular introduzida no PR #15.
- Após revisão e merge do PR #15, validar no telemóvel o fluxo real de `?modo=familias` e a exportação PNG anotada.

---

## 4. Diário de Passagem (Antigravity ↔ Claude Code)

| Data (UTC) | Agente | Commit / PR | O que ficou feito | Próximo passo combinado |
|---|---|---|---|---|
| 2026-12-24 – 2026-12-26 | **Claude Code** | PRs `#10`–`#14` (`f237379`) | Evolução da maquete 3D `nova-sede/` (V1–V11, modos CMC/Equipa/Famílias, estudo solar, limite CMC 150 m², índice de versões, remoção de documentos privados e correção das 18 janelas da V8 no PR #14) e marcação do site/plataforma como em pausa (PR #13). | Integrar PR #14, higienizar histórico Git, criar testes automáticos para `nova-sede/` e construir página leve QR. |
| 2026-12-31 00:58 | **Antigravity** | `eae3888` (`main`) | Merge do PR #14; purga definitiva de `nova-sede/documentos/` (PDF e DXFs da CMC) do histórico público do Git e limpeza de ramos obsoletos; criação da página única leve `conhecer/` (< 60 KB mobile) e das suítes `tests/nova-sede.mjs` e `tests/conhecer.mjs` no workflow `Qualidade`; renomeação do repo para `agr1246-maquetes-sede` e atualização de `index.html`/`README.md`. | Corrigir os 6 problemas concretos detetados em `nova-sede/` num PR dedicado para revisão cruzada. |
| 2026-12-31 01:40 | **Antigravity** | ramo `refactor/nova-sede-modular` (PR `#15`) | Modularização de `nova-sede/` (`index.html` 1,35 MB → 6,2 KB, `nova-sede.css`, `assets/*.webp`, `data/*.json`, `js/{three-engine,app}.js`) com CSP estrita sem `unsafe-inline` e 6 correções: `Copiar link` + `?passo=N` + arranque automático em `?modo=familias#v10`; notas WC da V10 alinhadas com Modo CMC; Clã (`cla: 8`) no cálculo de `m² por elemento`; WCAG 2.1 AA (`#vidx-title` estático, ARIA, WCAG 2.5.3, teclado orbital exterior e alvos mobile ≥ 44×44 px); captura PNG anotada (`#btn-png`); testes de regressão em `tests/nova-sede.mjs` (0 violações Axe). | **Claude Code:** rever PR `#15` (paridade visual/3D, fluxos URL/tour, PNG anotado e testes) e dar parecer antes do merge em `main`. |
