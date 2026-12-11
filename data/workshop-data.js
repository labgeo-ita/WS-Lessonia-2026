/**
 * ============================================================================
 * WS LESSONIA — ARQUIVO ÚNICO DE CONFIGURAÇÃO E CONTEÚDO
 * ============================================================================
 * Para atualizar o site para a próxima edição, edite APENAS este arquivo!
 * Procure os marcadores `// <--- ATUALIZE AQUI` para alterar:
 *   1. Data, horário, link de inscrição (Google Forms) e link do Google Meet
 *   2. Palestrantes, fotos (em `assets/speakers/`), títulos, resumos e Lattes
 *   3. Imagem principal (`bannerImage`) e animação TANDEM SAR (`js/tandem-bg.js`)
 *
 * Este formato JS global (`window.WORKSHOP_DATA`) funciona sem servidor de build
 * e sem problemas de CORS mesmo ao abrir `index.html` diretamente no navegador.
 * ============================================================================
 */

window.WORKSHOP_DATA = {
  event: {
    // <--- ATUALIZE AQUI: Edição e status de rascunho/placeholder
    edition: "2026",
    isDraft: false,

    // <--- ATUALIZE AQUI: Data/hora oficial no formato ISO-8601 com fuso (-03:00 BRT)
    dateISO: "2026-12-18T08:30:00-03:00",
    endISO: "2026-12-18T11:45:00-03:00",
    timezone: "America/Sao_Paulo",

    // <--- ATUALIZE AQUI: Link público do Google Forms (`viewform`)
    // Quando vazio (""), o botão de inscrição abre um modal informativo de "Em breve".
    registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe4mA_JIblCb6RgdZd6crftYJXj9RtywNGRGDZBweKioXEzLA/viewform",

    // <--- ATUALIZE AQUI: Link direto para a sala do Google Meet (quando disponível)
    meetUrl: "",

    bannerImage: "assets/banner-sar.jpg",

    venue: {
      name: {
        pt: "Instituto Tecnológico de Aeronáutica (ITA)",
        en: "Aeronautics Institute of Technology (ITA)",
      },
      room: {
        pt: "Auditório Armel Picquenard — IEI / IEE",
        en: "Armel Picquenard Auditorium — IEI / IEE",
      },
      address: "Praça Marechal Eduardo Gomes, 50 — Vila das Acácias, São José dos Campos - SP, 12228-900",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=-23.2090,-45.8752",
      wazeUrl: "https://waze.com/ul?ll=-23.2090,-45.8752&navigate=yes",
    },
  },

  i18n: {
    pt: {
      pageTitle: "WS LESSONIA 2026 — ITA | LabGeo & LabGE",
      nav: {
        about: "Sobre",
        schedule: "Programação",
        venue: "Participar",
        register: "Inscrever-se",
        menuLabel: "Abrir menu de navegação",
      },
      hero: {
        eyebrow: "ITA • IEI • IEE",
        draftBadge: "Edição 2026 • Grade preliminar (resumos pendentes em atualização)",
        titlePrefix: "WS LESSONIA",
        subtitle: "Tecnologia SAR orbital em benefício da sociedade",
        bannerAlt: "Imagem SAR Banda-X (CSI) — Evento WS LESSONIA 2026",
        ctaRegister: "Inscrever-se",
        ctaPreviewRegister: "Inscrever-se (Em breve)",
        ctaGoogleCal: "Google Calendar",
        metaDateLabel: "Data",
        metaDateValue: "18 de dezembro, 08:30 – 11:45 BRT",
        metaTimeLabel: "Horário (BRT)",
        metaTimeValue: "08:30 – 11:45",
        metaLangLabel: "Apresentação",
        metaLangValue: "Em inglês",
        metaFormatLabel: "Local (Híbrido)",
        metaFormatValue: "ITA (Presencial) + Google Meet",
      },
      about: {
        heading: "Sobre o Evento",
        p1: "O WS LESSONIA reúne pesquisadores do LabGeo (IEI-ITA) e do LabGE (IEE-ITA) para discutir ciência de fronteira utilizando dados de Radar de Abertura Sintética (SAR) orbital de altíssima resolução espacial e temporal da constelação de nanossatélites ICEYE. Os temas abrangem desde o diagnóstico de patologias em pavimentos de pistas de pouso, modelagem de alagamentos em aeroporto até o monitoramento de subsidência em obras do Metrô de São Paulo e mapeamento de fraturas em geleiras na Antártida.",
        p2: "Os projetos integradores por trás dessas pesquisas são dois Acordos de Compensação Tecnológica (OFFSET) entre o ITA e a ICEYE, associados ao Projeto LESSONIA 1 entre a Força Aérea Brasileira (FAB) e a ICEYE — com foco no desenvolvimento de algoritmos de processamento de imagens SAR (Líder: Prof. Machado) e aplicações (Líder: Prof. Arraut) de relevância para o ITA, a FAB e a sociedade.",
        p3: "Com o intuito de fomentar a evolução científica pela troca de ideias, neste ano as palestras serão de 10 min seguidas de 10 min de discussão. Ao final da última apresentação, mais 20 min de discussão geral. Fazer perguntas ou críticas construtivas será não só permitido, mas incentivado por seu papel importantíssimo na evolução científica de cada pesquisa.",
      },
      schedule: {
        heading: "Programação",
        dateBar: "Sexta-feira, 18 de dezembro",
        subtitle: "Clique no título de qualquer palestra para ver a foto do palestrante e o resumo completo.",
        draftNoticeTitle: "Programação preliminar:",
        draftNoticeBody: "As fotos de perfil, títulos e links Lattes dos palestrantes já estão atualizados; os resumos marcados como placeholder seguem em finalização.",
        tzPrefix: "Horário oficial: Brasília (BRT / UTC-3)",
        tzVisitorPrefix: "Seu fuso local detectado:",
        addGoogleCal: "Google Calendar",
        placeholderBadge: "Resumo em breve",
        lattesSlot: "Lattes CV (em breve)",
        slidesSlot: "Slides (após o evento)",
      },
      talkModal: {
        abstractHeading: "Resumo da Apresentação",
        abstractPlaceholderBadge: "Resumo em breve",
        photoPlaceholder: "Foto em breve",
        openHint: "Ver foto e resumo →",
        prevTalk: "← Anterior",
        nextTalk: "Próxima →",
        closeLabel: "Fechar",
      },
      venue: {
        heading: "Local (Evento Híbrido)",
        subtitle: "Participe presencialmente no auditório do ITA em São José dos Campos ou selecione participação online no formulário de inscrição para receber o link do Google Meet.",
        inperson: {
          badge: "Presencial",
          title: "Auditório Armel Picquenard — ITA",
          desc: "Instituto Tecnológico de Aeronáutica (ITA), São José dos Campos — SP.",
          note: "Recomenda-se inscrição prévia para liberação de acesso na portaria do DCTA/ITA.",
          btnMaps: "Ver no Google Maps",
          btnWaze: "Rotas no Waze",
        },
        meet: {
          badge: "Google Meet",
          title: "Participação Online",
          desc: "Acompanhe e interaja nas sessões de perguntas remotamente pelo Google Meet.",
          pendingNote: "Selecione \"participação online\" no formulário de inscrição para receber o link.",
          btnAction: "Abrir Formulário de Inscrição",
          btnDirect: "Entrar no Google Meet",
        },
      },
      modal: {
        title: "Inscrições para a próxima edição em breve!",
        badge: "Edição 2026 • Em preparação",
        body1: "O formulário oficial de inscrição no Google Forms para o WS LESSONIA 2026 está sendo finalizado pela organização.",
        body2: "Você já pode salvar a data (18 de dezembro, 08:30 – 11:45 BRT) no seu calendário pessoal.",
        btnClose: "Fechar",
      },
      footer: {
        organizedBy: "Organização:",
        labs: "Laboratório de Geomática (LabGeo - IEI) • Laboratório de Guerra Eletrônica (LabGE - IEE)",
        inst: "Instituto Tecnológico de Aeronáutica - ITA",
        ack: "Acordos OFFSET ITA–ICEYE vinculados ao Projeto LESSONIA 1 da Força Aérea Brasileira (FAB).",
        backToTop: "Topo ↑",
      },
    },

    en: {
      pageTitle: "WS LESSONIA 2026 — ITA | LabGeo & LabGE",
      nav: {
        about: "About",
        schedule: "Schedule",
        venue: "Location",
        register: "Register Now",
        menuLabel: "Toggle navigation menu",
      },
      hero: {
        eyebrow: "ITA • IEI • IEE",
        draftBadge: "2026 Edition • Preliminary program (remaining abstracts TBD)",
        titlePrefix: "WS LESSONIA",
        subtitle: "Orbital SAR technology for the benefit of society",
        bannerAlt: "X-Band SAR (CSI) Imagery — WS LESSONIA 2026",
        ctaRegister: "Register Now",
        ctaPreviewRegister: "Register (Coming Soon)",
        ctaGoogleCal: "Google Calendar",
        metaDateLabel: "Date",
        metaDateValue: "December 18th, 08:30 – 11:45 BRT",
        metaTimeLabel: "Time (BRT)",
        metaTimeValue: "08:30 – 11:45",
        metaLangLabel: "Presentation",
        metaLangValue: "In English",
        metaFormatLabel: "Location (Hybrid)",
        metaFormatValue: "ITA (In-person) + Google Meet",
      },
      about: {
        heading: "About the Event",
        p1: "WS LESSONIA brings together researchers from LabGeo (IEI-ITA) and LabGE (IEE-ITA) to discuss cutting-edge science using very-high spatial and temporal resolution orbital Synthetic Aperture Radar (SAR) data from the ICEYE nano-satellite constellation. Topics range from diagnosing pavement distress on runways and modeling airport flooding to monitoring ground subsidence from São Paulo Metro tunneling works and mapping glacier fractures in Antarctica.",
        p2: "The meta-projects unifying all these research endeavors are two OFFSET Agreements between ITA and ICEYE associated to the LESSONIA 1 Project between the Brazilian Air Force (FAB) and ICEYE. The aim is to use ICEYE data to develop SAR image processing algorithms (Leader: Prof. Machado) and applications (Leader: Prof. Arraut) of relevance for ITA, FAB, and society in general.",
        p3: "To foster scientific progress through the exchange of ideas, this year each talk will consist of a 10-minute presentation followed by 10 minutes of discussion. At the end of the last presentation, there will be an additional 20 minutes of general discussion. Asking questions and offering constructive criticism is not only welcome, but strongly encouraged for its vital role in advancing each research project.",
      },
      schedule: {
        heading: "Schedule",
        dateBar: "Friday, December 18",
        subtitle: "Click any talk title to open the speaker's photo card and full abstract.",
        draftNoticeTitle: "Preliminary program:",
        draftNoticeBody: "Speaker portraits, titles, and Lattes links are live; remaining placeholder abstracts are currently being finalized.",
        tzPrefix: "Official time: Brasília (BRT / UTC-3)",
        tzVisitorPrefix: "Your local timezone:",
        addGoogleCal: "Google Calendar",
        placeholderBadge: "Abstract TBD",
        lattesSlot: "Lattes CV (coming soon)",
        slidesSlot: "Slides (post-event)",
      },
      talkModal: {
        abstractHeading: "Presentation Abstract",
        abstractPlaceholderBadge: "Abstract coming soon",
        photoPlaceholder: "Photo TBD",
        openHint: "View photo & abstract →",
        prevTalk: "← Previous",
        nextTalk: "Next →",
        closeLabel: "Close",
      },
      venue: {
        heading: "Location (Hybrid Event)",
        subtitle: "Join us in person at the Armel Picquenard Auditorium (ITA, São José dos Campos) or select \"online participation\" in the registration form to receive the Google Meet link.",
        inperson: {
          badge: "In-person",
          title: "Armel Picquenard Auditorium — ITA",
          desc: "Aeronautics Institute of Technology (ITA), São José dos Campos — SP, Brazil.",
          note: "Advance registration is recommended for campus gate access at DCTA/ITA.",
          btnMaps: "Open in Google Maps",
          btnWaze: "Route via Waze",
        },
        meet: {
          badge: "Google Meet",
          title: "Online Participation",
          desc: "Follow the presentations and join live Q&A remotely via Google Meet.",
          pendingNote: "Select \"online participation\" in the registration form to receive the link.",
          btnAction: "Open Registration Form",
          btnDirect: "Join Google Meet",
        },
      },
      modal: {
        title: "Registration for the next edition opens soon!",
        badge: "2026 Edition • In preparation",
        body1: "The official Google Forms registration page for WS LESSONIA 2026 is being finalized by the organizers.",
        body2: "Meanwhile, you can save the event date (December 18th, 08:30 – 11:45 BRT) to your calendar.",
        btnClose: "Close",
      },
      footer: {
        organizedBy: "Organized by:",
        labs: "Geomatics Laboratory (LabGeo - IEI) • Electronic Warfare Lab (LabGE - IEE)",
        inst: "Aeronautics Institute of Technology - ITA",
        ack: "Conducted under the ITA–ICEYE OFFSET Agreements tied to FAB's LESSONIA 1 Project.",
        backToTop: "Top ↑",
      },
    },
  },

  /**
   * Programação oficial dos palestrantes (18/12/2026, 08:30 – 11:45 BRT)
   * Bruna -> Ezequiel -> Kaian -> Coffee Break (30 min) -> Aluizio -> Leon -> Renato (LabGE)
   * <--- ATUALIZE AQUI para trocar fotos, resumos e slides
   */
  schedule: [
    {
      id: "opening",
      startTime: "08:30",
      endTime: "08:45",
      startISO: "2026-12-18T08:30:00-03:00",
      endISO: "2026-12-18T08:45:00-03:00",
      lab: "general",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "Prof. Eduardo Moraes Arraut (ITA) / Prof. Renato Machado (ITA)",
      initials: "EA",
      photoUrls: ["assets/speakers/arraut.png", "assets/speakers/renato.png"],
      photoAlts: ["Prof. Eduardo Moraes Arraut", "Prof. Renato Machado"],
      role: {
        pt: "Abertura Institucional • Projeto LESSONIA 1 & Acordos OFFSET ITA–ICEYE",
        en: "Institutional Opening • LESSONIA 1 Project & ITA–ICEYE OFFSET Agreements",
      },
      affiliation: "Professor of Geomatics and LabGeo Coordinator (ITA) / Professor of Electronic Engineering and LabGE Coordinator (ITA)",
      lattesLinks: [
        { label: "Lattes • Prof. Arraut", url: "https://busca-cv-lattes.cnpq.br/curriculo/6644520104732336" },
        { label: "Lattes • Prof. Renato", url: "https://busca-cv-lattes.cnpq.br/curriculo/2684900317624442" },
      ],
      slidesUrl: "",
      title: {
        pt: "Opening Remarks",
        en: "Opening Remarks",
      },
      track: { pt: "Abertura", en: "Opening" },
      abstract: {
        pt: "Apresentação dos objetivos do workshop, panorama dos Acordos de Compensação Tecnológica (OFFSET) entre ITA e ICEYE associados ao Projeto LESSONIA 1 da Força Aérea Brasileira (FAB) e integração entre processamento de algoritmos SAR (LabGE) e aplicações científicas e operacionais (LabGeo).",
        en: "Welcome remarks and overview of the workshop objectives under the ITA–ICEYE OFFSET Agreements tied to the Brazilian Air Force (FAB) LESSONIA 1 Project, connecting SAR algorithm development (LabGE) and societal applications (LabGeo).",
      },
      keywords: {
        pt: ["LESSONIA 1", "ICEYE", "OFFSET", "ITA"],
        en: ["LESSONIA 1", "ICEYE", "OFFSET", "ITA"],
      },
    },
    {
      id: "talk-labgeo-1",
      startTime: "08:45",
      endTime: "09:05",
      startISO: "2026-12-18T08:45:00-03:00",
      endISO: "2026-12-18T09:05:00-03:00",
      lab: "labgeo",
      isBreak: false,
      abstractIsPlaceholder: true,
      speaker: "MSc. Bruna Bortoluzzi Miraya (LabGeo)",
      initials: "BM",
      photoUrl: "assets/speakers/bruna.png",
      role: {
        pt: "Mestre em Engenharia de Infraestrutura Aeronáutica — ITA",
        en: "MSc. in Aeronautical Infrastructure Engineering (ITA)",
      },
      affiliation: "MSc. in Aeronautical Infrastructure Engineering (ITA)",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/8818133620232586" },
      ],
      slidesUrl: "",
      title: {
        pt: "Measuring Settlement from São Paulo Line 2 Subway Perforation Using High-Resolution SAR",
        en: "Measuring Settlement from São Paulo Line 2 Subway Perforation Using High-Resolution SAR",
      },
      track: { pt: "InSAR & Infraestrutura Urbana", en: "InSAR & Urban Infrastructure" },
      abstract: {
        pt: "Resumo em elaboração: Análise da evolução temporal de recalques urbanos decorrentes das escavações da Linha 2 do Metrô de São Paulo utilizando séries temporais SAR de alta resolução. O resumo completo será atualizado em breve.",
        en: "Abstract coming soon: Monitoring ground settlement induced by São Paulo Metro Line 2 tunneling works using high-resolution SAR time series. The complete abstract will be added soon.",
      },
      keywords: {
        pt: ["InSAR", "Metrô SP Linha 2", "Subsidência Urbana", "SAR Alta Resolução"],
        en: ["InSAR", "São Paulo Line 2", "Ground Settlement", "High-Resolution SAR"],
      },
    },
    {
      id: "talk-labgeo-2",
      startTime: "09:05",
      endTime: "09:25",
      startISO: "2026-12-18T09:05:00-03:00",
      endISO: "2026-12-18T09:25:00-03:00",
      lab: "labgeo",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "MSc. Ezequiel Silva Rocha (LabGeo)",
      initials: "ER",
      photoUrl: "assets/speakers/ezequiel.png",
      role: {
        pt: "Mestre / Doutorando — LabGeo (ITA)",
        en: "MSc. / PhD. Candidate — LabGeo (ITA)",
      },
      affiliation: "MSc. • PhD. Candidate — LabGeo (ITA)",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/7922956208156198" },
      ],
      slidesUrl: "",
      title: {
        pt: "Orbital Runway Assessment Using Multi-Source SAR Data",
        en: "Orbital Runway Assessment Using Multi-Source SAR Data",
      },
      track: { pt: "Pavimentos Aeroportuários & SAR", en: "Airport Runways & SAR" },
      abstract: {
        pt: "Inspeções tradicionais de pavimentos aeroportuários exigem interdições de pista e mão de obra especializada, gerando limitações operacionais e econômicas, especialmente em localidades isoladas.\n\nPara superar esse desafio, esta pesquisa de doutorado busca desenvolver uma metodologia replicável de Sensoriamento Remoto multi-sensor para monitorar continuamente a qualidade e a infraestrutura de pistas de pouso sem interromper o tráfego aéreo. A metodologia integra imagens de Radar de Abertura Sintética (SAR) em Banda X de alta resolução, séries temporais em Banda C e levantamentos topográficos terrestres para identificar trincas e patologias texturais por meio de imageamento de sub-abertura colorizado (CSI) e rastrear subsidências de longo prazo via Interferometria de Espalhadores Persistentes (PSI), acoplando deslocamentos milimétricos acumulados a um MDE de referência de alta precisão obtido por Estação Total (além de testes com MDS derivado de radar) para manter uma superfície altimétrica atualizada.\n\nValidada na Base Aérea de Santa Maria (BASM), essa abordagem viabilizará a estimativa remota do Índice de Condição do Pavimento (PCI) para gestão proativa da infraestrutura.",
        en: "Traditional airport pavement inspections require runway closures and a specialized labor force, causing operational and economic limitations, especially in isolated places.\n\nTo overcome this, this PhD research aims to develop a replicable, multi-sensor Remote Sensing methodology to continuously monitor airport pavement quality and infrastructure without interrupting air traffic. The methodology integrates high-resolution X-band Synthetic Aperture Radar (SAR) imagery, C-band time-series data, and ground-based topographic surveys for identifying pavement cracks and textural distresses through colorized sub-aperture imaging (CSI), and tracking long-term subsidence via Persistent Scatterer Interferometry (PSI), coupling cumulative millimeter-scale displacements with a high-precision baseline DEM from Total Station surveys (and testing with the radar-derived DSM) to maintain an updated elevation surface.\n\nValidated at the Santa Maria Air Base, this framework will enable remote estimation of the Pavement Condition Index (PCI) for proactive infrastructure management.",
      },
      keywords: {
        pt: ["Pistas de Pouso", "CSI", "PSI", "PCI", "BASM", "Multi-Source SAR"],
        en: ["Runway Assessment", "CSI", "PSI", "PCI", "BASM", "Multi-Source SAR"],
      },
    },
    {
      id: "talk-labgeo-3",
      startTime: "09:25",
      endTime: "09:45",
      startISO: "2026-12-18T09:25:00-03:00",
      endISO: "2026-12-18T09:45:00-03:00",
      lab: "labgeo",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "Dr. Kaian Fernandes Shahateet (LabGeo)",
      initials: "KS",
      photoUrl: "assets/speakers/kaian.png",
      role: {
        pt: "Pesquisador — Divisão de Engenharia Civil (LabGeo / IEI-ITA)",
        en: "Researcher at the Division of Civil Engineering (ITA)",
      },
      affiliation: "Researcher at the Division of Civil Engineering (ITA)",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/5247004527593247" },
      ],
      slidesUrl: "",
      title: {
        pt: "Airspace Artificial Obstacle Height Measurement using Very-High Spatial Resolution Band-X SAR",
        en: "Airspace Artificial Obstacle Height Measurement using Very-High Spatial Resolution Band-X SAR",
      },
      track: { pt: "Espaço Aéreo & SAR Banda-X", en: "Airspace & X-Band SAR" },
      abstract: {
        pt: "Torres e antenas próximas a aeródromos representam um risco para as aeronaves. A regulamentação brasileira exige que os operadores levantem sua altura com acurácia vertical de 1 m, um processo lento e custoso em campo. Esta palestra apresenta uma prova de conceito que mede a altura dessas estruturas a partir de imagens individuais de satélite radar, utilizando o deslocamento entre a base e o topo de cada estrutura. O método foi testado em torres próximas ao aeródromo de São José dos Campos com imagens ICEYE em Banda X no modo Spotlight. As alturas estimadas por radar concordaram com medições de estação total com diferença quadrática média (RMS) de 0,86 m. Também serão discutidos os limites atuais do método e os próximos passos: validação em campo e aprendizado de máquina para detecção e medição automáticas.",
        en: "Towers and antennas near aerodromes are a hazard to aircraft. Brazilian regulations require operators to survey their height to 1 m vertical accuracy, which is slow and costly to do in the field. This talk presents a proof of concept that measures their height from individual images of radar satellite, using the offset between the base and the top of each structure. We tested it on towers near São José dos Campos aerodrome with ICEYE X-band spotlight images. The radar heights matched total-station measurements with a root-mean-square difference of 0.86 m. We will also discuss the method's current limits and the next steps: field validation and machine learning for automatic detection and measurement.",
      },
      keywords: {
        pt: ["Obstáculos Artificiais", "Aeródromos", "ICEYE Banda-X", "Spotlight", "Machine Learning"],
        en: ["Artificial Obstacles", "Aerodromes", "ICEYE X-Band", "Spotlight", "Machine Learning"],
      },
    },
    {
      id: "coffee",
      startTime: "09:45",
      endTime: "10:15",
      startISO: "2026-12-18T09:45:00-03:00",
      endISO: "2026-12-18T10:15:00-03:00",
      lab: "break",
      isBreak: true,
      abstractIsPlaceholder: false,
      speaker: "",
      initials: "☕",
      photoUrl: "",
      role: { pt: "Intervalo & Networking", en: "Break & Networking" },
      affiliation: "",
      lattesLinks: [],
      slidesUrl: "",
      title: {
        pt: "Coffee Break",
        en: "Coffee Break",
      },
      track: { pt: "Networking", en: "Networking" },
      abstract: {
        pt: "Pausa de 30 minutos para integração entre pesquisadores do LabGeo, LabGE, convidados e participantes.",
        en: "30-minute coffee break for informal discussions between LabGeo, LabGE, guests, and attendees.",
      },
      keywords: { pt: [], en: [] },
    },
    {
      id: "talk-labgeo-4",
      startTime: "10:15",
      endTime: "10:35",
      startISO: "2026-12-18T10:15:00-03:00",
      endISO: "2026-12-18T10:35:00-03:00",
      lab: "labgeo",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "MSc. Aluizio Brito Maia (LabGeo)",
      initials: "AM",
      photoUrl: "assets/speakers/aluizio.png",
      role: {
        pt: "Doutorando em Engenharia de Infraestrutura Aeronáutica — ITA",
        en: "PhD. Student in Aeronautical Infrastructure Engineering, ITA",
      },
      affiliation: "PhD. Student in Aeronautical Infrastructure Engineering, ITA",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/8817900721556290" },
      ],
      slidesUrl: "",
      title: {
        pt: "Microtopographic Refinement of the ANADEM DEM via X-Band SAR Interferometry (ICEYE-X53) for Microdrainage Delineation",
        en: "Microtopographic Refinement of the ANADEM DEM via X-Band SAR Interferometry (ICEYE-X53) for Microdrainage Delineation",
      },
      track: { pt: "Interferometria & Hidrologia", en: "InSAR & Microdrainage" },
      abstract: {
        pt: "Modelos Digitais de Terreno (MDTs) abertos em escala nacional, como o ANADEM (com resolução de 30 metros), são altamente eficazes na remoção de dosséis florestais e edificações. Contudo, devido à resolução espacial mais grosseira, acabam suavizando feições microtopográficas críticas, como canais de cabeceira e valas de drenagem, essenciais para a modelagem hidrológica local.\n\nNesta palestra, exploraremos como um único par interferométrico em Banda X com revisita de 24 horas, adquirido pelo satélite ICEYE-X53 (em modo Spotlight High, reamostrado para 2 metros), pode ser utilizado para refinar o ANADEM no entorno da Base Aérea de Santa Maria (BASM), no Rio Grande do Sul, Brasil.\n\nSerá apresentado um método enxuto de fusão de dados para aprimorar o delineamento da rede de drenagem, desde a infraestrutura pavimentada até córregos de cabeceira.",
        en: "National-scale open Digital Terrain Models, such as ANADEM (at 30-meter resolution), are highly effective at removing forest canopies and buildings. However, due to their coarser spatial resolution, they end up smoothing out critical microtopographic features, such as headwater channels and drainage ditches, that are essential for local hydrological modeling.\n\nIn this talk, we will explore how a single 24-hour repeat-pass X-band interferometric pair, acquired by the ICEYE-X53 satellite (in Spotlight High mode, resampled to 2 meters), can be used to refine ANADEM around the Santa Maria Air Force Base (BASM) in Rio Grande do Sul, Brazil.\n\nA streamlined data fusion method will be presented to improve drainage network delineation, from paved infrastructure to headwater streams.",
      },
      keywords: {
        pt: ["ANADEM", "ICEYE-X53", "InSAR Banda-X", "Fusão de Dados", "BASM", "Microdrenagem"],
        en: ["ANADEM", "ICEYE-X53", "X-Band InSAR", "Data Fusion", "BASM", "Microdrainage"],
      },
    },
    {
      id: "talk-labgeo-5",
      startTime: "10:35",
      endTime: "10:55",
      startISO: "2026-12-18T10:35:00-03:00",
      endISO: "2026-12-18T10:55:00-03:00",
      lab: "labgeo",
      isBreak: false,
      abstractIsPlaceholder: true,
      speaker: "MSc. Leon Mortari (LabGeo)",
      initials: "LM",
      photoUrl: "assets/speakers/leon.png",
      role: {
        pt: "Doutorando em Engenharia de Infraestrutura Aeronáutica — ITA",
        en: "PhD. Student in Aeronautical Infrastructure Engineering, ITA",
      },
      affiliation: "PhD. Student in Aeronautical Infrastructure Engineering, ITA",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/6075587921021179" },
      ],
      slidesUrl: "",
      title: {
        pt: "Methodology for Airport Site Selection in Antarctica (MESA-Antarctica)",
        en: "Methodology for Airport Site Selection in Antarctica (MESA-Antarctica)",
      },
      track: { pt: "Criosfera & Sítios Aeroportuários", en: "Cryosphere & Airport Site Selection" },
      abstract: {
        pt: "Resumo em elaboração: Metodologia para seleção de sítios aeroportuários na Antártida (MESA-Antártica) utilizando dados SAR orbitais e fusão de dados de sensoriamento remoto. O resumo completo será atualizado em breve.",
        en: "Abstract coming soon: Methodology for airport site selection in Antarctica (MESA-Antarctica) using orbital SAR imagery and remote sensing data fusion. The complete abstract will be added soon.",
      },
      keywords: {
        pt: ["Antártida", "MESA-Antártica", "Sítios Aeroportuários", "SAR"],
        en: ["Antarctica", "MESA-Antarctica", "Airport Site Selection", "SAR"],
      },
    },
    {
      id: "talk-labge-1",
      startTime: "10:55",
      endTime: "11:15",
      startISO: "2026-12-18T10:55:00-03:00",
      endISO: "2026-12-18T11:15:00-03:00",
      lab: "labge",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "Prof. Renato Machado (LabGE)",
      initials: "RM",
      photoUrl: "assets/speakers/renato.png",
      role: {
        pt: "Professor de Engenharia Eletrônica e Coordenador do LabGE — ITA",
        en: "Professor of Electronic Engineering and LabGE Coordinator (ITA)",
      },
      affiliation: "Professor of Electronic Engineering and LabGE Coordinator (ITA)",
      lattesLinks: [
        { label: "Lattes CV", url: "https://busca-cv-lattes.cnpq.br/curriculo/2684900317624442" },
      ],
      slidesUrl: "",
      title: {
        pt: "Applications of Image Processing Techniques for SAR Data",
        en: "Applications of Image Processing Techniques for SAR Data",
      },
      track: { pt: "Processamento de Imagens SAR", en: "SAR Image Processing" },
      abstract: {
        pt: "Panorama das pesquisas e aplicações desenvolvidas no Laboratório de Guerra Eletrônica (LabGE / IEE-ITA) em técnicas de processamento de imagens, detecção de mudanças, segmentação e aprendizado de máquina aplicadas a dados SAR orbitais no âmbito do Projeto LESSONIA.",
        en: "Overview of ongoing research and applications developed at the Electronic Warfare Laboratory (LabGE / IEE-ITA) on image processing techniques, change detection, segmentation, and machine learning applied to orbital SAR data under the LESSONIA Project.",
      },
      keywords: {
        pt: ["Processamento de Imagens", "SAR", "LabGE", "LESSONIA"],
        en: ["Image Processing", "SAR", "LabGE", "LESSONIA"],
      },
    },
    {
      id: "discussion",
      startTime: "11:15",
      endTime: "11:35",
      startISO: "2026-12-18T11:15:00-03:00",
      endISO: "2026-12-18T11:35:00-03:00",
      lab: "general",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "All Participants",
      initials: "Q&A",
      photoUrl: "",
      role: {
        pt: "Debate aberto com pesquisadores, FAB, INPE e participantes",
        en: "Open Q&A with researchers, FAB, INPE & audience",
      },
      affiliation: "LabGeo (IEI) & LabGE (IEE) — ITA",
      lattesLinks: [],
      slidesUrl: "",
      title: {
        pt: "General Discussion",
        en: "General Discussion",
      },
      track: { pt: "Mesa-Redonda", en: "Panel" },
      abstract: {
        pt: "Espaço aberto para perguntas do público presencial e remoto, proposição de parcerias em temas de pesquisa e alinhamento de demandas futuras de imageamento SAR.",
        en: "Open floor for in-person and remote questions, new research collaboration ideas, and alignment on upcoming satellite tasking priorities.",
      },
      keywords: {
        pt: ["Colaboração", "Tasking ICEYE", "Pesquisa Aplicada"],
        en: ["Collaboration", "ICEYE Tasking", "Applied Research"],
      },
    },
    {
      id: "closing",
      startTime: "11:35",
      endTime: "11:45",
      startISO: "2026-12-18T11:35:00-03:00",
      endISO: "2026-12-18T11:45:00-03:00",
      lab: "general",
      isBreak: false,
      abstractIsPlaceholder: false,
      speaker: "Prof. Eduardo Moraes Arraut (ITA) / Prof. Renato Machado (ITA)",
      initials: "IT",
      photoUrls: ["assets/speakers/arraut.png", "assets/speakers/renato.png"],
      photoAlts: ["Prof. Eduardo Moraes Arraut", "Prof. Renato Machado"],
      role: { pt: "Síntese e Encerramento", en: "Synthesis & Closing Remarks" },
      affiliation: "Instituto Tecnológico de Aeronáutica (ITA)",
      lattesLinks: [
        { label: "Lattes • Prof. Arraut", url: "https://busca-cv-lattes.cnpq.br/curriculo/6644520104732336" },
        { label: "Lattes • Prof. Renato", url: "https://busca-cv-lattes.cnpq.br/curriculo/2684900317624442" },
      ],
      slidesUrl: "",
      title: {
        pt: "Concluding Remarks",
        en: "Concluding Remarks",
      },
      track: { pt: "Encerramento", en: "Closing" },
      abstract: {
        pt: "Encerramento do workshop, agradecimento aos parceiros e orientações sobre compartilhamento dos materiais pós-evento.",
        en: "Closing remarks, acknowledgments to partners, and instructions for accessing post-event slides and materials.",
      },
      keywords: { pt: ["Encerramento", "ITA"], en: ["Closing", "ITA"] },
    },
  ],
};
