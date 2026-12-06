import { describe, expect, it } from "vitest";
import {
  buscarEquipamentoPorSlug,
  listarEquipamentosPorSlugs,
} from "@/content/catalogo/tecnologia";

describe("buscarEquipamentoPorSlug", () => {
  it("encontra o equipamento pelo slug", () => {
    expect(buscarEquipamentoPorSlug("chcnav-i73")?.nome).toBe(
      "Receptor GNSS CHCNAV i73"
    );
  });

  it("retorna indefinido para slug inexistente", () => {
    expect(buscarEquipamentoPorSlug("equipamento-inexistente")).toBeUndefined();
  });
});

describe("listarEquipamentosPorSlugs", () => {
  it("mantém a ordem solicitada e ignora slugs inexistentes", () => {
    const equipamentos = listarEquipamentosPorSlugs([
      "leica-rtc360-vis",
      "nao-existe",
      "chcnav-i73",
    ]);

    expect(equipamentos.map((equipamento) => equipamento.slug)).toEqual([
      "leica-rtc360-vis",
      "chcnav-i73",
    ]);
  });
});
