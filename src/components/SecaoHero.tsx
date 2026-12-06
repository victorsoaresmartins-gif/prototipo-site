"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { CONTEUDO_INICIO } from "@/content/inicio";
import { classeBotao } from "@/components/ui/Botao";
import { Selo } from "@/components/ui/Selo";

const CURVA_PONDERADA: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PILARES_APRESENTACAO = [
  "Sede em São José dos Pinhais, PR",
  "Atuação em todo o Brasil",
  "Frota própria CHCNAV, Leica e DJI",
] as const;

export function SecaoHero() {
  const { hero } = CONTEUDO_INICIO;
  const prefereMovimentoReduzido = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col justify-between overflow-hidden min-h-[78svh] bg-[#0B0D14] lg:min-h-[84svh] lg:max-h-[820px]"
    >
      {/* Vídeo de abertura em loop (ou foto estática em movimento reduzido) */}
      {prefereMovimentoReduzido ? (
        <Image
          src={hero.imagem}
          alt={hero.textoAlternativoImagem}
          fill
          preload
          loading="eager"
          sizes="100vw"
          className="-z-20 object-cover object-[76%_center] sm:object-[72%_center] lg:object-right"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={hero.imagem}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 w-full h-full object-cover object-[76%_center] sm:object-[72%_center] lg:object-right"
        >
          <source src={hero.video} type="video/mp4" />
        </video>
      )}

      {/* Véu fotográfico de contraste direcional para envolver o texto na cena */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0D14]/92 via-[#0B0D14]/68 to-[#0B0D14]/20 sm:via-[#0B0D14]/54 sm:to-[#0B0D14]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0B0D14]/85 to-transparent"
      />

      {/* Bloco principal de apresentação */}
      <div className="flex flex-1 items-center max-w-7xl w-full mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <motion.div
          initial={prefereMovimentoReduzido ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: CURVA_PONDERADA }}
          className="max-w-[600px]"
        >
          <Selo tom="escuro">{hero.sobretitulo}</Selo>

          <h1 id="hero-heading" className="mt-5 heading-1 text-white">
            {hero.titulo}
          </h1>

          <p className="mt-4 body-lead text-[#DCE2F2]">{hero.subtitulo}</p>

          <div className="mt-8">
            <Link
              href="#solucoes"
              className={classeBotao({
                variante: "claro",
                tamanho: "lg",
              })}
            >
              <span>{hero.rotuloCtaSecundario}</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Base institucional discreta centralizada */}
      <div className="border-t border-white/15 bg-[#0B0D14]/55 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
            {PILARES_APRESENTACAO.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 body-6 font-medium text-[#E8ECFA]"
              >
                <CheckCircleIcon
                  size={15}
                  weight="fill"
                  className="shrink-0 text-[#8B9CF0]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
