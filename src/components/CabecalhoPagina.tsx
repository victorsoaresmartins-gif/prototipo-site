import { TrilhaNavegacao, type ItemTrilha } from "@/components/TrilhaNavegacao";
import { Selo } from "@/components/ui/Selo";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";

interface PropriedadesCabecalhoPagina {
  itensTrilha: ItemTrilha[];
  sobretitulo: string;
  titulo: string;
  introducao: string;
}

export function CabecalhoPagina({
  itensTrilha,
  sobretitulo,
  titulo,
  introducao,
}: PropriedadesCabecalhoPagina) {
  return (
    <section className="relative overflow-hidden bg-tinta text-white">
      <MarcaPrisma
        corPrincipal="#1D277A"
        corBarra="#2B389E"
        className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[340px] opacity-25 select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-14 lg:px-8">
        <TrilhaNavegacao tom="escuro" itens={itensTrilha} />
        <Selo tom="escuro">{sobretitulo}</Selo>
        <h1 className="max-w-3xl mt-3 titulo1 text-white">{titulo}</h1>
        <p className="max-w-2xl mt-3 corpoDestaque text-azulGelo">
          {introducao}
        </p>
      </div>
    </section>
  );
}
