import { WhatsappLogoIcon } from "@phosphor-icons/react";
import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";
import { QuadroImagem } from "@/components/QuadroImagem";
import { montarLinkWhatsApp } from "@/content/site";
import type { RegistroServico } from "@/content/catalogo/servicos";
import { registrarEvento } from "@/lib/rastreamento";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";

interface PropriedadesCabecalhoServico {
  servico: RegistroServico;
}

export function CabecalhoServico({ servico }: PropriedadesCabecalhoServico) {
  const linkWhatsAppServico = montarLinkWhatsApp(servico.assuntoWhatsApp);
  const rotuloArea =
    servico.grupo === "geotecnologia"
      ? "Topografia e geotecnologia"
      : "Engenharia e Incorporação";

  return (
    <section className="relative overflow-hidden bg-tinta text-white">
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
            <h1 className="mt-3 titulo1 text-white">{servico.titulo}</h1>
            <p className="mt-4 corpoDestaque text-azulGelo">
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
  );
}
