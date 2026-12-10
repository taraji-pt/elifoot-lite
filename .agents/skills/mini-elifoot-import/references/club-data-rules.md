# Regras de dados — clubes e jogadores

## 1. Estrutura do clube

O contrato actual está definido em `src/data/schema.ts`. Consultar sempre a versão actual antes de criar dados.

Campos de `TeamSeed` actualmente conhecidos:

- `id`: inteiro único.
- `name`: nome oficial.
- `country`: código de três letras usado pelo jogo.
- `stadium`, `city`, `capacity`, `founded`, `stadiumImage`: opcionais.
- `rating`: força do clube, 0–100.
- `badge`: string; caminho local ou string vazia quando o jogo gera o emblema.
- `primaryColor`, `secondaryColor`: cores HEX.
- `players`: opcional no schema, mas obrigatório no processo de importação de clubes reais.

Não acrescentar `shortName`, `countryName` ou outros campos sem confirmar que o schema foi alterado.

## 2. Distribuição do plantel

Para todos os clubes novos importados através deste processo:

| Posição | Quantidade |
|---|---:|
| GR | 2 |
| DEF | 6 |
| MED | 6 |
| AV | 6 |
| **Total** | **20** |

Esta regra é estrita. Não entregar 19, 21 ou uma distribuição alternativa sem decisão expressa do utilizador para rever a regra global. Não alterar retroactivamente clubes existentes que tenham uma excepção histórica já aceite.

## 3. Hierarquia para seleccionar jogadores

Avaliar os candidatos dentro de cada posição:

1. Ability/estrelas e CA — qualidade actual, indicadores principais.
2. Valor de mercado — critério de desempate quando a qualidade actual for semelhante.
3. PA — potencial complementar, não deve sobrepor-se automaticamente à capacidade actual.

Não assumir que a ordem visual do HTML corresponde à ordem de qualidade. Considerar todos os candidatos relevantes da posição antes de escolher os seis (ou dois) finais.

Se a fonte usar escalas diferentes ou não disponibilizar CA/Ability, explicar o que existe e pedir orientação quando isso impedir uma escolha fundamentada.

## 4. Empréstimos

- Jogador emprestado **para fora** do clube analisado: excluir.
- Jogador emprestado **ao** clube analisado e integrado no plantel: incluir.
- Jogador pertencente ao clube e não indicado como emprestado para fora: elegível.

Interpretar o sentido do empréstimo a partir da indicação da fonte. Se a etiqueta for ambígua, não decidir por adivinhação.

## 5. Polivalência e duplicados

- Cada jogador aparece uma única vez no plantel.
- A posição principal indicada pela fonte é a primeira referência.
- Se for necessário usar um polivalente para equilibrar a distribuição, considerar a posição secundária apenas quando a fonte a confirmar.
- Dar prioridade à posição em que o jogador acrescenta mais valor e em que a equipa tem maior necessidade.
- Explicar no relatório as adaptações de posição que afectem a selecção.
- Não inventar posições secundárias.

## 6. Nacionalidades e países

A lista de códigos válida para o jogo está em `src/data/countries.ts`, exportação `COUNTRIES`.

- Validar o código do país do clube e a nacionalidade de cada jogador contra essa lista.
- Usar os códigos existentes no projecto, não substituir automaticamente por ISO-3166 ou por códigos FIFA externos que não coincidam.
- Exemplos já presentes no projecto: `POR`, `BRA`, `ANG`, `MOZ`, `MTN`, `ARM`, `GNB`, `NGA`, `SEN`, `KEN`, `MWI`.
- Estes exemplos não substituem a validação do ficheiro actual.
- Se o código estiver ausente, assinalar e pedir decisão. Não editar `countries.ts` implicitamente.

## 7. Rating do clube

- Usar `Squad Ability` da fonte como rating do clube quando existir.
- `Squad Potential` é complementar e não substitui Squad Ability.
- Não confundir rating do clube com rating individual de jogador.
- O valor final tem de respeitar o intervalo 0–100 do schema.
- Se Squad Ability não estiver disponível, assinalar e pedir instruções; não inventar um número.

## 8. Cores

- Extrair as cores declaradas no HTML/CSS, incluindo variáveis CSS e códigos HEX.
- Normalizar para `#RRGGBB`.
- Registar qual a fonte de cada cor.
- Não apresentar uma cor inferida como extraída.
- Se a segunda cor não estiver identificada, assinalar e perguntar se deve ser escolhida uma cor neutra/inferida.
- Uma troca de cores pedida pelo utilizador deve alterar apenas os campos indicados.

## 9. Dados incompletos

Classificar cada campo como:

- **Extraído** — presente de forma explícita na fonte.
- **Derivado** — conversão mecânica inequívoca, por exemplo slug de nome para ficheiro.
- **Inferido** — decisão não explícita na fonte; requer identificação e aprovação.
- **Em falta/ambíguo** — requer esclarecimento.

Não preencher lacunas com pesquisa externa por iniciativa própria. Se o utilizador pedir pesquisa complementar, manter a proveniência separada da fonte original.

## 10. Objectos dos jogadores

O tipo actual `PlayerSeed` está em `src/data/schema.ts`:

```ts
{
  name: "Nome do Jogador",
  position: "GR" | "DEF" | "MED" | "AV",
  nationality: "POR"
}
```

O campo opcional `rating` só deve ser usado se houver uma razão e fonte para o valor individual. Não atribuir ratings individuais arbitrários.

Nunca representar jogadores como arrays/tuplos, por exemplo `["Nome", "DEF", "POR"]`.

## 11. Excepções históricas já conhecidas

São exemplos de decisões históricas a preservar, não regras para replicar automaticamente:

- AS Réal de Bamako (ID 375): distribuição antiga diferente de 2/6/6/6, mantida por decisão expressa.
- Inter Club d'Escaldes (ID 397): jogadores polivalentes foram colocados nos avançados para fechar a distribuição.
- Ararat-Armenia Yerevan (ID 401): cor secundária branca foi inicialmente assumida como neutra e depois as cores foram trocadas a pedido do utilizador.
- Black Bulls (ID 376): fotografia do estádio adicionada posteriormente a partir de Zerozero, mantendo o emblema.

Antes de reutilizar qualquer decisão, confirmar o estado actual do clube no repositório. Não aplicar estas excepções a clubes novos sem fundamento.
