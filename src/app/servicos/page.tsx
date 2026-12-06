import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { ListaEditorialServicos } from "@/components/ListaEditorialServicos";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { Selo } from "@/components/ui/Selo";
import { SEO_PAGINAS } from "@/content/site";
import { GRUPOS_SERVICOS, listarServicosPorGrupo } from "@/content/catalogo/servicos";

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
      <CabecalhoPagina
        itensTrilha={[
          { rotulo: "Início", caminho: "/" },
          { rotulo: "Serviços" },
        ]}
        sobretitulo="Soluções técnicas"
        titulo="Serviços"
        introducao="Atuação completa em topografia, mapeamento 3D, batimetria e georreferenciamento, além de frentes independentes em engenharia e incorporação."
      />

      <section aria-labelledby="group-geo-heading" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8">
            <Selo tom="azul">Área 01</Selo>
            <h2
              id="group-geo-heading"
              className="mt-2 titulo2 text-tinta"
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

      <section aria-labelledby="group-eng-heading" className="bg-papel">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8">
            <Selo tom="azul">Áreas independentes</Selo>
            <h2
              id="group-eng-heading"
              className="mt-2 titulo2 text-tinta"
            >
              {GRUPOS_SERVICOS["engenharia-incorporacao"].titulo}
            </h2>
            {GRUPOS_SERVICOS["engenharia-incorporacao"].observacao && (
              <p className="max-w-3xl mt-4 pt-3 corpo3 text-tinta border-t-2 border-tinta">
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
