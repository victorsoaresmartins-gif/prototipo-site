"use client";

import { motion, useReducedMotion } from "motion/react";
import { CONTEUDO_INICIO } from "@/content/paginas/inicio";
import { Selo } from "@/components/ui/Selo";
import { MarcaPrisma } from "@/components/ui/MarcaPrisma";
import { CURVA_ANIMACAO } from "@/lib/animacao";

export function SecaoTagline() {
  const prefereMovimentoReduzido = useReducedMotion();

  return (
    <section
      aria-labelledby="tagline-heading"
      className="relative overflow-hidden w-full py-16 bg-cobalto sm:py-20 lg:py-24"
    >
      <MarcaPrisma
        corPrincipal="#FFFFFF"
        corBarra="#0B0D14"
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 w-[380px] opacity-10 select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px]">
          <Selo tom="escuro">Quadrat Engenharia e Topografia</Selo>
          <h2 id="tagline-heading" className="mt-4 titulo1 text-white">
            {CONTEUDO_INICIO.tagline.linhas.map((linha, indiceLinha) => (
              <span key={indiceLinha} className="block">
                {linha.map(({ palavra, indice }) =>
                  prefereMovimentoReduzido ? (
                    <span
                      key={indice}
                      className="inline-block mr-[0.26em] last:mr-0"
                    >
                      {palavra}
                    </span>
                  ) : (
                    <motion.span
                      key={indice}
                      initial={{ opacity: 0.25 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.55,
                        delay: indice * 0.1,
                        ease: CURVA_ANIMACAO,
                      }}
                      className="inline-block mr-[0.26em] last:mr-0"
                    >
                      {palavra}
                    </motion.span>
                  )
                )}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
