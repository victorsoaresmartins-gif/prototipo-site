"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { CONTEUDO_INICIO } from "@/content/inicio";
import type { RegistroServico } from "@/content/servicos";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";
import { cn } from "@/lib/estilos";

const CURVA_SAIDA: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PropriedadesSecaoSolucoesTopografia {
  servicosTopografia: RegistroServico[];
  servicosIndependentes: RegistroServico[];
}

export function SecaoSolucoesTopografia({
  servicosTopografia,
  servicosIndependentes,
}: PropriedadesSecaoSolucoesTopografia) {
  const [slugSelecionado, setSlugSelecionado] = useState<string>(
    servicosTopografia[0]?.slug ?? ""
  );
  const prefereMovimentoReduzido = useReducedMotion();

  const servicoAtivo =
    servicosTopografia.find((item) => item.slug === slugSelecionado) ??
    servicosTopografia[0];

  if (!servicoAtivo) return null;

  return (
    <section
      id="solucoes"
      aria-labelledby="home-solutions-heading"
      className="bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Selo tom="azul">{CONTEUDO_INICIO.secaoSolucoes.sobretitulo}</Selo>
            <h2
              id="home-solutions-heading"
              className="mt-3 heading-2 text-[#0B0D14]"
            >
              {CONTEUDO_INICIO.secaoSolucoes.titulo}
            </h2>
            <p className="mt-2.5 body-3 text-[#252833]">
              {CONTEUDO_INICIO.secaoSolucoes.introducao}
            </p>
          </div>

          <Link
            href="/servicos"
            className={classeBotao({
              variante: "secundario",
              tamanho: "sm",
              className: "shrink-0",
            })}
          >
            <span>{CONTEUDO_INICIO.secaoSolucoes.rotuloVerTodos}</span>
            <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Explorador interativo de soluções em Topografia */}
        <div className="grid grid-cols-1 gap-8 mt-10 lg:grid-cols-12 lg:gap-0 lg:items-stretch">
          {/* Coluna seletora */}
          <div
            role="tablist"
            aria-label="Especialidades de topografia"
            className="flex flex-col border-t-2 border-[#0B0D14] lg:col-span-5"
          >
            {servicosTopografia.map((servico, indice) => {
              const ativo = servico.slug === servicoAtivo.slug;
              const numero = String(indice + 1).padStart(2, "0");

              return (
                <div
                  key={servico.slug}
                  className="relative border-b border-[#0B0D14]/15"
                >
                  <button
                    type="button"
                    role="tab"
                    id={`tab-solucao-${servico.slug}`}
                    aria-selected={ativo}
                    aria-controls={`painel-solucao-${servico.slug}`}
                    onClick={() => setSlugSelecionado(servico.slug)}
                    className={cn(
                      "group relative flex items-center justify-between gap-4 w-full px-4 py-4 text-left transition-colors duration-150 sm:px-5 sm:py-5",
                      ativo
                        ? "text-white"
                        : "bg-white text-[#0B0D14] hover:bg-[#F4F4F1]"
                    )}
                  >
                    {/* Fundo ativo contínuo e interrompível */}
                    {ativo && (
                      <motion.span
                        layoutId={
                          prefereMovimentoReduzido
                            ? undefined
                            : "fundo-solucao-ativa"
                        }
                        transition={{
                          duration: 0.24,
                          ease: CURVA_SAIDA,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 -z-0 bg-[#0B0D14] border-l-4 border-l-[#1D277A]"
                      />
                    )}

                    <div className="relative z-10 flex items-baseline gap-4">
                      <span
                        className={cn(
                          "text-sm font-semibold stat-number transition-colors duration-150",
                          ativo ? "text-[#8B9CF0]" : "text-[#1D277A]"
                        )}
                      >
                        {numero}
                      </span>
                      <div>
                        <span className="block heading-5">{servico.titulo}</span>
                        <span
                          className={cn(
                            "block mt-0.5 text-xs leading-5 transition-colors duration-150 sm:text-sm",
                            ativo ? "text-[#C9D2F5]" : "text-[#4D5263]"
                          )}
                        >
                          {servico.descricaoCurta}
                        </span>
                      </div>
                    </div>

                    <ArrowRightIcon
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={cn(
                        "relative z-10 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        ativo
                          ? "translate-x-1 text-white"
                          : "text-[#0B0D14]/40 group-hover:translate-x-1 group-hover:text-[#1D277A]"
                      )}
                    />
                  </button>

                  {/* Detalhe expandido no mobile */}
                  {ativo && (
                    <motion.div
                      id={`painel-solucao-mobile-${servico.slug}`}
                      initial={
                        prefereMovimentoReduzido
                          ? false
                          : { opacity: 0, y: -4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: CURVA_SAIDA }}
                      className="p-4 bg-[#F4F4F1] lg:hidden"
                    >
                      {servico.imagem && (
                        <div className="relative overflow-hidden w-full aspect-[16/10] bg-[#0B0D14]">
                          <Image
                            src={servico.imagem}
                            alt={servico.textoAlternativoImagem}
                            fill
                            sizes="100vw"
                            className="object-cover object-center"
                          />
                        </div>
                      )}
                      <p className="mt-4 body-6 text-[#252833]">
                        {servico.oQueE}
                      </p>
                      <ul className="flex flex-col gap-2 mt-4">
                        {servico.checklistIncluso.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#0B0D14]"
                          >
                            <CheckIcon
                              size={15}
                              weight="bold"
                              className="shrink-0 mt-1 text-[#1D277A]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/servicos/${servico.slug}`}
                        className={classeBotao({
                          variante: "primario",
                          tamanho: "sm",
                          className: "w-full mt-5",
                        })}
                      >
                        <span>Ver detalhes de {servico.titulo}</span>
                      </Link>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Palco visual imersivo no desktop com crossfade contínuo sem flash */}
          <div
            role="tabpanel"
            id={`painel-solucao-${servicoAtivo.slug}`}
            aria-labelledby={`tab-solucao-${servicoAtivo.slug}`}
            className="relative hidden overflow-hidden min-h-[540px] bg-[#0B0D14] lg:col-span-7 lg:flex lg:flex-col lg:justify-end"
          >
            {servicosTopografia.map((servico) => {
              const visivel = servico.slug === servicoAtivo.slug;
              if (!servico.imagem) return null;

              return (
                <Image
                  key={servico.slug}
                  src={servico.imagem}
                  alt={visivel ? servico.textoAlternativoImagem : ""}
                  aria-hidden={!visivel}
                  fill
                  sizes="58vw"
                  className={cn(
                    "object-cover object-center transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visivel ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                />
              );
            })}

            {/* Scrim fotográfico para envolver o conteúdo sem apagar a imagem */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-[#0B0D14]/60 to-transparent"
            />

            {/* Painel editorial chanfrado sobreposto na base */}
            <div className="relative z-10 p-8 pt-20">
              <motion.div
                key={servicoAtivo.slug}
                initial={
                  prefereMovimentoReduzido ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: CURVA_SAIDA }}
                className="chanfro-quadrat p-6 bg-[#0B0D14]/92 border-l-4 border-l-[#1D277A] backdrop-blur-xs"
              >
                <p className="caption-mono-medium uppercase tracking-wider text-[#9EADF5]">
                  Topografia e geotecnologia
                </p>
                <h3 className="mt-1.5 heading-3 text-white">
                  {servicoAtivo.titulo}
                </h3>
                <p className="mt-2.5 body-6 text-[#DCE2F2]">
                  {servicoAtivo.oQueE}
                </p>

                <ul className="grid grid-cols-1 gap-2 mt-4 pt-4 border-t border-white/15 sm:grid-cols-2">
                  {servicoAtivo.checklistIncluso.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-5 text-[#E8ECFA]"
                    >
                      <CheckIcon
                        size={14}
                        weight="bold"
                        className="shrink-0 mt-0.5 text-[#8B9CF0]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Link
                    href={`/servicos/${servicoAtivo.slug}`}
                    className={classeBotao({
                      variante: "claro",
                      tamanho: "sm",
                    })}
                  >
                    <span>Explorar {servicoAtivo.titulo}</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Faixa discreta das frentes independentes */}
        {servicosIndependentes.length > 0 && (
          <div className="flex flex-col items-start justify-between gap-4 mt-10 pt-6 border-t border-[#0B0D14]/15 md:flex-row md:items-center">
            <p className="body-6 text-[#4D5263]">
              A Quadrat também atua em frentes independentes, contratáveis
              separadamente:
            </p>
            <div className="flex flex-wrap gap-3">
              {servicosIndependentes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/servicos/${item.slug}`}
                  className="group inline-flex items-center gap-2 title-4 text-[#0B0D14] underline decoration-[#1D277A] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#1D277A]"
                >
                  <span>{item.titulo}</span>
                  <ArrowRightIcon
                    size={14}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
