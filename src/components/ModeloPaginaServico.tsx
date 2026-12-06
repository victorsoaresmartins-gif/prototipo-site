"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { QuadroImagem } from "@/components/QuadroImagem";
import { AcordeaoPerguntas } from "@/components/AcordeaoPerguntas";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { montarLinkWhatsApp } from "@/content/site";
import { LISTA_SERVICOS, type RegistroServico } from "@/content/servicos";
import { listarEquipamentosPorSlugs } from "@/content/tecnologia";
import { registrarEvento } from "@/lib/rastreamento";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";

interface PropriedadesModeloPaginaServico {
  servico: RegistroServico;
}

export function ModeloPaginaServico({
  servico,
}: PropriedadesModeloPaginaServico) {
  const equipamentosUtilizados = servico.slugsEquipamentos
    ? listarEquipamentosPorSlugs(servico.slugsEquipamentos)
    : [];
  const outrosServicos = LISTA_SERVICOS.filter(
    (item) => item.slug !== servico.slug
  );
  const linkWhatsAppServico = montarLinkWhatsApp(servico.assuntoWhatsApp);
  const rotuloArea =
    servico.grupo === "geotecnologia"
      ? "Topografia e geotecnologia"
      : "Engenharia e Incorporação";

  return (
    <main id="conteudo-principal" className="bg-white">
      {/* Cabeçalho imersivo em preto Quadrat + fotografia do serviço */}
      <section className="relative overflow-hidden bg-[#0B0D14] text-white">
        <MarcaPrisma
          corPrincipal="#1D277A"
          corBarra="#2B389E"
          className="pointer-events-none absolute -left-16 -bottom-16 w-[360px] opacity-20 select-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-16 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[
              { rotulo: "Início", caminho: "/" },
              { rotulo: "Serviços", caminho: "/servicos" },
              { rotulo: servico.titulo },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Selo tom="escuro">{rotuloArea}</Selo>
              <h1 className="mt-3 heading-1 text-white">{servico.titulo}</h1>
              <p className="mt-4 body-lead text-[#C9D2F5]">
                {servico.descricaoCurta}
              </p>

              <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:items-center">
                <a
                  href={linkWhatsAppServico}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    registrarEvento("whatsapp_click", {
                      location: "service_hero",
                      service: servico.slug,
                    })
                  }
                  className={classeBotao({
                    variante: "claro",
                    tamanho: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <WhatsappLogoIcon
                    size={20}
                    weight="fill"
                    aria-hidden="true"
                  />
                  <span>Pedir orçamento para {servico.titulo}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="chanfro-quadrat overflow-hidden">
                <QuadroImagem
                  caminho={servico.imagem}
                  textoAlternativo={servico.textoAlternativoImagem}
                  legendaPlaceholder={servico.legendaPlaceholderImagem}
                  classeProporcao="aspect-[4/3]"
                  tamanhos="(max-width: 1024px) 100vw, 50vw"
                  precarregar
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O que é / Para quem é */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
          <div className="pt-5 border-t-2 border-[#0B0D14]">
            <h2 className="heading-3 text-[#0B0D14]">O que é</h2>
            <p className="mt-3 body-3 text-[#252833]">{servico.oQueE}</p>
          </div>
          <div className="pt-5 border-t-2 border-[#0B0D14]">
            <h2 className="heading-3 text-[#0B0D14]">
              Para quem é e quando contratar
            </h2>
            <p className="mt-3 body-3 text-[#252833]">
              {servico.paraQuemEQuandoContratar}
            </p>
          </div>
        </div>
      </section>

      {/* O que está incluso e o que você recebe */}
      <section className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <Selo tom="azul">Escopo técnico</Selo>
              <h2 className="mt-2 heading-3 text-[#0B0D14]">
                O que está incluso
              </h2>
              <ul className="mt-5 border-t-2 border-[#0B0D14] divide-y divide-[#0B0D14]/15">
                {servico.checklistIncluso.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5">
                    <CheckCircleIcon
                      size={20}
                      weight="fill"
                      className="shrink-0 mt-0.5 text-[#1D277A]"
                      aria-hidden="true"
                    />
                    <span className="body-3 text-[#0B0D14]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Selo tom="azul">Entregáveis</Selo>
              <h2 className="mt-2 heading-3 text-[#0B0D14]">
                O que você recebe
              </h2>
              <ul className="mt-5 border-t-2 border-[#0B0D14] divide-y divide-[#0B0D14]/15">
                {servico.oQueVoceRecebe.map((entregavel, indice) => (
                  <li
                    key={entregavel}
                    className="flex items-start gap-3.5 py-3.5"
                  >
                    <span className="shrink-0 mt-0.5 text-sm font-semibold stat-number text-[#1D277A]">
                      {String(indice + 1).padStart(2, "0")}
                    </span>
                    <span className="body-3 text-[#252833]">{entregavel}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Como é feito + Equipamentos usados */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div
            className={
              equipamentosUtilizados.length > 0
                ? "lg:col-span-6"
                : "lg:col-span-8"
            }
          >
            <Selo tom="azul">Execução em campo e escritório</Selo>
            <h2 className="mt-2 heading-3 text-[#0B0D14]">Como é feito</h2>
            <p className="mt-3 body-3 text-[#252833]">{servico.comoEFeito}</p>
          </div>

          {equipamentosUtilizados.length > 0 && (
            <div className="lg:col-span-6">
              <Selo tom="azul">Tecnologia própria</Selo>
              <h2 className="mt-2 heading-3 text-[#0B0D14]">
                Equipamentos usados
              </h2>
              <ul className="flex flex-col gap-3 mt-4">
                {equipamentosUtilizados.map((equipamento) => (
                  <li key={equipamento.slug}>
                    <Link
                      href={`/tecnologia#${equipamento.slug}`}
                      className="group flex items-center justify-between gap-4 p-4 bg-white border border-[#0B0D14]/20 transition-colors duration-150 hover:border-[#0B0D14] hover:bg-[#F4F4F1]"
                    >
                      <div>
                        <p className="title-3 text-[#0B0D14] group-hover:text-[#1D277A]">
                          {equipamento.nome}
                        </p>
                        <p className="mt-0.5 caption-mono text-[#1D277A]">
                          {equipamento.categoria}
                        </p>
                      </div>
                      <ArrowRightIcon
                        size={18}
                        weight="bold"
                        className="shrink-0 text-[#0B0D14] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#1D277A]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Selo tom="azul">Dúvidas</Selo>
              <h2 className="mt-2 heading-3 text-[#0B0D14]">
                Perguntas frequentes
              </h2>
            </div>
            <div className="lg:col-span-8">
              <AcordeaoPerguntas itens={servico.perguntas} />
            </div>
          </div>
        </div>
      </section>

      <SecaoCtaFinal
        titulo={`Solicitar orçamento para ${servico.titulo}`}
        descricao={`Envie a localização e os detalhes do seu projeto pelo WhatsApp para receber uma proposta técnica de ${servico.titulo}.`}
        rotuloBotao="Pedir orçamento no WhatsApp"
        assuntoWhatsApp={servico.assuntoWhatsApp}
        origemRastreamento={`service_final_${servico.slug}`}
      />

      {/* Outros serviços */}
      <section className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="heading-4 text-[#0B0D14]">Outros serviços</h2>
          <ul className="grid grid-cols-1 gap-3 mt-5 sm:grid-cols-2 lg:grid-cols-4">
            {outrosServicos.map((outroServico) => (
              <li key={outroServico.slug}>
                <Link
                  href={`/servicos/${outroServico.slug}`}
                  className="group flex items-center justify-between gap-3 h-full p-4 bg-white border border-[#0B0D14]/20 transition-colors duration-150 hover:border-[#0B0D14]"
                >
                  <span className="title-4 text-[#0B0D14] group-hover:text-[#1D277A]">
                    {outroServico.titulo}
                  </span>
                  <ArrowRightIcon
                    size={16}
                    weight="bold"
                    className="shrink-0 text-[#0B0D14] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1D277A]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
