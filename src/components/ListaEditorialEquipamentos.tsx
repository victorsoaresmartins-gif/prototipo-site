import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { RegistroEquipamento } from "@/content/tecnologia";
import { QuadroImagem } from "./QuadroImagem";
import { Selo } from "@/components/ui/Selo";

export interface ItemEquipamentoEditorial extends RegistroEquipamento {
  servicosRelacionados: Array<{ slug: string; titulo: string }>;
}

interface PropriedadesListaEditorialEquipamentos {
  equipamentos: ItemEquipamentoEditorial[];
}

export function ListaEditorialEquipamentos({
  equipamentos,
}: PropriedadesListaEditorialEquipamentos) {
  return (
    <div className="flex flex-col gap-8">
      {equipamentos.map((equipamento, indice) => (
        <article
          key={equipamento.slug}
          id={equipamento.slug}
          className="overflow-hidden scroll-mt-24 bg-white border border-[#0B0D14]/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="bg-[#EAEAE5] border-b border-[#0B0D14]/15 lg:col-span-5 lg:border-r lg:border-b-0">
              <QuadroImagem
                caminho={equipamento.imagem}
                textoAlternativo={equipamento.textoAlternativoImagem}
                legendaPlaceholder={equipamento.legendaPlaceholderImagem}
                classeProporcao="aspect-[4/3] lg:h-full lg:aspect-auto"
                tamanhos="(max-width: 1024px) 100vw, 42vw"
                precarregar={indice === 0}
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <Selo tom="azul">{equipamento.categoria}</Selo>

                <h2 className="mt-2.5 heading-3 text-[#0B0D14]">
                  {equipamento.nome}
                </h2>

                <p className="mt-2.5 body-3 text-[#252833]">
                  {equipamento.resumo}
                </p>

                <dl className="mt-5 border-t-2 border-[#0B0D14] divide-y divide-[#0B0D14]/15">
                  {equipamento.especificacoes.map((especificacao) => (
                    <div
                      key={especificacao.rotulo}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <dt className="body-6 font-medium text-[#252833]">
                        {especificacao.rotulo}
                      </dt>
                      <dd className="text-right text-sm font-medium stat-number text-[#0B0D14]">
                        {especificacao.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {equipamento.servicosRelacionados.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#0B0D14]/15">
                  <p className="caption-mono-medium uppercase tracking-wider text-[#4D5263]">
                    Usado em
                  </p>
                  <ul className="flex flex-wrap gap-2 mt-2.5">
                    {equipamento.servicosRelacionados.map((servico) => (
                      <li key={servico.slug}>
                        <Link
                          href={`/servicos/${servico.slug}`}
                          className="group inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 title-4 text-[#0B0D14] bg-white border border-[#0B0D14]/25 transition-colors duration-150 hover:bg-[#1D277A] hover:border-[#1D277A] hover:text-white"
                        >
                          <span>{servico.titulo}</span>
                          <ArrowRightIcon
                            size={14}
                            weight="bold"
                            className="transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
