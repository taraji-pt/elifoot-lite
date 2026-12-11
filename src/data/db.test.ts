import { describe, expect, test } from "bun:test";
import type { TeamSeed } from "./schema";
import { mergeMissingDefaultTeams } from "./db";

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
  test("acrescenta os quatro clubes mesmo quando a base personalizada tem IDs superiores", () => {
    const parsed = [team(402, "Sporting personalizado"), team(450, "Clube criado pelo utilizador")];
    const defaults = [team(403, "Torreense"), team(404, "Benfica"), team(405, "Porto"), team(406, "Braga")];
    const merged = mergeMissingDefaultTeams(parsed, defaults, [403, 404, 405, 406]);
    expect(merged.map(({ id }) => id)).toEqual([402, 450, 403, 404, 405, 406]);
    expect(merged[0]?.name).toBe("Sporting personalizado");
    expect(merged[1]?.name).toBe("Clube criado pelo utilizador");
  });

  test("acrescenta apenas IDs em falta e não duplica clubes existentes", () => {
    const parsed = [team(403, "Torreense personalizado"), team(405, "Porto")];
    const defaults = [team(403, "Torreense original"), team(404, "Benfica"), team(405, "Porto original"), team(406, "Braga")];
    const merged = mergeMissingDefaultTeams(parsed, defaults, [403, 404, 405, 406]);
    expect(merged.map(({ id }) => id)).toEqual([403, 405, 404, 406]);
    expect(merged[0]?.name).toBe("Torreense personalizado");
  });
});
