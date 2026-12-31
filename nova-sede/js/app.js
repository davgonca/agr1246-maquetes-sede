/* Aplicação interativa da Maquete 3D da Nova Sede — Agrupamento 1246 (CNE).
   Carrega dados (data/layouts.json, data/terrain.json) e texturas WebP (assets/*.webp)
   sobre o motor em js/three-engine.js (zero scripts/estilos inline, CSP estrita). */
(function () {
  'use strict';

  const E = window.__SEDE_ENGINE;
  if (!E) return;

  const {
    WebGLRenderer, Scene, Color, Fog, PerspectiveCamera,
    HemisphereLight, AmbientLight, DirectionalLight, DataTexture, Vector4,
    TextureLoader, MeshStandardMaterial, Mesh, Plane, OrbitControls, Vector3,
    PCFSoftShadowMap, ACESFilmicToneMapping, SRGBColorSpace, MOUSE,
    SUN_PRESETS, createResources, buildTerrain, buildVersion, fmtNum, cantoKind, setCantos
  } = E;

  const MEMO_AREAS = { covil: 26, base: 48, abrigo: 34, cla: 20, hub: 35, gabinete: 12, cozinha: 15, arrumos: 15 };
  /* Efetivos de referência alinhados com data/layouts.json (canto_modelos): 20+32+18+8 = 78 jovens (+ ~20 dirigentes = 98). */
  const SECTION_MEMBERS = { covil: 20, base: 32, abrigo: 18, cla: 8 };
  const ALL_VERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
  const VER_SHORT = {
    1: 'primeiro esboço', 2: 'quatro secções', 3: 'corredor', 4: 'portas de correr',
    5: 'Câmara', 6: 'completa', 7: 'telhado plano', 8: 'pé-direito alto',
    9: 'Natal à noite', 10: 'madeira 267 m²', 11: 'madeira 150 m²'
  };
  const VER_GROUPS = [
    ['Esboços iniciais', 'Sobre o retângulo de 150 m² da CMC', [
      ['1', 'Primeiro esboço', 'Três secções, num só piso.'],
      ['2', 'Quatro secções', 'Clã ativo, direção e cozinha em salas próprias, tapanços de arrumos.'],
      ['3', 'Corredor interior', 'Acesso por dentro a todas as salas e duas casas de banho.'],
      ['4', 'Portas de correr', 'Portas interiores de correr e cantos de bando, patrulha, equipa e tribo.']
    ]],
    ['Sobre os 150 m² da CMC', 'A mesma implantação, com variações', [
      ['5', 'Implantação da CMC', 'A V4 melhorada: abertura de correr de 2,4 m entre a Base e a polivalente.'],
      ['7', 'Telhado plano', 'Cobertura plana a 4,3 m, com platibanda e painéis solares.'],
      ['8', 'Pé-direito alto', 'Cobertura mais alta, tapanços a 2,5 m e mezanino.'],
      ['11', 'Madeira, duas águas', 'Ripas de madeira, telhado de duas águas e a parte central mais alta.']
    ]],
    ['Tamanho necessário', 'Acima dos 150 m²: o programa de 17/10 cumprido', [
      ['6', 'Programa completo', 'Todas as salas à medida do pedido, com praça das bandeiras e anfiteatro.'],
      ['9', 'Natal à noite', 'A V6 à noite, com árvore de Natal, neve e fogueira acesa.'],
      ['10', 'Madeira, polivalente ao parque', 'Madeira, duas águas e sala polivalente alta, aberta ao parque, com deck.']
    ]]
  ];

  const MODES = {
    completo: {
      label: 'Completo',
      allowed: ALL_VERS,
      defaultVer: '5',
      subtitle: ['Agrupamento 1246 · Parque da Quinta da Carreira · ', 'RASCUNHO V1 a V11 · 30/12/2026'],
      autoTour: false,
      defaultCmcRect: false
    },
    cmc: {
      label: 'CMC',
      allowed: ['11', '5', '10', '6', '7'],
      defaultVer: '11',
      subtitle: ['Estudo de necessidades funcionais e volumetria indicativa · Agr. 1246 · ', 'PARQUE DA QUINTA DA CARREIRA'],
      autoTour: false,
      defaultCmcRect: true
    },
    equipa: {
      label: 'Equipa',
      allowed: ALL_VERS,
      defaultVer: '11',
      subtitle: ['Conselho de Agrupamento · Validação das secções e cantos · ', 'ESTUDO INTERNO'],
      autoTour: false,
      defaultCmcRect: true
    },
    familias: {
      label: 'Famílias',
      allowed: ['10', '11', '6', '9'],
      defaultVer: '10',
      subtitle: ['Estudo de visão do Agrupamento 1246 · ', 'PROJETO FINAL A CARGO DA CMC'],
      autoTour: true,
      defaultCmcRect: false
    }
  };

  const TOURS = {
    familias: [
      { ver: '10', view: 'aerea', site: true, sun: '15h', title: 'A nossa nova casa no Parque', text: 'Integrada em madeira no Parque Urbano da Quinta da Carreira, respeitando as árvores existentes e concretizando o projeto vencedor do Orçamento Participativo.' },
      { ver: '10', view: 'deck', site: true, sun: '18h', title: 'Aberta à natureza e à comunidade', text: 'A sala polivalente abre para o parque com vidro do chão ao teto e um deck de madeira virado à praça das bandeiras e ao espaço de encontro.' },
      { ver: '10', view: 'aberta', roof: false, labels: true, sun: '15h', title: 'Quatro secções, quatro espaços próprios', text: 'Cada secção tem a sua sala — Covil (Lobitos), Base (Exploradores), Abrigo (Pioneiros) e Clã (Caminheiros) — com os seus cantos e arrumação.' },
      { ver: '10', view: 'hub', sun: '15h', title: 'Sala polivalente para reuniões e comunidade', text: 'Um espaço luminoso e versátil para reuniões de pais, formação, atividades do Agrupamento e eventos abertos às escolas e famílias de Cascais.' },
      { ver: '9', view: 'natal_pano', night: true, snow: true, fire: true, tree: true, site: true, title: 'Um sonho partilhado no parque', text: 'Mais do que um edifício, queremos uma casa aberta onde os jovens cresçam e deixem o mundo um pouco melhor. (Estudo de visão; o projeto final cabe à Câmara Municipal de Cascais.)' }
    ],
    cmc: [
      { ver: '11', view: 'aerea', cmcRect: true, site: false, sun: '15h', title: '1. Enquadramento sobre os 150 m² da CMC', text: 'Estudo volumétrico em madeira assente exatamente sobre o retângulo de 150 m² e o levantamento topográfico de 29/09/2026, respeitando todas as árvores existentes.' },
      { ver: '11', view: 'base', sun: '15h', title: '2. O aperto funcional nos 150 m²', text: 'Com 149,7 m² brutos, a Base dos 32 Exploradores fica reduzida a 23,5 m² (0,7 m²/jovem) e os arrumos do Agrupamento a apenas 4 m² — cobrindo 49% da memória de 17/10.' },
      { ver: '10', view: 'aerea', cmcRect: true, site: true, sun: '15h', title: '3. Programa necessário em madeira (com limite 150 m² visível)', text: 'A linha vermelha no chão mostra o retângulo base da CMC. O programa de 242,8 m² úteis (para 98→110 elementos) resolve as 4 secções, espaço para WC acessível, cozinha e arrumos.' },
      { ver: '10', view: 'hub', sun: '15h', title: '4. Valor acrescentado para o Parque e Município', text: 'A sala polivalente de 41 m² (entrada independente junto ao estacionamento) fica ao serviço do Município e das escolas durante a semana, dinamizando o parque.' },
      { ver: '10', view: 'planta', roof: false, labels: true, cmcRect: true, sun: '15h', title: '5. Ponto de partida para o projeto da CMC', text: 'A maquete traduz necessidades funcionais — estamos totalmente abertos a trabalhar com os arquitetos da CMC o melhor equilíbrio entre área, orçamento OP19 e impermeabilização.' }
    ],
    equipa: [
      { ver: '11', view: 'aberta', roof: false, labels: true, cmcRect: true, sun: '15h', title: '1. Cenário 150 m² (V11 Madeira)', text: 'Planta dentro da implantação atual da CMC (130,5 m² úteis, 49% do programa). Útil para validar o que é inegociável e o que pode ser partilhado.' },
      { ver: '11', view: 'canto_patrulha', sun: '15h', title: '2. Escala real dos cantos nos 150 m²', text: 'Vista em 1.ª pessoa de um canto de patrulha na Base (2,0 m² desenhados vs. 2,5 m² pedidos na memória). As cores CNE distinguem agora todas as 4 secções.' },
      { ver: '10', view: 'aberta', roof: false, labels: true, cmcRect: true, sun: '15h', title: '3. Cenário 267 m² (V10 Madeira) vs. limite 150 m²', text: 'Cobre 96% das salas pedidas, com sala polivalente aberta ao parque por deck. A linha vermelha assinala o retângulo original da CMC.' },
      { ver: '10', view: 'base', sun: '15h', title: '4. Base com 48 m² (100% do programa)', text: 'Com 1,5 m² por Explorador e 4 cantos completos junto às janelas do parque, todas as patrulhas trabalham em simultâneo com folga.' },
      { ver: '6', view: 'aberta', roof: false, labels: true, cmcRect: true, site: true, sun: '15h', title: '5. Referência completa (V6 · 286 m²)', text: 'As 4 secções todas viradas ao parque (incluindo o Clã), corredor contínuo e serviços a nascente. Base de comparação para a decisão do Conselho de Agrupamento.' }
    ]
  };

  const params = new URLSearchParams(location.search);
  const shotView = params.get('shot');
  const reducedMotion = !shotView && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = sel => document.querySelector(sel);

  const canvasHost = $('#c');
  const labelsHost = $('#labels');
  const loadingEl = $('#loading');
  const cardEl = $('#card');
  const barEl = $('#bar');
  const tourEl = $('#tour');
  const drawerBtn = $('#drawer-btn');
  const dialogEl = $('#vidx');
  const dialogBody = $('#vidx-body');
  const dialogCloseBtn = $('#vidx-close');
  const compassSvg = $('#compass-svg');

  let currentMode = MODES[params.get('modo')] ? params.get('modo') : 'completo';
  let LAYOUTS = null;
  let CANTOS = null;
  let activeModel = null;
  let tourIndex = -1;
  let cardTouched = false;
  let toastTimer = 0;

  const state = {
    view: null,
    roof: true,
    labels: false,
    people: true,
    lofts: true,
    anexo: false,
    trees: true,
    site: false,
    cmcRect: false,
    night: false,
    snow: false,
    fire: false,
    tree: false,
    sunPreset: '15h',
    tween: null,
    yaw: 0,
    pitch: 0,
    tYaw: 0,
    tPitch: 0,
    fov: 50,
    tFov: 50
  };

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function resolveVersion(raw, modeId) {
    const mode = MODES[modeId] || MODES.completo;
    const digits = String(raw || '').replace(/\D/g, '');
    return digits && ((LAYOUTS && LAYOUTS[digits]) || digits === '9') && mode.allowed.includes(digits)
      ? digits
      : mode.defaultVer;
  }

  function syncPanelsBottom() {
    const h = barEl.offsetHeight || 0;
    cardEl.style.bottom = (h + 8) + 'px';
    const familiasTour = document.body.classList.contains('mode-familias') && tourEl.classList.contains('open');
    tourEl.style.bottom = (familiasTour ? 14 : h + 10) + 'px';
  }
  new ResizeObserver(syncPanelsBottom).observe(barEl);

  if (window.innerWidth < 640) cardEl.classList.add('min');

  function showFatalError(title, detail) {
    if (!loadingEl) return;
    loadingEl.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const small = document.createElement('small');
    small.textContent = detail;
    loadingEl.append(strong, small);
  }

  /* Carregar dados e iniciar WebGL */
  let renderer;
  try {
    renderer = new WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: !!shotView
    });
  } catch (err) {
    showFatalError(
      'Maquete 3D indisponível (WebGL desativado)',
      'O navegador não conseguiu iniciar aceleração 3D (WebGL). Experimenta ativar a aceleração de hardware ou abrir noutro navegador.'
    );
    throw err;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, shotView ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Maquete 3D interativa da nova sede do Agrupamento 1246');
  canvasHost.appendChild(renderer.domElement);

  const scene = new Scene();
  scene.background = new Color(SUN_PRESETS['15h'].sky.hor);
  scene.fog = new Fog(SUN_PRESETS['15h'].sky.hor, 95, 270);

  const camera = new PerspectiveCamera(50, 1, 0.05, 420);
  const resources = createResources(renderer);
  scene.add(resources.daySky);
  scene.environment = resources.ENV.day;
  scene.environmentIntensity = SUN_PRESETS['15h'].envInt;

  const hemiLight = new HemisphereLight(0xE8F3FF, 0xD2C4A8, 0.74);
  scene.add(hemiLight);
  const ambLight = new AmbientLight(0xFFF6EE, 0.18);
  scene.add(ambLight);
  const sunLight = new DirectionalLight(0xFFF0DA, 2.45);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(shotView ? 4096 : 2048, shotView ? 4096 : 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 96;
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.normalBias = 0.024;
  sunLight.shadow.radius = 2.5;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const bounceLight = new DirectionalLight(0xD2E6F8, 0.36);
  scene.add(bounceLight);
  scene.add(bounceLight.target);

  const lights = { hemi: hemiLight, amb: ambLight, sun: sunLight, bounce: bounceLight };
  const snowUniforms = { uSnow: { value: 0 }, uFire: { value: new Vector3() } };
  const farBounds = { E0: -60, E1: 65, N0: -75, N1: 75 };
  const farUniforms = {
    uFar: { value: new DataTexture(new Uint8Array([214, 226, 208, 255]), 1, 1) },
    uFarR: { value: new Vector4((farBounds.E0 + farBounds.E1) / 2, -(farBounds.N0 + farBounds.N1) / 2, farBounds.E1 - farBounds.E0, farBounds.N1 - farBounds.N0) }
  };
  farUniforms.uFar.value.needsUpdate = true;

  const texLoader = new TextureLoader();
  const groundMat = new MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.98, metalness: 0, envMapIntensity: 0.45 });
  groundMat.onBeforeCompile = shader => {
    shader.uniforms.uFar = farUniforms.uFar;
    shader.uniforms.uFarR = farUniforms.uFarR;
    shader.uniforms.uSnow = snowUniforms.uSnow;
    shader.uniforms.uFire = snowUniforms.uFire;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; uniform sampler2D uFar; uniform vec4 uFarR; uniform float uSnow; uniform vec3 uFire;')
      .replace('#include <map_fragment>', `
    #ifdef USE_MAP
      vec4 sampledDiffuseColor = texture2D( map, vMapUv );
      sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
      vec2 e = min(vMapUv, 1.0 - vMapUv);
      float inside = smoothstep(0.0, 0.05, min(e.x, e.y));
      vec3 paper = vec3(0.83, 0.88, 0.80);
      vec2 fuv = vec2((vWPos.x - uFarR.x) / uFarR.z + 0.5, 0.5 - (vWPos.z - uFarR.y) / uFarR.w);
      vec2 fe = min(fuv, 1.0 - fuv);
      float fin = smoothstep(0.0, 0.035, min(fe.x, fe.y));
      vec4 fs = texture2D(uFar, fuv); fs = sRGBTransferEOTF(fs);
      vec3 farc = mix(paper, fs.rgb, fin);
      diffuseColor.rgb *= mix(farc, sampledDiffuseColor.rgb, inside);
    #endif
    if (uSnow > 0.001) {
      vec3 snowy = mix(diffuseColor.rgb, vec3(0.90, 0.94, 1.0), 0.8);
      float melt = 1.0 - smoothstep(1.7, 3.5, distance(vWPos.xz, uFire.xz));
      snowy = mix(snowy, vec3(0.16, 0.12, 0.09), melt * 0.92);
      diffuseColor.rgb = mix(diffuseColor.rgb, snowy, uSnow);
    }
`);
  };

  const clipPlane = new Plane(new Vector3(0, -1, 0), 100);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 4;
  controls.maxDistance = 90;
  controls.mouseButtons = { LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.PAN };

  let terrain = null;
  let rafId = 0;
  let dirty = true;
  const prevPos = new Vector3();
  const prevTarget = new Vector3();
  const SUN_ORDER = ['15h', '18h', '10h'];

  function needsContinuousLoop() {
    return !shotView && !document.hidden && activeModel && activeModel.XMAS && !reducedMotion && (state.snow || state.fire || state.tree);
  }

  function requestRender() {
    dirty = true;
    if (!shotView && !rafId && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  controls.addEventListener('change', requestRender);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) requestRender(); });
  renderer.domElement.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => requestRender());

  function applyDaySun() {
    const preset = SUN_PRESETS[state.sunPreset] || SUN_PRESETS['15h'];
    const bx = activeModel ? activeModel.B.position.x : 0;
    const bz = activeModel ? activeModel.B.position.z : 0;
    sunLight.position.set(bx + preset.pos[0], preset.pos[1], bz + preset.pos[2]);
    sunLight.color.setHex(preset.color);
    sunLight.intensity = preset.intensity;
    bounceLight.position.set(bx - preset.pos[0] * 0.85, 15, bz - preset.pos[2] * 0.85);
    bounceLight.intensity = 0.36;
    hemiLight.color.setHex(preset.hemi[0]);
    hemiLight.groundColor.setHex(preset.hemi[1]);
    hemiLight.intensity = preset.hemi[2];
    ambLight.color.setHex(0xFFF6EE);
    ambLight.intensity = preset.amb;
    scene.background.setHex(preset.sky.hor);
    scene.fog.color.setHex(preset.sky.hor);
    scene.fog.near = 95;
    scene.fog.far = 270;
    resources.daySkyMat.uniforms.uHor.value.setHex(preset.sky.hor);
    resources.daySkyMat.uniforms.uMid.value.setHex(preset.sky.mid);
    resources.daySkyMat.uniforms.uTop.value.setHex(preset.sky.top);
    resources.daySkyMat.uniforms.uSunDir.value.set(...preset.pos).normalize();
    resources.daySky.visible = true;
    scene.environment = resources.ENV.day;
    scene.environmentIntensity = preset.envInt;
    renderer.toneMappingExposure = 1.02;

    const btn = $('#btn-sun');
    const lbl = $('#sun-lbl');
    if (lbl) lbl.textContent = preset.label;
    if (btn) {
      btn.title = preset.title;
      btn.setAttribute('aria-label', `${preset.label} — ${preset.title}`);
    }
  }

  function updateRoomLights(viewDef) {
    if (!activeModel) return;
    const isLook = viewDef && viewDef.mode === 'look';
    const isClip = viewDef && !!viewDef.clip;
    const isXmasNight = activeModel.XMAS && state.night && !isLook && !isClip;
    const lit = new Set();
    if (isLook || isClip) {
      lit.add(viewDef.room);
      if (['5', '7', '11'].includes(activeModel.VER) && (viewDef.room === 'base' || viewDef.room === 'hub')) {
        lit.add('base');
        lit.add('hub');
      }
    } else if (isXmasNight) {
      lit.add('covil'); lit.add('base'); lit.add('abrigo'); lit.add('cla');
    }
    for (const rl of activeModel.roomLights) {
      const on = lit.has(rl.room);
      rl.light.visible = on;
      if (on) rl.light.intensity = isXmasNight ? 5.5 : rl.baseInt;
    }
  }

  function syncButtonsAria() {
    document.querySelectorAll('[data-view]').forEach(btn => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('on', active);
      if (active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-tog]').forEach(btn => {
      const active = !!state[btn.dataset.tog];
      btn.classList.toggle('on', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    const sunBtn = $('#btn-sun');
    if (sunBtn) sunBtn.hidden = !!(activeModel && activeModel.XMAS && state.night);
  }

  function applyVisibility() {
    if (!activeModel) return;
    const meshes = activeModel.meshes;
    const viewDef = activeModel.VIEWS[state.view];
    for (const m of meshes.roof) m.visible = state.roof;
    for (const m of meshes.lofts) m.visible = state.lofts;
    for (const m of meshes.people) {
      m.visible = state.people && !(viewDef && (viewDef.clip || viewDef.noPeople)) &&
        (!viewDef || viewDef.mode === 'orbit' || viewDef.room === m.userData.room);
    }
    for (const m of meshes.anexo) m.visible = state.anexo;
    for (const m of meshes.trees) m.visible = state.trees;
    for (const m of meshes.site) m.visible = state.site;
    for (const m of meshes.cmcRect) m.visible = state.cmcRect;
    updateRoomLights(viewDef);
    if (activeModel.NAT) activeModel.NAT.apply(state);
    else applyDaySun();
    labelsHost.style.display = state.labels ? 'block' : 'none';
    syncButtonsAria();
    requestRender();
  }

  const localToWorld = pt => activeModel.B.localToWorld(activeModel.P(pt[0], pt[1], pt[2]));
  const toVec3 = pt => new Vector3(pt[0], pt[1], pt[2]);

  function computeYawPitch(from, to) {
    const d = to.clone().sub(from);
    return { yaw: Math.atan2(d.x, -d.z), pitch: Math.atan2(d.y, Math.hypot(d.x, d.z)) };
  }

  function applyLookDirection() {
    const c = Math.cos(state.pitch);
    const dir = new Vector3(Math.sin(state.yaw) * c, Math.sin(state.pitch), -Math.cos(state.yaw) * c);
    camera.lookAt(camera.position.clone().add(dir));
  }

  function gotoView(viewId, { instant = false } = {}) {
    if (!activeModel) return;
    const viewDef = activeModel.VIEWS[viewId];
    if (!viewDef) return;
    state.view = viewId;
    renderer.clippingPlanes = viewDef.clip ? [clipPlane] : [];
    clipPlane.constant = viewDef.clip || 100;
    if (viewDef.mode === 'orbit') {
      state.roof = viewDef.roof;
      state.labels = viewDef.labels;
    } else {
      state.roof = true;
      state.labels = false;
    }
    if (viewDef.lofts === false) {
      if (state.loftsPrev === undefined) state.loftsPrev = state.lofts;
      state.lofts = false;
    } else if (state.loftsPrev !== undefined) {
      state.lofts = state.loftsPrev;
      state.loftsPrev = undefined;
    }
    applyVisibility();

    const dest = viewDef.mode === 'orbit'
      ? (() => {
        const res = {
          pos: viewDef.local ? localToWorld(viewDef.pos) : toVec3(viewDef.pos),
          target: viewDef.local ? localToWorld(viewDef.target) : toVec3(viewDef.target),
          fov: 50
        };
        if (viewDef.fit && camera.aspect < 1) {
          const factor = Math.min(1.4, Math.pow(1 / camera.aspect, 0.5));
          res.pos = res.target.clone().add(res.pos.clone().sub(res.target).multiplyScalar(factor));
          res.fov = 60;
        }
        return res;
      })()
      : { pos: localToWorld(viewDef.pos), target: localToWorld(viewDef.look), fov: viewDef.fov || 78 };

    const finish = () => {
      if (viewDef.mode === 'orbit') {
        controls.enabled = true;
        controls.target.copy(dest.target);
        camera.position.copy(dest.pos);
        camera.fov = state.tFov = dest.fov;
        camera.updateProjectionMatrix();
        controls.update();
      } else {
        controls.enabled = false;
        camera.position.copy(dest.pos);
        camera.fov = state.tFov = dest.fov;
        camera.updateProjectionMatrix();
        const yp = computeYawPitch(dest.pos, dest.target);
        state.yaw = state.tYaw = yp.yaw;
        state.pitch = state.tPitch = yp.pitch;
        applyLookDirection();
      }
      renderCard(viewDef.room || null, viewId);
      requestRender();
    };

    if (instant || reducedMotion) {
      state.tween = null;
      finish();
      return;
    }

    const fromPos = camera.position.clone();
    const fromFov = camera.fov;
    const lookDir = new Vector3();
    camera.getWorldDirection(lookDir);
    const fromTarget = controls.enabled ? controls.target.clone() : camera.position.clone().add(lookDir.multiplyScalar(6));
    controls.enabled = false;
    state.tween = { t0: performance.now(), dur: 820, fromPos, fromTarget, fromFov, to: dest, finish };
    requestRender();
  }

  function stepTween(now) {
    const tw = state.tween;
    if (!tw) return false;
    let t = Math.min(1, (now - tw.t0) / tw.dur);
    t = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    camera.position.lerpVectors(tw.fromPos, tw.to.pos, t);
    const target = new Vector3().lerpVectors(tw.fromTarget, tw.to.target, t);
    camera.fov = tw.fromFov + (tw.to.fov - tw.fromFov) * t;
    camera.updateProjectionMatrix();
    camera.lookAt(target);
    if (t >= 1) {
      state.tween = null;
      tw.finish();
    }
    return true;
  }

  const ROOM_NOTES = {
    covil: ['I Secção · Lobitos', 'Saída direta para o terreiro pelo topo sul e porta para o corredor interior, que leva às casas de banho e à sala polivalente.'],
    base: ['II Secção · Exploradores', () => (activeModel.VER === '5' || activeModel.VER === '7')
      ? 'Porta dupla para o parque e porta para o corredor interior. Uma abertura de correr de 2,4 m, sob a viga do tapanço, liga-a à sala polivalente nos eventos.'
      : 'Porta dupla para o parque e porta para o corredor interior.'],
    abrigo: ['III Secção · Pioneiros', 'Porta para o parque e porta para o corredor interior.'],
    cla: ['IV Secção · Caminheiros', 'Saída pelo topo norte e porta para o corredor interior, ao lado da direção.'],
    corr_s: [
      () => activeModel.VER === '6' ? 'Corredor interior' : 'Corredor interior (sul)',
      () => activeModel.VER === '6'
        ? 'Liga as quatro secções, os serviços e a sala polivalente. Largura de 1,2 m e saída de emergência em cada ponta.'
        : 'Liga o Covil, a Base, as casas de banho e os arrumos à sala polivalente. Largura de 1,2 m e saída de emergência no topo sul.'
    ],
    corr_n: ['Corredor interior (norte)', 'Liga o Abrigo, o Clã, a direção e a cozinha à sala polivalente. Largura de 1,2 m e saída de emergência no topo norte.'],
    hub: ['Átrio e sala de reuniões', () => activeModel.VER === '6'
      ? 'Entrada principal, do lado do estacionamento. É o espaço de reuniões, com 35 lugares sentados, e abre para o corredor por uma porta de correr de 2,4 m.'
      : activeModel.VER === '8'
        ? 'Entrada principal, do lado do estacionamento, com pé-direito duplo. A escada, junto à parede nascente, sobe para o mezanino de arrumos.'
        : 'Entrada principal, do lado do estacionamento. É o espaço de reuniões; uma abertura de correr de 2,4 m liga-a à Base nos eventos.'],
    gabinete: ['Direção', 'Mesa de trabalho para o chefe de agrupamento, o tesoureiro ou o secretário, impressora e dois armários de arquivo. Porta para o corredor.'],
    mezz: ['Mezanino de arrumos', 'São 24 m² sobre o corredor norte, a cozinha e a direção, com 1,9 a 2,8 m de altura, abertos para a polivalente com uma guarda. Sobe-se pela escada junto à parede nascente da polivalente.'],
    cozinha: ['Cozinha de apoio', 'Frigorífico, forno, fogão, lavatório e bancada de trabalho. Abre para a sala polivalente e tem porta de serviço para o estacionamento.'],
    wch: ['Casa de banho dos homens', 'Urinol, sanita, chuveiro e lavatório. A cabine acessível a cadeira de rodas fica para o arquiteto.'],
    wcm: ['Casa de banho das mulheres', 'Duas sanitas, chuveiro e lavatório. A cabine acessível a cadeira de rodas fica para o arquiteto.'],
    arrumos: ['Arrecadação do Agrupamento', 'Estantes de material comum. Porta para o corredor e porta dupla para o estacionamento.']
  };

  function showCard({ title, sub, rows, text, hint }) {
    cardEl.textContent = '';
    const head = el('button', 'card-head');
    head.type = 'button';
    const isMin = cardEl.classList.contains('min');
    head.setAttribute('aria-expanded', String(!isMin));
    head.append(el('span', '', title), el('span', 'chev', '▾'));
    head.onclick = () => {
      cardTouched = true;
      const nowMin = cardEl.classList.toggle('min');
      head.setAttribute('aria-expanded', String(!nowMin));
    };
    const body = el('div', 'card-body');
    if (sub) body.append(el('div', 'sub', sub));
    if (rows && rows.length) {
      const dl = el('dl');
      for (const [k, v] of rows) dl.append(el('dt', '', k), el('dd', '', v));
      body.append(dl);
    }
    if (text) body.append(el('p', '', text));
    if (hint) body.append(el('div', 'hint', hint));
    cardEl.append(head, body);
    cardEl.style.display = 'block';
    if (!cardTouched && window.innerWidth < 640) {
      cardEl.classList.add('min');
      head.setAttribute('aria-expanded', 'false');
    }
    syncPanelsBottom();
  }

  let currentViewTitle = '';

  function renderCard(roomId, viewId) {
    if (!activeModel) return;
    const L = activeModel.L;
    const ver = activeModel.VER;
    const cantoId = activeModel.VIEWS[viewId] && activeModel.VIEWS[viewId].canto;
    if (cantoId) {
      const c = CANTOS.tipos[cantoId];
      const rect = (ver === '6' || activeModel.AUTO) ? L.cantos.find(m => cantoKind(m) === cantoId).rect : null;
      const area = rect ? Math.round((rect[1] - rect[0]) * (rect[3] - rect[2]) * 100) / 100 : 0;
      const measure = rect
        ? (cantoId === 'equipa_esq'
          ? `${fmtNum(rect[3] - rect[2])} × ${fmtNum(rect[1] - rect[0])} m · ${String(area).replace('.', ',')} m²`
          : `${fmtNum(rect[1] - rect[0])} × ${fmtNum(rect[3] - rect[2])} m · ${String(area).replace('.', ',')} m²`)
        : `${fmtNum(c.W)} × ${fmtNum(c.D - c.gap)} m · ${String(c.desenhado).replace('.', ',')} m²`;
      currentViewTitle = c.nome;
      showCard({
        title: c.nome,
        sub: c.sec,
        rows: [
          ['Medida do canto', measure],
          ['Pedido na memória', `${String(c.pedido).replace('.', ',')} m² por canto`],
          ['Quem usa', c.membros]
        ],
        text: c.senta,
        hint: 'Arrasta ou usa as setas para olhar à volta · roda, pinça ou +/- para aproximar · R repõe'
      });
      return;
    }

    if (!roomId) {
      const autoTexts = {
        aerea: ['Fachada poente, do lado do parque', `As ${L.rooms.filter(m => m.kind.startsWith('sec')).length === 3 ? 'três' : 'quatro'} secções ficam viradas ao parque, cada uma com saída direta. O beiral largo dá sombra e recolhe a água para uma cisterna.`],
        entrada: ['Fachada nascente, do lado do estacionamento', 'Entrada principal, serviços e arrumos do Agrupamento. A cobertura sobe para nascente, com painéis solares.'],
        aberta: ['Sem cobertura', (L.lofts || []).length ? `Os tapanços de arrumos (${Math.round(L.loft_total)} m²) estão por cima da metade nascente de cada sala de secção.` : 'Esta versão ainda não tem tapanços de arrumos.']
      };
      const defaults = {
        aerea: ['Fachada poente, do lado do parque', 'As quatro secções ficam viradas ao parque, cada uma com saída direta e porta para o corredor interior. O beiral largo dá sombra e recolhe a água para uma cisterna.'],
        entrada: ['Fachada nascente, do lado do estacionamento', ver === '7'
          ? 'Entrada principal, direção, cozinha, casas de banho e arrumos. Cobertura plana a 4,3 m, com parapeito e painéis solares inclinados.'
          : ver === '8'
            ? 'Entrada principal, direção, cozinha, casas de banho e arrumos. A cobertura sobe até 5,9 m a nascente, para dar altura ao mezanino.'
            : 'Entrada principal, direção, cozinha, casas de banho e arrumos do Agrupamento. A cobertura sobe para nascente, com painéis solares.'],
        aberta: ['Sem cobertura', ver === '8'
          ? 'Os quatro tapanços (39 m², agora com 2,5 m livres por baixo) e o mezanino de 24 m² sobre o corredor norte, a cozinha e a direção.'
          : `Os quatro tapanços de arrumos (${Math.round(L.loft_total)} m²) estão por cima da metade nascente de cada sala de secção.`],
        natal_pano: ['V9 · Noite de Natal no parque', 'A versão do tamanho necessário, à noite: árvore de 5 m, fogueira acesa no círculo do anfiteatro, praça das bandeiras e neve a cair. As janelas estão acesas.'],
        natal_fogo: ['Fogueira acesa no anfiteatro', 'Círculo do fogo com 2,8 m de diâmetro, rodeado por quatro degraus em arco. A árvore fica a cerca de 10 m, com 7 m livres até ao círculo, longe das faíscas.'],
        natal_lua: ['Luar sobre o círculo do fogo', 'Vista do lado do edifício para o parque, com a lua por cima do anfiteatro. Os mastros das bandeiras ficam entre o edifício e as bancadas.'],
        natal_arvore: ['Árvore de Natal', 'Cerca de 5 m com a estrela e 2,6 m de diâmetro na base. Fica a 3 m do beiral e a 10 m da fogueira. Luzes, bolas e prendas ao pé.'],
        planta: ['Planta vista de cima', ver === '6'
          ? 'Norte para cima. O edifício tem 12,7 × 22,5 m, inclinado 9° em relação ao Norte, e cresce para poente em relação ao retângulo da CMC.'
          : 'Norte para cima. O edifício segue o retângulo de 7,3 × 20,5 m da CMC, inclinado 9° em relação ao Norte.']
      };
      const entry = (L.texts && L.texts[viewId]) || (activeModel.AUTO && autoTexts[viewId]) || defaults[viewId];
      if (!entry) {
        currentViewTitle = viewId || '';
        cardEl.style.display = 'none';
        return;
      }
      currentViewTitle = entry[0];
      showCard({
        title: entry[0],
        rows: [[`Área (${L.nome || 'V' + activeModel.VERSEL})`, `${fmtNum(L.gross)} m² brutos · ${fmtNum(L.net)} m² úteis`]],
        text: entry[1],
        hint: 'Arrasta ou usa as setas para rodar · roda, pinça ou +/- para aproximar · R repõe'
      });
      return;
    }

    const room = activeModel.roomOf(roomId);
    const loft = (L.lofts || []).find(d => d.room === roomId);
    const rows = [['Área útil', `${fmtNum(room.area)} m²`]];
    if (MEMO_AREAS[roomId]) {
      const pct = Math.round(100 * room.area / MEMO_AREAS[roomId]);
      rows.push(['Pedido na memória', pct >= 98 ? `${MEMO_AREAS[roomId]} m² · cumpre` : `${MEMO_AREAS[roomId]} m² · cabe ${pct}%`]);
    }
    if (roomId === 'wch' || roomId === 'wcm') {
      rows.push(['Pedido na memória', `25 m² para as duas · cabem ${fmtNum(L.wc_net)} m²`]);
    }
    if (SECTION_MEMBERS[roomId]) {
      const n = SECTION_MEMBERS[roomId];
      const lbl = roomId === 'cla' ? `até ${n}` : `${n}`;
      rows.push(['Elementos', `${lbl} · ${fmtNum(room.area / n)} m² por elemento`]);
    }
    const nCantos = (L.cantos || []).filter(d => d.room === roomId).length;
    if (nCantos) rows.push(['Cantos', `${nCantos}`]);
    if (loft) rows.push(['Tapanço de arrumos', `${fmtNum(loft.area)} m²`]);

    const notePair = (L.notes && L.notes[roomId]) || ((ver === '1' || ver === '2') ? null : ROOM_NOTES[roomId]) || [room.sub || room.name, ''];
    const sub = typeof notePair[0] === 'function' ? notePair[0]() : notePair[0];
    const bodyText = typeof notePair[1] === 'function' ? notePair[1]() : notePair[1];
    currentViewTitle = room.name;
    showCard({
      title: room.name,
      sub,
      rows,
      text: bodyText,
      hint: 'Arrasta ou usa as setas para olhar à volta · roda, pinça ou +/- para aproximar · R repõe'
    });
  }

  function setDrawerOpen(open) {
    barEl.classList.toggle('open', open);
    drawerBtn.setAttribute('aria-expanded', String(open));
    drawerBtn.textContent = open ? 'Fechar ▾' : 'Controlos ▴';
    syncPanelsBottom();
  }
  drawerBtn.onclick = () => setDrawerOpen(!barEl.classList.contains('open'));

  function rebuildControlBar() {
    const allowed = (MODES[currentMode] || MODES.completo).allowed;
    const idx = Math.max(0, allowed.indexOf(activeModel.VERSEL));
    const resetRow = (sel, lbl) => {
      const row = $(sel);
      row.textContent = '';
      row.append(el('small', '', lbl));
      return row;
    };
    const mkBtn = (text, cls, onClick, ariaLabel) => {
      const b = el('button', cls, text);
      b.type = 'button';
      if (ariaLabel) b.setAttribute('aria-label', ariaLabel);
      b.onclick = onClick;
      return b;
    };

    const verRow = resetRow('#bver', 'Versão');
    verRow.append(
      mkBtn('‹', 'vstep', () => loadVersion(allowed[(idx + allowed.length - 1) % allowed.length], { preserveCamera: true }), 'Versão anterior'),
      (() => {
        const b = mkBtn(`V${activeModel.VERSEL} · ${VER_SHORT[activeModel.VERSEL]} ▾`, 'on', openVersionIndex);
        b.setAttribute('aria-haspopup', 'dialog');
        return b;
      })(),
      mkBtn('›', 'vstep', () => loadVersion(allowed[(idx + 1) % allowed.length], { preserveCamera: true }), 'Versão seguinte')
    );

    const fillViews = (sel, lbl, pairs) => {
      const row = resetRow(sel, lbl);
      for (const [viewKey, label] of pairs) {
        const b = el('button', '', label);
        b.type = 'button';
        b.dataset.view = viewKey;
        b.onclick = () => {
          gotoView(viewKey);
          if (window.innerWidth < 720) setDrawerOpen(false);
        };
        row.append(b);
      }
    };

    const extViews = [
      ...(activeModel.XMAS ? [['natal_pano', 'Panorâmica'], ['natal_fogo', 'Fogueira'], ['natal_arvore', 'Árvore'], ['natal_lua', 'Luar']] : []),
      ['aerea', 'Aérea'],
      ['entrada', 'Entrada'],
      ...(activeModel.AUTO && activeModel.VIEWS.deck ? [['deck', 'Deck e parque']] : []),
      ['aberta', 'Sem cobertura'],
      ['planta', 'Planta']
    ];
    const cantoViews = [
      ['canto_bando', 'Bando'], ['canto_patrulha', 'Patrulha'],
      ['canto_equipa', 'Equipa'], ['canto_tribo', 'Tribo']
    ].filter(([k]) => activeModel.VIEWS[k]);

    const roomLabels = { hub: 'Polivalente', wch: 'WC homens', wcm: 'WC mulheres', wc: 'WC', corr_s: 'Corredor', corr_n: 'Corredor norte', gabinete: 'Direção' };
    const roomOrder = ['covil', 'base', 'abrigo', 'cla', 'hub', 'corr_s', 'corr_n', 'gabinete', 'cozinha', 'wch', 'wcm', 'wc', 'arrumos'];
    const roomViews = activeModel.AUTO
      ? activeModel.L.rooms.filter(r => activeModel.VIEWS[r.id])
        .sort((a, b) => (roomOrder.indexOf(a.id) + 1 || 99) - (roomOrder.indexOf(b.id) + 1 || 99))
        .map(r => [r.id, roomLabels[r.id] || r.name])
      : [
        ...(activeModel.VER === '8' ? [['mezz', 'Mezanino']] : []),
        ['covil', 'Covil'], ['base', 'Base'], ['abrigo', 'Abrigo'], ['cla', 'Clã'],
        ['corredor', 'Corredor'], ['hub', 'Polivalente'], ['gabinete', 'Direção'],
        ['cozinha', 'Cozinha'], ['wch', 'WC homens'], ['wcm', 'WC mulheres'], ['arrumos', 'Arrumos']
      ];

    fillViews('#br', 'Entrar', roomViews);
    fillViews('#bc', 'Cantos', cantoViews);
    fillViews('#bv', 'Ver', extViews);

    const togRow = resetRow('#bt', 'Mostrar');
    const toggles = [
      ...(activeModel.XMAS ? [['night', 'Noite'], ['snow', 'Neve'], ['fire', 'Fogueira acesa'], ['tree', 'Árvore de Natal']] : []),
      ['roof', 'Cobertura'],
      ['lofts', activeModel.L.mezz && activeModel.L.mezz.length ? 'Tapanços e mezanino' : 'Tapanços'],
      ['people', 'Pessoas'],
      ['labels', 'Etiquetas'],
      ['cmcRect', 'Limite CMC 150 m²'],
      ...(activeModel.L.anexo.none ? [] : [['anexo', 'Anexo opcional']]),
      ...(activeModel.L.site ? [['site', 'Praça e anfiteatro']] : []),
      ['trees', 'Árvores do parque']
    ];
    for (const [key, label] of toggles) {
      const b = el('button', 'tg', label);
      b.type = 'button';
      b.dataset.tog = key;
      b.setAttribute('aria-pressed', String(!!state[key]));
      b.onclick = () => { state[key] = !state[key]; applyVisibility(); };
      togRow.append(b);
    }

    syncButtonsAria();
    syncPanelsBottom();
  }

  /* Modal <dialog id="vidx"> com #vidx-title estático */
  dialogCloseBtn.onclick = () => dialogEl.close();
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = e => {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOutside = false;
    dialogEl.addEventListener('pointerdown', e => { downOutside = isOutside(e); });
    dialogEl.addEventListener('pointerup', e => { if (downOutside && isOutside(e)) dialogEl.close(); });
  }

  function buildShareUrl() {
    const u = new URL(location.href);
    u.searchParams.delete('v');
    u.searchParams.delete('guia');
    if (currentMode === 'completo') u.searchParams.delete('modo');
    else u.searchParams.set('modo', currentMode);

    if (tourEl.classList.contains('open') && tourIndex >= 0) {
      u.searchParams.set('passo', String(tourIndex + 1));
      u.hash = '';
    } else {
      u.searchParams.delete('passo');
      const def = MODES[currentMode] && MODES[currentMode].defaultVer;
      if (MODES[currentMode] && MODES[currentMode].autoTour && activeModel && activeModel.VERSEL === def) {
        u.hash = '';
      } else if (activeModel) {
        u.hash = 'v' + activeModel.VERSEL;
      }
    }
    return u.toString();
  }

  function copyShareLink() {
    const url = buildShareUrl();
    const label = MODES[currentMode].label;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast(`Link copiado (${label})`), () => showToast(url));
    } else {
      showToast(url);
    }
  }

  function populateVersionIndex() {
    const mode = MODES[currentMode] || MODES.completo;
    const allowedSet = new Set(mode.allowed);
    const grossLabel = k => {
      const l = LAYOUTS[k === '9' ? '6' : k];
      return l && l.gross ? `${l.gross.toFixed(1).replace('.', ',')} m²` : '';
    };
    dialogBody.textContent = '';

    const modeRow = el('div', 'vmodes');
    modeRow.append(el('small', '', 'Modo'));
    for (const [id, m] of Object.entries(MODES)) {
      const b = el('button', id === currentMode ? 'on' : '', m.label);
      b.type = 'button';
      if (id === currentMode) b.setAttribute('aria-current', 'true');
      b.onclick = () => { dialogEl.close(); setMode(id); };
      modeRow.append(b);
    }
    const copyBtn = el('button', 'copy-btn', 'Copiar link');
    copyBtn.type = 'button';
    copyBtn.onclick = copyShareLink;
    modeRow.append(copyBtn);
    dialogBody.append(modeRow);

    for (const [grpTitle, grpSub, items] of VER_GROUPS) {
      const filtered = items.filter(([k]) => allowedSet.has(k));
      if (!filtered.length) continue;
      const h3 = el('h3', '', grpTitle);
      h3.append(el('small', '', grpSub));
      dialogBody.append(h3);
      for (const [k, name, desc] of filtered) {
        const isCurrent = k === activeModel.VERSEL;
        const b = el('button', `vit${isCurrent ? ' on' : ''}`);
        b.type = 'button';
        b.dataset.k = k;
        if (isCurrent) b.setAttribute('aria-current', 'true');
        const txt = el('span', 'vt');
        txt.append(el('b', '', name), el('i', '', desc));
        b.append(el('span', 'vn', `V${k}`), txt, el('span', 'va', grossLabel(k)));
        b.onclick = () => { dialogEl.close(); loadVersion(k, { preserveCamera: true }); };
        dialogBody.append(b);
      }
    }
  }

  function openVersionIndex() {
    populateVersionIndex();
    dialogEl.showModal();
    const cur = dialogEl.querySelector('.vit[aria-current="true"]');
    if (cur) {
      cur.focus();
      cur.scrollIntoView({ block: 'center' });
    }
  }

  function getActiveTour() { return TOURS[currentMode] || TOURS.equipa; }

  function syncModeHeader() {
    const mode = MODES[currentMode] || MODES.completo;
    const hsub = $('#hsub');
    hsub.textContent = '';
    hsub.append(document.createTextNode(mode.subtitle[0]), el('b', '', mode.subtitle[1]));
    document.body.classList.toggle('mode-familias', currentMode === 'familias');
    $('#tour-close').textContent = currentMode === 'familias' ? 'Explorar livremente' : 'Fechar guia';
  }

  function openTour(stepIdx = 0) {
    const steps = getActiveTour();
    tourIndex = Math.max(0, Math.min(steps.length - 1, stepIdx));
    const step = steps[tourIndex];
    tourEl.classList.add('open');
    document.body.classList.add('tour-active');
    const tourBtn = $('#btn-tour');
    tourBtn.classList.add('on');
    tourBtn.setAttribute('aria-pressed', 'true');
    $('#tour-step').textContent = `Passo ${tourIndex + 1} de ${steps.length}`;
    $('#tour-title').textContent = step.title;
    $('#tour-text').textContent = step.text;
    $('#tour-prev').disabled = tourIndex === 0;
    $('#tour-next').textContent = tourIndex === steps.length - 1 ? 'Reiniciar ↺' : 'Seguinte ›';
    if (step.sun && SUN_PRESETS[step.sun]) state.sunPreset = step.sun;

    const applyStepFlags = () => {
      if (step.site !== undefined) state.site = step.site;
      if (step.cmcRect !== undefined) state.cmcRect = step.cmcRect;
      if (step.roof !== undefined) state.roof = step.roof;
      if (step.labels !== undefined) state.labels = step.labels;
      if (step.night !== undefined) state.night = step.night;
      if (step.snow !== undefined) state.snow = step.snow;
      if (step.fire !== undefined) state.fire = step.fire;
      if (step.tree !== undefined) state.tree = step.tree;
      applyVisibility();
    };

    if (!activeModel || activeModel.VERSEL !== step.ver) {
      loadVersion(step.ver, { viewName: step.view, instant: false, updateUrl: false });
      applyStepFlags();
    } else {
      gotoView(step.view);
      applyStepFlags();
    }
    syncPanelsBottom();
  }

  function closeTour() {
    tourIndex = -1;
    tourEl.classList.remove('open');
    document.body.classList.remove('tour-active');
    const tourBtn = $('#btn-tour');
    tourBtn.classList.remove('on');
    tourBtn.setAttribute('aria-pressed', 'false');
    syncPanelsBottom();
  }

  function loadVersion(rawVer, { preserveCamera = false, viewName = null, instant = true, updateUrl = true } = {}) {
    const ver = resolveVersion(rawVer, currentMode);
    const prevOrbit = preserveCamera && activeModel && controls.enabled && !activeModel.VIEWS[state.view]?.clip
      ? { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov, view: state.view, roof: state.roof, labels: state.labels }
      : null;
    const prevRoom = preserveCamera && activeModel && !controls.enabled ? activeModel.VIEWS[state.view]?.room : null;

    if (activeModel) activeModel.dispose();
    state.tween = null;
    state.loftsPrev = undefined;

    activeModel = buildVersion(ver, LAYOUTS, {
      scene, renderer, camera, res: resources, terrain, lights,
      snowU: snowUniforms, labelHost: labelsHost, onAsyncUpdate: requestRender, applyDaySun
    });

    const mode = MODES[currentMode] || MODES.completo;
    state.site = activeModel.VER === '6' || activeModel.VER === '10';
    state.night = activeModel.XMAS;
    state.snow = activeModel.XMAS;
    state.fire = activeModel.XMAS;
    state.tree = activeModel.XMAS;
    state.cmcRect = mode.defaultCmcRect && activeModel.L.gross > 160;
    state.anexo = false;

    if (!shotView) {
      rebuildControlBar();
      populateVersionIndex();
      if (updateUrl) {
        const u = new URL(location.href);
        u.searchParams.delete('v');
        u.searchParams.delete('passo');
        if (currentMode === 'completo') u.searchParams.delete('modo');
        else u.searchParams.set('modo', currentMode);
        u.hash = 'v' + activeModel.VERSEL;
        history.replaceState(null, '', u.toString());
      }
    }

    renderer.domElement.setAttribute('aria-label', `Maquete 3D da nova sede (${activeModel.L.nome || 'V' + activeModel.VERSEL}, ${fmtNum(activeModel.L.gross)} m²)`);

    if (viewName && activeModel.VIEWS[viewName]) {
      gotoView(viewName, { instant });
    } else if (prevOrbit && !activeModel.XMAS) {
      state.view = activeModel.VIEWS[prevOrbit.view] ? prevOrbit.view : 'aerea';
      state.roof = prevOrbit.roof;
      state.labels = prevOrbit.labels;
      renderer.clippingPlanes = [];
      controls.enabled = true;
      camera.position.copy(prevOrbit.pos);
      controls.target.copy(prevOrbit.target);
      camera.fov = state.tFov = prevOrbit.fov;
      camera.updateProjectionMatrix();
      controls.update();
      applyVisibility();
      renderCard(null, state.view);
    } else if (prevRoom && activeModel.VIEWS[prevRoom]) {
      gotoView(prevRoom, { instant: true });
    } else {
      gotoView(activeModel.XMAS ? 'natal_pano' : 'aerea', { instant });
    }
  }

  function setMode(modeId) {
    currentMode = MODES[modeId] ? modeId : 'completo';
    syncModeHeader();
    const mode = MODES[currentMode];
    closeTour();
    loadVersion(mode.defaultVer, { instant: true, updateUrl: !mode.autoTour });
    if (mode.autoTour) {
      const u = new URL(location.href);
      u.searchParams.delete('v');
      u.searchParams.set('modo', currentMode);
      u.hash = '';
      history.replaceState(null, '', u.toString());
      openTour(0);
    }
    showToast(`Modo ${mode.label} ativo`);
  }

  /* Captura PNG anotada (3D + etiquetas de salas + bússola + legenda técnica) */
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  let lastProjectedLabels = [];
  let lastHeadingDeg = 0;

  function renderAnnotatedPng() {
    renderer.render(scene, camera);
    updateCompass();
    updateRoomLabels();

    const src = renderer.domElement;
    const w = src.width;
    const h = src.height;
    const scaleX = w / Math.max(1, src.clientWidth);
    const scaleY = h / Math.max(1, src.clientHeight);
    const s = Math.max(1, (scaleX + scaleY) / 2);

    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');
    ctx.drawImage(src, 0, 0);

    /* 1. Etiquetas de salas (quando visíveis) */
    if (state.labels && lastProjectedLabels.length) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const item of lastProjectedLabels) {
        const px = item.x * scaleX;
        const py = item.y * scaleY;
        const fontTitle = Math.round(12 * s);
        const fontArea = Math.round(10.5 * s);
        ctx.font = `800 ${fontTitle}px system-ui, -apple-system, sans-serif`;
        const w1 = ctx.measureText(item.name).width;
        ctx.font = `600 ${fontArea}px system-ui, -apple-system, sans-serif`;
        const w2 = ctx.measureText(item.area).width;
        const boxW = Math.max(w1, w2) + 14 * s;
        const boxH = 30 * s;
        drawRoundRect(ctx, px - boxW / 2, py - boxH / 2, boxW, boxH, 6 * s);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(30,96,66,0.35)';
        ctx.lineWidth = Math.max(1, s);
        ctx.stroke();

        ctx.fillStyle = '#1E6042';
        ctx.font = `800 ${fontTitle}px system-ui, -apple-system, sans-serif`;
        ctx.fillText(item.name, px, py - 5.5 * s);
        ctx.fillStyle = '#3B5045';
        ctx.font = `600 ${fontArea}px system-ui, -apple-system, sans-serif`;
        ctx.fillText(item.area, px, py + 7 * s);
      }
      ctx.restore();
    }

    /* 2. Bússola (Norte verdadeiro) no canto superior direito */
    ctx.save();
    const cr = 24 * s;
    const cx = w - cr - 18 * s;
    const cy = cr + 18 * s;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fill();
    ctx.strokeStyle = '#c9dfd3';
    ctx.lineWidth = 1.5 * s;
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.rotate((-lastHeadingDeg * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, -cr * 0.72);
    ctx.lineTo(cr * 0.24, 0);
    ctx.lineTo(0, -cr * 0.16);
    ctx.lineTo(-cr * 0.24, 0);
    ctx.closePath();
    ctx.fillStyle = '#BD242C';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, cr * 0.72);
    ctx.lineTo(cr * 0.24, 0);
    ctx.lineTo(0, cr * 0.16);
    ctx.lineTo(-cr * 0.24, 0);
    ctx.closePath();
    ctx.fillStyle = '#89a598';
    ctx.fill();

    ctx.fillStyle = '#13241C';
    ctx.font = `800 ${Math.round(9 * s)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('N', 0, -cr * 0.76);
    ctx.restore();

    /* 3. Legenda de contexto no canto inferior esquerdo */
    if (activeModel) {
      ctx.save();
      const L = activeModel.L;
      const line1 = `Agrupamento 1246 · ${L.nome || 'V' + activeModel.VERSEL}${currentViewTitle ? ' · ' + currentViewTitle : ''}`;
      const lightInfo = activeModel.XMAS && state.night ? 'Noite de Natal' : `Sol ${state.sunPreset}`;
      const cmcInfo = state.cmcRect ? ' · Limite CMC 150 m² visível' : '';
      const line2 = `${fmtNum(L.gross)} m² brutos · ${fmtNum(L.net)} m² úteis · ${lightInfo}${cmcInfo} · Estudo indicativo (Quinta da Carreira)`;

      const f1 = Math.round(14 * s);
      const f2 = Math.round(11.5 * s);
      ctx.font = `700 ${f1}px system-ui, -apple-system, sans-serif`;
      const tw1 = ctx.measureText(line1).width;
      ctx.font = `500 ${f2}px system-ui, -apple-system, sans-serif`;
      const tw2 = ctx.measureText(line2).width;

      const padX = 14 * s;
      const padY = 10 * s;
      const barW = Math.min(w - 32 * s, Math.max(tw1, tw2) + padX * 2 + 8 * s);
      const barH = 48 * s;
      const bx = 16 * s;
      const by = h - barH - 16 * s;

      drawRoundRect(ctx, bx, by, barW, barH, 10 * s);
      ctx.fillStyle = 'rgba(255,255,255,0.93)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(30,96,66,0.22)';
      ctx.lineWidth = Math.max(1, s);
      ctx.stroke();

      ctx.fillStyle = '#2B966C';
      ctx.fillRect(bx, by + 6 * s, 5 * s, barH - 12 * s);

      ctx.fillStyle = '#1E6042';
      ctx.font = `700 ${f1}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(line1, bx + padX + 4 * s, by + padY, barW - padX * 2 - 8 * s);

      ctx.fillStyle = '#3B5045';
      ctx.font = `500 ${f2}px system-ui, -apple-system, sans-serif`;
      ctx.fillText(line2, bx + padX + 4 * s, by + padY + 19 * s, barW - padX * 2 - 8 * s);
      ctx.restore();
    }

    return out.toDataURL('image/png');
  }

  /* Eventos de controlo superior */
  $('#btn-tour').onclick = () => (tourEl.classList.contains('open') ? closeTour() : openTour(0));
  $('#tour-close').onclick = closeTour;
  $('#tour-prev').onclick = () => { if (tourIndex > 0) openTour(tourIndex - 1); };
  $('#tour-next').onclick = () => {
    const steps = getActiveTour();
    openTour(tourIndex + 1 >= steps.length ? 0 : tourIndex + 1);
  };
  $('#tour-copy').onclick = copyShareLink;

  $('#btn-sun').onclick = () => {
    const i = SUN_ORDER.indexOf(state.sunPreset);
    state.sunPreset = SUN_ORDER[(i + 1) % SUN_ORDER.length];
    applyDaySun();
    requestRender();
    showToast(SUN_PRESETS[state.sunPreset].title);
  };

  $('#btn-png').onclick = () => {
    const a = document.createElement('a');
    a.download = `nova-sede-v${activeModel.VERSEL}-${state.view || 'vista'}.png`;
    a.href = renderAnnotatedPng();
    a.click();
    showToast('Captura PNG com legendas guardada');
  };

  const fsBtn = $('#btn-fs');
  if (!document.fullscreenEnabled) fsBtn.hidden = true;
  fsBtn.onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    fsBtn.classList.toggle('on', on);
    fsBtn.setAttribute('aria-pressed', String(on));
  });

  /* Pointers em 1.ª pessoa (salas interiores) */
  const pointers = new Map();
  let pinchDist = 0;
  renderer.domElement.addEventListener('pointerdown', e => {
    if (controls.enabled || state.tween) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    renderer.domElement.setPointerCapture(e.pointerId);
    if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      pinchDist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    }
  });
  renderer.domElement.addEventListener('pointermove', e => {
    if (controls.enabled || state.tween || !pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (pinchDist > 0) {
        state.tFov = Math.max(40, Math.min(100, state.tFov - (dist - pinchDist) * 0.12));
        requestRender();
      }
      pinchDist = dist;
      return;
    }
    const radPerPx = (camera.fov / Math.max(1, renderer.domElement.clientHeight)) * Math.PI / 180;
    state.tYaw -= (e.clientX - prev.x) * radPerPx;
    state.tPitch = Math.max(-1.2, Math.min(1.2, state.tPitch + (e.clientY - prev.y) * radPerPx));
    requestRender();
  });
  const dropPointer = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
  };
  renderer.domElement.addEventListener('pointerup', dropPointer);
  renderer.domElement.addEventListener('pointercancel', dropPointer);
  renderer.domElement.addEventListener('wheel', e => {
    if (!controls.enabled && !state.tween) {
      e.preventDefault();
      state.tFov = Math.max(40, Math.min(100, state.tFov + e.deltaY * 0.03));
      requestRender();
    }
  }, { passive: false });

  /* Teclado: funciona tanto no interior (1.ª pessoa) como no exterior (órbita + zoom) */
  function orbitByKey(dAzimuth, dPolar, zoomFactor) {
    const offset = camera.position.clone().sub(controls.target);
    let r = offset.length();
    if (r < 0.001) return;
    let theta = Math.atan2(offset.x, offset.z) + dAzimuth;
    let phi = Math.acos(Math.max(-1, Math.min(1, offset.y / r))) + dPolar;
    phi = Math.max(0.08, Math.min(controls.maxPolarAngle, phi));
    if (zoomFactor !== 1) {
      r = Math.max(controls.minDistance, Math.min(controls.maxDistance, r * zoomFactor));
    }
    const sinPhi = Math.sin(phi);
    offset.set(r * sinPhi * Math.sin(theta), r * Math.cos(phi), r * sinPhi * Math.cos(theta));
    camera.position.copy(controls.target).add(offset);
    controls.update();
    requestRender();
  }

  addEventListener('keydown', e => {
    if (dialogEl.open) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'r' || e.key === 'R') {
      if (state.view) gotoView(state.view);
      return;
    }
    if (state.tween) return;

    if (controls.enabled) {
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); orbitByKey(0.14, 0, 1); }
      else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); orbitByKey(-0.14, 0, 1); }
      else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); orbitByKey(0, -0.1, 1); }
      else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); orbitByKey(0, 0.1, 1); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); orbitByKey(0, 0, 0.88); }
      else if (e.key === '-') { e.preventDefault(); orbitByKey(0, 0, 1.14); }
      return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'a') { state.tYaw += 0.14; requestRender(); }
    else if (e.key === 'ArrowRight' || e.key === 'd') { state.tYaw -= 0.14; requestRender(); }
    else if (e.key === 'ArrowUp' || e.key === 'w') { state.tPitch = Math.min(1.2, state.tPitch + 0.1); requestRender(); }
    else if (e.key === 'ArrowDown' || e.key === 's') { state.tPitch = Math.max(-1.2, state.tPitch - 0.1); requestRender(); }
    else if (e.key === '+' || e.key === '=') { state.tFov = Math.max(40, state.tFov - 5); requestRender(); }
    else if (e.key === '-') { state.tFov = Math.min(100, state.tFov + 5); requestRender(); }
  });

  addEventListener('hashchange', () => {
    const m = (location.hash.match(/v(\d+)/) || [])[1];
    if (m && activeModel && m !== activeModel.VERSEL) {
      loadVersion(m, { preserveCamera: true, updateUrl: false });
    }
  });

  const projVec = new Vector3();
  const dirVec = new Vector3();

  function updateCompass() {
    camera.getWorldDirection(dirVec);
    lastHeadingDeg = Math.atan2(dirVec.x, -dirVec.z) * 180 / Math.PI;
    if (compassSvg) compassSvg.style.transform = `rotate(${(-lastHeadingDeg).toFixed(1)}deg)`;
  }

  function updateRoomLabels() {
    lastProjectedLabels = [];
    if (!activeModel || !state.labels) return;
    const cw = renderer.domElement.clientWidth;
    const ch = renderer.domElement.clientHeight;
    const items = [];
    for (const lbl of activeModel.meshes.labels) {
      projVec.copy(lbl.p);
      activeModel.B.localToWorld(projVec);
      projVec.project(camera);
      if (!(projVec.z < 1 && Math.abs(projVec.x) < 1.06 && Math.abs(projVec.y) < 1.06)) {
        lbl.el.style.display = 'none';
        continue;
      }
      items.push({
        el: lbl.el,
        name: lbl.el.querySelector('b')?.textContent || '',
        area: lbl.el.querySelector('i')?.textContent || '',
        x: (projVec.x * 0.5 + 0.5) * cw,
        y: (-projVec.y * 0.5 + 0.5) * ch,
        z: projVec.z
      });
    }
    items.sort((a, b) => a.z - b.z);
    const placed = [];
    for (const item of items) {
      item.el.style.display = 'block';
      const w = Math.max(58, item.el.offsetWidth || 72);
      const h = Math.max(26, item.el.offsetHeight || 28);
      let y = item.y;
      for (let attempt = 0; attempt < 5 && placed.some(o => Math.abs(item.x - o.x) < (w + o.w) * 0.48 && Math.abs(y - o.y) < (h + o.h) * 0.52); attempt++) {
        y = item.y + (attempt % 2 === 0 ? -1 : 1) * Math.ceil((attempt + 1) / 2) * (h * 0.72);
      }
      placed.push({ x: item.x, y, w, h });
      lastProjectedLabels.push({ x: item.x, y, name: item.name, area: item.area });
      item.el.style.transform = `translate(${item.x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%,-50%)`;
    }
  }

  function onResize() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    syncPanelsBottom();
    requestRender();
  }
  window.addEventListener('resize', onResize);

  function renderFrame(now) {
    rafId = 0;
    let keepRunning = false;
    if (stepTween(now)) keepRunning = true;
    if (controls.enabled) {
      prevPos.copy(camera.position);
      prevTarget.copy(controls.target);
      controls.update();
      if (camera.position.distanceToSquared(prevPos) > 1e-8 || controls.target.distanceToSquared(prevTarget) > 1e-8) {
        keepRunning = true;
      }
    } else if (!state.tween) {
      const dy = state.tYaw - state.yaw;
      const dp = state.tPitch - state.pitch;
      const df = state.tFov - camera.fov;
      if (Math.abs(dy) > 1e-4 || Math.abs(dp) > 1e-4 || Math.abs(df) > 0.01) {
        state.yaw += dy * 0.25;
        state.pitch += dp * 0.25;
        if (Math.abs(df) > 0.01) {
          camera.fov += df * 0.25;
          camera.updateProjectionMatrix();
        }
        applyLookDirection();
        keepRunning = true;
      }
    }
    resources.daySky.position.copy(camera.position);
    if (activeModel && activeModel.NAT) {
      activeModel.NAT.update(shotView || reducedMotion ? parseFloat(params.get('t') || '4') : now / 1000, state);
      if (needsContinuousLoop()) keepRunning = true;
    }
    renderer.render(scene, camera);
    updateCompass();
    updateRoomLabels();
    dirty = false;
    if (!shotView && (keepRunning || dirty) && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  onResize();

  /* Carregamento paralelo dos dados JSON e das texturas WebP locais */
  const loadJson = url => fetch(url).then(r => {
    if (!r.ok) throw new Error(`HTTP ${r.status} em ${url}`);
    return r.json();
  });
  const loadTex = url => new Promise((resolve, reject) => {
    texLoader.load(url, tex => {
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = resources.MAX_ANISO;
      resolve(tex);
    }, undefined, reject);
  });

  Promise.all([
    loadJson('./data/layouts.json'),
    loadJson('./data/terrain.json'),
    loadTex('./assets/ground.webp'),
    loadTex('./assets/far.webp')
  ]).then(([layoutBundle, terrainData, groundTex, farTex]) => {
    LAYOUTS = layoutBundle.versions;
    CANTOS = layoutBundle.cantos;
    setCantos(CANTOS);

    groundMat.map = groundTex;
    groundMat.needsUpdate = true;
    farUniforms.uFar.value = farTex;

    terrain = buildTerrain(terrainData);
    const groundMesh = new Mesh(terrain.gGeo, groundMat);
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    const hashVer = (location.hash.match(/v(\d+)/) || [])[1];
    const startVer = resolveVersion(params.get('v') || hashVer, currentMode);
    syncModeHeader();
    loadVersion(startVer, { instant: true, updateUrl: false });

    window.__sede = {
      goto: gotoView,
      loadVersion,
      setMode,
      openTour,
      closeTour,
      renderAnnotatedPng,
      getShareUrl: buildShareUrl,
      renderer,
      camera,
      controls,
      state,
      get VIEWS() { return activeModel ? activeModel.VIEWS : {}; }
    };

    const shotW = parseInt(params.get('w') || '0', 10);
    const shotH = parseInt(params.get('h') || '0', 10);
    if (shotView) {
      document.body.classList.add('shot');
      if (shotW && shotH) {
        renderer.setSize(shotW, shotH);
        camera.aspect = shotW / shotH;
        camera.updateProjectionMatrix();
      }
      if (params.get('people') === '0') state.people = false;
      for (const k of ['night', 'snow', 'fire', 'tree']) {
        if (params.get(k) === '0') state[k] = false;
      }
      gotoView(shotView, { instant: true });
      if (params.get('roof') === '0') { state.roof = false; applyVisibility(); }
      if (params.get('labels') === '1') { state.labels = true; applyVisibility(); }
      if (params.get('roof') === '1') { state.roof = true; applyVisibility(); }
      renderFrame(performance.now());
      renderFrame(performance.now());
      window.__ready = true;
    } else {
      const passoParam = parseInt(params.get('passo') || '0', 10);
      const mode = MODES[currentMode];
      const guiaOff = params.get('guia') === '0';
      const defaultHashOrEmpty = !hashVer || hashVer === mode.defaultVer;
      if (passoParam >= 1) {
        openTour(passoParam - 1);
      } else if (mode.autoTour && !guiaOff && defaultHashOrEmpty) {
        openTour(0);
      }
      renderFrame(performance.now());
      document.body.classList.add('ready');
    }
  }).catch(err => {
    showFatalError(
      'Erro ao carregar os dados da maquete 3D',
      'Não foi possível carregar as plantas ou texturas locais. Recarrega a página ou tenta novamente.'
    );
    console.error(err);
  });
})();
