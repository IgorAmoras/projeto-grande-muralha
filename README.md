# GREAT WALL · 长城计划

**Personal Travel Knowledge Graph · Operação Grande Muralha**

Atlas cultural em fase de descoberta. A edição GEM-04 reúne **726 fichas em 212 localidades de 33 regiões**, 637 relações, 156 conjuntos, 713 referências WGS84 e 2.687 referências fotográficas. A pesquisa operacional permanece aberta.

[Relatório e dossiês do censo](research/README.md) · [Missão do Gemini](research/GEMINI.md) · [Retomar a pesquisa](research/RESUME.md) · [Cobertura por tema](research/COVERAGE.json)

## Abrir agora

Baixe o ZIP do repositório, extraia e abra [dist/portable.html](dist/portable.html) no navegador. O GitHub exibe o arquivo como código quando aberto no site. Para Obsidian, escolha **Abrir pasta como cofre**, selecione vault e abra **00 - Início → Portal**. Escreva em **10 - Notas pessoais**. As demais notas são reconstruídas.

A versão pública começa sem decisões, identificações pessoais, agenda ou orçamento privado. Para uma cópia personalizada, mantenha a pasta private no mesmo nível de data, sem versioná-la. A versão local abre em private/dist/portable.html e private/vault. Não compartilhe esses arquivos.

## Reconstruir

Python 3.11 ou superior. A instalação das dependências é feita uma vez. A reconstrução depois disso dispensa internet.

```bash
python -m pip install -r requirements.txt
python scripts/validate.py
python scripts/build.py
python scripts/validate.py --published
python -m http.server 8000 --directory dist
```

Acesse [localhost:8000](http://localhost:8000). O atlas também funciona por file://, com os dados, CSS, JavaScript e Leaflet 1.6.0 incorporados. O fundo do mapa consulta OpenStreetMap. As imagens externas dependem de rede. Se a rede falhar, o atlas usa uma estampa abstrata e sinaliza indisponibilidade. O mapa mantém os marcadores. Para incorporar fotografias, rode python scripts/cache_images.py com internet e depois refaça o build. Confira os créditos nas fichas. Não publique cópias privadas. Para Pages, publique apenas a pasta dist pública como raiz de um site estático.

## Votar e reconciliar

Escolha o participante no topo. Vote nos cartões ou use a ficha para comentar, justificar ou remover o voto. O Conselho compara participantes, pendências e divergências. Alterações ficam no localStorage do navegador. O armazenamento por arquivo pode variar entre navegadores. Use a mesma URL ou exporte antes de mover o HTML, trocar de navegador ou apagar o histórico.

Em **Conselho**, exporte as alterações para votes.json. Importe diretamente em outro navegador na mesma versão do catálogo ou reconcilie no terminal. Para o perfil privado use os comandos abaixo. Para um perfil público de demonstração, omita --private. Nunca versione votos pessoais.

```bash
python scripts/import_votes.py votes.json --private --dry-run
python scripts/import_votes.py votes.json --private
python scripts/build.py --private
```

Cada mudança carrega before e after. Uma remoção tem after nulo. Uma versão divergente interrompe o lote antes de qualquer alteração. A importação reaplicada à mesma base atualizada é idempotente. A lista de itinerário e os conjuntos locais são separados dos votos. Use **Itinerários → Exportar seleção** para obter um JSON de itinerário.

## Estrutura e contribuição

| Caminho | Conteúdo |
| --- | --- |
| data/ e schemas/ | Fonte autoritativa e contratos JSON |
| assets/ e web/ | Imagens locais, template, CSS, JavaScript e Leaflet |
| scripts/ | Validação, geração, cache e importadores |
| dist/ e vault/ | Projeções públicas geradas |
| private/ | Perfil e saídas locais opcionais, ignorados pelo Git |
| tests/ | Testes de catálogo, interface e navegador |

Leia [arquitetura](docs/ARCHITECTURE.md), [modelo](docs/DATA_MODEL.md), [guia de pesquisa](docs/RESEARCH_GUIDE.md), [contribuição e pacotes](docs/CONTRIBUTING.md), [prompt para outras IAs](docs/AI_INGESTION_PROMPT.md) e [próximas etapas](docs/ROADMAP.md). O atlas usa um globo ortográfico com rotação, zoom e até seis etiquetas simultâneas. A rede de conexões é paginada e preserva a distinção de relações editoriais. Consulte [Atlas 3D](docs/ATLAS_3D.md). A lista não estima deslocamentos ou esperas. O agrupamento não garante que os locais caibam em um dia.

## Verificar

```bash
python -m unittest discover -s tests
python scripts/validate_images.py
node tests/client.js
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

Node e Chromium são necessários apenas para os testes de interface correspondentes. O teste de navegador simula falha da rede externa e grava capturas temporárias em três resoluções. Para verificar o HTTP, forneça a URL local como argumento ao teste. Fotos e mapas devem ser revistos em uma conexão que permita os respectivos provedores.
