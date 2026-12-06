export interface EspecificacaoEquipamento {
  rotulo: string;
  valor: string;
}

export interface RegistroEquipamento {
  slug: string;
  nome: string;
  categoria: string;
  resumo: string;
  imagem?: string;
  textoAlternativoImagem: string;
  legendaPlaceholderImagem: string;
  especificacoes: EspecificacaoEquipamento[];
  slugsServicosRelacionados: string[];
}

export const CONTEUDO_PAGINA_TECNOLOGIA = {
  titulo: "Tecnologia própria em campo",
  introducao:
    "Trabalhamos com equipamentos próprios, revisados e calibrados para garantir agilidade na mobilização e confiabilidade nas medições de cada projeto.",
  tituloFechamento: "Precisa combinar mais de uma tecnologia no seu projeto?",
  descricaoFechamento:
    "Converse com nossa equipe pelo WhatsApp. Avaliamos o terreno ou a estrutura e indicamos a combinação ideal de sensores para o melhor custo e precisão.",
  rotuloBotaoFechamento: "Falar com a equipe no WhatsApp",
} as const;

export const LISTA_EQUIPAMENTOS: RegistroEquipamento[] = [
  {
    slug: "chcnav-i73",
    nome: "Receptor GNSS CHCNAV i73",
    categoria: "Receptor GNSS RTK",
    resumo:
      "Receptor GNSS RTK compacto e leve, utilizado em levantamentos planialtimétricos, georreferenciamento e apoio topográfico de campo com compensação de inclinação integrada.",
    imagem: "/images/equipamento-i73.png",
    textoAlternativoImagem: "Receptor GNSS RTK CHCNAV i73 em operação de campo",
    legendaPlaceholderImagem: "Foto: Receptor GNSS CHCNAV i73 em campo",
    especificacoes: [
      { rotulo: "Precisão horizontal RTK", valor: "8 mm" },
      { rotulo: "Precisão vertical RTK", valor: "15 mm" },
      { rotulo: "Inicialização RTK", valor: "Até 30 s" },
      { rotulo: "Compensação de inclinação", valor: "Até 30° sem calibração" },
      { rotulo: "Autonomia de bateria", valor: "Até 24 h" },
    ],
    slugsServicosRelacionados: [
      "topografia",
      "georreferenciamento",
      "locacao-de-obras",
      "batimetria",
    ],
  },
  {
    slug: "chcnav-i93",
    nome: "Receptor GNSS CHCNAV i93",
    categoria: "Receptor GNSS RTK",
    resumo:
      "Receptor GNSS RTK de alta produtividade para áreas extensas e ambientes desafiadores, ampliando a confiabilidade na coleta de pontos georreferenciados.",
    imagem: undefined,
    textoAlternativoImagem: "Receptor GNSS CHCNAV i93 da Quadrat",
    legendaPlaceholderImagem: "Foto: Receptor GNSS CHCNAV i93 em campo",
    especificacoes: [
      { rotulo: "Precisão RTK", valor: "[especificação a confirmar]" },
      { rotulo: "Constelações / canais", valor: "[especificação a confirmar]" },
      {
        rotulo: "Compensação de inclinação",
        valor: "[especificação a confirmar]",
      },
      { rotulo: "Autonomia de bateria", valor: "[especificação a confirmar]" },
    ],
    slugsServicosRelacionados: ["topografia", "georreferenciamento"],
  },
  {
    slug: "chcnav-cts-a100",
    nome: "Estação Total CHCNAV CTS-A100",
    categoria: "Estação total",
    resumo:
      "Equipamento óptico e eletrônico para medições angulares e lineares rigorosas em áreas urbanas, canteiros de obras, locação de eixos e conferência estrutural.",
    imagem: undefined,
    textoAlternativoImagem: "Estação Total CHCNAV CTS-A100 sobre tripé",
    legendaPlaceholderImagem: "Foto: Estação Total CHCNAV CTS-A100 em operação",
    especificacoes: [
      { rotulo: "Precisão angular", valor: "[especificação a confirmar]" },
      { rotulo: "Alcance sem prisma", valor: "[especificação a confirmar]" },
      { rotulo: "Alcance com prisma", valor: "[especificação a confirmar]" },
      { rotulo: "Autonomia de bateria", valor: "[especificação a confirmar]" },
    ],
    slugsServicosRelacionados: ["topografia", "locacao-de-obras"],
  },
  {
    slug: "dji-mavic-air-2s",
    nome: "Drone DJI Mavic Air 2S",
    categoria: "VANT / Aerofotogrametria",
    resumo:
      "Aeronave ágil para inspeções visuais em altura, acompanhamento periódico de obras e captura fotogramétrica de áreas urbanas e industriais.",
    imagem: undefined,
    textoAlternativoImagem: "Drone DJI Mavic Air 2S utilizado em inspeções aéreas",
    legendaPlaceholderImagem: "Foto: Drone DJI Mavic Air 2S em inspeção aérea",
    especificacoes: [
      { rotulo: "Sensor de câmera", valor: "[especificação a confirmar]" },
      { rotulo: "Autonomia de voo", valor: "[especificação a confirmar]" },
      { rotulo: "Aplicação principal", valor: "[especificação a confirmar]" },
    ],
    slugsServicosRelacionados: ["inspecoes-com-drone"],
  },
  {
    slug: "dji-matrice-400-l2",
    nome: "Drone DJI Matrice 400 + LiDAR Zenmuse L2",
    categoria: "VANT com LiDAR aéreo",
    resumo:
      "Plataforma aérea profissional equipada com sensor LiDAR para mapeamento rápido de grandes áreas, penetração de vegetação densa e geração de modelos digitais precisos.",
    imagem: "/images/equipamento-matrice-400-l2.png",
    textoAlternativoImagem:
      "Drone DJI Matrice 400 com sensor LiDAR Zenmuse L2 em voo",
    legendaPlaceholderImagem:
      "Foto: DJI Matrice 400 com sensor LiDAR Zenmuse L2",
    especificacoes: [
      { rotulo: "Sensor LiDAR", valor: "[especificação a confirmar]" },
      { rotulo: "Taxa de captura", valor: "[especificação a confirmar]" },
      { rotulo: "Autonomia de voo", valor: "[especificação a confirmar]" },
      {
        rotulo: "Precisão vertical / horizontal",
        valor: "[especificação a confirmar]",
      },
    ],
    slugsServicosRelacionados: ["inspecoes-com-drone", "topografia"],
  },
  {
    slug: "chcnav-apache-3-pro",
    nome: "CHCNAV Apache 3 Pro",
    categoria: "USV de batimetria autônoma",
    resumo:
      "Embarcação não tripulada para levantamentos batimétricos seguros e precisos em rios, lagos, barragens, lagoas de rejeito e áreas de difícil acesso.",
    imagem: "/images/equipamento-apache-3-pro.png",
    textoAlternativoImagem:
      "Embarcação autônoma CHCNAV Apache 3 Pro em reservatório",
    legendaPlaceholderImagem: "Foto: CHCNAV Apache 3 Pro operando em lago",
    especificacoes: [
      {
        rotulo: "Ecobatímetro / frequência",
        valor: "[especificação a confirmar]",
      },
      {
        rotulo: "Profundidade de operação",
        valor: "[especificação a confirmar]",
      },
      { rotulo: "Autonomia", valor: "[especificação a confirmar]" },
      { rotulo: "Navegação autônoma", valor: "[especificação a confirmar]" },
    ],
    slugsServicosRelacionados: ["batimetria"],
  },
  {
    slug: "leica-rtc360-vis",
    nome: "Laser Scanner Leica RTC360 VIS",
    categoria: "Laser scanner 3D",
    resumo:
      "Scanner a laser 3D de alta velocidade com registro visual em campo, ideal para captura de nuvem de pontos densa destinada a projetos BIM, As Built e retrofit industrial.",
    imagem: "/images/equipamento-rtc360.png",
    textoAlternativoImagem:
      "Laser Scanner Leica RTC360 VIS montado em tripé dentro de obra",
    legendaPlaceholderImagem:
      "Foto: Laser Scanner Leica RTC360 VIS em captura 3D",
    especificacoes: [
      {
        rotulo: "Velocidade de varredura",
        valor: "[especificação a confirmar]",
      },
      { rotulo: "Alcance de medição", valor: "[especificação a confirmar]" },
      {
        rotulo: "Sistema VIS de registro",
        valor: "[especificação a confirmar]",
      },
      { rotulo: "Precisão 3D", valor: "[especificação a confirmar]" },
    ],
    slugsServicosRelacionados: ["laser-scanning"],
  },
];

export function buscarEquipamentoPorSlug(
  slug: string
): RegistroEquipamento | undefined {
  return LISTA_EQUIPAMENTOS.find((equipamento) => equipamento.slug === slug);
}

export function listarEquipamentosPorSlugs(
  slugs: string[]
): RegistroEquipamento[] {
  return slugs
    .map((slug) => buscarEquipamentoPorSlug(slug))
    .filter((item): item is RegistroEquipamento => Boolean(item));
}
