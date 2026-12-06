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
                      ? "caption-mono text-white/40"
                      : "caption-mono text-[#4D5263]"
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
                      ? "caption-mono text-white"
                      : "caption-mono text-[#0B0D14]"
                  }
                >
                  {item.rotulo}
                </span>
              ) : (
                <Link
                  href={item.caminho}
                  className={
                    escuro
                      ? "inline-flex items-center min-h-8 caption-mono text-[#C9D2F5] transition-colors duration-150 hover:text-white"
                      : "inline-flex items-center min-h-8 caption-mono text-[#1D277A] transition-colors duration-150 hover:text-[#0B0D14]"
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
