import Link from "next/link";
import { ArrowLeftIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { DADOS_SITE, montarLinkWhatsApp } from "@/content/site";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";

export default function PaginaNaoEncontrada() {
  return (
    <main
      id="conteudo-principal"
      className="flex flex-col justify-center min-h-[70vh] bg-[#F4F4F1]"
    >
      <div className="max-w-7xl mx-auto w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="chanfro-quadrat max-w-xl p-8 bg-white border-2 border-[#0B0D14]">
          <Selo tom="azul">Erro 404</Selo>
          <h1 className="mt-3 heading-1 text-[#0B0D14]">
            Página não encontrada.
          </h1>
          <p className="mt-3 body-lead text-[#252833]">
            O endereço acessado não existe ou foi movido. Retorne à página
            inicial da {DADOS_SITE.nomeMarca} ou entre em contato pelo WhatsApp.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <Link
              href="/"
              className={classeBotao({ variante: "primario", tamanho: "md" })}
            >
              <ArrowLeftIcon size={18} weight="bold" aria-hidden="true" />
              <span>Voltar ao início</span>
            </Link>

            <a
              href={montarLinkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className={classeBotao({ variante: "secundario", tamanho: "md" })}
            >
              <WhatsappLogoIcon size={18} weight="fill" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
