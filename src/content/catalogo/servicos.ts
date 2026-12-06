export type GrupoServico = "geotecnologia" | "engenharia-incorporacao";

export interface PerguntaServico {
  id: string;
  pergunta: string;
  resposta: string;
}

export interface RegistroServico {
  slug: string;
  titulo: string;
  grupo: GrupoServico;
  descricaoCurta: string;
  assuntoWhatsApp: string;
  imagem?: string;
  textoAlternativoImagem: string;
  legendaPlaceholderImagem: string;
  oQueE: string;
  paraQuemEQuandoContratar: string;
  checklistIncluso: string[];
  comoEFeito: string;
  slugsEquipamentos?: string[]; // Omitido em Engenharia e Construção e em Incorporação
  oQueVoceRecebe: string[];
  perguntas: PerguntaServico[];
  tituloSeo: string;
  descricaoSeo: string;
}

export const GRUPOS_SERVICOS: Record<
  GrupoServico,
  { titulo: string; observacao?: string }
> = {
  geotecnologia: {
    titulo: "Topografia e geotecnologia",
  },
  "engenharia-incorporacao": {
    titulo: "Engenharia e Incorporação",
    observacao:
      "Áreas independentes da Quadrat, com estrutura própria e contratáveis separadamente dos serviços de topografia.",
  },
};

export const LISTA_SERVICOS: RegistroServico[] = [
  {
    slug: "topografia",
    titulo: "Topografia",
    grupo: "geotecnologia",
    descricaoCurta:
      "Levantamentos planialtimétricos e cadastrais com precisão centimétrica",
    assuntoWhatsApp: "Topografia",
    imagem: "/images/servico-topografia.png",
    textoAlternativoImagem:
      "Topógrafo da Quadrat operando estação total em campo",
    legendaPlaceholderImagem: "Foto: equipe de topografia da Quadrat em campo",
    oQueE:
      "O levantamento topográfico mapeia com exatidão as dimensões, divisas, curvas de nível, edificações, redes existentes e demais elementos físicos de um terreno urbano ou rural, servindo de base confiável para projetos e regularizações.",
    paraQuemEQuandoContratar:
      "Indicado para construtoras, incorporadoras, arquitetos, engenheiros e proprietários antes de elaborar projetos arquitetônicos, iniciar terraplenagem, aprovar plantas na prefeitura ou conferir limites de matrícula.",
    checklistIncluso: [
      "Levantamento planialtimétrico cadastral",
      "Locação de obras e projetos",
      "Apoio a projetos de engenharia",
      "Levantamentos para terraplenagem",
      "Georreferenciamento de áreas",
    ],
    comoEFeito:
      "A equipe implanta pontos de apoio georreferenciados em SIRGAS 2000, realiza a coleta em campo com receptores GNSS RTK e estação total, processa a malha de pontos em escritório e confere todos os elementos cadastrais antes da emissão final.",
    slugsEquipamentos: ["chcnav-i73", "chcnav-i93", "chcnav-cts-a100"],
    oQueVoceRecebe: [
      "Planta topográfica planialtimétrica cadastral em DWG e PDF",
      "Arquivo de pontos cotados e curvas de nível em formatos compatíveis com CAD e Civil 3D",
      "Memorial descritivo e ART registrada por responsável técnico",
    ],
    perguntas: [
      {
        id: "topografia-faq-1",
        pergunta:
          "Qual a diferença entre levantamento planimétrico e planialtimétrico?",
        resposta:
          "O planimétrico registra perímetro, área e elementos em planta. O planialtimétrico inclui também as elevações e curvas de nível do terreno, sendo essencial para projetos arquitetônicos, drenagem e terraplenagem.",
      },
      {
        id: "topografia-faq-2",
        pergunta: "O levantamento já vem compatível com prefeitura e cartório?",
        resposta:
          "Sim. Entregamos as plantas georreferenciadas no padrão exigido para aprovação municipal, projetos de engenharia ou processos de regularização, acompanhadas da respectiva ART.",
      },
      {
        id: "topografia-faq-3",
        pergunta: "Quais informações preciso enviar para pedir um orçamento?",
        resposta:
          "Basta enviar pelo WhatsApp o endereço ou localização no mapa, a área aproximada do terreno e a finalidade do levantamento (projeto, terraplenagem, retificação ou regularização).",
      },
    ],
    tituloSeo: "Topografia | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Levantamentos topográficos planialtimétricos e cadastrais com precisão centimétrica, plantas georreferenciadas e emissão de ART.",
  },
  {
    slug: "laser-scanning",
    titulo: "Laser Scanning",
    grupo: "geotecnologia",
    descricaoCurta:
      "Captura 3D de alta densidade para BIM, As Built, retrofit e engenharia reversa",
    assuntoWhatsApp: "Laser Scanning",
    imagem: "/images/servico-laser-scanning.png",
    textoAlternativoImagem:
      "Profissional da Quadrat realizando captura 3D com laser scanner em obra",
    legendaPlaceholderImagem: "Foto: captura 3D com laser scanner em edificação",
    oQueE:
      "O laser scanning 3D captura milhões de pontos por segundo de estruturas, fachadas, tubulações e ambientes internos, gerando uma réplica digital fiel em três dimensões com precisão milimétrica.",
    paraQuemEQuandoContratar:
      "Recomendado para indústrias, galpões logísticos, edifícios em retrofit, escritórios de arquitetura BIM e projetos complexos que exigem documentação As Built sem depender de medições manuais demoradas.",
    checklistIncluso: [
      "Planejamento das estações de varredura e controle de precisão",
      "Captura em campo com laser scanner 3D Leica RTC360 VIS",
      "Registro, limpeza e georreferenciamento da nuvem de pontos",
      "Preparação dos arquivos para softwares BIM e CAD",
    ],
    comoEFeito:
      "Posicionamos o laser scanner em estações estratégicas no ambiente interno e externo, registrando cada varredura em campo com o sistema visual integrado. Em escritório, unificamos e validamos a nuvem de pontos para entrega nos formatos solicitados.",
    slugsEquipamentos: ["leica-rtc360-vis"],
    oQueVoceRecebe: [
      "Nuvem de pontos registrada e limpa nos formatos RCP, E57 ou LAS",
      "Imagens panorâmicas 360° vinculadas às posições de varredura",
      "Base técnica pronta para modelagem BIM, As Built, cortes e plantas",
    ],
    perguntas: [
      {
        id: "laser-faq-1",
        pergunta: "Em quais softwares posso abrir a nuvem de pontos entregue?",
        resposta:
          "Os arquivos podem ser entregues em formatos padrão de mercado como RCP, RCS, E57 e LAS, compatíveis com Revit, AutoCAD, Civil 3D, Archicad, Navisworks e outros softwares BIM.",
      },
      {
        id: "laser-faq-2",
        pergunta: "É preciso paralisar a fábrica ou a obra durante o escaneamento?",
        resposta:
          "Na maioria dos casos não. O laser scanner realiza cada varredura em poucos minutos, permitindo planejar o trabalho com mínima interferência na rotina operacional.",
      },
      {
        id: "laser-faq-3",
        pergunta: "Vocês entregam apenas a nuvem de pontos ou também o modelo?",
        resposta:
          "Alinhamos o escopo conforme a necessidade do seu projeto: entregamos a nuvem de pontos pronta para sua equipe ou avaliamos o pacote de plantas e bases técnicas desejado.",
      },
    ],
    tituloSeo: "Laser Scanning | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Captura 3D de alta densidade com Leica RTC360 VIS para projetos BIM, documentação As Built, retrofit e engenharia reversa.",
  },
  {
    slug: "batimetria",
    titulo: "Batimetria",
    grupo: "geotecnologia",
    descricaoCurta:
      "Levantamentos hidrográficos e batimétricos em rios, lagos, barragens e portos",
    assuntoWhatsApp: "Batimetria",
    imagem: "/images/equipamento-apache-3-pro.png",
    textoAlternativoImagem:
      "Embarcação autônoma CHCNAV Apache 3 Pro em levantamento batimétrico",
    legendaPlaceholderImagem:
      "Foto: embarcação batimétrica atuando em reservatório",
    oQueE:
      "A batimetria mede a profundidade e o relevo submerso de corpos d'água, combinando ecobatímetro e posicionamento GNSS RTK para mapear o fundo com alta confiabilidade e segurança operacional.",
    paraQuemEQuandoContratar:
      "Essencial para gestores de barragens, usinas, portos, empresas de dragagem, mineradoras e estudos ambientais que precisam calcular volume de reservatórios, monitorar assoreamento ou projetar obras hidráulicas.",
    checklistIncluso: [
      "Planejamento de linhas de sondagem e apoio GNSS em margem",
      "Levantamento com embarcação não tripulada CHCNAV Apache 3 Pro",
      "Processamento de perfis, curvas batimétricas e cálculo de volumes",
      "Integração com a topografia das margens quando necessário",
    ],
    comoEFeito:
      "Operamos embarcação autônoma equipada com ecobatímetro e GNSS RTK sobre malha programada de navegação, reduzindo riscos à equipe e alcançando áreas rasas ou restritas com registro contínuo de profundidade.",
    slugsEquipamentos: ["chcnav-apache-3-pro", "chcnav-i73"],
    oQueVoceRecebe: [
      "Planta batimétrica com curvas de profundidade em DWG e PDF",
      "Modelo digital do fundo e cálculo volumétrico do reservatório",
      "Relatório técnico com memorial de coleta e ART",
    ],
    perguntas: [
      {
        id: "batimetria-faq-1",
        pergunta:
          "Qual a vantagem de usar embarcação autônoma na batimetria?",
        resposta:
          "A embarcação não tripulada aumenta a segurança operacional, acessa locais rasos ou restritos onde barcos tripulados não entram e mantém linhas de sondagem mais uniformes.",
      },
      {
        id: "batimetria-faq-2",
        pergunta: "A batimetria pode ser integrada ao levantamento das margens?",
        resposta:
          "Sim. Podemos integrar os dados submersos com topografia terrestre ou drone LiDAR nas margens para gerar uma superfície única do reservatório e entorno.",
      },
      {
        id: "batimetria-faq-3",
        pergunta: "Vocês calculam volume de assoreamento e capacidade útil?",
        resposta:
          "Sim. A partir do modelo digital do fundo e do nível de referência d'água, calculamos volumes acumulados e comparações entre campanhas periódicas.",
      },
    ],
    tituloSeo: "Batimetria | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Levantamentos batimétricos e hidrográficos com embarcação autônoma em rios, lagos, barragens, reservatórios e portos.",
  },
  {
    slug: "georreferenciamento",
    titulo: "Georreferenciamento",
    grupo: "geotecnologia",
    descricaoCurta:
      "Imóveis rurais e urbanos, em conformidade com as normas do INCRA",
    assuntoWhatsApp: "Georreferenciamento",
    imagem: "/images/equipamento-i73.png",
    textoAlternativoImagem:
      "Receptor GNSS CHCNAV i73 em campo para georreferenciamento",
    legendaPlaceholderImagem:
      "Foto: receptor GNSS em operação de georreferenciamento",
    oQueE:
      "O georreferenciamento define com precisão legal a forma, a área e a posição exata de um imóvel rural ou urbano no sistema geodésico oficial, atendendo às exigências do INCRA, do SIGEF e dos cartórios de registro.",
    paraQuemEQuandoContratar:
      "Obrigatório ou recomendado em processos de venda, desmembramento, remembramento, retificação de área, usucapião, financiamentos rurais e regularização fundiária (REURB).",
    checklistIncluso: [
      "Análise prévia de matrícula, confrontantes e documentação do imóvel",
      "Levantamento geodésico de vértices e limites com GNSS de precisão",
      "Elaboração de planta, memorial descritivo e planilhas técnicas",
      "Preparação dos arquivos para certificação no SIGEF e registro em cartório",
    ],
    comoEFeito:
      "Mapeamos todos os vértices das divisas em campo com receptores GNSS RTK e pós processados, conferimos sobreposições com imóveis vizinhos e montamos toda a documentação técnica assinada por profissional credenciado.",
    slugsEquipamentos: ["chcnav-i73", "chcnav-i93"],
    oQueVoceRecebe: [
      "Planta georreferenciada e memorial descritivo no padrão cartorial e INCRA",
      "Arquivos digitais de certificação para SIGEF e conferência de vértices",
      "ART emitida e suporte técnico junto ao cartório quando necessário",
    ],
    perguntas: [
      {
        id: "geo-faq-1",
        pergunta: "A Quadrat faz georreferenciamento tanto rural quanto urbano?",
        resposta:
          "Sim. Atuamos em imóveis rurais conforme as normas técnicas do INCRA/SIGEF e em imóveis urbanos para retificação de área, desmembramento, unificação e REURB.",
      },
      {
        id: "geo-faq-2",
        pergunta: "O que preciso ter em mãos para iniciar o georreferenciamento?",
        resposta:
          "Matrícula atualizada do imóvel, localização aproximada e, quando houver, planta anterior ou recibo do CAR. Nossa equipe orienta cada etapa pelo WhatsApp.",
      },
      {
        id: "geo-faq-3",
        pergunta: "Vocês também acompanham regularização fundiária (REURB)?",
        resposta:
          "Sim. Temos experiência consolidada em levantamentos e peças técnicas para processos de REURB, com milhares de lotes regularizados.",
      },
    ],
    tituloSeo: "Georreferenciamento | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Georreferenciamento de imóveis rurais e urbanos conforme normas do INCRA, SIGEF, cartórios e regularização fundiária REURB.",
  },
  {
    slug: "locacao-de-obras",
    titulo: "Locação de Obras",
    grupo: "geotecnologia",
    descricaoCurta:
      "Medidas do projeto transferidas para o terreno antes da escavação",
    assuntoWhatsApp: "Locação de Obras",
    imagem: "/images/hero-topografo.png",
    textoAlternativoImagem:
      "Topógrafo da Quadrat executando locação de obra em campo",
    legendaPlaceholderImagem:
      "Foto: equipe realizando locação de obra no canteiro",
    oQueE:
      "A locação de obra transfere fielmente as coordenadas, eixos, pilares, fundações, cotas de nível e alinhamentos do projeto executivo para o terreno real antes e durante a construção.",
    paraQuemEQuandoContratar:
      "Indispensável para construtoras, engenheiros de obra e proprietários no início de fundações, galpões industriais, loteamentos, vias e edificações onde qualquer desvio gera atraso e custo extra.",
    checklistIncluso: [
      "Implantação de referências de nível (RN) e marcos de controle na obra",
      "Marcação de eixos, estacas, sapatas, pilares e limites de construção",
      "Conferência de gabarito, prumo e cotas de escavação ou aterro",
      "Acompanhamento topográfico em etapas críticas da execução",
    ],
    comoEFeito:
      "Importamos o projeto executivo validado diretamente para a estação total e receptores GNSS, materializamos os pontos em campo com piquetes e marcações claras e conferimos as medidas junto ao engenheiro da obra.",
    slugsEquipamentos: ["chcnav-cts-a100", "chcnav-i73"],
    oQueVoceRecebe: [
      "Demarcação física precisa dos eixos, fundações e cotas no canteiro",
      "Relatório de conferência de locação e coordenadas implantadas",
      "ART de locação e acompanhamento conforme cronograma contratado",
    ],
    perguntas: [
      {
        id: "locacao-faq-1",
        pergunta: "Qual arquivo preciso enviar para a locação da obra?",
        resposta:
          "O projeto executivo em formato DWG ou DXF contendo implantação, eixos estruturais, fundações e cotas de referência.",
      },
      {
        id: "locacao-faq-2",
        pergunta: "Vocês fazem apenas a locação inicial ou acompanham toda a obra?",
        resposta:
          "Atendemos tanto demandas pontuais (como marcação de gabarito e fundações) quanto contratos de acompanhamento periódico ao longo da obra.",
      },
      {
        id: "locacao-faq-3",
        pergunta: "Quanto tempo antes da escavação devo agendar a locação?",
        resposta:
          "Recomendamos alinhar pelo WhatsApp alguns dias antes da entrada da equipe de fundação ou escavação, garantindo conferência prévia dos arquivos de projeto.",
      },
    ],
    tituloSeo: "Locação de Obras | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Locação topográfica de obras, fundações, pilares, eixos e cotas de nível com estação total e GNSS de precisão.",
  },
  {
    slug: "inspecoes-com-drone",
    titulo: "Aerofotogrametria",
    grupo: "geotecnologia",
    descricaoCurta:
      "Inspeções aéreas, fotogrametria e mapeamento com drones profissionais",
    assuntoWhatsApp: "Aerofotogrametria e Inspeções com Drone",
    imagem: "/images/servico-aerofotogrametria.png",
    textoAlternativoImagem:
      "Operador da Quadrat controlando drone profissional em mapeamento aéreo",
    legendaPlaceholderImagem:
      "Foto: operador da Quadrat em voo de aerofotogrametria",
    oQueE:
      "A aerofotogrametria e o mapeamento aéreo com drone combinam sensores ópticos de alta resolução e tecnologia LiDAR para levantar grandes extensões de terreno, acompanhar obras e inspecionar estruturas com rapidez e segurança.",
    paraQuemEQuandoContratar:
      "Ideal para loteamentos, propriedades rurais extensas, mineração, obras lineares, acompanhamento de evolução física de canteiros e inspeções em telhados, fachadas e torres.",
    checklistIncluso: [
      "Planejamento de voo conforme normas aeronáuticas vigentes",
      "Implantação de pontos de controle em solo com GNSS RTK",
      "Captura aérea fotogramétrica ou com sensor LiDAR Zenmuse L2",
      "Processamento de ortomosaicos, modelos digitais e relatórios visuais",
    ],
    comoEFeito:
      "Apoiamos o voo com pontos de controle georreferenciados no terreno, executamos a missão automatizada com drones DJI profissionais e processamos as imagens e nuvens LiDAR para gerar produtos cartográficos confiáveis.",
    slugsEquipamentos: ["dji-matrice-400-l2", "dji-mavic-air-2s"],
    oQueVoceRecebe: [
      "Ortomosaico georreferenciado em alta resolução (GeoTIFF e PDF)",
      "Modelo Digital de Terreno (MDT), Modelo Digital de Superfície (MDS) e curvas de nível",
      "Nuvem de pontos e relatórios de inspeção visual ou volumetria",
    ],
    perguntas: [
      {
        id: "drone-faq-1",
        pergunta: "Quando usar drone com LiDAR em vez de fotogrametria comum?",
        resposta:
          "O sensor LiDAR é especialmente indicado em áreas com vegetação densa, pois consegue registrar pontos do solo abaixo da copa das árvores, gerando um modelo de terreno muito mais fiel.",
      },
      {
        id: "drone-faq-2",
        pergunta: "O mapeamento com drone tem precisão para engenharia?",
        resposta:
          "Sim. Quando aliado a pontos de controle medidos em solo com GNSS RTK e processamento técnico criterioso, entrega precisão compatível com projetos de terraplenagem, loteamentos e acompanhamento de obras.",
      },
      {
        id: "drone-faq-3",
        pergunta: "Vocês também fazem acompanhamento mensal de evolução de obra?",
        resposta:
          "Sim. Podemos programar voos recorrentes para gerar comparativos visuais, medições de volume de corte e aterro e registros gerenciais para investidores.",
      },
    ],
    tituloSeo:
      "Aerofotogrametria e Inspeções com Drone | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Mapeamento aéreo, aerofotogrametria, LiDAR embarcado em drone e inspeções técnicas com precisão georreferenciada.",
  },
  {
    slug: "engenharia-e-construcao",
    titulo: "Engenharia e Construção",
    grupo: "engenharia-incorporacao",
    descricaoCurta: "Construção civil, reformas e gerenciamento de obras",
    assuntoWhatsApp: "Engenharia e Construção",
    imagem: undefined,
    textoAlternativoImagem:
      "Foto de obra executada pela divisão de Engenharia e Construção da Quadrat",
    legendaPlaceholderImagem:
      "Foto: obra de Engenharia e Construção acompanhada pela Quadrat",
    oQueE:
      "Frente independente da Quadrat dedicada à execução de obras civis, reformas comerciais ou residenciais e gerenciamento técnico completo de canteiros, com controle de prazo, custo e conformidade de projeto.",
    paraQuemEQuandoContratar:
      "Voltada a investidores, empresas e proprietários que buscam responsabilidade técnica dedicada para construir, reformar ou gerenciar uma obra sem sobrecarregar a própria rotina.",
    checklistIncluso: [
      "Planejamento físico, cronograma executivo e orçamento técnico",
      "Compatibilização e acompanhamento rigoroso de projetos em obra",
      "Gestão de frentes de trabalho, materiais e qualidade construtiva",
      "Relatórios periódicos de avanço e entregas documentadas",
    ],
    comoEFeito:
      "Iniciamos com a leitura detalhada dos projetos e do escopo construtivo, definimos cronograma e frentes de execução e conduzimos a obra com acompanhamento de engenharia em cada etapa até a entrega final.",
    slugsEquipamentos: undefined,
    oQueVoceRecebe: [
      "Planejamento executivo e acompanhamento de engenharia dedicado",
      "Relatórios periódicos de andamento, qualidade e etapas concluídas",
      "ART de execução ou gerenciamento e entrega formal da obra",
    ],
    perguntas: [
      {
        id: "engenharia-faq-1",
        pergunta:
          "Posso contratar Engenharia e Construção de forma independente da Topografia?",
        resposta:
          "Sim. Engenharia e Construção possui estrutura própria e pode ser contratada separadamente ou de forma integrada, conforme o que seu projeto exigir.",
      },
      {
        id: "engenharia-faq-2",
        pergunta: "Vocês atuam em obras residenciais e comerciais?",
        resposta:
          "Avaliamos cada projeto conforme escopo, localização e prazo. Envie os detalhes ou projetos preliminares pelo WhatsApp para conversarmos sobre viabilidade.",
      },
      {
        id: "engenharia-faq-3",
        pergunta: "Como solicitar uma avaliação para minha obra ou reforma?",
        resposta:
          "Entre em contato pelo WhatsApp informando o tipo de obra, cidade e estágio atual dos projetos para agendar uma conversa técnica.",
      },
    ],
    tituloSeo: "Engenharia e Construção | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Construção civil, reformas e gerenciamento técnico de obras com acompanhamento de engenharia da Quadrat.",
  },
  {
    slug: "incorporacao",
    titulo: "Incorporação",
    grupo: "engenharia-incorporacao",
    descricaoCurta:
      "Empreendimentos imobiliários próprios, da concepção à entrega",
    assuntoWhatsApp: "Incorporação",
    imagem: undefined,
    textoAlternativoImagem:
      "Foto de empreendimento desenvolvido pela área de Incorporação da Quadrat",
    legendaPlaceholderImagem:
      "Foto: empreendimento da área de Incorporação da Quadrat",
    oQueE:
      "Frente independente voltada ao desenvolvimento de empreendimentos imobiliários próprios, integrando estudo de viabilidade de terreno, concepção de produto, aprovações legais e acompanhamento até a entrega.",
    paraQuemEQuandoContratar:
      "Direcionada a proprietários de áreas com potencial de desenvolvimento, investidores e parceiros interessados em empreendimentos estruturados com base técnica e jurídica sólida.",
    checklistIncluso: [
      "Estudo de viabilidade técnica, urbanística e comercial da área",
      "Coordenação de projetos legais, aprovações e documentação",
      "Estruturação do empreendimento com foco em qualidade construtiva",
      "Acompanhamento completo até a entrega final do produto",
    ],
    comoEFeito:
      "Cada empreendimento nasce de uma avaliação criteriosa do terreno, do potencial construtivo e da demanda regional, passando por planejamento técnico rigoroso em todas as fases de desenvolvimento.",
    slugsEquipamentos: undefined,
    oQueVoceRecebe: [
      "Análise técnica transparente do potencial do terreno ou parceria",
      "Estruturação documental e acompanhamento de aprovações",
      "Empreendimento conduzido com rigor técnico da concepção à entrega",
    ],
    perguntas: [
      {
        id: "incorporacao-faq-1",
        pergunta: "A área de Incorporação aceita propostas de permuta ou parceria em terrenos?",
        resposta:
          "Analisamos oportunidades de áreas com bom potencial urbanístico. Envie a localização e as informações básicas do terreno pelo WhatsApp para avaliação inicial.",
      },
      {
        id: "incorporacao-faq-2",
        pergunta:
          "A Incorporação é separada dos serviços prestados de Topografia?",
        resposta:
          "Sim. A frente de Incorporação atua com estrutura própria e independente dos serviços técnicos prestados pela Quadrat a clientes externos.",
      },
      {
        id: "incorporacao-faq-3",
        pergunta: "Como entrar em contato com a equipe de Incorporação?",
        resposta:
          "Fale conosco pelo WhatsApp indicando o assunto Incorporação para direcionarmos o atendimento à equipe responsável.",
      },
    ],
    tituloSeo: "Incorporação | Quadrat Engenharia e Topografia",
    descricaoSeo:
      "Desenvolvimento de empreendimentos imobiliários próprios pela frente de Incorporação da Quadrat, da concepção à entrega.",
  },
];

export function buscarServicoPorSlug(slug: string): RegistroServico | undefined {
  return LISTA_SERVICOS.find((servico) => servico.slug === slug);
}

export function listarServicosPorGrupo(grupo: GrupoServico): RegistroServico[] {
  return LISTA_SERVICOS.filter((servico) => servico.grupo === grupo);
}
