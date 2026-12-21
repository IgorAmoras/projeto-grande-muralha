# GREAT WALL · 长城计划

## Fonte e projeções

O catálogo nasce em `data/`. Cada experiência ocupa um JSON e usa um ID imutável. Votos ficam em arquivo próprio e são identificados pelo par participante e experiência. Conjuntos e relações expressam hipóteses, sem prometer um roteiro viável.

Python 3.11+ lê e valida JSON Schema 2020-12 e as referências entre arquivos. A mesma coleção ordenada gera as notas do Obsidian e o atlas HTML. Os dois funcionam independentemente. Nenhum servidor de aplicação, token, serviço de IA ou instalação de npm é necessário.

## Publicação e privacidade

Um build público usa somente o catálogo versionado. Uma cópia local pode carregar configurações privadas fora do Git. O HTML contém uma cópia dos dados usados no build. Trate saídas privadas, anotações e exportações como pessoais.

O navegador guarda um rascunho por origem e exporta mudanças explícitas. A reconciliação verifica a base anterior de cada voto para detectar edições concorrentes. O build seguinte incorpora os votos aceitos. Notas autorais ficam separadas das páginas geradas.

## Visualização

O grafo deriva ligações estruturais de regiões, cidades, temas e conjuntos. As ligações editoriais são explícitas em data/relations. O mapa usa apenas pares WGS84 com procedência. A camada de ruas depende de rede. A seleção por dia soma apenas parcelas conhecidas, sem estimar deslocamentos.
