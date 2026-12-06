import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { RegistroServico } from "@/content/catalogo/servicos";

interface PropriedadesOutrosServicos {
  servicos: RegistroServico[];
}

export function OutrosServicos({ servicos }: PropriedadesOutrosServicos) {
  return (
    <section className="bg-papel">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="titulo4 text-tinta">Outros serviços</h2>
        <ul className="grid grid-cols-1 gap-3 mt-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map((outroServico) => (
            <li key={outroServico.slug}>
              <Link
                href={`/servicos/${outroServico.slug}`}
                className="group flex items-center justify-between gap-3 h-full p-4 bg-white border border-tinta/20 transition-colors duration-150 hover:border-tinta"
              >
                <span className="subtitulo4 text-tinta group-hover:text-cobalto">
                  {outroServico.titulo}
                </span>
                <ArrowRightIcon
                  size={16}
                  weight="bold"
                  className="shrink-0 text-tinta transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cobalto"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
