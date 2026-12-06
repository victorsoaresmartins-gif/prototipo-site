import { afterEach, describe, expect, it, vi } from "vitest";
import {
  obterConsentimentoArmazenado,
  registrarEvento,
  salvarConsentimento,
} from "@/lib/rastreamento";

function configurarJanela(valorArmazenado: string | null = null) {
  const setItem = vi.fn();
  const dispatchEvent = vi.fn();
  const dataLayer: Array<Record<string, unknown>> = [];
  const gtag = vi.fn();

  vi.stubGlobal("window", {
    localStorage: {
      getItem: () => valorArmazenado,
      setItem,
    },
    dispatchEvent,
    dataLayer,
    gtag,
  });

  return { setItem, dispatchEvent, dataLayer, gtag };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("obterConsentimentoArmazenado", () => {
  it.each([
    ["aceito", "aceito"],
    ["accepted", "aceito"],
    ["essencial", "essencial"],
    ["essential", "essencial"],
    ["outro-valor", null],
    [null, null],
  ])("converte %s em %s", (valor, esperado) => {
    configurarJanela(valor);

    expect(obterConsentimentoArmazenado()).toBe(esperado);
  });
});

describe("salvarConsentimento", () => {
  it("grava o nível e notifica a atualização", () => {
    const { setItem, dispatchEvent } = configurarJanela();

    salvarConsentimento("aceito");

    expect(setItem).toHaveBeenCalledWith("quadrat_lgpd_consent_v1", "aceito");
    expect(dispatchEvent).toHaveBeenCalledTimes(1);
  });
});

describe("registrarEvento", () => {
  it("não envia eventos sem consentimento", () => {
    const { dataLayer, gtag } = configurarJanela(null);

    registrarEvento("whatsapp_click", { location: "navbar" });

    expect(dataLayer).toHaveLength(0);
    expect(gtag).not.toHaveBeenCalled();
  });

  it("envia para dataLayer e gtag com consentimento", () => {
    const { dataLayer, gtag } = configurarJanela("aceito");

    registrarEvento("whatsapp_click", { location: "navbar" });

    expect(dataLayer).toEqual([
      {
        event: "whatsapp_click",
        brand: "quadrat",
        location: "navbar",
      },
    ]);
    expect(gtag).toHaveBeenCalledWith("event", "whatsapp_click", {
      location: "navbar",
    });
  });
});
