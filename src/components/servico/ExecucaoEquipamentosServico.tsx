import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { RegistroServico } from "@/content/catalogo/servicos";
import { listarEquipamentosPorSlugs } from "@/content/catalogo/tecnologia";
import { Selo } from "@/components/ui/Selo";

interface PropriedadesExecucaoEquipamentosServico {
  servico: RegistroServico;
}

export function ExecucaoEquipamentosServico({
  servico,
}: PropriedadesExecucaoEquipamentosServico) {
  const equipamentosUtilizados = servico.slugsEquipamentos
    ? listarEquipamentosPorSlugs(servico.slugsEquipamentos)
    : [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div
          className={
            equipamentosUtilizados.length > 0
              ? "lg:col-span-6"
              : "lg:col-span-8"
          }
        >
          <Selo tom="azul">Execução em campo e escritório</Selo>
          <h2 className="mt-2 titulo3 text-tinta">Como é feito</h2>
          <p className="mt-3 corpo3 text-corpo">{servico.comoEFeito}</p>
        </div>

        {equipamentosUtilizados.length > 0 && (
          <div className="lg:col-span-6">
            <Selo tom="azul">Tecnologia própria</Selo>
            <h2 className="mt-2 titulo3 text-tinta">
              Equipamentos usados
            </h2>
            <ul className="flex flex-col gap-3 mt-4">
              {equipamentosUtilizados.map((equipamento) => (
                <li key={equipamento.slug}>
                  <Link
                    href={`/tecnologia#${equipamento.slug}`}
                    className="group flex items-center justify-between gap-4 p-4 bg-white border border-tinta/20 transition-colors duration-150 hover:border-tinta hover:bg-papel"
                  >
                    <div>
                      <p className="subtitulo3 text-tinta group-hover:text-cobalto">
                        {equipamento.nome}
                      </p>
                      <p className="mt-0.5 legendaMono text-cobalto">
                        {equipamento.categoria}
                      </p>
                    </div>
                    <ArrowRightIcon
                      size={18}
                      weight="bold"
                      className="shrink-0 text-tinta transition-transform duration-150 group-hover:translate-x-1 group-hover:text-cobalto"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
