import { CheckCircleIcon } from "@phosphor-icons/react";
import type { RegistroServico } from "@/content/catalogo/servicos";
import { Selo } from "@/components/ui/Selo";

interface PropriedadesEscopoServico {
  servico: RegistroServico;
}

export function EscopoServico({ servico }: PropriedadesEscopoServico) {
  return (
    <section className="bg-papel">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Selo tom="azul">Escopo técnico</Selo>
            <h2 className="mt-2 titulo3 text-tinta">
              O que está incluso
            </h2>
            <ul className="mt-5 border-t-2 border-tinta divide-y divide-tinta/15">
              {servico.checklistIncluso.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5">
                  <CheckCircleIcon
                    size={20}
                    weight="fill"
                    className="shrink-0 mt-0.5 text-cobalto"
                    aria-hidden="true"
                  />
                  <span className="corpo3 text-tinta">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Selo tom="azul">Entregáveis</Selo>
            <h2 className="mt-2 titulo3 text-tinta">
              O que você recebe
            </h2>
            <ul className="mt-5 border-t-2 border-tinta divide-y divide-tinta/15">
              {servico.oQueVoceRecebe.map((entregavel, indice) => (
                <li
                  key={entregavel}
                  className="flex items-start gap-3.5 py-3.5"
                >
                  <span className="shrink-0 mt-0.5 text-sm font-semibold numeroIndicador text-cobalto">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  <span className="corpo3 text-corpo">{entregavel}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
