"use client";

import Link from "next/link";
import { ArrowUpRightIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { montarLinkWhatsApp } from "@/content/site";
import { registrarEvento } from "@/lib/rastreamento";
import { classeBotao } from "@/components/ui/Botao";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";

interface PropriedadesSecaoCtaFinal {
  titulo: string;
  descricao?: string;
  rotuloBotao?: string;
  assuntoWhatsApp?: string;
  origemRastreamento: string;
}

export function SecaoCtaFinal({
  titulo,
  descricao,
  rotuloBotao = "Pedir orçamento no WhatsApp",
  assuntoWhatsApp,
  origemRastreamento,
}: PropriedadesSecaoCtaFinal) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="chanfro-quadrat relative overflow-hidden flex flex-col items-start justify-between gap-7 p-7 bg-[#0B0D14] border-l-4 border-l-[#1D277A] sm:p-10 lg:flex-row lg:items-center lg:p-12">
        <MarcaPrisma
          corPrincipal="#1D277A"
          corBarra="#2B389E"
          className="pointer-events-none absolute -right-12 -bottom-10 w-[300px] opacity-25 select-none"
        />

        <div className="relative z-10 max-w-2xl">
          <h2 className="heading-2 text-white">{titulo}</h2>
          {descricao && (
            <p className="mt-3 body-lead text-[#C9D2F5]">{descricao}</p>
          )}
        </div>

        <div className="relative z-10 flex flex-col gap-3 w-full shrink-0 sm:flex-row sm:w-auto">
          <a
            href={montarLinkWhatsApp(assuntoWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              registrarEvento("whatsapp_click", {
                location: origemRastreamento,
                service: assuntoWhatsApp ?? "geral",
              })
            }
            className={classeBotao({
              variante: "claro",
              tamanho: "lg",
              className: "w-full sm:w-auto",
            })}
          >
            <WhatsappLogoIcon size={20} weight="fill" aria-hidden="true" />
            <span>{rotuloBotao}</span>
            <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
          </a>

          <Link
            href="/contato"
            className={classeBotao({
              variante: "contornoClaro",
              tamanho: "lg",
              className: "w-full sm:w-auto",
            })}
          >
            <span>Ver canais de contato</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
