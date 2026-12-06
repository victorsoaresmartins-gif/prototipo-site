import Image from "next/image";

interface PropriedadesQuadroImagem {
  caminho?: string;
  textoAlternativo: string;
  legendaPlaceholder: string;
  legenda?: string;
  classeProporcao?: string;
  tamanhos?: string;
  precarregar?: boolean;
  comBorda?: boolean;
}

export function QuadroImagem({
  caminho,
  textoAlternativo,
  legendaPlaceholder,
  legenda,
  classeProporcao = "aspect-[4/3]",
  tamanhos = "(max-width: 1024px) 100vw, 48vw",
  precarregar = false,
  comBorda = false,
}: PropriedadesQuadroImagem) {
  const classeMoldura = comBorda
    ? "overflow-hidden bg-[#EDF1F8] border border-[#151B2B]"
    : "overflow-hidden bg-[#EDF1F8]";

  if (!caminho) {
    return (
      <figure className={classeMoldura}>
        <div
          role="img"
          aria-label={textoAlternativo}
          className={`flex items-center justify-center w-full px-6 text-center bg-[#EDF1F8] ${classeProporcao}`}
        >
          <span className="caption-mono text-[#2C3344]">
            {legendaPlaceholder}
          </span>
        </div>
        {legenda && (
          <figcaption className="px-4 py-2.5 caption-mono text-[#2C3344] bg-white border-t border-[#151B2B]/15">
            {legenda}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={classeMoldura}>
      <div className={`relative w-full bg-[#EDF1F8] ${classeProporcao}`}>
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
      {legenda && (
        <figcaption className="px-4 py-2.5 caption-mono text-[#2C3344] bg-white border-t border-[#151B2B]/15">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}
