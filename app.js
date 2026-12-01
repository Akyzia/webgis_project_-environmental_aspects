// ================== CONFIGURAÇÃO ==================
const CONFIG = {
  // Servidores GeoServer usados pelas camadas
  // Servidores GeoServer (opcional). Hoje o WebGIS usa só os seus arquivos da pasta dados/.
  // Exemplo: servers: { meu: 'https://meu-servidor.com.br/geoserver' },
  servers: {},
  // Espaços de trabalho lidos automaticamente (opcional): toda camada publicada neles aparece no mapa.
  // Só funciona com GeoServer acessível pela internet. Exemplo:
  workspaces: [],
  // Camadas fixas (opcional). Use para dar um título melhor ou ligar a camada ao abrir.
  // name = "workspace:camada", exatamente como aparece no Layer Preview do GeoServer
  // url (opcional) = endereço "ows" da própria camada, quando o servidor o fornece
  // type: 'raster' = imagem (sem tabela de atributos nem download em shapefile)
  // style (opcional) = cor própria para polígonos: { stroke: '#cor', width: 2, fill: '#cor', fillOpacity: 0.2 }
  // Seus próprios dados (sem servidor): type: 'file' + file = GeoJSON em WGS84 dentro da pasta dados/
  //   downloads (opcional) = arquivos prontos para baixar, por formato: { 'SHAPE-ZIP': 'dados/x.zip', 'application/json': 'dados/x.geojson' }
  //   group = título do grupo no painel; geom = 'point' | 'line' | 'polygon' (desenho da legenda)
  //   style: { stroke, width, fill, fillOpacity, dash: [8, 5], pointFill, radius }
  //          ou por categoria: { by: 'CAMPO', classes: { 'VALOR': '#cor' }, fillOpacity }
  //   description (opcional) = texto mostrado embaixo do nome da camada
  // extent (opcional) = [oeste, sul, leste, norte] em graus, usado se não der para ler a extensão no servidor
  layers: [
    // A ordem aqui é a ordem do painel e do mapa: as primeiras ficam por cima.
    {
      type: 'file', group: 'Área de estudo', geom: 'point', visible: true,
      name: 'POSSIVEIS_NASCENTES',
      title: 'Possíveis nascentes',
      file: 'dados/POSSIVEIS_NASCENTES.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/POSSIVEIS_NASCENTES.zip', 'application/json': 'dados/POSSIVEIS_NASCENTES.geojson' },
      description: 'Pontos indicados como possíveis nascentes.',
      style: { stroke: '#FFFFFF', width: 1.5, pointFill: '#5CE1E6', radius: 6 },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'line', visible: true,
      name: 'RIO_PRINCIPAL',
      title: 'Rio principal – Rio dos Porcos',
      file: 'dados/RIO_PRINCIPAL.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/RIO_PRINCIPAL.zip', 'application/json': 'dados/RIO_PRINCIPAL.geojson' },
      style: { stroke: '#3D8BFF', width: 4 },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'line', visible: true,
      name: 'HIDROGRAFIAS_SIGSC_ANA',
      title: 'Hidrografia (SIGSC/ANA)',
      file: 'dados/HIDROGRAFIAS_SIGSC_ANA.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/HIDROGRAFIAS_SIGSC_ANA.zip', 'application/json': 'dados/HIDROGRAFIAS_SIGSC_ANA.geojson' },
      description: 'Trechos de drenagem da base SIGSC/ANA (ottocodificação).',
      style: { stroke: '#8FD3FF', width: 1.6 },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'polygon', visible: true,
      name: 'APP',
      title: 'Área de Preservação Permanente (APP)',
      file: 'dados/APP.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/APP.zip', 'application/json': 'dados/APP.geojson' },
      description: 'APP de cursos d’água na área de estudo.',
      style: { stroke: '#3DDC84', width: 1.5, fill: '#3DDC84', fillOpacity: 0.28 },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'polygon', visible: true,
      name: 'ROI',
      title: 'Área de estudo (ROI)',
      file: 'dados/ROI.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/ROI.zip', 'application/json': 'dados/ROI.geojson' },
      style: { stroke: '#FFD43B', width: 2.5, dash: [8, 5] },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'polygon', visible: true,
      name: 'BUFFER50M',
      title: 'Faixa de 50 m ao redor da área',
      file: 'dados/BUFFER50M.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/BUFFER50M.zip', 'application/json': 'dados/BUFFER50M.geojson' },
      style: { stroke: '#E9EEF2', width: 1.5, dash: [3, 4] },
    },
    {
      type: 'file', group: 'Área de estudo', geom: 'polygon', visible: true,
      name: 'USO_E_COB_SOLO',
      title: 'Uso e cobertura do solo',
      file: 'dados/USO_E_COB_SOLO.geojson',
      downloads: { 'SHAPE-ZIP': 'dados/USO_E_COB_SOLO.zip', 'application/json': 'dados/USO_E_COB_SOLO.geojson' },
      description: 'Classes mapeadas na área de estudo com a faixa de 50 m.',
      style: {
        by: 'CLASSE', fillOpacity: 0.72, stroke: 'rgba(255, 255, 255, 0.55)', width: 0.8,
        classes: {
          'PASTAGEM': '#D9C35A', 'VEGETAÇÃO DENSA': '#1E8F4E', 'ACESSO': '#A7A9AC',
          'SOLO EXPOSTO': '#C9784A', 'CONSTRUÇÃO/EDIFICAÇÃO': '#E5484D', 'ÁGUA': '#2F8DE4',
        },
      },
    },
  ],
  // Camadas do espaço de trabalho que NÃO devem aparecer
  hide: [
    // 'workspace:CAMADA_QUE_NAO_DEVE_APARECER',
  ],
  maxTableRows: 300, // limite de linhas carregadas na tabela de atributos
  // Vista usada se não for possível ler a extensão dos dados
  fallbackCenter: [-49.316, -28.735],
  fallbackZoom: 15,
};
// ==================================================

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CORS_MSG = 'O servidor de dados não permite que outros sites leiam esta informação (CORS). A visualização no mapa continua funcionando.';

// ---------- Avisos ----------
const countLabel = (n) => `${n.toLocaleString('pt-BR')} ${n === 1 ? 'feição' : 'feições'}`;
const banner = $('banner');
function showBanner(msg, ms = 9000) {
  banner.textContent = msg;
  banner.style.display = 'block';
  clearTimeout(showBanner.t);
  showBanner.t = setTimeout(() => (banner.style.display = 'none'), ms);
}

function splitName(full) {
  const i = full.indexOf(':');
  return i > 0 ? { ws: full.slice(0, i), name: full.slice(i + 1) } : { ws: '', name: full };
}

// Extrai a mensagem de erro de uma resposta XML do GeoServer
function serviceError(text) {
  const m = text.match(/<(?:\w+:)?(ServiceException|ExceptionText)[^>]*>([\s\S]*?)<\/(?:\w+:)?\1>/);
  return m ? m[2].replace(/<!\[CDATA\[|\]\]>/g, '').trim().slice(0, 300) : '';
}

const cssVar = (n, d) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d;
function hexToRgba(hex, a) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
const ACCENT = cssVar('--accent', '#0E7C66');

// ---------- Mapas de fundo ----------
// Para incluir outro mapa de fundo: adicione uma entrada aqui e um botão com o mesmo value no index.html
const esriTiles = (service, attr, visible) =>
  new ol.layer.Tile({
    source: new ol.source.XYZ({
      url: `https://server.arcgisonline.com/ArcGIS/rest/services/${service}/MapServer/tile/{z}/{y}/{x}`,
      maxZoom: 19,
      attributions: attr,
      crossOrigin: 'anonymous', // permite exportar o mapa como imagem
    }),
    visible,
    properties: { attr },
  });

const baseLayers = {
  street: esriTiles('World_Street_Map', 'Autoria: Bruna B. da Rocha (2026); Base Map: Esri.WorldStreetMap', false),
  imagery: esriTiles('World_Imagery', 'Autoria: Bruna B. da Rocha (2026); Fontes: BaseMap: Esri.WorldImagery', true),
};

// ---------- Camadas do GeoServer (WMS) ----------
const entries = [];
const serverUrl = (key) => (CONFIG.servers[key] || key).replace(/\/$/, '');

// Estilo próprio (SLD) enviado ao GeoServer junto com o pedido do mapa
function sldBody(layerName, title, st) {
  const xml = (t) => esc(t);
  const fill = st.fill
    ? `<Fill><CssParameter name="fill">${xml(st.fill)}</CssParameter><CssParameter name="fill-opacity">${st.fillOpacity ?? 0.2}</CssParameter></Fill>`
    : '';
  return '<?xml version="1.0" encoding="UTF-8"?>' +
    '<StyledLayerDescriptor version="1.0.0" xmlns="http://www.opengis.net/sld" xmlns:ogc="http://www.opengis.net/ogc">' +
    `<NamedLayer><Name>${xml(layerName)}</Name><UserStyle><Title>${xml(title)}</Title><FeatureTypeStyle><Rule><Title>${xml(title)}</Title>` +
    `<PolygonSymbolizer>${fill}<Stroke><CssParameter name="stroke">${xml(st.stroke || '#000000')}</CssParameter>` +
    `<CssParameter name="stroke-width">${st.width || 1}</CssParameter></Stroke></PolygonSymbolizer>` +
    '</Rule></FeatureTypeStyle></UserStyle></NamedLayer></StyledLayerDescriptor>';
}

function legendUrl(en) {
  if (en.local) {
    const st = fileStyleOptions(en);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="14"><rect x="1" y="1" width="20" height="12" rx="2" fill="${st.fill || 'none'}" fill-opacity="${st.fill ? Math.max(st.fillOpacity, 0.25) : 0}" stroke="${st.stroke}" stroke-width="2"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  const p = new URLSearchParams({
    service: 'WMS', version: '1.1.0', request: 'GetLegendGraphic', format: 'image/png',
    layer: en.req, legend_options: 'fontAntiAliasing:true',
  });
  if (en.sld) p.set('SLD_BODY', en.sld);
  return `${en.ep.wms}?${p}`;
}

// ---------- Camadas de arquivo (seus dados, sem servidor) ----------
function fileStyleOptions(en) {
  return { stroke: '#4CC9B0', width: 2, fill: null, fillOpacity: 0.2, dash: null, radius: 6, ...(en.cfg.style || {}) };
}
function makeStyle(st) {
  return new ol.style.Style({
    stroke: new ol.style.Stroke({ color: st.stroke, width: st.width, lineDash: st.dash || undefined }),
    // sem preenchimento: quase transparente, para ainda dar para clicar dentro do polígono
    fill: new ol.style.Fill({ color: st.fill ? hexToRgba(st.fill, st.fillOpacity) : 'rgba(255, 255, 255, 0.01)' }),
    image: new ol.style.Circle({
      radius: st.radius,
      fill: new ol.style.Fill({ color: st.pointFill || st.stroke }),
      stroke: new ol.style.Stroke({ color: st.pointFill ? st.stroke : '#fff', width: 1.5 }),
    }),
  });
}
function fileStyle(en) {
  const st = fileStyleOptions(en);
  const single = makeStyle(st);
  const byClass = {};
  return (f) => {
    if (en.pred && !en.pred(f.getProperties())) return null;
    if (!st.by) return single;
    const k = f.get(st.by);
    if (!byClass[k]) byClass[k] = makeStyle({ ...st, fill: (st.classes || {})[k] || st.fill || '#888888' });
    return byClass[k];
  };
}
// Amostra de cor da legenda, no formato da geometria (ponto, linha ou polígono)
function swatchSvg(geom, st, fill) {
  const dash = st.dash ? ` stroke-dasharray="${st.dash.join(' ')}"` : '';
  let shape;
  if (geom === 'point') {
    shape = `<circle cx="11" cy="8" r="5" fill="${st.pointFill || st.stroke}" stroke="${st.pointFill ? st.stroke : '#fff'}" stroke-width="1.5"/>`;
  } else if (geom === 'line') {
    shape = `<path d="M2 12 C7 2, 13 14, 20 4" fill="none" stroke="${st.stroke}" stroke-width="${Math.min(st.width + 0.5, 4)}" stroke-linecap="round"${dash}/>`;
  } else {
    const f = fill || st.fill;
    shape = `<rect x="2" y="2" width="18" height="12" rx="3" fill="${f || 'none'}" fill-opacity="${f ? Math.max(st.fillOpacity, 0.35) : 0}" stroke="${st.stroke}" stroke-width="${Math.min(Math.max(st.width, 1.2), 2.5)}"${dash}/>`;
  }
  return `<svg class="swatch" width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">${shape}</svg>`;
}
function fileLegendHtml(en) {
  const st = fileStyleOptions(en);
  if (!st.by) return '';
  const labels = st.labels || {};
  return `<ul class="legend-list">${Object.entries(st.classes || {}).map(([k, c]) =>
    `<li>${swatchSvg('polygon', { ...st, stroke: 'rgba(255,255,255,0.6)', width: 1 }, c)}<span>${esc(labels[k] || k)}</span></li>`).join('')}</ul>`;
}
function propsOf(f) {
  const props = f.getProperties();
  delete props[f.getGeometryName()];
  return props;
}
const localFeatures = (en) => en.source.getFeatures().filter((f) => !en.pred || en.pred(f.getProperties()));

// Explica por que um arquivo da pasta dados/ não abriu
function fileProblem(en) {
  if (location.protocol === 'file:') {
    const js = en.cfg.file.replace(/\.(geo)?json$/i, '.js');
    return `Para abrir com duplo clique, “${en.cfg.title}” precisa da versão ${js}, que não foi encontrada. Gere esse arquivo com o converter-dados.html (na pasta do WebGIS) a partir do .geojson e salve na pasta dados/.`;
  }

  const status = en.loadError && /\b404\b/.test(en.loadError.message) ? ' (arquivo não encontrado)' : '';
  return `Não foi possível abrir “${en.cfg.title}”: ${en.cfg.file}${status}. Confira se a pasta dados/ foi enviada junto com a página e se o nome do arquivo está idêntico, inclusive maiúsculas e minúsculas (dados ≠ Dados).`;
}

// Lê um GeoJSON da pasta dados/.
// Pela internet (ou servidor local) usa o .geojson; aberto com duplo clique, usa a versão .js
// do mesmo arquivo, porque o navegador não deixa páginas do disco lerem arquivos com fetch.
async function loadGeoJSON(path) {
  if (location.protocol !== 'file:') {
    const r = await fetch(path);
    if (!r.ok) throw new Error(`Erro ${r.status}`);
    return r.json();
  }
  window.WEBGIS_DATA = window.WEBGIS_DATA || {};
  if (window.WEBGIS_DATA[path]) return window.WEBGIS_DATA[path];
  await new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = path.replace(/\.(geo)?json$/i, '.js');
    tag.onload = resolve;
    tag.onerror = () => reject(new Error('arquivo .js não encontrado'));
    document.head.appendChild(tag);
  });
  if (!window.WEBGIS_DATA[path]) throw new Error('o arquivo .js não tem os dados esperados');
  return window.WEBGIS_DATA[path];
}

function createFileEntry(cfg) {
  const source = new ol.source.Vector();
  const layer = new ol.layer.Vector({ source, visible: !!cfg.visible });
  const en = { i: entries.length, cfg, local: true, req: cfg.name, source, layer, filter: '', pred: null, info: null, fields: null };
  layer.setStyle(fileStyle(en));
  en.ready = loadGeoJSON(cfg.file)
    .then((data) => source.addFeatures(new ol.format.GeoJSON().readFeatures(data, { featureProjection: 'EPSG:3857' })))
    .catch((err) => { en.loadError = err; showBanner(fileProblem(en), 20000); throw err; });
  en.ready.catch(() => {});
  return en;
}

function createEntry(cfg) {
  if (cfg.type === 'file') return createFileEntry(cfg);
  const svc = cfg.url ? cfg.url.replace(/\?.*$/, '') : null; // serviço próprio da camada
  const base = cfg.server ? serverUrl(cfg.server) : ((svc || '').match(/^(.*?\/geoserver)/) || [, svc])[1];
  const ep = { base, wms: svc || `${base}/wms`, wfs: svc || `${base}/wfs`, caps: svc };
  // No serviço próprio da camada, o GeoServer espera o nome sem o workspace
  const req = svc ? splitName(cfg.name).name : cfg.name;
  const sld = cfg.style ? sldBody(req, cfg.title, cfg.style) : null;
  const params = { LAYERS: req, TILED: true, FORMAT: 'image/png', TRANSPARENT: true };
  if (sld) {
    params.SLD_BODY = sld;
    // Sem TILED: o cache de tiles do GeoServer (GeoWebCache) guarda o estilo original e,
    // nos zooms já guardados, devolveria a cor antiga em vez da personalizada
    delete params.TILED;
  }
  const source = new ol.source.TileWMS({
    url: ep.wms,
    params,
    serverType: 'geoserver',
  });
  const layer = new ol.layer.Tile({ source, visible: !!cfg.visible });
  const en = { i: entries.length, cfg, ep, req, source, layer, filter: '', info: cfg.info || null, geom: null, raster: cfg.type === 'raster', sld };
  // Na primeira falha, descobre o motivo real em vez de mostrar um aviso genérico
  let busy = false;
  source.on('tileloaderror', async () => {
    if (busy) return;
    busy = true;
    // Se o servidor recusar a cor própria, volta ao estilo original dele
    if (en.sld && !(await testGetMap(en, { SLD_BODY: en.sld })) && (await testGetMap(en, {}))) {
      en.sld = null;
      delete en.source.getParams().SLD_BODY;
      en.source.updateParams({ TILED: true });
      if (en.legendEl) en.legendEl.src = legendUrl(en);
      showBanner(`O servidor não aceitou a cor personalizada de “${cfg.title}”; a camada voltou ao estilo original.`, 12000);
      busy = false;
      return;
    }
    const msg = await diagnoseLayer(en);
    if (msg) showBanner(msg, 20000);
    setTimeout(() => (busy = false), 20000);
  });
  return en;
}

// Destaque da feição selecionada
const highlightSource = new ol.source.Vector();
const highlightLayer = new ol.layer.Vector({
  source: highlightSource,
  zIndex: 5000,
  style: new ol.style.Style({
    stroke: new ol.style.Stroke({ color: ACCENT, width: 3 }),
    fill: new ol.style.Fill({ color: hexToRgba(ACCENT, 0.18) }),
    image: new ol.style.Circle({
      radius: 7,
      fill: new ol.style.Fill({ color: ACCENT }),
      stroke: new ol.style.Stroke({ color: '#fff', width: 2 }),
    }),
  }),
});

// Medições
const MEASURE = '#E8590C';
const measureSource = new ol.source.Vector();
const measureLayer = new ol.layer.Vector({
  source: measureSource,
  zIndex: 5001,
  style: new ol.style.Style({
    stroke: new ol.style.Stroke({ color: MEASURE, width: 2.5 }),
    fill: new ol.style.Fill({ color: hexToRgba(MEASURE, 0.12) }),
  }),
});

// ---------- Mapa ----------
function readHash() {
  const m = location.hash.match(/^#map=(\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)/);
  return m ? { zoom: Number(m[1]), center: [Number(m[3]), Number(m[2])] } : null;
}
const startView = readHash();

// Textos dos botões do próprio OpenLayers (o padrão é inglês)
const controlOptions = {
  zoomOptions: { zoomInTipLabel: 'Aproximar', zoomOutTipLabel: 'Afastar' },
  attributionOptions: { tipLabel: 'Atribuições' },
  rotateOptions: { tipLabel: 'Restaurar o norte' },
};
const defaultControls = ol.control.defaults && ol.control.defaults.defaults
  ? ol.control.defaults.defaults(controlOptions)
  : ol.control.defaults(controlOptions);

const map = new ol.Map({
  target: 'map',
  layers: [...Object.values(baseLayers), highlightLayer, measureLayer], // camadas de dados entram por addEntry
  view: new ol.View({
    center: ol.proj.fromLonLat(startView ? startView.center : CONFIG.fallbackCenter),
    zoom: startView ? startView.zoom : CONFIG.fallbackZoom,
  }),
  controls: defaultControls.extend([new ol.control.ScaleLine({ units: 'metric' })]),
});

// Guarda a vista no endereço (link compartilhável)
map.on('moveend', () => {
  const v = map.getView();
  const [lon, lat] = ol.proj.toLonLat(v.getCenter());
  history.replaceState(null, '', `#map=${v.getZoom().toFixed(2)}/${lat.toFixed(5)}/${lon.toFixed(5)}`);
});

// ---------- Metadados (GetCapabilities e contagem WFS) ----------
async function getInfo(en) {
  if (en.local) {
    await en.ready;
    const ext = en.source.getExtent();
    return {
      EX_GeographicBoundingBox: ol.extent.isEmpty(ext) ? null : ol.proj.transformExtent(ext, 'EPSG:3857', 'EPSG:4326'),
      Abstract: en.cfg.description || '',
    };
  }
  if (en.info) return en.info;
  const { ws, name } = splitName(en.cfg.name);
  // Tenta o serviço virtual da camada (resposta pequena), depois o do workspace, depois o global
  const urls = en.ep.caps ? [en.ep.caps]
    : ws ? [`${en.ep.base}/${ws}/${name}/wms`, `${en.ep.base}/${ws}/wms`, en.ep.wms] : [en.ep.wms];
  let lastErr = null;
  for (const u of urls) {
    try {
      const resp = await fetch(`${u}?service=WMS&version=1.3.0&request=GetCapabilities`);
      if (!resp.ok) throw new Error(`Erro ${resp.status}`);
      const caps = new ol.format.WMSCapabilities().read(await resp.text());
      let found = null;
      (function walk(node) {
        if (!node || found) return;
        if (node.Name && (node.Name === en.cfg.name || node.Name === name)) found = node;
        (node.Layer || []).forEach(walk);
      })(caps.Capability && caps.Capability.Layer);
      if (found) return (en.info = found);
    } catch (err) {
      lastErr = err;
      if (err instanceof TypeError) break; // falha de rede/CORS: não adianta tentar as outras
    }
  }
  throw lastErr || new Error('Camada não encontrada no GetCapabilities');
}

async function featureCount(en, cql) {
  if (en.local) { await en.ready; return en.source.getFeatures().length; }
  const p = new URLSearchParams({ service: 'WFS', version: '1.1.0', request: 'GetFeature', typeName: en.req, resultType: 'hits' });
  if (cql) p.set('CQL_FILTER', cql);
  const text = await (await fetch(`${en.ep.wfs}?${p}`)).text();
  if (/Exception/.test(text) && !/numberOfFeatures/.test(text)) throw new Error(serviceError(text) || 'Consulta inválida');
  const m = text.match(/numberOfFeatures="(\d+)"/);
  return m ? Number(m[1]) : null;
}

// Camadas de imagem: sem tabela de atributos e sem download vetorial
function markRaster(en) {
  en.raster = true;
  const btn = en.itemEl && en.itemEl.querySelector('[data-act=table]');
  if (btn) btn.hidden = true;
  if (en.optEl) {
    const wasSelected = en.optEl.selected;
    en.optEl.remove();
    if (wasSelected && dlLayer.options.length) {
      dlLayer.selectedIndex = 0;
      onLayerChoice();
    }
  }
}

// Camadas com dimensão de tempo (ex.: mosaicos anuais): cria a escolha da data
function setupTime(en, info) {
  const dim = (info.Dimension || []).find((d) => String(d.name).toLowerCase() === 'time');
  if (!dim || !dim.values || dim.values.includes('/')) return; // intervalos contínuos ficam no padrão do servidor
  const values = dim.values.split(',').map((v) => v.trim()).filter(Boolean).reverse(); // mais recente primeiro
  if (values.length < 2) return;
  const wrap = en.itemEl.querySelector('.time');
  const sel = wrap.querySelector('select');
  sel.innerHTML = values.map((v) => `<option value="${esc(v)}">${esc(v.slice(0, 10).split('-').reverse().join('/'))}</option>`).join('');
  const current = dim.default && values.find((v) => v.startsWith(String(dim.default).slice(0, 10)));
  sel.value = current || values[0];
  en.source.updateParams({ TIME: sel.value });
  sel.addEventListener('change', () => en.source.updateParams({ TIME: sel.value }));
  wrap.hidden = false;
}

async function loadMeta(en) {
  const parts = [];
  try {
    const n = await featureCount(en);
    if (n != null) parts.push(`${countLabel(n)}`);
  } catch { /* sem WFS ou sem CORS */ }
  try {
    const info = await getInfo(en);
    if (info.Abstract) parts.push(info.Abstract);
    const kw = (info.KeywordList || []).map((k) => String(k).toLowerCase());
    if (!en.raster && kw.some((k) => ['wcs', 'geotiff', 'imagemosaic', 'coverage'].includes(k))) markRaster(en);
    setupTime(en, info);
  } catch { /* idem */ }
  if (parts.length) {
    en.metaEl.textContent = parts.join('. ');
    en.metaEl.hidden = false;
  }
}

// Margens do enquadramento: descontam o painel flutuante e a tabela aberta
function fitPadding(bottom = 0) {
  const p = document.getElementById('panel');
  const desktop = window.matchMedia('(min-width: 761px)').matches;
  const left = desktop && !document.body.classList.contains('panel-collapsed') ? p.offsetWidth + 48 : 40;
  return [40, 40, bottom + 40, left];
}

async function zoomToEntries(list) {
  if (!list.length) { showBanner('Ative pelo menos uma camada.'); return; }
  let extent = null;
  const brokenFiles = [];
  for (const en of list) {
    try {
      let bb = null;
      try { bb = (await getInfo(en)).EX_GeographicBoundingBox; } catch { if (en.local) brokenFiles.push(en); /* usa a extensão do CONFIG */ }
      bb = bb || en.cfg.extent;
      if (bb) {
        const e = ol.proj.transformExtent(bb, 'EPSG:4326', 'EPSG:3857');
        extent = extent ? ol.extent.extend(extent, e) : e;
      }
    } catch { /* segue para a próxima */ }
  }
  if (extent) map.getView().fit(extent, { padding: fitPadding(), maxZoom: 18, duration: 400 });
  if (brokenFiles.length) showBanner(fileProblem(brokenFiles[0]), 20000);
  else if (!extent) showBanner(`Não foi possível ler a extensão dos dados. ${CORS_MSG}`);
}

// ---------- Lista de camadas ----------
const list = $('layer-list');
const dlLayer = $('dl-layer');

function addEntry(cfg) {
  const en = createEntry(cfg);
  entries.push(en);
  // a ordem do painel é a ordem do mapa: a primeira camada fica por cima
  en.layer.setZIndex(1000 - en.i);
  map.addLayer(en.layer);
  const { layer } = en;
  if (cfg.group && cfg.group !== addEntry.lastGroup) {
    addEntry.lastGroup = cfg.group;
    const h = document.createElement('h3');
    h.className = 'layer-group';
    h.textContent = cfg.group;
    list.appendChild(h);
  }
  const legend = en.local ? '' : legendUrl(en);
  const st = en.local ? fileStyleOptions(en) : null;
  const swatch = en.local && !st.by ? swatchSvg(cfg.geom || 'polygon', st) : '';
  const item = document.createElement('div');
  item.className = 'layer-item';
  item.innerHTML = `
    <label class="check"><input type="checkbox" role="switch" ${layer.getVisible() ? 'checked' : ''}>${swatch}<span class="layer-title">${esc(cfg.title)}</span></label>
    <p class="meta" hidden></p>
    <div class="opacity"><span>Opacidade</span><input type="range" min="0" max="1" step="0.05" value="1" aria-label="Opacidade de ${esc(cfg.title)}"></div>
    <div class="layer-actions">
      <button type="button" class="small" data-act="zoom">Enquadrar</button>
      <button type="button" class="small" data-act="table">Tabela de atributos</button>
    </div>
    <label class="field time" hidden>Data da imagem<select aria-label="Data de ${esc(cfg.title)}"></select></label>
    ${en.local ? fileLegendHtml(en) : `<img class="legend" alt="Legenda de ${esc(cfg.title)}" src="${legend}">`}`;
  en.itemEl = item;
  en.legendEl = item.querySelector('img.legend');
  en.metaEl = item.querySelector('.meta');
  item.querySelector('input[type=checkbox]').addEventListener('change', (e) => layer.setVisible(e.target.checked));
  item.querySelector('input[type=range]').addEventListener('input', (e) => layer.setOpacity(Number(e.target.value)));
  const img = item.querySelector('img.legend');
  if (img) img.addEventListener('error', (e) => (e.target.style.display = 'none'));
  item.querySelector('[data-act=zoom]').addEventListener('click', () => zoomToEntries([en]));
  item.querySelector('[data-act=table]').addEventListener('click', () => openTable(en));
  list.appendChild(item);
  loadMeta(en);

  const opt = document.createElement('option');
  opt.value = en.i;
  opt.textContent = cfg.title;
  let target = dlLayer;
  if (cfg.group) {
    target = [...dlLayer.querySelectorAll('optgroup')].find((g) => g.label === cfg.group);
    if (!target) { target = document.createElement('optgroup'); target.label = cfg.group; dlLayer.appendChild(target); }
  }
  target.appendChild(opt);
  en.optEl = opt;
  if (en.raster) markRaster(en);
  return en;
}

// Lê do GeoServer todas as camadas publicadas num espaço de trabalho
async function discoverWorkspace({ server, workspace }) {
  const base = serverUrl(server);
  const resp = await fetch(`${base}/${workspace}/wms?service=WMS&version=1.3.0&request=GetCapabilities`);
  if (!resp.ok) throw new Error(`Erro ${resp.status}`);
  const caps = new ol.format.WMSCapabilities().read(await resp.text());
  const found = [];
  (function walk(node) {
    if (!node) return;
    const children = node.Layer || [];
    // Camadas simples (grupos de camadas ficam de fora, pois não têm tabela nem download)
    if (node.Name && !children.length) {
      const name = node.Name.includes(':') ? node.Name : `${workspace}:${node.Name}`;
      found.push({ server, name, title: node.Title || node.Name, info: node });
    }
    children.forEach(walk);
  })(caps.Capability && caps.Capability.Layer);
  return found.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
}

const sameLayer = (a, b) => !!a.server && !!b.server && serverUrl(a.server) === serverUrl(b.server) && a.name.toLowerCase() === b.name.toLowerCase();

async function init() {
  // 1. Lê os espaços de trabalho no GeoServer
  const discovered = [];
  for (const ws of CONFIG.workspaces || []) {
    try {
      const found = await discoverWorkspace(ws);
      discovered.push({ ws, found });
      if (!found.length) showBanner(`O espaço de trabalho “${ws.workspace}” não tem camadas publicadas.`);
    } catch (err) {
      showBanner(await diagnoseServer(serverUrl(ws.server), `Não foi possível ler o espaço de trabalho “${ws.workspace}”.`), 20000);
    }
  }

  // 2. Camadas fixas: confere se o nome existe e corrige maiúsculas/minúsculas
  const missing = [];
  CONFIG.layers.forEach((cfg) => {
    const d = cfg.server && discovered.find((x) =>
      serverUrl(x.ws.server) === serverUrl(cfg.server) &&
      cfg.name.toLowerCase().startsWith(`${x.ws.workspace.toLowerCase()}:`)
    );
    if (d) {
      const match = d.found.find((c) => c.name.toLowerCase() === cfg.name.toLowerCase());
      if (!match) { missing.push({ cfg, d }); return; }
      cfg = { ...cfg, name: match.name, info: match.info };
    }
    addEntry(cfg);
  });

  // 3. Demais camadas dos espaços de trabalho
  for (const { ws, found } of discovered) {
    const fresh = found.filter((c) =>
      !entries.some((en) => sameLayer(en.cfg, c)) &&
      !(CONFIG.hide || []).some((h) => h.toLowerCase() === c.name.toLowerCase())
    );
    if (ws.showFirst && fresh.length && !entries.some((en) => en.layer.getVisible())) fresh[0].visible = true;
    fresh.forEach(addEntry);
  }

  if (missing.length) {
    const { cfg, d } = missing[0];
    const names = d.found.map((c) => c.name);
    showBanner(
      `A camada “${cfg.name}” não está publicada em “${d.ws.workspace}”, por isso ficou fora do mapa. ` +
      (names.length ? `Camadas encontradas: ${names.slice(0, 8).join(', ')}${names.length > 8 ? '…' : ''}. ` : '') +
      'Corrija o nome no início do app.js.',
      30000
    );
  }

  if (!entries.length) list.innerHTML = '<p class="hint">Nenhuma camada encontrada. Confira a configuração no início do app.js.</p>';
  onLayerChoice();
  if (!startView) zoomToEntries(entries.filter((en) => en.layer.getVisible()));
}

// ---------- Diagnóstico de falhas ----------
// Descobre se o GeoServer está fora do ar ou se só o acesso desta página foi bloqueado
async function diagnoseServer(base, prefix) {
  if (location.protocol === 'file:') {
    return `${prefix} A página foi aberta direto do disco (endereço começando com “Arquivo” ou file://). Abra por um servidor web (veja o README).`;
  }
  if (location.protocol === 'https:' && base.startsWith('http:')) {
    return `${prefix} A página está em https e o GeoServer em http (${base}); o navegador bloqueia essa mistura. Abra a página por http ou coloque o GeoServer em https.`;
  }
  try {
    await fetch(`${base}/web/`, { mode: 'no-cors', cache: 'no-store' }); // responde se o servidor estiver no ar
    return `${prefix} O GeoServer em ${base} está no ar, mas não permite que outros sites leiam os dados (CORS). O mapa funciona; tabela e contagem de feições ficam indisponíveis.`;
  } catch {
    return `${prefix} O GeoServer não respondeu em ${base}. Confira sua conexão com a internet ou se o serviço está fora do ar (abra ${base}/web no navegador).`;
  }
}

async function diagnoseLayer(en) {
  const { cfg, ep } = en;
  const p = new URLSearchParams({
    service: 'WMS', version: '1.1.1', request: 'GetMap', layers: en.req, styles: '',
    srs: 'EPSG:3857', bbox: map.getView().calculateExtent([256, 256]).join(','),
    width: 256, height: 256, format: 'image/png', transparent: 'true',
  });
  let resp;
  try {
    resp = await fetch(`${ep.wms}?${p}`, { cache: 'no-store' });
  } catch {
    // Sem resposta legível: ou o servidor está fora, ou o CORS bloqueou a leitura
    const base = await diagnoseServer(ep.base, `Não foi possível carregar “${cfg.title}”.`);
    return base.includes('CORS')
      ? `Não foi possível carregar “${cfg.title}”. O GeoServer está no ar, então o mais provável é que o nome “${cfg.name}” não exista ou a camada esteja desabilitada. Confira o nome exato em Layer Preview, inclusive maiúsculas e minúsculas.`
      : base;
  }
  if (resp.ok && (resp.headers.get('content-type') || '').startsWith('image/')) return null; // falha passageira
  const msg = serviceError(await resp.text());
  const notFound = /find|exist|unknown|not found|no such/i.test(msg);
  return `O GeoServer recusou “${cfg.title}”: ${msg || `erro ${resp.status}`}.` +
    (notFound ? ` Confira o nome “${cfg.name}” no início do app.js, inclusive maiúsculas e minúsculas.` : '');
}

$('zoom-btn').addEventListener('click', () => zoomToEntries(entries.filter((en) => en.layer.getVisible())));

// ---------- Mapa de fundo ----------
document.querySelectorAll('input[name=base]').forEach((r) =>
  r.addEventListener('change', () => {
    if (!r.checked) return;
    Object.entries(baseLayers).forEach(([key, layer]) => layer.setVisible(key === r.value));
  })
);

// ---------- Coordenadas do cursor ----------
const coords = $('coords');
map.on('pointermove', (e) => {
  const [lon, lat] = ol.proj.toLonLat(e.coordinate);
  coords.textContent = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
});

// ---------- Consulta de atributos (GetFeatureInfo) ----------
const popupEl = $('popup');
const popupContent = $('popup-content');
const overlay = new ol.Overlay({ element: popupEl, autoPan: { animation: { duration: 250 } }, offset: [0, -10], positioning: 'bottom-center' });
map.addOverlay(overlay);
function closePopup() { overlay.setPosition(undefined); popupEl.hidden = true; }
$('popup-close').addEventListener('click', closePopup);

const fmtValue = (v) => (v === null || v === undefined ? '' : typeof v === 'number' ? v.toLocaleString('pt-BR') : v);

map.on('singleclick', async (evt) => {
  if (draw) return; // medindo
  const visible = entries.filter((en) => en.layer.getVisible());
  if (!visible.length) return;
  const res = map.getView().getResolution();
  let html = '';
  let errors = 0;
  const rowsHtml = (props) => Object.entries(props)
    .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(fmtValue(v))}</td></tr>`).join('');
  for (const en of visible.filter((x) => x.local)) {
    let n = 0;
    map.forEachFeatureAtPixel(evt.pixel, (f) => {
      if (n++ < 5) html += `<h3>${esc(en.cfg.title)}</h3><table>${rowsHtml(propsOf(f))}</table>`;
    }, { layerFilter: (l) => l === en.layer, hitTolerance: 3 });
  }
  const remote = visible.filter((x) => !x.local);
  for (const en of remote) {
    try {
      const url = en.source.getFeatureInfoUrl(evt.coordinate, res, 'EPSG:3857', { INFO_FORMAT: 'application/json', FEATURE_COUNT: 5 });
      const data = await (await fetch(url)).json();
      for (const f of data.features || []) {
        const rows = Object.entries(f.properties || {})
          .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(fmtValue(v))}</td></tr>`)
          .join('');
        html += `<h3>${esc(en.cfg.title)}</h3><table>${rows}</table>`;
      }
    } catch {
      errors++;
    }
  }
  if (!html) html = `<p class="hint">${remote.length && errors === remote.length ? esc(CORS_MSG) : 'Nenhuma feição neste ponto.'}</p>`;
  popupContent.innerHTML = html;
  popupEl.hidden = false;
  overlay.setPosition(evt.coordinate);
});

// ---------- Filtro e recorte (WFS) ----------
function viewExtent4326() {
  return ol.proj.transformExtent(map.getView().calculateExtent(map.getSize()), 'EPSG:3857', 'EPSG:4326');
}

// Nome do campo de geometria (lido do GeoServer; em PostGIS costuma ser "geom", em shapefile "the_geom")
async function geomName(en) {
  if (en.geom) return en.geom;
  try {
    const p = new URLSearchParams({ service: 'WFS', version: '1.0.0', request: 'DescribeFeatureType', typeName: en.req, outputFormat: 'application/json' });
    const d = await (await fetch(`${en.ep.wfs}?${p}`)).json();
    const prop = ((d.featureTypes && d.featureTypes[0] && d.featureTypes[0].properties) || []).find((pp) => /^gml:/.test(pp.type));
    en.geom = prop ? prop.name : 'geom';
  } catch {
    en.geom = 'geom';
  }
  return en.geom;
}

// Parâmetros WFS que aplicam o filtro de atributos e/ou o recorte pela área visível
async function filterParams(en, onlyView) {
  const cql = en.filter.trim();
  if (!onlyView) return cql ? { CQL_FILTER: cql } : {};
  const e = viewExtent4326().map((n) => n.toFixed(6)).join(',');
  if (!cql) return { bbox: `${e},EPSG:4326` };
  // O GeoServer não aceita bbox e CQL_FILTER juntos, então o recorte vai dentro do CQL
  return { CQL_FILTER: `(${cql}) AND BBOX(${await geomName(en)},${e},'EPSG:4326')` };
}

const dlFilter = $('dl-filter');
const fField = $('f-field');
const fOp = $('f-op');
const fValue = $('f-value');
const fValues = $('f-values');
const filterStatus = $('filter-status');
const FILTER_HINT = 'O filtro vale para o mapa, a tabela e o download.';
const NUMERIC = /^(xsd:)?(int|integer|long|short|byte|double|float|decimal|number)$/i;
const currentEntry = () => entries[Number(dlLayer.value)];

function setStatus(msg, isError = false) {
  filterStatus.textContent = msg;
  filterStatus.classList.toggle('error', isError);
}

// Campos da camada (DescribeFeatureType)
async function getFields(en) {
  if (en.fields) return en.fields;
  if (en.local) {
    await en.ready;
    const feats = en.source.getFeatures();
    const names = [...new Set(feats.flatMap((f) => Object.keys(propsOf(f))))];
    en.fields = names.map((name) => {
      const vals = feats.map((f) => f.get(name)).filter((x) => x !== null && x !== undefined && x !== '');
      return { name, numeric: vals.length > 0 && vals.every((x) => typeof x === 'number') };
    });
    if (!en.fields.length) throw new Error('sem campos');
    return en.fields;
  }
  const p = new URLSearchParams({ service: 'WFS', version: '1.0.0', request: 'DescribeFeatureType', typeName: en.req, outputFormat: 'application/json' });
  const resp = await fetch(`${en.ep.wfs}?${p}`);
  const d = await resp.json();
  const props = (d.featureTypes && d.featureTypes[0] && d.featureTypes[0].properties) || [];
  const geom = props.find((pp) => /^gml:/.test(pp.type));
  if (geom) en.geom = geom.name;
  en.fields = props
    .filter((pp) => !/^gml:/.test(pp.type))
    .map((pp) => ({ name: pp.name, numeric: NUMERIC.test(pp.localType || pp.type || '') }));
  if (!en.fields.length) throw new Error('sem campos');
  return en.fields;
}

const OPS = {
  text: [['contains', 'contém'], ['=', 'é igual a'], ['starts', 'começa com'], ['<>', 'é diferente de']],
  number: [['=', '='], ['>', 'maior que'], ['>=', 'maior ou igual a'], ['<', 'menor que'], ['<=', 'menor ou igual a'], ['<>', 'diferente de']],
};
function currentField() {
  const en = currentEntry();
  return en && en.fields ? en.fields.find((f) => f.name === fField.value) : null;
}
function updateOps() {
  const f = currentField();
  const list = f && f.numeric ? OPS.number : OPS.text;
  fOp.innerHTML = list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  fValue.inputMode = f && f.numeric ? 'decimal' : 'text';
}

// Sugestões de valores do campo escolhido
async function loadValues(en, field) {
  fValues.innerHTML = '';
  if (!field) return;
  try {
    const d = en.local
      ? { features: en.source.getFeatures().map((f) => ({ properties: f.getProperties() })) }
      : await (await fetch(`${en.ep.wfs}?${new URLSearchParams({ service: 'WFS', version: '1.0.0', request: 'GetFeature', typeName: en.req, outputFormat: 'application/json', propertyName: field, maxFeatures: 2000 })}`)).json();
    const vals = [...new Set((d.features || []).map((f) => f.properties && f.properties[field]).filter((v) => v !== null && v !== undefined && v !== ''))]
      .map(String).sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true })).slice(0, 300);
    if (currentEntry() === en && fField.value === field) fValues.innerHTML = vals.map((v) => `<option value="${esc(v)}"></option>`).join('');
  } catch { /* sem sugestões */ }
}

async function onLayerChoice() {
  const en = currentEntry();
  if (!en) return;
  dlFilter.value = en.filter;
  fValue.value = '';
  fValues.innerHTML = '';
  setStatus(FILTER_HINT);
  $('filter-advanced').hidden = !!en.local; // a expressão CQL escrita à mão só funciona em camadas de servidor
  fField.disabled = true;
  fField.innerHTML = '<option value="">Carregando campos…</option>';
  try {
    const fields = await getFields(en);
    if (currentEntry() !== en) return;
    fField.innerHTML = '<option value="">Escolha um campo</option>' +
      fields.map((f) => `<option value="${esc(f.name)}">${esc(f.name)}</option>`).join('');
    fField.disabled = false;
    $('filter-builder').hidden = false;
  } catch {
    if (currentEntry() !== en) return;
    $('filter-builder').hidden = true;
    $('filter-advanced').open = true;
    setStatus('Este servidor não informa os campos da camada para outros sites. Escreva a expressão abaixo; os nomes dos campos aparecem ao clicar numa feição no mapa.');
  }
  updateOps();
}

dlLayer.addEventListener('change', onLayerChoice);
fField.addEventListener('change', () => { updateOps(); fValue.value = ''; loadValues(currentEntry(), fField.value); });
dlFilter.addEventListener('input', () => { if (currentEntry()) currentEntry().filter = dlFilter.value; });
fValue.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('filter-apply').click(); });
dlFilter.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('filter-apply').click(); });

// Monta a expressão CQL a partir de campo + condição + valor
function buildCql() {
  const f = currentField();
  const v = fValue.value.trim();
  if (!f || !v) return null;
  const col = /^[A-Za-z_][A-Za-z0-9_]*$/.test(f.name) ? f.name : `"${f.name.replace(/"/g, '""')}"`;
  const q = (x) => `'${x.replace(/'/g, "''")}'`;
  const op = fOp.value;
  if (f.numeric) {
    const n = Number(v.replace(/\./g, '').replace(',', '.'));
    const m = Number(v);
    const num = Number.isFinite(m) ? m : n; // aceita 1000.5 e 1.000,5
    if (!Number.isFinite(num)) throw new Error(`“${f.name}” é numérico: digite só números.`);
    return `${col} ${op} ${num}`;
  }
  if (op === 'contains') return `${col} ILIKE ${q(`%${v}%`)}`;
  if (op === 'starts') return `${col} ILIKE ${q(`${v}%`)}`;
  return `${col} ${op} ${q(v)}`;
}

// Mesmo filtro, aplicado direto nas feições das camadas de arquivo
function buildPredicate(cql) {
  const f = currentField();
  const op = fOp.value;
  if (f.numeric) {
    const num = Number(cql.split(' ').pop());
    const cmp = { '=': (x) => x === num, '<>': (x) => x !== num, '>': (x) => x > num, '>=': (x) => x >= num, '<': (x) => x < num, '<=': (x) => x <= num }[op];
    return (p) => p[f.name] !== null && p[f.name] !== undefined && Number.isFinite(Number(p[f.name])) && cmp(Number(p[f.name]));
  }
  const norm = (x) => String(x ?? '').toLocaleLowerCase();
  const needle = norm(fValue.value.trim());
  const test = { contains: (x) => x.includes(needle), starts: (x) => x.startsWith(needle), '=': (x) => x === needle, '<>': (x) => x !== needle }[op];
  return (p) => test(norm(p[f.name]));
}

function setMapFilter(en, cql) {
  const params = en.source.getParams();
  if (cql) params.CQL_FILTER = cql;
  else delete params.CQL_FILTER;
  en.source.updateParams({});
}

// Teste do filtro que funciona mesmo sem CORS: pede uma imagem pequena ao WMS
function testFilterImage(en, cql) {
  return testGetMap(en, en.sld ? { CQL_FILTER: cql, SLD_BODY: en.sld } : { CQL_FILTER: cql });
}
function testGetMap(en, extra) {
  const p = new URLSearchParams({
    service: 'WMS', version: '1.1.1', request: 'GetMap', layers: en.req, styles: '',
    srs: 'EPSG:4326', bbox: '-180,-90,180,90', width: 8, height: 8,
    format: 'image/png', transparent: 'true', ...extra,
  });
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = `${en.ep.wms}?${p}`;
  });
}

$('filter-apply').addEventListener('click', async () => {
  const en = currentEntry();
  if (!en) return;
  let built;
  try { built = buildCql(); } catch (err) { setStatus(err.message, true); return; }
  if (built) { en.filter = built; dlFilter.value = built; }
  if (en.local) {
    if (!built) {
      setStatus(fField.value ? 'Digite um valor para filtrar.' : 'Escolha um campo e digite um valor.', true);
      return;
    }
    en.pred = buildPredicate(built);
    en.layer.changed();
    en.layer.setVisible(true);
    syncCheckboxes();
    const n = localFeatures(en).length;
    if (n === 0) setStatus(`Nenhuma feição atende a: ${built}`, true);
    else setStatus(`Filtro aplicado: ${countLabel(n)}.`);
    if (tableEntry === en) openTable(en);
    return;
  }
  const cql = en.filter.trim();
  if (!cql) {
    setStatus(fField.value ? 'Digite um valor para filtrar.' : 'Escolha um campo e digite um valor.', true);
    return;
  }
  setStatus('Conferindo o filtro…');
  let n = null;
  try {
    n = await featureCount(en, cql);
  } catch (err) {
    if (!(err instanceof TypeError)) { setStatus(`O servidor recusou o filtro: ${err.message}`, true); return; }
    if (!(await testFilterImage(en, cql))) {
      setStatus('O servidor recusou o filtro. Confira o nome do campo (maiúsculas e minúsculas) e use aspas simples em textos.', true);
      return;
    }
  }
  setMapFilter(en, cql);
  en.layer.setVisible(true);
  syncCheckboxes();
  if (n === 0) setStatus(`Nenhuma feição atende a: ${cql}`, true);
  else setStatus(n == null ? `Filtro aplicado: ${cql}` : `Filtro aplicado: ${countLabel(n)}.`);
  if (tableEntry === en) openTable(en);
});

$('filter-clear').addEventListener('click', () => {
  const en = currentEntry();
  if (!en) return;
  en.filter = '';
  dlFilter.value = '';
  fValue.value = '';
  fField.value = '';
  updateOps();
  en.pred = null;
  if (en.local) en.layer.changed();
  else setMapFilter(en, '');
  setStatus('Filtro removido. ' + FILTER_HINT);
  if (tableEntry === en) openTable(en);
});

function syncCheckboxes() {
  list.querySelectorAll('.layer-item input[type=checkbox]').forEach((cb, i) => (cb.checked = entries[i].layer.getVisible()));
}

// ---------- Tabela de atributos ----------
const tablePanel = $('table-panel');
const tableBody = $('table-body');
const mainEl = $('main');
const geojson = new ol.format.GeoJSON();
let tableEntry = null;
let tableRows = [];

async function openTable(en) {
  if (en.raster) { showBanner('Esta camada é uma imagem: não tem tabela de atributos.'); return; }
  tableEntry = en;
  tablePanel.hidden = false;
  mainEl.classList.add('table-open');
  setPanel(false);
  $('table-title').textContent = en.cfg.title;
  $('table-count').textContent = '';
  if (en.local) {
    try { await en.ready; } catch { tableBody.innerHTML = `<p class="hint pad">${esc('Não foi possível ler o arquivo desta camada.')}</p>`; return; }
    let feats = localFeatures(en);
    if ($('table-view').checked) {
      const ext = map.getView().calculateExtent(map.getSize());
      feats = feats.filter((f) => f.getGeometry() && f.getGeometry().intersectsExtent(ext));
    }
    tableRows = feats.slice(0, CONFIG.maxTableRows).map((f) => ({ f, props: propsOf(f) }));
    renderTable();
    return;
  }
  tableBody.innerHTML = '<p class="hint pad">Carregando…</p>';
  try {
    const p = new URLSearchParams({
      service: 'WFS', version: '1.0.0', request: 'GetFeature', typeName: en.req,
      outputFormat: 'application/json', maxFeatures: CONFIG.maxTableRows, srsName: 'EPSG:4326',
    });
    Object.entries(await filterParams(en, $('table-view').checked)).forEach(([k, v]) => p.set(k, v));
    const text = await (await fetch(`${en.ep.wfs}?${p}`)).text();
    if (text.trim().startsWith('<')) throw new Error(serviceError(text) || 'O WFS não respondeu em GeoJSON.');
    const feats = geojson.readFeatures(JSON.parse(text), { dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857' });
    tableRows = feats.map((f) => {
      const props = f.getProperties();
      delete props[f.getGeometryName()];
      return { f, props };
    });
    renderTable();
  } catch (err) {
    tableRows = [];
    tableBody.innerHTML = `<p class="hint pad">${esc(err instanceof TypeError ? CORS_MSG : err.message)}</p>`;
  }
}

function renderTable() {
  const q = $('table-search').value.trim().toLowerCase();
  const keys = tableRows.length ? Object.keys(tableRows[0].props) : [];
  const shown = tableRows
    .map((r, i) => ({ ...r, i }))
    .filter((r) => !q || Object.values(r.props).some((v) => String(v ?? '').toLowerCase().includes(q)));
  const more = tableRows.length >= CONFIG.maxTableRows ? ` (limite de ${CONFIG.maxTableRows})` : '';
  $('table-count').textContent = `${shown.length} de ${countLabel(tableRows.length)}${more}`;
  if (!shown.length) {
    tableBody.innerHTML = '<p class="hint pad">Nenhuma feição encontrada.</p>';
    return;
  }
  tableBody.innerHTML = `<table><thead><tr>${keys.map((k) => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${shown
    .map((r) => `<tr data-i="${r.i}" tabindex="0">${keys.map((k) => `<td title="${esc(fmtValue(r.props[k]))}">${esc(fmtValue(r.props[k]))}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

function selectRow(tr) {
  const row = tableRows[Number(tr.dataset.i)];
  if (!row) return;
  tableBody.querySelectorAll('tr.selected').forEach((t) => t.classList.remove('selected'));
  tr.classList.add('selected');
  highlightSource.clear();
  const geom = row.f.getGeometry();
  if (!geom) return;
  highlightSource.addFeature(new ol.Feature(geom.clone()));
  map.getView().fit(geom.getExtent(), {
    padding: fitPadding(tablePanel.offsetHeight),
    maxZoom: 15,
    duration: 400,
  });
}

tableBody.addEventListener('click', (e) => {
  const tr = e.target.closest('tbody tr');
  if (tr) selectRow(tr);
});
tableBody.addEventListener('keydown', (e) => {
  const tr = e.target.closest('tbody tr');
  if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectRow(tr); }
});
$('table-search').addEventListener('input', renderTable);
$('table-view').addEventListener('change', () => tableEntry && openTable(tableEntry));
$('table-refresh').addEventListener('click', () => tableEntry && openTable(tableEntry));
function closeTable() {
  tablePanel.hidden = true;
  mainEl.classList.remove('table-open');
  highlightSource.clear();
  tableEntry = null;
}
$('table-close').addEventListener('click', closeTable);

// ---------- Medição ----------
let draw = null;
let liveTip = null;
let tips = [];
const fmtNum = (n, d) => n.toLocaleString('pt-BR', { maximumFractionDigits: d });
function fmtLength(g) {
  const l = ol.sphere.getLength(g);
  return l >= 1000 ? `${fmtNum(l / 1000, 2)} km` : `${fmtNum(l, 0)} m`;
}
function fmtArea(g) {
  const a = ol.sphere.getArea(g);
  if (a >= 1e6) return `${fmtNum(a / 1e6, 2)} km²`;
  if (a >= 1e4) return `${fmtNum(a / 1e4, 2)} ha`;
  return `${fmtNum(a, 0)} m²`;
}
function newTip() {
  const el = document.createElement('div');
  el.className = 'measure-tip';
  const ov = new ol.Overlay({ element: el, offset: [0, -12], positioning: 'bottom-center', stopEvent: false });
  map.addOverlay(ov);
  tips.push(ov);
  return ov;
}
const measureBtns = { LineString: $('measure-line'), Polygon: $('measure-area') };

function stopMeasure() {
  if (draw) {
    draw.abortDrawing();
    map.removeInteraction(draw);
    draw = null;
  }
  if (liveTip) {
    map.removeOverlay(liveTip);
    tips = tips.filter((t) => t !== liveTip);
    liveTip = null;
  }
  Object.values(measureBtns).forEach((b) => b.setAttribute('aria-pressed', 'false'));
  $('measure-hint').hidden = true;
}

function startMeasure(type) {
  const wasActive = measureBtns[type].getAttribute('aria-pressed') === 'true';
  stopMeasure();
  if (wasActive) return;
  closePopup();
  setPanel(false);
  measureBtns[type].setAttribute('aria-pressed', 'true');
  $('measure-hint').hidden = false;
  draw = new ol.interaction.Draw({ source: measureSource, type });
  map.addInteraction(draw);
  let key;
  draw.on('drawstart', (e) => {
    liveTip = newTip();
    const geom = e.feature.getGeometry();
    key = geom.on('change', () => {
      const isArea = type === 'Polygon';
      liveTip.getElement().textContent = isArea ? fmtArea(geom) : fmtLength(geom);
      liveTip.setPosition(isArea ? ol.extent.getCenter(geom.getExtent()) : geom.getLastCoordinate());
    });
  });
  draw.on('drawend', () => {
    ol.Observable.unByKey(key);
    liveTip.getElement().classList.add('done');
    liveTip = null;
  });
}
measureBtns.LineString.addEventListener('click', () => startMeasure('LineString'));
measureBtns.Polygon.addEventListener('click', () => startMeasure('Polygon'));
$('measure-clear').addEventListener('click', () => {
  stopMeasure();
  measureSource.clear();
  tips.forEach((t) => map.removeOverlay(t));
  tips = [];
});

// ---------- Download (WFS GetFeature) ----------
const EXT = { 'SHAPE-ZIP': 'zip', 'application/json': 'geojson', KML: 'kml', csv: 'csv' };

function openUrl(url) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function downloadStatic(url) {
  const a = document.createElement('a');
  a.href = url;
  a.download = url.split('/').pop();
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// Download das camadas de arquivo: usa o arquivo pronto ou gera na hora (com o filtro)
async function downloadLocal(en, format) {
  const ready = en.cfg.downloads && en.cfg.downloads[format];
  const filtered = !!en.pred;
  const fromDisk = location.protocol === 'file:' && format !== 'SHAPE-ZIP';
  if (ready && !filtered && !fromDisk) { downloadStatic(ready); return; }
  if (format === 'SHAPE-ZIP') {
    if (!ready) throw new Error('Esta camada não tem um shapefile pronto para download (veja downloads no app.js).');
    downloadStatic(ready);
    showBanner('O shapefile baixado é o arquivo completo, sem o filtro. Para baixar só as feições filtradas, use GeoJSON, KML ou CSV.', 12000);
    return;
  }
  await en.ready;
  const feats = localFeatures(en);
  const base = en.cfg.name + (filtered ? '_filtro' : '');
  if (format === 'application/json') {
    const text = new ol.format.GeoJSON().writeFeatures(feats, { featureProjection: 'EPSG:3857', decimals: 7 });
    saveBlob(new Blob([text], { type: 'application/geo+json' }), `${base}.geojson`);
  } else if (format === 'KML') {
    const text = new ol.format.KML().writeFeatures(feats, { featureProjection: 'EPSG:3857', decimals: 7 });
    saveBlob(new Blob([text], { type: 'application/vnd.google-earth.kml+xml' }), `${base}.kml`);
  } else if (format === 'csv') {
    const sep = ';'; // ponto e vírgula: o Excel em português separa as colunas assim
    const keys = [...new Set(feats.flatMap((f) => Object.keys(propsOf(f))))];
    const cell = (x) => {
      const t = x === null || x === undefined ? '' : String(x);
      return /[",;\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
    };
    const lines = [keys.map(cell).join(sep), ...feats.map((f) => { const pr = propsOf(f); return keys.map((k) => cell(pr[k])).join(sep); })];
    saveBlob(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `${base}.csv`);
  }
}

const dlBtn = $('dl-btn');
dlBtn.addEventListener('click', async () => {
  const en = currentEntry();
  if (!en) { showBanner('Nenhuma camada disponível para baixar.'); return; }
  const format = $('dl-format').value;
  if (en.local) {
    dlBtn.disabled = true;
    try { await downloadLocal(en, format); } catch (err) { showBanner(`Não foi possível baixar: ${err.message}`); }
    finally { dlBtn.disabled = false; }
    return;
  }
  const onlyView = false; // sempre a camada inteira (com o filtro, se houver)
  const p = new URLSearchParams({ service: 'WFS', version: '1.0.0', request: 'GetFeature', typeName: en.req, outputFormat: format });
  if (format === 'SHAPE-ZIP') p.set('format_options', 'CHARSET:UTF-8'); // preserva acentos no .dbf

  dlBtn.disabled = true;
  dlBtn.textContent = 'Preparando arquivo…';
  try {
    Object.entries(await filterParams(en, onlyView)).forEach(([k, v]) => p.set(k, v));
    const url = `${en.ep.wfs}?${p}`;
    let resp;
    try {
      resp = await fetch(url);
    } catch {
      openUrl(url); // sem CORS: o navegador baixa direto do GeoServer
      return;
    }
    const blob = await resp.blob();
    if (!resp.ok || (blob.type.includes('xml') && blob.size < 50000)) {
      const text = await blob.text();
      if (!resp.ok || /ExceptionReport|ServiceException/.test(text)) throw new Error(serviceError(text) || `erro ${resp.status}`);
    }
    const suffix = (en.filter.trim() ? '_filtro' : '') + (onlyView ? '_area' : '');
    saveBlob(blob, `${splitName(en.cfg.name).name}${suffix}.${EXT[format]}`);
  } catch (err) {
    showBanner(`Não foi possível baixar: ${err.message}`);
  } finally {
    dlBtn.disabled = false;
    dlBtn.textContent = 'Baixar dados';
  }
});

// ---------- Imagem do mapa (WMS GetMap) ----------
$('png-btn').addEventListener('click', () => {
  const btn = $('png-btn');
  btn.disabled = true;
  map.once('rendercomplete', () => {
    try {
      const size = map.getSize();
      const ratio = window.devicePixelRatio || 1;
      const out = document.createElement('canvas');
      out.width = Math.round(size[0] * ratio);
      out.height = Math.round(size[1] * ratio);
      const ctx = out.getContext('2d');
      ctx.fillStyle = '#0E151B';
      ctx.fillRect(0, 0, out.width, out.height);
      // junta as camadas desenhadas pelo OpenLayers, na ordem em que aparecem no mapa
      document.querySelectorAll('#map .ol-layer canvas, #map canvas.ol-layer').forEach((c) => {
        if (!c.width) return;
        const op = c.parentNode.style.opacity || c.style.opacity;
        ctx.globalAlpha = op === '' ? 1 : Number(op);
        const t = c.style.transform;
        const m = t && t.startsWith('matrix(')
          ? t.slice(7, -1).split(',').map(Number)
          : [parseFloat(c.style.width) / c.width, 0, 0, parseFloat(c.style.height) / c.height, 0, 0];
        ctx.setTransform(m[0] * ratio, m[1], m[2], m[3] * ratio, m[4] * ratio, m[5] * ratio);
        ctx.drawImage(c, 0, 0);
      });
      ctx.globalAlpha = 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      // créditos do mapa de fundo no canto da imagem
      const base = Object.values(baseLayers).find((l) => l.getVisible());
      const credit = base ? base.get('attr') : '';
      if (credit) {
        ctx.font = `${12 * ratio}px Manrope, Segoe UI, sans-serif`;
        const w = ctx.measureText(credit).width + 16 * ratio;
        ctx.fillStyle = 'rgba(14, 21, 27, 0.75)';
        ctx.fillRect(out.width - w, out.height - 24 * ratio, w, 24 * ratio);
        ctx.fillStyle = '#E8EFF3';
        ctx.fillText(credit, out.width - w + 8 * ratio, out.height - 8 * ratio);
      }
      out.toBlob((blob) => {
        if (blob) saveBlob(blob, 'mapa.png');
        else showBanner('Não foi possível gerar a imagem do mapa.');
      }, 'image/png');
    } catch (err) {
      showBanner('O navegador bloqueou a exportação da imagem. Tente trocar o mapa de fundo para “Nenhum” e exportar de novo.');
    } finally {
      btn.disabled = false;
    }
  });
  map.renderSync();
});

// ---------- Painel no celular e teclado ----------
const panel = $('panel');
// No celular, o botão alterna entre abrir o painel e voltar ao mapa
const panelToggle = $('panel-toggle');
function setPanel(open) {
  panel.classList.toggle('open', open);
  panelToggle.textContent = open ? 'Ver o mapa' : 'Camadas e download';
  panelToggle.setAttribute('aria-expanded', String(open));
}
panelToggle.setAttribute('aria-controls', 'panel');
panelToggle.setAttribute('aria-expanded', 'false');
panelToggle.addEventListener('click', () => setPanel(!panel.classList.contains('open')));

// Abas do painel (Camadas / Filtrar e baixar / Ferramentas)
const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
function selectTab(tab, focus = false) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    $(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length], true);
    if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length], true);
  });
});

// Recolher o painel no computador, para ver o mapa inteiro
function setCollapsed(c) {
  document.body.classList.toggle('panel-collapsed', c);
  $('panel-expand').hidden = !c;
  (c ? $('panel-expand') : $('panel-collapse')).focus();
}
$('panel-collapse').addEventListener('click', () => setCollapsed(true));
$('panel-expand').addEventListener('click', () => setCollapsed(false));
// Ao trocar entre celular e computador, desfaz o “recolhido” para o painel nunca ficar preso escondido
window.matchMedia('(max-width: 760px)').addEventListener('change', () => {
  if (document.body.classList.contains('panel-collapsed')) {
    document.body.classList.remove('panel-collapsed');
    $('panel-expand').hidden = true;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (draw) stopMeasure();
  else if (!popupEl.hidden) closePopup();
  else if (!tablePanel.hidden) closeTable();
});

// Nunca deixa a página inteira rolar (o mapa sumiria da tela)
window.addEventListener('scroll', () => { if (window.scrollY || window.scrollX) window.scrollTo(0, 0); });

// ---------- Início ----------
init();
