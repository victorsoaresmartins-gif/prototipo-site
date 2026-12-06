import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { QuadroImagem } from "@/components/QuadroImagem";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { Selo } from "@/components/ui/Selo";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";
import { SEO_PAGINAS } from "@/content/site";
import { CONTEUDO_SOBRE } from "@/content/sobre";

export const metadata: Metadata = {
  title: SEO_PAGINAS.sobre.titulo,
  description: SEO_PAGINAS.sobre.descricao,
  alternates: { canonical: SEO_PAGINAS.sobre.canonica },
  openGraph: {
    title: SEO_PAGINAS.sobre.titulo,
    description: SEO_PAGINAS.sobre.descricao,
    url: SEO_PAGINAS.sobre.canonica,
  },
};

export default function PaginaSobre() {
  return (
    <main id="conteudo-principal" className="bg-white">
      {/* Cabeçalho */}
      <section className="relative overflow-hidden bg-[#0B0D14] text-white">
        <MarcaPrisma
          corPrincipal="#1D277A"
          corBarra="#2B389E"
          className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[340px] opacity-25 select-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-14 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[{ rotulo: "Início", caminho: "/" }, { rotulo: "Sobre" }]}
          />
          <Selo tom="escuro">Institucional</Selo>
          <h1 className="max-w-3xl mt-3 heading-1 text-white">
            {CONTEUDO_SOBRE.titulo}
          </h1>
          <p className="max-w-2xl mt-3 body-lead text-[#C9D2F5]">
            {CONTEUDO_SOBRE.introducao}
          </p>
        </div>
      </section>

      {/* Quem somos */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Selo tom="azul">A empresa</Selo>
              <h2 className="mt-2 heading-2 text-[#0B0D14]">
                {CONTEUDO_SOBRE.quemSomos.titulo}
              </h2>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-8">
              {CONTEUDO_SOBRE.quemSomos.paragrafos.map((paragrafo, indice) => (
                <p key={indice} className="body-3 text-[#252833]">
                  {paragrafo}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de atuação */}
      <section className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <Selo tom="azul">Frentes de atuação</Selo>
          <h2 className="mt-2 heading-2 text-[#0B0D14]">
            {CONTEUDO_SOBRE.areasAtuacao.titulo}
          </h2>
          <p className="max-w-3xl mt-4 pt-3 body-3 text-[#0B0D14] border-t-2 border-[#0B0D14]">
            {CONTEUDO_SOBRE.areasAtuacao.observacao}
          </p>

          <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-3">
            {CONTEUDO_SOBRE.areasAtuacao.itens.map((area) => (
              <Link
                key={area.titulo}
                href={area.caminho}
                className="group flex flex-col justify-between h-full p-6 bg-white border border-[#0B0D14]/20 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#0B0D14]"
              >
                <div>
                  <h3 className="heading-4 text-[#0B0D14] group-hover:text-[#1D277A]">
                    {area.titulo}
                  </h3>
                  <p className="mt-2.5 body-6 text-[#252833]">
                    {area.descricao}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 mt-6 pt-4 border-t border-[#0B0D14]/15">
                  <span className="title-4 text-[#0B0D14] group-hover:text-[#1D277A]">
                    Conhecer área
                  </span>
                  <ArrowRightIcon
                    size={16}
                    weight="bold"
                    className="text-[#0B0D14] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#1D277A]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section aria-label="Missão, Visão e Valores" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8">
            <Selo tom="azul">Diretrizes</Selo>
            <h2 className="mt-2 heading-2 text-[#0B0D14]">
              Missão, visão e valores
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {CONTEUDO_SOBRE.principios.map((principio) => (
              <div
                key={principio.rotulo}
                className="pt-5 border-t-2 border-[#0B0D14]"
              >
                <p className="caption-mono-medium uppercase tracking-wider text-[#1D277A]">
                  {principio.rotulo}
                </p>
                <p className="mt-3 heading-5 text-[#0B0D14]">
                  {principio.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe e presença nacional */}
      <section className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <QuadroImagem
                caminho={CONTEUDO_SOBRE.presencaNacional.imagemEquipe}
                textoAlternativo={
                  CONTEUDO_SOBRE.presencaNacional.textoAlternativoEquipe
                }
                legendaPlaceholder={
                  CONTEUDO_SOBRE.presencaNacional.legendaPlaceholderEquipe
                }
                classeProporcao="aspect-[16/10]"
                tamanhos="(max-width: 1024px) 100vw, 58vw"
                comBorda
              />
            </div>

            <div className="pt-5 border-t-2 border-[#0B0D14] lg:col-span-5">
              <Selo tom="azul">Alcance operacional</Selo>
              <h2 className="mt-2 heading-3 text-[#0B0D14]">
                {CONTEUDO_SOBRE.presencaNacional.titulo}
              </h2>
              <p className="mt-3 body-3 text-[#252833]">
                {CONTEUDO_SOBRE.presencaNacional.descricao}
              </p>
            </div>
          </div>
        </div>
      </section>

      <SecaoCtaFinal
        titulo={CONTEUDO_SOBRE.cta.titulo}
        descricao={CONTEUDO_SOBRE.cta.descricao}
        rotuloBotao={CONTEUDO_SOBRE.cta.rotuloBotao}
        origemRastreamento="sobre_cta"
      />
    </main>
  );
}
