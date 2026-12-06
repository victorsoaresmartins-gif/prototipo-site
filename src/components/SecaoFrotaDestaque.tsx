import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTEUDO_INICIO } from "@/content/inicio";
import type { RegistroEquipamento } from "@/content/tecnologia";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";

interface PropriedadesSecaoFrotaDestaque {
  equipamentos: RegistroEquipamento[];
}

export function SecaoFrotaDestaque({
  equipamentos,
}: PropriedadesSecaoFrotaDestaque) {
  if (equipamentos.length === 0) return null;

  const [destaquePrincipal, ...outrosEquipamentos] = equipamentos;

  return (
    <section aria-labelledby="home-fleet-heading" className="bg-[#F4F4F1]">
      <div className="max-w-7xl mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Selo tom="azul">{CONTEUDO_INICIO.frotaDestaque.sobretitulo}</Selo>
            <h2
              id="home-fleet-heading"
              className="mt-3 heading-2 text-[#0B0D14]"
            >
              {CONTEUDO_INICIO.frotaDestaque.titulo}
            </h2>
            <p className="mt-2.5 body-3 text-[#252833]">
              {CONTEUDO_INICIO.frotaDestaque.introducao}
            </p>
          </div>

          <Link
            href="/tecnologia"
            className={classeBotao({
              variante: "secundario",
              tamanho: "sm",
              className: "shrink-0",
            })}
          >
            <span>{CONTEUDO_INICIO.frotaDestaque.rotuloVerTodos}</span>
            <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Equipamento principal em composição editorial ampla */}
        <div className="mt-10">
          <Link
            href={`/tecnologia#${destaquePrincipal.slug}`}
            className="group relative block overflow-hidden bg-[#0B0D14]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative overflow-hidden aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
                {destaquePrincipal.imagem && (
                  <Image
                    src={destaquePrincipal.imagem}
                    alt={destaquePrincipal.textoAlternativoImagem}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-6 bg-[#0B0D14] text-white sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <span className="caption-mono-medium uppercase tracking-wider text-[#8B9CF0]">
                    {destaquePrincipal.categoria}
                  </span>
                  <h3 className="mt-2 heading-3 text-white">
                    {destaquePrincipal.nome}
                  </h3>
                  <p className="mt-3 body-6 text-[#C9D2F5]">
                    {destaquePrincipal.resumo}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-white/15">
                  <span className="title-4 text-white">
                    Ver ficha técnica completa
                  </span>
                  <ArrowRightIcon
                    size={16}
                    weight="bold"
                    className="text-[#8B9CF0] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Demais 3 sensores reais com legenda integrada sobre a foto */}
        <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-3">
          {outrosEquipamentos.map((equipamento) => (
            <Link
              key={equipamento.slug}
              href={`/tecnologia#${equipamento.slug}`}
              className="group relative flex flex-col justify-end overflow-hidden aspect-[4/3] bg-[#0B0D14]"
            >
              {equipamento.imagem && (
                <Image
                  src={equipamento.imagem}
                  alt={equipamento.textoAlternativoImagem}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-[#0B0D14]/45 to-transparent"
              />

              <div className="relative z-10 p-5">
                <span className="caption-mono-medium uppercase tracking-wider text-[#9EADF5]">
                  {equipamento.categoria}
                </span>
                <h3 className="mt-1 heading-5 text-white">
                  {equipamento.nome}
                </h3>
                <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold uppercase tracking-wider text-[#DCE3FA] transition-colors duration-150 group-hover:text-white">
                  <span>Ver detalhes</span>
                  <ArrowRightIcon
                    size={13}
                    weight="bold"
                    className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
