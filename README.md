# Sobre o projeto

Mapa interativo da área de estudo em Balneário Arroio do Silva/SC/Brasil, feito só com dados georreferenciados produzidos por mim em SIG.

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