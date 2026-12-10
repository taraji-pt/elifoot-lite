import { describe, expect, test } from "bun:test";
import { createSquad } from "./players";

describe("ratings individuais definidos no editor", () => {
  test("usa o rating manual quando existe", () => {
    const squad = createSquad(100, 60, [
      { name: "Jogador Manual", position: "MED", nationality: "POR", rating: 87 },
    ]);
    expect(squad[0]?.rating).toBe(87);
  });

  test("mantém o cálculo automático quando o rating está vazio", () => {
    const squad = createSquad(100, 60, [
      { name: "Jogador Automático", position: "MED", nationality: "POR" },
    ]);
    expect(squad[0]?.rating).toBeGreaterThanOrEqual(50);
    expect(squad[0]?.rating).toBeLessThanOrEqual(64);
  });
});
