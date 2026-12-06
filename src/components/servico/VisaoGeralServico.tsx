import type { RegistroServico } from "@/content/catalogo/servicos";

interface PropriedadesVisaoGeralServico {
  servico: RegistroServico;
}

export function VisaoGeralServico({ servico }: PropriedadesVisaoGeralServico) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
        <div className="pt-5 border-t-2 border-tinta">
          <h2 className="titulo3 text-tinta">O que é</h2>
          <p className="mt-3 corpo3 text-corpo">{servico.oQueE}</p>
        </div>
        <div className="pt-5 border-t-2 border-tinta">
          <h2 className="titulo3 text-tinta">
            Para quem é e quando contratar
          </h2>
          <p className="mt-3 corpo3 text-corpo">
            {servico.paraQuemEQuandoContratar}
          </p>
        </div>
      </div>
    </section>
  );
}
