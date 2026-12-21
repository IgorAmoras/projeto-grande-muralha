# Adicionar conteúdo

1. Escolha prefixo ainda livre e reserve o intervalo numa tarefa do projeto. Para uma região nova, crie juntos região, cidade-base e primeira experiência de capa. Confira os exemplos em DATA_MODEL.md.
2. Em data/experiences/CÓDIGO, crie uma ficha por ID. Mantenha a fonte original. Para vínculos, use data/relations e data/clusters. Alterações de taxonomia ou schema exigem revisão separada.
3. Para colaboração externa, envie o prompt de AI_INGESTION_PROMPT.md, as regras e o catálogo **público**. Receba um pacote JSON, sem código executável ou arquivos de perfil.
4. Confira as fontes e os direitos das imagens, simule a importação, revise a lista de caminhos e aplique. O importador aceita apenas inserções, valida o conjunto completo e recusa colisões antes de gravar.

## Exemplo mínimo de contribuição

Salve o bloco em pacote.json. É uma sugestão de agrupamento, sem compromisso de visita conjunta.

```json
{"clusters":[{"id":"group-transport","name":"Hong Kong pelo transporte público","kind":"thematic","members":["HK-004","HK-010"]}]}
```

```bash
python scripts/import_package.py pacote.json
python scripts/import_package.py pacote.json --apply
python scripts/validate.py
python scripts/build.py
python scripts/validate.py --published
```

Em caso de conflito, compare os nomes e as fontes. Se for duplicata, proponha uma edição da ficha existente. Para entidades distintas, reserve novo ID e atualize todas as referências no pacote. Refaça a simulação. Resolva conflitos de votos conferindo o par e a versão anterior com o participante. Não substitua o arquivo inteiro. Para atualizar as projeções privadas, reconstrua também com --private.
