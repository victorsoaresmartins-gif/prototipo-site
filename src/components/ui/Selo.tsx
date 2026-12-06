import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/estilos";

const variantesSelo = cva(
  "inline-flex items-center gap-2.5 legendaMonoMedia uppercase tracking-wider",
  {
    variants: {
      tom: {
        azul: "text-cobalto",
        marinho: "text-tinta",
        escuro: "text-azulGelo",
        sucesso: "px-2.5 py-1 text-sucesso bg-sucessoFundo border border-sucesso/40",
      },
    },
    defaultVariants: {
      tom: "azul",
    },
  }
);

interface PropriedadesSelo extends VariantProps<typeof variantesSelo> {
  children: React.ReactNode;
  className?: string;
}

export function Selo({ children, tom = "azul", className }: PropriedadesSelo) {
  const exibirAssinatura = tom !== "sucesso";

  return (
    <span className={cn(variantesSelo({ tom }), className)}>
      {exibirAssinatura && (
        <span aria-hidden="true" className="inline-flex items-center gap-0.5">
          <span
            className={cn(
              "inline-block w-3.5 h-2.5 -skew-x-12",
              tom === "escuro" ? "bg-white" : "bg-cobalto"
            )}
          />
          <span
            className={cn(
              "inline-block w-1 h-2.5 -skew-x-12",
              tom === "escuro" ? "bg-azulHover" : "bg-tinta"
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
}
