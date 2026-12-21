# Modelo 1.0

O diretório data contém a fonte editável. A referência normativa é schemas/. O contrato rejeita campos desconhecidos, exceto os mapas explicitamente configuráveis. Cada nome de arquivo de entidade corresponde ao ID, inclusive em Windows.

| Coleção | Exemplo | Uso |
| --- | --- | --- |
| regions | HK | Código de 2 a 4 letras maiúsculas. Base e capa devem existir na região. |
| cities | hong-kong | Localidade ou cidade de referência. |
| experiences/HK | HK-003 | Prefixo da região e sequência numérica de 3 ou mais dígitos. Nunca renumerar. |
| clusters | group-01 | Lista de membros. Uma ficha admite vários conjuntos. |
| relations | rel-003 | Origem, destino, tipo e justificativa editorial. |
| votes | council.json | Lista de votos com par único de participante e experiência. |
| itineraries | plan-candidate | Itens com dia numérico a partir de 1 ou null. |
| logistics | research | Fila geográfica, objetivos com members e hipóteses. |

Experiência válida em [HK-003](../data/experiences/HK/HK-003.json), conjunto em [group-01](../data/clusters/group-01.json) e relação em [rel-003](../data/relations/rel-003.json). A relação parent_id é acíclica. Ao selecionar um pai, a soma exclui seus descendentes.

A visita usa horas mínimas, sugeridas e aprofundadas. Viagem, espera e atividade total têm campos próprios. O seletor de duração considera a sugestão em horas. Os níveis subjetivos de esforço e profundidade usam escala opcional de 1 a 5. O acervo inicial não atribui notas arbitrárias. A lista agrega somente faixas completas, separadas por moeda, e oferece câmbio manual datado. Os votos do conselho não possuem pesos ordinais. Um voto pendente indica ausência de decisão.

## Perfil local

O modo privado substitui trip.json, council.json, votes/council.json e logistics/research.json pelas versões homônimas de private/. A saída fica em private/dist e private/vault. O modo público usa datas nulas e uma grade provisória de 30 posições para rascunhos. O modo datado calcula os dias a partir de start e end inclusivos. Taxas em rates indicam BRL por unidade da moeda estrangeira.

## Fotografias

Em images, cada item possui um ID único, crédito, licença, link para a licença, legenda, texto alternativo e origem. Use local_path sob assets/images ou remote_url permanente. A cópia de cache em assets/cache usa o ID da foto com extensão .jpg. O build inclui arquivos disponíveis como dados no HTML e os copia para Assets no vault. O campo verified da foto registra a revisão de metadados e licença. Ele não garante disponibilidade da rede.
