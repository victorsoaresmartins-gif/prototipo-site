import { describe, expect, it } from "vitest";
import {
  LISTA_SERVICOS,
  buscarServicoPorSlug,
  listarServicosPorGrupo,
} from "@/content/catalogo/servicos";

describe("buscarServicoPorSlug", () => {
  it("encontra o serviço pelo slug", () => {
    expect(buscarServicoPorSlug("topografia")?.titulo).toBe("Topografia");
  });

  it("retorna indefinido para slug inexistente", () => {
    expect(buscarServicoPorSlug("servico-inexistente")).toBeUndefined();
  });
});

describe("listarServicosPorGrupo", () => {
  it("lista apenas serviços de geotecnologia", () => {
    const servicos = listarServicosPorGrupo("geotecnologia");

    expect(servicos).toHaveLength(6);
    expect(servicos.every((servico) => servico.grupo === "geotecnologia")).toBe(
      true
    );
  });

  it("lista apenas serviços de engenharia e incorporação", () => {
    const servicos = listarServicosPorGrupo("engenharia-incorporacao");

    expect(servicos.map((servico) => servico.slug)).toEqual([
      "engenharia-e-construcao",
      "incorporacao",
    ]);
  });
});

describe("LISTA_SERVICOS", () => {
  it("não possui slugs duplicados", () => {
    const slugs = LISTA_SERVICOS.map((servico) => servico.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
