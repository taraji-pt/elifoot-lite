# Mini Elifoot — Importação de Clubes

Skill de agente para importar clubes a partir de ficheiros Markdown.

## Utilização

1. Abrir uma tarefa/conversa com o skill disponível.
2. Anexar um ou vários ficheiros `.md` com o conteúdo das equipas.
3. Pedir, por exemplo, “Importa estes clubes”.
4. O agente lê as fontes e o estado actual do repositório.
5. O agente apresenta a pré-validação e **aguarda aprovação**.
6. Depois da aprovação, escreve no GitHub, importa os assets e verifica o deploy.

## Estrutura

- `SKILL.md` — instruções principais.
- `references/club-data-rules.md` — selecção de jogadores e regras de dados.
- `references/github-workflow.md` — assets, GitHub Actions e deploy.
- `references/import-template.md` — modelo opcional de entrada e relatório.
- `references/project-reference.md` — contratos e fontes de verdade.

## Portabilidade

O skill está guardado no próprio repositório em `.agents/skills/mini-elifoot-import/`. É um pacote de instruções versionado com o projecto. A presença no GitHub não o instala automaticamente na lista de skills disponíveis da conta ChatGPT: numa nova conversa, disponibilizar/carregar o `SKILL.md` e os ficheiros de referência, ou usar um ambiente de agente que leia skills a partir de `.agents/skills/`.

Não é necessário copiar a base de dados de clubes para os documentos do skill: o agente deve consultar sempre o repositório.
