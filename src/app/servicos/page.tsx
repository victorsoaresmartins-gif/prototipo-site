import type { Metadata } from "next";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { ListaEditorialServicos } from "@/components/ListaEditorialServicos";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { Selo } from "@/components/ui/Selo";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";
import { SEO_PAGINAS } from "@/content/site";
import { GRUPOS_SERVICOS, listarServicosPorGrupo } from "@/content/servicos";

export const metadata: Metadata = {
  title: SEO_PAGINAS.servicos.titulo,
  description: SEO_PAGINAS.servicos.descricao,
  alternates: { canonical: SEO_PAGINAS.servicos.canonica },
  openGraph: {
    title: SEO_PAGINAS.servicos.titulo,
    description: SEO_PAGINAS.servicos.descricao,
    url: SEO_PAGINAS.servicos.canonica,
  },
};

export default function PaginaServicos() {
  const servicosGeotecnologia = listarServicosPorGrupo("geotecnologia");
  const servicosEngenharia = listarServicosPorGrupo("engenharia-incorporacao");

  return (
    <main id="conteudo-principal" className="bg-white">
      <section className="relative overflow-hidden bg-[#0B0D14] text-white">
        <MarcaPrisma
          corPrincipal="#1D277A"
          corBarra="#2B389E"
          className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[340px] opacity-25 select-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-14 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[{ rotulo: "Início", caminho: "/" }, { rotulo: "Serviços" }]}
          />
          <Selo tom="escuro">Soluções técnicas</Selo>
          <h1 className="max-w-3xl mt-3 heading-1 text-white">Serviços</h1>
          <p className="max-w-2xl mt-3 body-lead text-[#C9D2F5]">
            Atuação completa em topografia, mapeamento 3D, batimetria e
            georreferenciamento, além de frentes independentes em engenharia e
            incorporação.
          </p>
        </div>
      </section>

      <section aria-labelledby="group-geo-heading" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8">
            <Selo tom="azul">Área 01</Selo>
            <h2
              id="group-geo-heading"
              className="mt-2 heading-2 text-[#0B0D14]"
            >
              {GRUPOS_SERVICOS.geotecnologia.titulo}
            </h2>
          </div>

          <ListaEditorialServicos
            servicos={servicosGeotecnologia}
            rotuloPrevia="Topografia e geotecnologia"
          />
        </div>
      </section>

      <section aria-labelledby="group-eng-heading" className="bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8">
            <Selo tom="azul">Áreas independentes</Selo>
            <h2
              id="group-eng-heading"
              className="mt-2 heading-2 text-[#0B0D14]"
            >
              {GRUPOS_SERVICOS["engenharia-incorporacao"].titulo}
            </h2>
            {GRUPOS_SERVICOS["engenharia-incorporacao"].observacao && (
              <p className="max-w-3xl mt-4 pt-3 body-3 text-[#0B0D14] border-t-2 border-[#0B0D14]">
                {GRUPOS_SERVICOS["engenharia-incorporacao"].observacao}
              </p>
            )}
          </div>

          <ListaEditorialServicos
            servicos={servicosEngenharia}
            rotuloPrevia="Engenharia e Incorporação"
          />
        </div>
      </section>

      <SecaoCtaFinal
        titulo="Precisa de apoio para definir o levantamento ideal?"
        descricao="Conte qual é o objetivo do seu projeto pelo WhatsApp. Nossa equipe técnica indica a metodologia mais adequada e prepara o orçamento."
        origemRastreamento="servicos_index_cta"
      />
    </main>
  );
}
