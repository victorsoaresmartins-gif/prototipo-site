import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/estilos";

const variantesSelo = cva(
  "inline-flex items-center gap-2.5 caption-mono-medium uppercase tracking-wider",
  {
    variants: {
      tom: {
        azul: "text-[#1D277A]",
        marinho: "text-[#0B0D14]",
        escuro: "text-[#C9D2F5]",
        sucesso: "px-2.5 py-1 text-[#1F6B43] bg-[#E6F4EC] border border-[#1F6B43]/40",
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
              tom === "escuro" ? "bg-white" : "bg-[#1D277A]"
            )}
          />
          <span
            className={cn(
              "inline-block w-1 h-2.5 -skew-x-12",
              tom === "escuro" ? "bg-[#7D8EE8]" : "bg-[#0B0D14]"
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
}
