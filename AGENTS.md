# Contribuir para GREAT WALL

1. Leia docs/DATA_MODEL.md, docs/RESEARCH_GUIDE.md, os schemas envolvidos e data/taxonomy.json. Confira se já existe uma ficha pelo ID, pelos nomes e pela localização.
2. Combine a região e o intervalo de IDs antes de pesquisar. Use português brasileiro, preserve o chinês e diferencie evidência, estimativa e sugestão. Mantenha null onde o contrato admite dado desconhecido.
3. Para conteúdo, crie um JSON por registro. Registre fontes com data e escopo. Não apague descartes nem altere votos, perfis, datas, dados privados, frontend ou contratos em uma tarefa de pesquisa.
4. Use somente fotografias reais e reutilizáveis, com crédito e licença. Marque fotos históricas e eventos de edições anteriores.
5. Nunca edite dist/ e vault/ manualmente. Não publique dados pessoais, cópias locais, notas particulares, arquivos de reserva ou exportações de votos.
6. Rode python scripts/validate.py e python scripts/build.py. Confira python scripts/validate.py --published e python -m unittest discover -s tests. Descreva as pendências e qualquer teste indisponível.
