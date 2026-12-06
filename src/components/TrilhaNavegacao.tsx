import Link from "next/link";

export interface ItemTrilha {
  rotulo: string;
  caminho?: string;
}

interface PropriedadesTrilhaNavegacao {
  itens: ItemTrilha[];
  tom?: "claro" | "escuro";
}

export function TrilhaNavegacao({
  itens,
  tom = "claro",
}: PropriedadesTrilhaNavegacao) {
  const escuro = tom === "escuro";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2">
        {itens.map((item, indice) => {
          const ehUltimo = indice === itens.length - 1;
          return (
            <li
              key={`${item.rotulo}-${indice}`}
              className="flex items-center gap-2"
            >
              {indice > 0 && (
                <span
                  aria-hidden="true"
                  className={
                    escuro
                      ? "legendaMono text-white/40"
                      : "legendaMono text-ardosiaClara"
                  }
                >
                  /
                </span>
              )}
              {ehUltimo || !item.caminho ? (
                <span
                  aria-current={ehUltimo ? "page" : undefined}
                  className={
                    escuro
                      ? "legendaMono text-white"
                      : "legendaMono text-tinta"
                  }
                >
                  {item.rotulo}
                </span>
              ) : (
                <Link
                  href={item.caminho}
                  className={
                    escuro
                      ? "inline-flex items-center min-h-8 legendaMono text-azulGelo transition-colors duration-150 hover:text-white"
                      : "inline-flex items-center min-h-8 legendaMono text-cobalto transition-colors duration-150 hover:text-tinta"
                  }
                >
                  {item.rotulo}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
