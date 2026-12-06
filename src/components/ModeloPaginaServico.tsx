"use client";

import { SecaoCtaFinal } from "@/components/SecaoCtaFinal";
import { CabecalhoServico } from "@/components/servico/CabecalhoServico";
import { VisaoGeralServico } from "@/components/servico/VisaoGeralServico";
import { EscopoServico } from "@/components/servico/EscopoServico";
import { ExecucaoEquipamentosServico } from "@/components/servico/ExecucaoEquipamentosServico";
import { PerguntasServico } from "@/components/servico/PerguntasServico";
import { OutrosServicos } from "@/components/servico/OutrosServicos";
import { LISTA_SERVICOS, type RegistroServico } from "@/content/catalogo/servicos";

interface PropriedadesModeloPaginaServico {
  servico: RegistroServico;
}

export function ModeloPaginaServico({
  servico,
}: PropriedadesModeloPaginaServico) {
  const outrosServicos = LISTA_SERVICOS.filter(
    (item) => item.slug !== servico.slug
  );

  return (
    <main id="conteudo-principal" className="bg-white">
      <CabecalhoServico servico={servico} />
      <VisaoGeralServico servico={servico} />
      <EscopoServico servico={servico} />
      <ExecucaoEquipamentosServico servico={servico} />
      <PerguntasServico perguntas={servico.perguntas} />

      <SecaoCtaFinal
        titulo={`Solicitar orçamento para ${servico.titulo}`}
        descricao={`Envie a localização e os detalhes do seu projeto pelo WhatsApp para receber uma proposta técnica de ${servico.titulo}.`}
        rotuloBotao="Pedir orçamento no WhatsApp"
        assuntoWhatsApp={servico.assuntoWhatsApp}
        origemRastreamento={`service_final_${servico.slug}`}
      />

      <OutrosServicos servicos={outrosServicos} />
    </main>
  );
}
