import { TrilhaNavegacao } from "@/components/TrilhaNavegacao";

interface SecaoJuridica {
  titulo: string;
  corpo: string;
}

interface PropriedadesModeloPaginaJuridica {
  titulo: string;
  rotuloAtualizacao: string;
  secoes: readonly SecaoJuridica[];
}

export function ModeloPaginaJuridica({
  titulo,
  rotuloAtualizacao,
  secoes,
}: PropriedadesModeloPaginaJuridica) {
  return (
    <main id="conteudo-principal" className="bg-white">
      <section className="bg-tinta text-white">
        <div className="max-w-4xl mx-auto px-4 pt-8 pb-10 sm:px-6 md:pt-10 lg:px-8">
          <TrilhaNavegacao
            tom="escuro"
            itens={[{ rotulo: "Início", caminho: "/" }, { rotulo: titulo }]}
          />
          <p className="legendaMonoMedia uppercase tracking-wider text-azulNeblina">
            {rotuloAtualizacao}
          </p>
          <h1 className="mt-2 titulo1 text-white">{titulo}</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="border-t-2 border-tinta divide-y divide-tinta/15">
          {secoes.map((secao) => (
            <article key={secao.titulo} className="py-6">
              <h2 className="titulo4 text-tinta">{secao.titulo}</h2>
              <p className="mt-2.5 corpo3 text-corpo">{secao.corpo}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
