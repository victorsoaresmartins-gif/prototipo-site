import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/estilos";

const variantesBotao = cva(
  "inline-flex items-center justify-center gap-2 font-semibold rounded-none transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variante: {
        primario:
          "text-white bg-cobalto border border-tinta hover:bg-tinta",
        whatsapp:
          "text-white bg-sucessoBotao border border-sucessoBotaoBorda hover:bg-sucessoBotaoHover",
        secundario:
          "text-tinta bg-white border border-tinta hover:bg-tinta hover:text-white",
        claro:
          "text-tinta bg-white border border-white hover:bg-azulPalido hover:border-azulPalido",
        contornoClaro:
          "text-white bg-transparent border border-white/60 hover:bg-white hover:text-tinta hover:border-white",
        fantasma:
          "text-tinta bg-transparent hover:bg-papelEscuro",
      },
      tamanho: {
        sm: "min-h-10 px-4 py-2 text-sm leading-5",
        md: "min-h-12 px-6 py-3 text-base leading-6",
        lg: "min-h-12 px-7 py-3.5 text-base leading-6",
      },
    },
    defaultVariants: {
      variante: "primario",
      tamanho: "md",
    },
  }
);

type PropriedadesVariantesBotao = VariantProps<typeof variantesBotao>;

export function classeBotao(
  opcoes?: PropriedadesVariantesBotao & { className?: string }
) {
  return cn(
    variantesBotao({
      variante: opcoes?.variante,
      tamanho: opcoes?.tamanho,
    }),
    opcoes?.className
  );
}
