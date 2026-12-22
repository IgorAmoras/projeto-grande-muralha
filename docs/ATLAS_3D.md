# Atlas 3D · 长城计划

Abra `dist/portable.html` e escolha **Exploração**. A projeção ortográfica do globo funciona sem internet. A rede ainda é necessária para as fotos externas e o fundo de ruas no **Mapa 2D**.

## Catálogo GEM-04

A visualização inclui 726 experiências em 33 regiões, 713 pontos WGS84 e 2.687 referências fotográficas. As estatísticas do globo respondem aos filtros. Nenhuma coordenada foi inventada para as 13 fichas sem localização e as 67 sem foto mantêm o aviso de pesquisa. O painel da ficha apresenta esforço editorial (físico, cognitivo e emocional), duração e exigência de reserva, sem modificar os votos humanos.

## Explorar

- Arraste ou use as setas no globo para girar. Aproxime com a roda do mouse, pinça ou os botões + e −. A tecla 0 recupera o enquadramento da China.
- Escolha uma região pelo território, por uma etiqueta ou pelo **Índice**. O painel reúne as fichas encontradas com os filtros atuais. A impressão de proximidade no grafo não representa uma distância de viagem.
- Abra **Conexões** para percorrer vizinhos de uma seleção. Cada página destaca até seis ligações. Aumente a profundidade em **Filtros** para explorar outras camadas. “Via” indica uma ligação indireta.
- Em **Sobrevoos**, escolha entre sete trilhas temáticas, incluindo Manchúria: gelo e memória e Antes dos impérios; siga uma pergunta por várias regiões. Avance, volte ou encerre quando quiser. O arco dourado é uma ligação temática. Só aparecem sequências com duas ou mais paradas localizadas nos filtros atuais.
- Use **Surpreenda-me** para abrir outra ficha do conjunto filtrado. Essa ação não atribui votos nem altera o cenário.
- O índice procura regiões, cidades, temas e fichas, inclusive aquelas que ainda não têm coordenadas. A opção de movimento reduzido do sistema desativa o voo da câmera.

## Precisão e procedência

O globo é uma visão geral. As etiquetas de regiões usam pontos internos de polígonos para identificar o território e orientar a câmera. Apenas fichas com coordenadas WGS84 recebem indicação individual na esfera. Uma referência pode ser o centro de um sítio ou o ponto de uma fotografia. Confira o texto da ficha e as fontes antes de usá-la para se deslocar.

Cartografia simplificada a partir de [Natural Earth, vetores culturais 1:10m](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/) v4.1.0, via `resources/data/world_map.gpkg` do QGIS. A textura distingue oceano, terra, contornos e as 33 regiões do catálogo. As cores e o sombreado são gráficos. A escala de origem não constitui um mapa de precisão.

O build inclui a máscara raster e as âncoras no próprio HTML. Para reconstruir esses dois recursos a partir da base cartográfica, instale GDAL com bindings Python, NumPy e ImageMagick e rode `python tools/globe_texture.py CAMINHO/world_map.gpkg`. O uso comum do atlas e o build normal dispensam essas ferramentas.
