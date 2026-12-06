"use client";

export type NivelConsentimento = "aceito" | "essencial" | null;

const CHAVE_CONSENTIMENTO_LGPD = "quadrat_lgpd_consent_v1";

export function obterConsentimentoArmazenado(): NivelConsentimento {
  if (typeof window === "undefined") return null;
  try {
    const valorSalvo = window.localStorage.getItem(CHAVE_CONSENTIMENTO_LGPD);
    if (valorSalvo === "aceito" || valorSalvo === "accepted") return "aceito";
    if (valorSalvo === "essencial" || valorSalvo === "essential") {
      return "essencial";
    }
    return null;
  } catch {
    return null;
  }
}

export function salvarConsentimento(nivel: "aceito" | "essencial"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CHAVE_CONSENTIMENTO_LGPD, nivel);
    window.dispatchEvent(
      new CustomEvent("quadrat:consentimento-atualizado", { detail: { nivel } })
    );
  } catch {
    // Armazenamento indisponível em contexto restrito do navegador
  }
}

interface JanelaComRastreamento extends Window {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (...args: unknown[]) => void;
}

export function registrarEvento(
  nomeEvento: "whatsapp_click" | "quote_form_submit" | "service_select",
  parametros: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (obterConsentimentoArmazenado() !== "aceito") return;

  const janela = window as JanelaComRastreamento;
  const dadosEvento = {
    event: nomeEvento,
    brand: "quadrat",
    ...parametros,
  };

  if (Array.isArray(janela.dataLayer)) {
    janela.dataLayer.push(dadosEvento);
  }
  if (typeof janela.gtag === "function") {
    janela.gtag("event", nomeEvento, parametros);
  }
}
