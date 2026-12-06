"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { CaretDownIcon } from "@phosphor-icons/react";

export interface ItemPergunta {
  id: string;
  pergunta: string;
  resposta: string;
}

interface PropriedadesAcordeaoPerguntas {
  itens: readonly ItemPergunta[];
  abrirPrimeiroPorPadrao?: boolean;
}

export function AcordeaoPerguntas({
  itens,
  abrirPrimeiroPorPadrao = false,
}: PropriedadesAcordeaoPerguntas) {
  const valorInicial =
    abrirPrimeiroPorPadrao && itens.length > 0 ? itens[0].id : undefined;

  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue={valorInicial}
      className="border-t-2 border-[#0B0D14]"
    >
      {itens.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="border-b border-[#0B0D14]/20 transition-colors duration-200 data-[state=open]:border-[#0B0D14]"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex items-center justify-between gap-4 w-full min-h-15 py-4 text-left transition-colors duration-200 hover:text-[#1D277A]">
              <span className="title-2 text-[#0B0D14] group-hover:text-[#1D277A]">
                {item.pergunta}
              </span>
              <CaretDownIcon
                size={18}
                weight="bold"
                aria-hidden="true"
                className="shrink-0 text-[#0B0D14] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#1D277A]"
              />
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Content className="acordeao-conteudo overflow-hidden">
            <div className="pb-5 pr-8">
              <p className="body-3 text-[#252833]">{item.resposta}</p>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
