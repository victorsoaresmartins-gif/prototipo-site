"use client";

import Image from "next/image";
import Link from "next/link";
import {
  DADOS_SITE,
  ITENS_NAVEGACAO_PRINCIPAL,
  montarLinkWhatsApp,
} from "@/content/site";
import { LISTA_SERVICOS } from "@/content/servicos";
import { registrarEvento } from "@/lib/rastreamento";

export function Rodape() {
  const linkWhatsApp = montarLinkWhatsApp();

  return (
    <footer className="bg-[#F4F4F1] border-t-2 border-[#0B0D14]">
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-20 sm:px-6 md:py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-6">
          {/* Identidade e endereço */}
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label={`${DADOS_SITE.nomeMarca}, página inicial`}
              className="inline-block"
            >
              <Image
                src={DADOS_SITE.logo}
                alt={DADOS_SITE.textoAlternativoLogo}
                width={126}
                height={40}
                loading="lazy"
                className="w-auto h-8 object-contain"
              />
            </Link>

            <p className="mt-2.5 body-6 font-semibold text-[#0B0D14]">
              {DADOS_SITE.tagline}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-[#4D5263]">
              {DADOS_SITE.endereco.completo} · {DADOS_SITE.horarioAtendimento}
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-2">
            <p className="caption-mono-medium uppercase tracking-wider text-[#0B0D14]">
              Navegação
            </p>
            <ul className="flex flex-col gap-1 mt-2">
              {ITENS_NAVEGACAO_PRINCIPAL.map((item) => (
                <li key={item.caminho}>
                  <Link
                    href={item.caminho}
                    className="inline-flex items-center py-0.5 body-6 text-[#252833] transition-colors duration-150 hover:text-[#1D277A]"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços em 2 colunas compactas */}
          <div className="md:col-span-4">
            <p className="caption-mono-medium uppercase tracking-wider text-[#0B0D14]">
              Serviços
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
              {LISTA_SERVICOS.map((servico) => (
                <li key={servico.slug}>
                  <Link
                    href={`/servicos/${servico.slug}`}
                    className="inline-flex items-center py-0.5 body-6 text-[#252833] transition-colors duration-150 hover:text-[#1D277A]"
                  >
                    {servico.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato direto */}
          <div className="md:col-span-2">
            <p className="caption-mono-medium uppercase tracking-wider text-[#0B0D14]">
              Contato
            </p>
            <ul className="flex flex-col gap-1 mt-2">
              <li>
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    registrarEvento("whatsapp_click", {
                      location: "footer",
                      service: "geral",
                    })
                  }
                  className="inline-flex items-center py-0.5 body-6 font-semibold text-[#0B0D14] transition-colors duration-150 hover:text-[#1D277A]"
                >
                  {DADOS_SITE.telefoneWhatsAppExibicao}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DADOS_SITE.email}`}
                  className="inline-flex items-center py-0.5 text-xs font-medium break-all text-[#1D277A] transition-colors duration-150 hover:text-[#0B0D14]"
                >
                  {DADOS_SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 mt-6 pt-4 border-t border-[#0B0D14]/15 sm:flex-row sm:items-center">
          <p className="caption-mono text-[#4D5263]">
            © 2026 {DADOS_SITE.nomeMarca}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 caption-mono text-[#4D5263]">
            <Link
              href="/politica-de-privacidade"
              className="transition-colors duration-150 hover:text-[#0B0D14]"
            >
              Privacidade
            </Link>
            <Link
              href="/termos"
              className="transition-colors duration-150 hover:text-[#0B0D14]"
            >
              Termos de Uso
            </Link>
            <span className="text-[#1D277A]">
              {DADOS_SITE.endereco.cidade}, {DADOS_SITE.endereco.estado}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
