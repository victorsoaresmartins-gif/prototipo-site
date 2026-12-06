import type { Metadata } from "next";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { SEO_PAGINAS } from "@/content/site";
import { CONTEUDO_JURIDICO } from "@/content/juridico";

export const metadata: Metadata = {
  title: SEO_PAGINAS.privacidade.titulo,
  description: SEO_PAGINAS.privacidade.descricao,
  alternates: { canonical: SEO_PAGINAS.privacidade.canonica },
  openGraph: {
    title: SEO_PAGINAS.privacidade.titulo,
    description: SEO_PAGINAS.privacidade.descricao,
    url: SEO_PAGINAS.privacidade.canonica,
  },
};

export default function PaginaPoliticaPrivacidade() {
  const { privacidade } = CONTEUDO_JURIDICO;

  return (
    <main id="conteudo-principal" className="bg-white">
      <section className="bg-[#0B0D14] text-white">
        <div className="max-w-4xl mx-auto px-4 pt-8 pb-10 sm:px-6 md:pt-10 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[
              { rotulo: "Início", caminho: "/" },
              { rotulo: privacidade.titulo },
            ]}
          />
          <p className="caption-mono-medium uppercase tracking-wider text-[#9EADF5]">
            {privacidade.rotuloAtualizacao}
          </p>
          <h1 className="mt-2 heading-1 text-white">{privacidade.titulo}</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="border-t-2 border-[#0B0D14] divide-y divide-[#0B0D14]/15">
          {privacidade.secoes.map((secao) => (
            <article key={secao.titulo} className="py-6">
              <h2 className="heading-4 text-[#0B0D14]">{secao.titulo}</h2>
              <p className="mt-2.5 body-3 text-[#252833]">{secao.corpo}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
