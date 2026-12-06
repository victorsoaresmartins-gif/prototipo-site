import Image from "next/image";
import Link from "next/link";
import { CONTEUDO_INICIO } from "@/content/inicio";
import { Selo } from "@/components/ui/Selo";
import { classeBotao } from "@/components/ui/Botao";

export function SecaoApresentacao() {
  const { apresentacao, numeros, observacaoNumeros } = CONTEUDO_INICIO;

  return (
    <section aria-labelledby="about-home-heading" className="bg-[#F4F4F1]">
      <div className="max-w-7xl mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Fotografia real + faixa editorial sobreposta */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative overflow-hidden w-full aspect-[4/3] bg-[#0B0D14]">
                <Image
                  src={apresentacao.imagem}
                  alt={apresentacao.textoAlternativoImagem}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Bloco geométrico chanfrado sobreposto à imagem */}
              <div className="chanfro-quadrat-sm relative z-10 mt-4 p-5 bg-[#1D277A] text-white sm:w-[82%] sm:-mt-14 sm:ml-auto sm:p-6">
                <p className="caption-mono-medium uppercase tracking-wider text-[#C9D2F5]">
                  Precisão comprovada em campo
                </p>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className="stat-number-display text-white">
                      {numeros[1].valor}
                    </p>
                    <p className="mt-1 body-6 text-[#DCE3FA]">
                      {numeros[1].rotulo}
                    </p>
                  </div>
                  <div>
                    <p className="stat-number-display text-white">
                      {numeros[3].valor}
                    </p>
                    <p className="mt-1 body-6 text-[#DCE3FA]">
                      {numeros[3].rotulo}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto institucional envolvido */}
          <div className="lg:col-span-6">
            <Selo tom="azul">{apresentacao.sobretitulo}</Selo>
            <h2
              id="about-home-heading"
              className="mt-3 heading-2 text-[#0B0D14]"
            >
              {apresentacao.titulo}
            </h2>

            <div className="flex flex-col gap-4 mt-5">
              {apresentacao.paragrafos.map((paragrafo, indice) => (
                <p key={indice} className="body-3 text-[#252833]">
                  {paragrafo}
                </p>
              ))}
            </div>

            {/* Demais indicadores integrados diretamente na leitura */}
            <dl className="grid grid-cols-3 gap-4 mt-7 pt-6 border-t-2 border-[#0B0D14]">
              {[numeros[0], numeros[2], numeros[4]].map((item) => (
                <div key={item.rotulo}>
                  <dd className="text-2xl font-bold tracking-tight text-[#1D277A] sm:text-3xl">
                    {item.valor}
                  </dd>
                  <dt className="mt-1 text-xs leading-4 text-[#4D5263] sm:text-sm sm:leading-5">
                    {item.rotulo}
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-2 caption-mono text-[#4D5263]">
              [{observacaoNumeros}]
            </p>

            <div className="mt-7">
              <Link
                href="/sobre"
                className={classeBotao({ variante: "secundario", tamanho: "sm" })}
              >
                <span>{apresentacao.rotuloBotao}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
