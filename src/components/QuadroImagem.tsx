import Image from "next/image";

interface PropriedadesQuadroImagem {
  caminho?: string;
  textoAlternativo: string;
  legendaPlaceholder: string;
  classeProporcao?: string;
  tamanhos?: string;
  precarregar?: boolean;
  comBorda?: boolean;
}

export function QuadroImagem({
  caminho,
  textoAlternativo,
  legendaPlaceholder,
  classeProporcao = "aspect-[4/3]",
  tamanhos = "(max-width: 1024px) 100vw, 48vw",
  precarregar = false,
  comBorda = false,
}: PropriedadesQuadroImagem) {
  const classeMoldura = comBorda
    ? "overflow-hidden bg-papelAzul border border-grafite"
    : "overflow-hidden bg-papelAzul";

  if (!caminho) {
    return (
      <figure className={classeMoldura}>
        <div
          role="img"
          aria-label={textoAlternativo}
          className={`flex items-center justify-center w-full px-6 text-center bg-papelAzul ${classeProporcao}`}
        >
          <span className="legendaMono text-ardosia">
            {legendaPlaceholder}
          </span>
        </div>
      </figure>
    );
  }

  return (
    <figure className={classeMoldura}>
      <div className={`relative w-full bg-papelAzul ${classeProporcao}`}>
        <Image
          src={caminho}
          alt={textoAlternativo}
          fill
          preload={precarregar}
          loading={precarregar ? "eager" : "lazy"}
          sizes={tamanhos}
          className="object-cover object-center"
        />
      </div>
    </figure>
  );
}
