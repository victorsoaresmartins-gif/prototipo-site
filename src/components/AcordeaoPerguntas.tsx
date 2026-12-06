"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { CaretDownIcon } from "@phosphor-icons/react";

interface ItemPergunta {
  id: string;
  pergunta: string;
  resposta: string;
}

interface PropriedadesAcordeaoPerguntas {
  itens: readonly ItemPergunta[];
}

export function AcordeaoPerguntas({
  itens,
}: PropriedadesAcordeaoPerguntas) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="border-t-2 border-tinta"
    >
      {itens.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="border-b border-tinta/20 transition-colors duration-200 data-[state=open]:border-tinta"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex items-center justify-between gap-4 w-full min-h-15 py-4 text-left transition-colors duration-200 hover:text-cobalto">
              <span className="subtitulo2 text-tinta group-hover:text-cobalto">
                {item.pergunta}
              </span>
              <CaretDownIcon
                size={18}
                weight="bold"
                aria-hidden="true"
                className="shrink-0 text-tinta transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-cobalto"
              />
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Content className="acordeao-conteudo overflow-hidden">
            <div className="pb-5 pr-8">
              <p className="corpo3 text-corpo">{item.resposta}</p>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
