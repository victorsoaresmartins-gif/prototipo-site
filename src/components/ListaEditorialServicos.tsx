import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { RegistroServico } from "@/content/catalogo/servicos";

interface PropriedadesListaEditorialServicos {
  servicos: RegistroServico[];
  rotuloPrevia?: string;
}

export function ListaEditorialServicos({
  servicos,
  rotuloPrevia,
}: PropriedadesListaEditorialServicos) {
  if (servicos.length === 0) return null;

  const classeGrid =
    servicos.length === 2
      ? "grid grid-cols-1 gap-6 md:grid-cols-2"
      : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={classeGrid}>
      {servicos.map((servico) => (
        <Link
          key={servico.slug}
          href={`/servicos/${servico.slug}`}
          className="group flex flex-col h-full overflow-hidden bg-white border border-tinta/20 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-tinta"
        >
          <div className="relative overflow-hidden w-full aspect-[16/10] bg-tinta">
            {servico.imagem ? (
              <Image
                src={servico.imagem}
                alt={servico.textoAlternativoImagem}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full px-5 text-center bg-papelEscuro">
                <span className="legendaMono text-corpo">
                  {servico.legendaPlaceholderImagem}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            {rotuloPrevia && (
              <span className="legendaMonoMedia uppercase tracking-wider text-cobalto">
                {rotuloPrevia}
              </span>
            )}

            <h3 className="mt-1.5 titulo4 text-tinta transition-colors duration-150 group-hover:text-cobalto">
              {servico.titulo}
            </h3>

            <p className="mt-2 corpo6 text-corpo">
              {servico.descricaoCurta}
            </p>

            <div className="flex items-center justify-between gap-3 mt-auto pt-4 border-t border-tinta/15">
              <span className="subtitulo4 text-tinta transition-colors duration-150 group-hover:text-cobalto">
                Explorar serviço
              </span>
              <ArrowRightIcon
                size={16}
                weight="bold"
                className="shrink-0 text-tinta transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-cobalto"
                aria-hidden="true"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
