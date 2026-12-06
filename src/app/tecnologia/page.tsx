import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { ListaEditorialEquipamentos } from "@/components/ListaEditorialEquipamentos";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { SEO_PAGINAS } from "@/content/site";
import {
  CONTEUDO_PAGINA_TECNOLOGIA,
  LISTA_EQUIPAMENTOS,
} from "@/content/catalogo/tecnologia";
import { buscarServicoPorSlug } from "@/content/catalogo/servicos";

export const metadata: Metadata = {
  title: SEO_PAGINAS.tecnologia.titulo,
  description: SEO_PAGINAS.tecnologia.descricao,
  alternates: { canonical: SEO_PAGINAS.tecnologia.canonica },
  openGraph: {
    title: SEO_PAGINAS.tecnologia.titulo,
    description: SEO_PAGINAS.tecnologia.descricao,
    url: SEO_PAGINAS.tecnologia.canonica,
  },
};

export default function PaginaTecnologia() {
  const equipamentos = LISTA_EQUIPAMENTOS.map((equipamento) => ({
    ...equipamento,
    servicosRelacionados: equipamento.slugsServicosRelacionados
      .map((slug) => buscarServicoPorSlug(slug))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((servico) => ({ slug: servico.slug, titulo: servico.titulo })),
  }));

  return (
    <main id="conteudo-principal" className="bg-white">
      <CabecalhoPagina
        itensTrilha={[
          { rotulo: "Início", caminho: "/" },
          { rotulo: "Tecnologia" },
        ]}
        sobretitulo="Frota própria"
        titulo={CONTEUDO_PAGINA_TECNOLOGIA.titulo}
        introducao={CONTEUDO_PAGINA_TECNOLOGIA.introducao}
      />

      <section className="bg-papel">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <ListaEditorialEquipamentos equipamentos={equipamentos} />
        </div>
      </section>

      <SecaoCtaFinal
        titulo={CONTEUDO_PAGINA_TECNOLOGIA.tituloFechamento}
        descricao={CONTEUDO_PAGINA_TECNOLOGIA.descricaoFechamento}
        rotuloBotao={CONTEUDO_PAGINA_TECNOLOGIA.rotuloBotaoFechamento}
        assuntoWhatsApp="uma solução técnica personalizada"
        origemRastreamento="tecnologia_closing_cta"
      />
    </main>
  );
}
