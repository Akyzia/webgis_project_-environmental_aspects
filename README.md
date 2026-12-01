# WebGIS – Projeto 1

*English version: see the `webgis-en` folder.*

Mapa interativo da área de estudo no Rio dos Porcos, feito só com os seus dados. Não depende de nenhum servidor de mapas: os arquivos ficam na pasta `dados/`, junto com a página.

## O que tem

- Camadas com liga/desliga, opacidade, legenda, nº de feições e descrição, organizadas em grupos
- Mapa de fundo: Esri World Imagery (satélite), Esri World Street Map ou nenhum
- Clique no mapa para ver os atributos da feição
- Tabela de atributos com busca, recorte pela área visível e zoom na feição clicada
- Filtro guiado por atributo (campo, condição e valor, com sugestões), aplicado ao mapa, à tabela e ao download
- Medição de distância e área
- Download em Shapefile (.zip), GeoJSON, KML ou CSV
- Imagem PNG do mapa como está na tela, e link que guarda a vista (zoom e posição) no endereço

## Camadas

**Área de estudo**, na ordem do painel e do mapa (as primeiras ficam por cima):

| Arquivo | Camada no painel | Geometria | Estilo |
|---|---|---|---|
| `POSSIVEIS_NASCENTES` | Possíveis nascentes | ponto | círculo ciano |
| `RIO_PRINCIPAL` | Rio principal – Rio dos Porcos | linha | azul, 4 px |
| `HIDROGRAFIAS_SIGSC_ANA` | Hidrografia (SIGSC/ANA) | linha | azul-claro |
| `APP` | Área de Preservação Permanente (APP) | polígono | verde translúcido |
| `ROI` | Área de estudo (ROI) | polígono | contorno amarelo tracejado |
| `BUFFER50M` | Faixa de 50 m ao redor da área | polígono | contorno claro pontilhado |
| `USO_E_COB_SOLO` | Uso e cobertura do solo | polígono | cor por classe (campo `CLASSE`) |

Na camada `APP`, os campos vazios que vieram da mesclagem no QGIS (os campos dos rios e os campos `layer` e `path`) foram removidos, e foi acrescentado o campo `AREA_HA`.

## Layout

- Painel flutuante sobre o mapa, com três abas: **Camadas**, **Filtrar e baixar** e **Ferramentas** (mapa de fundo, medição e imagem PNG).
- O botão **‹** no topo do painel recolhe o painel; o botão **Camadas** traz de volta. No celular, o painel vira uma gaveta.
- O mapa abre no **Satélite (Esri)**. Para abrir em Ruas, troque `true`/`false` nas linhas `street` e `imagery` do `app.js` e mude o `checked` no `index.html`.
- As cores do tema ficam no início do `style.css` (variáveis `--panel`, `--card`, `--accent` etc.).

## Adicionar ou trocar camadas

**1. Prepare os arquivos no QGIS**

- **Versão para o mapa (GeoJSON):** botão direito na camada > *Exportar > Salvar feições como…*. Formato **GeoJSON**, SRC **EPSG:4326 – WGS 84** e, em *Opções de camada*, `COORDINATE_PRECISION = 7`. Se passar de uns 5 MB, simplifique antes (*Vetor > Geometria > Simplificar*).
- **Versão para download (Shapefile):** junte `.shp`, `.shx`, `.dbf`, `.prj` e `.cpg` num único `.zip`.

**2. Copie os arquivos para `dados/`**, com o nome idêntico ao do `app.js` (maiúsculas e minúsculas contam).

**3. Gere a versão `.js`** (necessária só para abrir com duplo clique): abra o `converter-dados.html`, escolha o `.geojson` e salve o `.js` baixado na pasta `dados/`.

**4. Acrescente a camada na lista `layers`, no início do `app.js`:**

```js
{
  type: 'file', visible: true,
  group: 'Área de estudo',                      // título do grupo no painel
  geom: 'polygon',                              // 'point', 'line' ou 'polygon' (desenho da legenda)
  name: 'MINHA_CAMADA',                         // vira o nome dos arquivos baixados
  title: 'Nome que aparece no painel',
  file: 'dados/MINHA_CAMADA.geojson',
  downloads: {
    'SHAPE-ZIP': 'dados/MINHA_CAMADA.zip',
    'application/json': 'dados/MINHA_CAMADA.geojson',
  },
  description: 'Fonte e ano dos dados.',
  style: { stroke: '#1C7ED6', width: 2, fill: '#1C7ED6', fillOpacity: 0.1 },
},
```

Opções de estilo: `stroke` (cor do contorno ou da linha), `width`, `fill` e `fillOpacity` (preenchimento), `dash: [8, 5]` (tracejado), `pointFill` e `radius` (pontos). Para colorir por categoria, como no uso do solo:

```js
style: {
  by: 'CLASSE', fillOpacity: 0.72,
  classes: { 'PASTAGEM': '#D9C35A', 'VEGETAÇÃO DENSA': '#1E8F4E' },
},
```

Sem filtro, o download entrega os arquivos prontos da pasta `dados/`. Com filtro, GeoJSON, KML e CSV são gerados na hora só com as feições filtradas; o shapefile é sempre o arquivo completo. O CSV sai separado por ponto e vírgula, padrão do Excel em português.

Atenção: tudo o que estiver em `dados/` fica público e pode ser baixado por qualquer pessoa com o link.

## Abrir a página

**No seu computador:** dê dois cliques no `index.html`. Aberto assim, o WebGIS lê as versões `.js` dos dados (por isso cada `.geojson` da pasta `dados/` tem um `.js` com o mesmo nome).

**Publicar na internet (grátis):** são só arquivos estáticos (a página e a pasta `dados/`):

- **Netlify Drop** (`app.netlify.com/drop`): arraste a pasta e receba um link.
- **GitHub Pages**: crie um repositório, envie os arquivos e a pasta `dados/` e ative *Settings > Pages*.
