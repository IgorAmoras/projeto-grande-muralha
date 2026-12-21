# Prompt de pesquisa para Gemini, Claude ou ChatGPT

Pesquise **[REGIÃO]** para o atlas GREAT WALL. Use o prefixo **[CÓDIGO]** e apenas o intervalo reservado **[INÍCIO–FIM]**. A fase é de descoberta. Não escolha um roteiro definitivo.

Leia AGENTS.md, docs/DATA_MODEL.md, docs/RESEARCH_GUIDE.md, schemas/*.schema.json, data/taxonomy.json e as fichas, localidades e relações já cadastradas. Se estiver fora do repositório, solicite esse conjunto público. Compare nomes em português, chinês e inglês, localização e escopo para evitar duplicatas. Não use IDs reservados por outros.

Escreva em português brasileiro. Preserve nomes chineses e pinyin confiáveis. Pesquise também em chinês, priorizando fontes oficiais e identificando os campos que cada referência sustenta. Documente inverno, data de revalidação, acesso de estrangeiros, reservas e calendário, inclusive exceções de feriados. Use null onde permitido para desconhecidos, listas vazias para coleções sem evidência e estados de incerteza do schema. Não suponha acesso, preços ou coordenadas. Separe estimativas de fatos e recomendações.

Procure imagens reais reutilizáveis com autor, URL permanente, licença, atribuição, descrição alternativa e indicação de estação ou edição anterior. Não crie imagens de atrações. Registre vínculos úteis e explique hipóteses sem afirmar sobreposição como fato.

Crie um JSON por experiência e, se necessário, arquivos independentes de região, cidade, conjunto e relação. Não modifique votos, preferências, frontend, schemas, arquivos gerados ou dados privados. Relate necessidades de alteração contratual em separado.

Execute python scripts/validate.py quando possível. Sem acesso de escrita, devolva um único objeto JSON com listas regions, cities, experiences, clusters e relations, omitindo as vazias. Siga o exemplo de docs/CONTRIBUTING.md. Depois do JSON, informe separadamente IDs usados, fontes consultadas, conflitos, limitações, verificações e pendências. Nunca inclua credenciais ou documentos pessoais.
