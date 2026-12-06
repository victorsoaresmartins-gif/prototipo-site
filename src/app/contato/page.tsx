import type { Metadata } from "next";
import {
  ArrowUpRightIcon,
  MapPinIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { FormularioOrcamento } from "@/components/FormularioOrcamento";
import { AcordeaoPerguntas } from "@/components/AcordeaoPerguntas";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";
import { DADOS_SITE, SEO_PAGINAS, montarLinkWhatsApp } from "@/content/site";
import { CONTEUDO_CONTATO } from "@/content/contato";

export const metadata: Metadata = {
  title: SEO_PAGINAS.contato.titulo,
  description: SEO_PAGINAS.contato.descricao,
  alternates: { canonical: SEO_PAGINAS.contato.canonica },
  openGraph: {
    title: SEO_PAGINAS.contato.titulo,
    description: SEO_PAGINAS.contato.descricao,
    url: SEO_PAGINAS.contato.canonica,
  },
};

export default function PaginaContato() {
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
            itens={[{ rotulo: "Início", caminho: "/" }, { rotulo: "Contato" }]}
          />
          <Selo tom="escuro">Atendimento técnico</Selo>
          <h1 className="max-w-3xl mt-3 heading-1 text-white">
            {CONTEUDO_CONTATO.titulo}
          </h1>
          <p className="max-w-2xl mt-3 body-lead text-[#C9D2F5]">
            {CONTEUDO_CONTATO.introducao}
          </p>
        </div>
      </section>

      {/* Canais e Formulário */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="flex flex-col gap-6 pt-5 border-t-2 border-[#0B0D14] lg:col-span-5">
                <div>
                  <h2 className="heading-3 text-[#0B0D14]">Canais diretos</h2>
                  <p className="mt-1.5 body-6 text-[#252833]">
                    Atendimento imediato por WhatsApp ou e-mail comercial.
                  </p>

                  <a
                    href={montarLinkWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeBotao({
                      variante: "primario",
                      tamanho: "md",
                      className: "w-full mt-5 sm:w-auto",
                    })}
                  >
                    <WhatsappLogoIcon
                      size={20}
                      weight="fill"
                      aria-hidden="true"
                    />
                    <span>Falar pelo WhatsApp</span>
                    <ArrowUpRightIcon
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <dl className="border-t border-[#0B0D14]/20 divide-y divide-[#0B0D14]/15">
                  <div className="py-3.5">
                    <dt className="caption-mono-medium uppercase tracking-wider text-[#4D5263]">
                      WhatsApp
                    </dt>
                    <dd className="mt-1 title-3 text-[#0B0D14]">
                      <a
                        href={montarLinkWhatsApp()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B0D14] transition-colors duration-150 hover:text-[#1D277A]"
                      >
                        {DADOS_SITE.telefoneWhatsAppExibicao}
                      </a>
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="caption-mono-medium uppercase tracking-wider text-[#4D5263]">
                      E-mail
                    </dt>
                    <dd className="mt-1 title-3 text-[#0B0D14]">
                      <a
                        href={`mailto:${DADOS_SITE.email}`}
                        className="text-[#0B0D14] transition-colors duration-150 hover:text-[#1D277A]"
                      >
                        {DADOS_SITE.email}
                      </a>
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="caption-mono-medium uppercase tracking-wider text-[#4D5263]">
                      Endereço
                    </dt>
                    <dd className="mt-1 body-6 font-medium text-[#0B0D14]">
                      {DADOS_SITE.endereco.completo}
                    </dd>
                    <dd className="mt-2">
                      <a
                        href={DADOS_SITE.endereco.urlGoogleMaps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-10 button-sm text-[#1D277A] underline underline-offset-4 transition-colors duration-150 hover:text-[#0B0D14]"
                      >
                        <MapPinIcon
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                        />
                        <span>Abrir no Google Maps</span>
                        <ArrowUpRightIcon
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                        />
                      </a>
                    </dd>
                  </div>

                  <div className="pt-3.5">
                    <dt className="caption-mono-medium uppercase tracking-wider text-[#4D5263]">
                      Horário de atendimento
                    </dt>
                    <dd className="mt-1 body-6 font-medium text-[#0B0D14]">
                      {DADOS_SITE.horarioAtendimento}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <FormularioOrcamento />
              </div>
            </div>
        </div>
      </section>

      {/* Perguntas frequentes completas */}
      <section
        id="faq"
        aria-labelledby="contact-faq-heading"
        className="scroll-mt-24 bg-[#F4F4F1]"
      >
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Selo tom="azul">Central de dúvidas</Selo>
              <h2
                id="contact-faq-heading"
                className="mt-3 heading-2 text-[#0B0D14]"
              >
                {CONTEUDO_CONTATO.tituloPerguntas}
              </h2>
              <p className="mt-3 body-3 text-[#252833]">
                {CONTEUDO_CONTATO.introducaoPerguntas}
              </p>
            </div>

            <div className="lg:col-span-8">
              <AcordeaoPerguntas itens={CONTEUDO_CONTATO.perguntas} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
