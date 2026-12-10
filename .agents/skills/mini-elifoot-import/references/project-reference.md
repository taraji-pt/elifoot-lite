# Referência viva do projecto Mini Elifoot

Este documento aponta para fontes de verdade; não deve guardar cópias completas de dados que mudam.

## Identificação

- GitHub: `taraji-pt/elifoot-lite`
- Branch principal observada: `main`
- GitHub Pages: https://taraji-pt.github.io/elifoot-lite/

## Contratos de dados observados

Confirmados na versão consultada durante a criação do skill:

### `src/data/schema.ts`

`PlayerSeed`:
- `name: string`
- `position: Position`
- `nationality: string`
- `rating?: number`

`TeamSeed`:
- `id: number`
- `name: string`
- `country: string`
- `stadium?: string`
- `city?: string`
- `capacity?: number`
- `founded?: number`
- `stadiumImage?: string`
- `rating: number`
- `badge: string`
- `primaryColor: string`
- `secondaryColor: string`
- `players?: PlayerSeed[]`
- `division?: number` (legado/ignorado para atribuição actual)

### `src/game/types.ts`

Posições válidas:
- `GR`
- `DEF`
- `MED`
- `AV`

### `src/data/countries.ts`

A exportação `COUNTRIES` contém os códigos de país/nacionalidade e os respectivos nomes/iso2. É a autoridade para validar os códigos usados nos registos do jogo. Consultar a versão actual, não copiar uma lista estática para este skill.

## Estado de clubes e IDs

Não guardar aqui um “próximo ID” permanente. Consultar `src/data/teams.ts` a cada lote, calcular IDs existentes e escolher os seguintes IDs livres.

Na criação desta documentação, a base continha 59 objectos de clube e o maior ID observado era 401. Este valor é apenas uma fotografia histórica e não deve ser usado para atribuição futura.

## Fontes de verdade operacionais

- `src/data/teams.ts`
- `src/data/schema.ts`
- `src/game/types.ts`
- `src/data/countries.ts`
- `scripts/import_club_assets.py`
- `.github/workflows/import-club-assets.yml`
- `.github/workflows/pages.yml`
- `package.json`

Se um caminho mudar ou deixar de existir, procurar a estrutura actual do repositório e actualizar esta referência depois de confirmar o novo caminho.
