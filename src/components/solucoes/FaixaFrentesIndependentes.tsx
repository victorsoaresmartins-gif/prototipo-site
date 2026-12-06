import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { RegistroServico } from "@/content/catalogo/servicos";

interface PropriedadesFaixaFrentesIndependentes {
  servicos: RegistroServico[];
}

export function FaixaFrentesIndependentes({
  servicos,
}: PropriedadesFaixaFrentesIndependentes) {
  if (servicos.length === 0) return null;

  return (
    <div className="flex flex-col items-start justify-between gap-4 mt-10 pt-6 border-t border-tinta/15 md:flex-row md:items-center">
      <p className="corpo6 text-ardosiaClara">
        A Quadrat também atua em frentes independentes, contratáveis
        separadamente:
      </p>
      <div className="flex flex-wrap gap-3">
        {servicos.map((item) => (
          <Link
            key={item.slug}
            href={`/servicos/${item.slug}`}
            className="group inline-flex items-center gap-2 subtitulo4 text-tinta underline decoration-cobalto decoration-2 underline-offset-4 transition-colors duration-150 hover:text-cobalto"
          >
            <span>{item.titulo}</span>
            <ArrowRightIcon
              size={14}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
