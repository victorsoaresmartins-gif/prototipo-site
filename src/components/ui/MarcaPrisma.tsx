interface PropriedadesMarcaPrisma {
  className?: string;
  corPrincipal?: string;
  corBarra?: string;
}

/**
 * Silhueta geométrica derivada do prisma em perspectiva do logo da Quadrat.
 * Usada como grafismo discreto de fundo para ancorar a identidade visual.
 */
export function MarcaPrisma({
  className = "",
  corPrincipal = "currentColor",
  corBarra = "currentColor",
}: PropriedadesMarcaPrisma) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Prisma Q principal */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 62L206 10V248L12 204V62ZM48 85V178L148 200L104 148L122 135L170 176V56L48 85Z"
        fill={corPrincipal}
      />
      {/* Plano lateral azul */}
      <path d="M218 14L272 34V226L218 244V14Z" fill={corPrincipal} />
      {/* Barra lateral preta do logo */}
      <path d="M284 42L312 54V208L284 220V42Z" fill={corBarra} />
    </svg>
  );
}
