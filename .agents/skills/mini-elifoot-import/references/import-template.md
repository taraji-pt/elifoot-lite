# Modelo de entrada e relatório de importação

## Entrada recomendada

O utilizador pode fornecer HTML colado num Markdown, tabelas ou notas. Não é obrigatório seguir um template. Este modelo é apenas uma ajuda para fontes que não sejam uma cópia integral de uma página.

```md
# Nome do clube

Fonte principal:
URL da página:

## Dados do clube
País:
Cidade:
Estádio:
Capacidade:
Fundação:
Squad Ability:
Squad Potential:
Cor primária:
Cor secundária:
Emblema:
Fotografia do estádio:

## Plantel
[Colar aqui a tabela ou o conteúdo integral da fonte, incluindo posições,
nacionalidades, Ability/estrelas, CA, PA, valor e estado de empréstimo.]

## Notas adicionais
[Qualquer correcção, fotografia alternativa, informação ou decisão específica.]
```

## Relatório de pré-validação (obrigatório)

Para cada clube, apresentar antes da escrita:

### Identificação
- Nome:
- ID proposto:
- País / código:
- Cidade:
- Estádio:
- Capacidade:
- Fundação:
- Rating (Squad Ability):
- Potential (se disponível):
- Cor primária:
- Cor secundária:
- Emblema:
- Fotografia do estádio:

### Plantel seleccionado

| # | Jogador | Posição | Nacionalidade | Evidência de selecção |
|---:|---|---|---|---|
| 1 | Nome | GR | XXX | Ability/CA/valor/PA |
| ... | ... | ... | ... | ... |

Resumo obrigatório: GR 2/2 · DEF 6/6 · MED 6/6 · AV 6/6 · Total 20/20.

### Exclusões relevantes
Registar os jogadores que poderiam ter entrado e foram excluídos por empréstimo para fora, posição, qualidade, limite de vagas ou outro motivo relevante. Não é necessário listar todos os candidatos irrelevantes se o plantel for muito extenso; explicar o critério e destacar os casos-limite.

### Auditoria de qualidade
- IDs sem colisão:
- Códigos de país válidos:
- Posições válidas:
- Sem duplicados:
- Distribuição correcta:
- Rating dentro de 0–100:
- Cores HEX válidas:
- Imagens identificadas e domínios permitidos:
- Campos em falta/ambíguos:
- Divergências entre fontes:

### Decisão
- **Aprovado para escrita:** apenas depois de aprovação explícita do utilizador.
- **Bloqueado:** enumerar as dúvidas que exigem esclarecimento.

## Relatório final após deploy

- Clubes adicionados e IDs.
- Plantéis e distribuição.
- Assets descarregados e paths locais.
- Commits.
- Workflow de importação de imagens.
- Workflow final de Pages.
- Resultado dos testes/auditorias/build/deploy.
- Link para o jogo e para a execução GitHub Actions.
