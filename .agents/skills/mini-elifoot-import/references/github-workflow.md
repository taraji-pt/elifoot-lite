# GitHub, assets, commits e deploy

## Repositório

- Repositório: `taraji-pt/elifoot-lite`
- Branch de trabalho/publicação actual: `main`
- Jogo publicado: https://taraji-pt.github.io/elifoot-lite/

Consultar sempre o branch e os workflows actuais. Esta referência descreve o processo observado e não substitui a leitura dos ficheiros reais.

## Ficheiros importantes

| Caminho | Função |
|---|---|
| `src/data/teams.ts` | Array `TEAMS` com clubes |
| `src/data/schema.ts` | Tipos `TeamSeed` e `PlayerSeed` |
| `src/data/countries.ts` | Códigos e nomes de países/nacionalidades |
| `scripts/import_club_assets.py` | Download/validação e associação de imagens |
| `.github/workflows/import-club-assets.yml` | Workflow de importação de imagens |
| `.github/workflows/pages.yml` | Testes, build e publicação |

## Registo dos clubes

- Cada clube é um objecto de topo dentro de `TEAMS: TeamSeed[]`.
- Nunca criar um array de clubes dentro do array principal.
- Antes de editar, obter a versão actual e o SHA do ficheiro.
- Alterar apenas o bloco do clube necessário.
- Verificar que o ID aparece exactamente uma vez e que não existem IDs duplicados.
- Depois da aprovação do utilizador, voltar a ler o ficheiro e recalcular os IDs; não confiar no relatório antigo se o repositório tiver mudado.

## Assets

### Paths

- Emblema: `public/assets/badges/club_<ID>.<ext>`.
- Estádio: `public/assets/stadiums/<slug>.<ext>`.
- Os caminhos guardados no `TeamSeed` começam por `/assets/`, sem o prefixo `public`.

Exemplos reais actuais:
- Black Bulls (376): `/assets/stadiums/lalgy-arena.jpg`.
- Ararat-Armenia (401): `/assets/stadiums/ararat-armenia-yerevan.jpg`.

### Importador

Ler `scripts/import_club_assets.py` antes de criar um pedido.

O script actual:
- Lê pedidos JSON em `assets-import/requests/*.json`, aceitando um objecto ou uma lista de objectos.
- Descarrega imagens até ao limite configurado no script.
- Valida o conteúdo real como PNG, JPEG ou WebP.
- Valida HTTPS e os hosts exactos na variável `ALLOWED_HOSTS`.
- Actualiza apenas o clube correspondente em `teams.ts`.
- Pode preservar o emblema existente quando `badge_url` está vazio e importar apenas uma fotografia de estádio.
- Remove o pedido depois de a importação do lote terminar com sucesso.
- O workflow faz commit automático dos assets e das referências alteradas.

Nunca assumir que qualquer domínio é aceite. Consultar a allowlist actual. No momento desta documentação, a lista inclui Sortitoutsi CDN, Sortitoutsi Spaces CDN, Wikimedia, Europlan e `www.zerozero.pt`; confirmar sempre no código porque pode mudar.

### Pedido JSON

O formato actual de cada item é:

```json
{
  "team_id": 402,
  "badge_url": "https://host-aprovado/exemplo.png",
  "stadium_url": "https://host-aprovado/estadio.jpg?width=800",
  "stadium_filename": "nome-do-estadio"
}
```

Se não existir uma imagem, não criar um URL fictício. Para importação apenas da fotografia, o importador actual aceita `badge_url: ""`, desde que o script continue a suportar esse comportamento. Confirmar a versão actual antes de usar.

O workflow `.github/workflows/import-club-assets.yml` também tem `workflow_dispatch`, mas os inputs declarados podem exigir valores. Para lotes, o mecanismo habitual é criar os JSON em `assets-import/requests/`.

## Workflows e dependências

### Import club images

Disparado por push em `assets-import/requests/*.json` ou manualmente. Confirmar:
- Download and validate images — sucesso.
- Commit imported assets and team references — sucesso.
- Resultado final do job — sucesso.

A importação de imagens pode gerar um commit adicional do bot, diferente do commit inicial que adicionou os clubes.

### Deploy Mini Elifoot to GitHub Pages

O workflow de Pages pode ser disparado por push em `main` e por conclusão bem-sucedida de `Import club images`. Usa concorrência com cancelamento de execuções anteriores. Por isso:
- Uma execução cancelada não significa que o deploy final falhou.
- Identificar o commit final que contém os assets e as referências.
- Confirmar uma execução de Pages correspondente ao estado final.
- Inspeccionar os jobs e steps, não apenas o estado geral.

Steps esperados:
1. Checkout.
2. Setup Bun.
3. Install dependencies (`bun install --frozen-lockfile`).
4. Run discipline tests (`bun run test`).
5. Run simulation balance audit (`bun run audit:simulation`).
6. Run dismissal timing audit (`bun run audit:dismissals`).
7. Build static site (`bun run build`).
8. Upload Pages artifact.
9. Deploy to GitHub Pages.

Só declarar sucesso quando os testes, auditorias, build e step **Deploy to GitHub Pages** tiverem concluído com sucesso.

## Estratégia de commits

- Não fazer commits antes da aprovação explícita do relatório.
- Preferir alterações focadas e mensagens de commit descritivas.
- Não executar duas actualizações concorrentes sobre o mesmo ficheiro.
- Após cada escrita, guardar o SHA/commit devolvido.
- Se houver conflito ou uma actualização concorrente, reler a versão actual e reconciliar.
- Nunca substituir `teams.ts` inteiro com uma versão antiga ou gerada a partir de contexto desactualizado.

## Verificação dos ficheiros

Depois do workflow de imagens:
- Confirmar os paths dos assets em `teams.ts`.
- Confirmar que cada ficheiro existe no repositório (árvore Git/API de conteúdos).
- Se possível, confirmar tipo e tamanho a partir do ficheiro/log de importação.
- Não confundir a existência de uma referência no TypeScript com a existência do ficheiro binário.

## Falhas

Se um workflow falhar:
1. Obter jobs e steps.
2. Ler logs do step com erro.
3. Identificar causa concreta.
4. Corrigir apenas o necessário.
5. Reexecutar importação/testes/deploy.
6. Comunicar a falha e a correcção; não declarar conclusão prematuramente.
