"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  obterConsentimentoArmazenado,
  salvarConsentimento,
} from "@/lib/rastreamento";
import { classeBotao } from "@/components/ui/Botao";

export function AvisoLgpd() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const consentimentoAtual = obterConsentimentoArmazenado();
    if (!consentimentoAtual) {
      const idQuadro = window.requestAnimationFrame(() => setVisivel(true));
      return () => window.cancelAnimationFrame(idQuadro);
    }
  }, []);

  if (!visivel) return null;

  return (
    <aside
      role="dialog"
      aria-label="Aviso de cookies conforme a LGPD"
      className="fixed right-4 bottom-20 left-4 z-40 p-5 bg-white border border-[#0B0D14] shadow-lg sm:right-6 sm:left-auto sm:max-w-[420px] md:bottom-6"
    >
      <p className="caption-mono-medium uppercase tracking-wider text-[#0B0D14]">
        Privacidade e cookies (LGPD)
      </p>
      <p className="mt-2 body-6 text-[#2C3344]">
        Utilizamos cookies essenciais para o funcionamento do site e, mediante
        sua autorização, medição de cliques para melhorar o atendimento.
        Consulte nossa{" "}
        <Link
          href="/politica-de-privacidade"
          className="font-semibold text-[#1D277A] underline underline-offset-4 hover:text-[#0B0D14]"
        >
          Política de Privacidade
        </Link>
        .
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button
          type="button"
          onClick={() => {
            salvarConsentimento("aceito");
            setVisivel(false);
          }}
          className={classeBotao({ variante: "primario", tamanho: "sm" })}
        >
          Aceitar cookies
        </button>
        <button
          type="button"
          onClick={() => {
            salvarConsentimento("essencial");
            setVisivel(false);
          }}
          className={classeBotao({ variante: "secundario", tamanho: "sm" })}
        >
          Apenas essenciais
        </button>
      </div>
    </aside>
  );
}
