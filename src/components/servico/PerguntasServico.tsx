import { AcordeaoPerguntas } from "@/components/AcordeaoPerguntas";
import type { PerguntaServico } from "@/content/catalogo/servicos";
import { Selo } from "@/components/ui/Selo";

interface PropriedadesPerguntasServico {
  perguntas: PerguntaServico[];
}

export function PerguntasServico({ perguntas }: PropriedadesPerguntasServico) {
  return (
    <section className="bg-papel">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Selo tom="azul">Dúvidas</Selo>
            <h2 className="mt-2 titulo3 text-tinta">
              Perguntas frequentes
            </h2>
          </div>
          <div className="lg:col-span-8">
            <AcordeaoPerguntas itens={perguntas} />
          </div>
        </div>
      </div>
    </section>
  );
}
