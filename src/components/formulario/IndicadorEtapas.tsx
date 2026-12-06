import type { SituacaoFormulario } from "@/lib/validacao-formulario-orcamento";

interface PropriedadesIndicadorEtapas {
  etapa: 1 | 2;
  situacao: SituacaoFormulario;
}

export function IndicadorEtapas({
  etapa,
  situacao,
}: PropriedadesIndicadorEtapas) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-tinta/20">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`px-2.5 py-1 legendaMonoMedia ${
            etapa === 1 && situacao !== "sucesso"
              ? "text-white bg-cobalto"
              : "text-corpo bg-papel"
          }`}
        >
          Etapa 1 · Serviço e local
        </span>
        <span
          className={`px-2.5 py-1 legendaMonoMedia ${
            etapa === 2 && situacao !== "sucesso"
              ? "text-white bg-cobalto"
              : "text-corpo bg-papel"
          }`}
        >
          Etapa 2 · Seus dados
        </span>
      </div>
      <span className="legendaMonoMedia text-tinta">
        {situacao === "sucesso" ? "2 / 2" : `${etapa} / 2`}
      </span>
    </div>
  );
}
