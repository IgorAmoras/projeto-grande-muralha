# Retomar o Censo da China

Use a branch indicada em STATE.json. Leia AGENTS, README, CHANGELOG, docs, schemas, taxonomia, os sete arquivos de controle em research e os commits mais recentes. Compare o HEAD com o histórico. O campo last_commit registra o último commit confirmado **antes** de gravar o checkpoint. O próprio SHA é obtido da branch, nunca inserido recursivamente. A fonte autoritativa está em data, inclusive para descartes. Nunca publique perfis, recomendações pessoais ou votos.

1. Rode python scripts/validate.py e python scripts/census.py. Confira o lote final e procure por nomes, traduções, cidade e escopo. As áreas usam códigos internos. HN é Hunan, HA é Henan, SN é Shaanxi, SX é Shanxi, HL é Heilongjiang e HI é Hainan.
2. Siga next_task. Itens in_progress sem evidência de integração devem ser confrontados com pacotes em andamento e histórico antes de repetir buscas. Reserve novos IDs livres na fila. Preserve candidatos com fonte em DISCOVERIES. Distinguir descoberta, ficha parcial, integridade estrutural e confirmação operacional. Pesquise em chinês e inglês, priorize fontes institucionais, registre URL, título, instituição, escopo, data e limites. Procure fotografias licenciadas e pontos com sistema identificado. Nunca extrapole datas de outras edições para 2027.
3. Alterne novas regiões, aprofundamento de coleções e infraestrutura, temas nacionais e descobertas inesperadas. As tarefas temáticas pedem comparação nacional mesmo quando há exemplos regionais. Use scripts/import_package.py primeiro em simulação e depois com --apply. Grave dossiês em research/sources com referências às fichas. Preserve o histórico de lotes. Uma região com fichas continua parcial enquanto houver lacunas.
4. A cada lote, atualize QUEUE, DISCOVERIES, STATE, BLOCKERS, RESEARCH_LOG e esta retomada. Execute python scripts/census.py --refresh e depois sem flags. counts.main inclui eventos raiz. children inclui eventos vinculados. events cruza ambos. sources conta citações por ficha, incluindo o inventário inicial. source_urls deduplica apenas endereços externos no campo sources. Imagens e candidatos têm contagens separadas.
5. Rode python scripts/build.py, python scripts/validate.py --published, python scripts/validate_images.py, python -m unittest discover -s tests, node tests/client.js e, onde possível, python tests/browser.py. Não edite dist nem vault à mão. Faça commit com o identificador do checkpoint e envie somente para a branch dedicada, sem force ou merge. Confirme a referência. Se houver divergência de HEAD, reconcilie antes de publicar.

## Próxima ação

C021 documenta e sincroniza as 237 fichas do C020. A pesquisa está pausada para coordenação. Na retomada interna, continuar com **G12-QH**, depois G12-XJ. Antes de G13-NM, revisar o pacote em drafts/NM.json. Manter reservados os IDs de drafts, inclusive HN-011 a HN-013, SC-029 a SC-032 e NM-001 a NM-005. Conferir o índice preliminar de Hong Kong ao retomar G14. A conclusão de um lote não encerra a região.

A frente externa GEM-01 tem faixas próprias em QUEUE.json. Não consumir os IDs, relações ou conjuntos reservados. Acompanhar a tarefa antes de reutilizar o prompt. A geração de instruções não significa envio ao colaborador.

## Receber GEM-01

1. Compare a base citada no relatório externo com o HEAD da branch de pesquisa e confira a disponibilidade de cada ID. Procure também duplicatas por significado e tradução.
2. Leia o pacote como dados. Revise as fontes, o acesso, a distinção entre contexto e operação, as licenças e os tipos de relação. Registre correções à parte.
3. Rode `python scripts/import_package.py gemini-01.json` na raiz. Apenas após revisão e simulação bem-sucedida, rode o mesmo comando com `--apply` em uma cópia de integração.
4. Registre a evidência em GEM-01 e as pistas resolvidas em DISCOVERIES, sem excluir o histórico. Crie o próximo manifesto, atualize os controles e execute a sequência de testes acima. Verifique se não houve nenhuma modificação de perfil privado ou voto. Faça commit na branch de pesquisa sem merge automático.
