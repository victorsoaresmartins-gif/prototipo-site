import type { Metadata } from "next";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { ListaEditorialEquipamentos } from "@/components/ListaEditorialEquipamentos";
import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { Selo } from "@/components/ui/Selo";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";
import { SEO_PAGINAS } from "@/content/site";
import {
  CONTEUDO_PAGINA_TECNOLOGIA,
  LISTA_EQUIPAMENTOS,
} from "@/content/tecnologia";
import { buscarServicoPorSlug } from "@/content/servicos";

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
      <section className="relative overflow-hidden bg-[#0B0D14] text-white">
        <MarcaPrisma
          corPrincipal="#1D277A"
          corBarra="#2B389E"
          className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[340px] opacity-25 select-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-14 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[
              { rotulo: "Início", caminho: "/" },
              { rotulo: "Tecnologia" },
            ]}
          />
          <Selo tom="escuro">Frota própria</Selo>
          <h1 className="max-w-3xl mt-3 heading-1 text-white">
            {CONTEUDO_PAGINA_TECNOLOGIA.titulo}
          </h1>
          <p className="max-w-2xl mt-3 body-lead text-[#C9D2F5]">
            {CONTEUDO_PAGINA_TECNOLOGIA.introducao}
          </p>
        </div>
      </section>

      <section className="bg-[#F4F4F1]">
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
