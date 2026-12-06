export interface PerguntaFrequente {
  id: string;
  pergunta: string;
  resposta: string;
}

export const CONTEUDO_CONTATO = {
  titulo: "Contato",
  introducao:
    "Fale diretamente com a nossa equipe pelo WhatsApp para agilizar seu orçamento, ou preencha o formulário abaixo para organizar os dados do seu projeto.",
  opcoesServicoFormulario: [
    "Topografia",
    "Laser Scanning",
    "Batimetria",
    "Georreferenciamento",
    "Locação de Obras",
    "Aerofotogrametria",
    "Engenharia e Construção",
    "Incorporação",
    "Outro",
  ],
  tituloPerguntas: "Perguntas frequentes",
  introducaoPerguntas:
    "Reunimos as principais dúvidas sobre orçamento, execução em campo, entregáveis e abrangência da Quadrat.",
  perguntas: [
    {
      id: "contato-preco",
      pergunta: "Do que depende o preço do orçamento?",
      resposta:
        "O orçamento considera a dimensão da área, a complexidade do relevo, o acesso ao local, a tecnologia indicada (GNSS, estação total, drone LiDAR, laser scanner ou batimetria) e os entregáveis solicitados.",
    },
    {
      id: "contato-prazo",
      pergunta: "Qual é o prazo de entrega do levantamento?",
      resposta:
        "O prazo é definido na proposta conforme o tamanho da área e o nível de detalhamento técnico. Após o levantamento em campo, iniciamos imediatamente o processamento e a conferência em escritório.",
    },
    {
      id: "contato-fora-pr",
      pergunta: "A Quadrat atende fora do Paraná?",
      resposta:
        "Sim. Embora nossa base esteja em São José dos Pinhais, PR, atendemos obras e empreendimentos em todo o território nacional, com histórico de atuação em 7 estados.",
    },
    {
      id: "contato-visita-campo",
      pergunta: "Como funciona a visita de campo?",
      resposta:
        "Após a aprovação da proposta, agendamos a mobilização da equipe técnica com os equipamentos adequados. Em campo, realizamos a coleta dos pontos, marcos e registros necessários com conferência de qualidade antes de encerrar.",
    },
    {
      id: "contato-precisao",
      pergunta: "O que significa precisão centimétrica na prática?",
      resposta:
        "Significa que as coordenadas e cotas obtidas têm margem de erro na casa dos centímetros ou milímetros, conforme o método adotado. Isso evita desvios em escavações, fundações, divisas e projetos arquitetônicos.",
    },
    {
      id: "contato-documentos",
      pergunta: "Quais documentos eu recebo ao final do serviço?",
      resposta:
        "Entregamos os arquivos técnicos compatíveis com os softwares de engenharia e arquitetura (como DWG, DXF, PDF, nuvem de pontos ou ortomosaicos), memoriais descritivos quando aplicável e ART registrada.",
    },
    {
      id: "contato-dados",
      pergunta: "Como são tratados os dados e arquivos do meu projeto?",
      resposta:
        "Todas as plantas, coordenadas, matrículas e documentos compartilhados são mantidos em sigilo técnico e utilizados exclusivamente para a execução do serviço contratado.",
    },
    {
      id: "contato-cancelamento",
      pergunta: "Como funciona cancelamento ou reagendamento?",
      resposta:
        "Reagendamentos por clima ou logística de canteiro são combinados diretamente com nossa equipe técnica com antecedência. Condições específicas de cancelamento ficam claras na proposta comercial.",
    },
    {
      id: "contato-so-topografia",
      pergunta: "Posso contratar somente o serviço de topografia?",
      resposta:
        "Sim. Topografia, Engenharia e Construção e Incorporação funcionam como frentes independentes. Você pode contratar exclusivamente o levantamento topográfico ou técnico que precisar.",
    },
  ] as PerguntaFrequente[],
} as const;
