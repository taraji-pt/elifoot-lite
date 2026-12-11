import { describe, expect, test } from "bun:test";
import type { TeamSeed } from "./schema";
import { mergeNewerDefaultTeams } from "./db";

function team(id: number, name: string): TeamSeed {
  return {
    id,
    name,
    country: "POR",
    rating: 50,
    badge: "",
    primaryColor: "#1F6F4A",
    secondaryColor: "#FFFFFF",
  };
}

describe("migração da base local de clubes", () => {
  test("acrescenta automaticamente clubes mais recentes sem substituir edições locais", () => {
    const parsed = [team(1, "Nome personalizado"), team(2, "Clube 2")];
    const defaults = [
      team(1, "Nome original"),
      team(2, "Clube 2"),
      team(3, "Novo clube 3"),
      team(4, "Novo clube 4"),
    ];

    const merged = mergeNewerDefaultTeams(parsed, defaults);

    expect(merged.map(({ id }) => id)).toEqual([1, 2, 3, 4]);
    expect(merged[0]?.name).toBe("Nome personalizado");
    expect(merged[2]?.name).toBe("Novo clube 3");
  });

  test("não repõe clubes ausentes abaixo da última versão local", () => {
    const parsed = [team(1, "Clube 1"), team(3, "Clube 3"), team(4, "Clube 4")];
    const defaults = [
      team(1, "Clube 1"),
      team(2, "Clube 2 apagado"),
      team(3, "Clube 3"),
      team(4, "Clube 4"),
      team(5, "Novo clube 5"),
    ];

    const merged = mergeNewerDefaultTeams(parsed, defaults);

    expect(merged.map(({ id }) => id)).toEqual([1, 3, 4, 5]);
  });
});
