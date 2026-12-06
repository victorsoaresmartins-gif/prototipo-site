"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ListIcon, WhatsappLogoIcon, XIcon } from "@phosphor-icons/react";
import {
  DADOS_SITE,
  ITENS_NAVEGACAO_PRINCIPAL,
  montarLinkWhatsApp,
} from "@/content/site";
import { registrarEvento } from "@/lib/rastreamento";
import { classeBotao } from "@/components/ui/Botao";
import { cn } from "@/lib/estilos";

const CURVA_SAIDA: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BarraNavegacao() {
  const caminhoAtual = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);
  const primeiroLinkMobileRef = useRef<HTMLAnchorElement>(null);
  const prefereMovimentoReduzido = useReducedMotion();

  const verificarRotaAtiva = (caminho: string) => {
    if (caminho === "/") return caminhoAtual === "/";
    return caminhoAtual === caminho || caminhoAtual.startsWith(`${caminho}/`);
  };

  useEffect(() => {
    if (!menuAberto) return;

    const aoPressionarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setMenuAberto(false);
        botaoMenuRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", aoPressionarTecla);
    primeiroLinkMobileRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", aoPressionarTecla);
    };
  }, [menuAberto]);

  const fecharMenu = () => setMenuAberto(false);
  const linkWhatsApp = montarLinkWhatsApp();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 border-b border-[#0B0D14]/20 backdrop-blur-sm">
      <nav
        aria-label="Navegação principal"
        className="flex items-center justify-between max-w-7xl h-18 mx-auto px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          onClick={fecharMenu}
          className="inline-flex items-center min-h-11"
          aria-label={`${DADOS_SITE.nomeMarca}, página inicial`}
        >
          <Image
            src={DADOS_SITE.logo}
            alt={DADOS_SITE.textoAlternativoLogo}
            width={120}
            height={38}
            loading="eager"
            className="w-auto h-9 object-contain"
          />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {ITENS_NAVEGACAO_PRINCIPAL.map((item) => {
            const rotaAtiva = verificarRotaAtiva(item.caminho);
            return (
              <li key={item.caminho}>
                <Link
                  href={item.caminho}
                  aria-current={rotaAtiva ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center h-18 title-4 transition-colors duration-150",
                    rotaAtiva
                      ? "text-[#0B0D14] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#1D277A]"
                      : "text-[#252833] hover:text-[#1D277A]"
                  )}
                >
                  {item.rotulo}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              registrarEvento("whatsapp_click", {
                location: "navbar",
                service: "geral",
              })
            }
            className={classeBotao({
              variante: "whatsapp",
              tamanho: "sm",
              className: "min-h-11",
            })}
          >
            <WhatsappLogoIcon size={18} weight="fill" aria-hidden="true" />
            <span>Solicitar Orçamento</span>
          </a>

          <button
            ref={botaoMenuRef}
            type="button"
            onClick={() => setMenuAberto((anterior) => !anterior)}
            aria-expanded={menuAberto}
            aria-controls="mobile-nav-panel"
            aria-label={
              menuAberto
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            className="inline-flex items-center justify-center w-11 h-11 text-[#0B0D14] border border-[#0B0D14] transition-colors duration-150 hover:bg-[#0B0D14] hover:text-white md:hidden"
          >
            {menuAberto ? (
              <XIcon size={22} weight="regular" aria-hidden="true" />
            ) : (
              <ListIcon size={22} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuAberto && (
          <motion.div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={prefereMovimentoReduzido ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefereMovimentoReduzido ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: CURVA_SAIDA }}
            className="fixed inset-x-0 top-[73px] bottom-0 z-50 overflow-y-auto bg-white border-t border-[#0B0D14] md:hidden"
          >
            <div className="flex flex-col justify-between max-w-7xl min-h-full mx-auto px-5 py-6">
              <ul className="flex flex-col divide-y divide-[#0B0D14]/15 border-b border-[#0B0D14]/15">
                {ITENS_NAVEGACAO_PRINCIPAL.map((item, indice) => {
                  const rotaAtiva = verificarRotaAtiva(item.caminho);
                  return (
                    <li key={item.caminho}>
                      <Link
                        ref={indice === 0 ? primeiroLinkMobileRef : undefined}
                        href={item.caminho}
                        aria-current={rotaAtiva ? "page" : undefined}
                        onClick={fecharMenu}
                        className={cn(
                          "flex items-center justify-between min-h-14 py-3 title-2 transition-colors duration-150",
                          rotaAtiva
                            ? "text-[#1D277A]"
                            : "text-[#0B0D14] hover:text-[#1D277A]"
                        )}
                      >
                        <span>{item.rotulo}</span>
                        {rotaAtiva && (
                          <span className="caption-mono text-[#1D277A]">
                            Atual
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-col gap-3 pt-6">
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    registrarEvento("whatsapp_click", {
                      location: "mobile_menu",
                      service: "geral",
                    });
                    fecharMenu();
                  }}
                  className={classeBotao({
                    variante: "whatsapp",
                    tamanho: "md",
                    className: "w-full",
                  })}
                >
                  <WhatsappLogoIcon
                    size={20}
                    weight="fill"
                    aria-hidden="true"
                  />
                  <span>Solicitar Orçamento no WhatsApp</span>
                </a>
                <p className="caption-mono text-[#4D5263]">
                  {DADOS_SITE.endereco.cidade}, {DADOS_SITE.endereco.estado}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
