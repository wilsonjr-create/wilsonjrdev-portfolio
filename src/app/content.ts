export type Language = "en" | "pt" | "es";

export const languages: { id: Language; label: string; name: string }[] = [
  { id: "en", label: "EN", name: "English" },
  { id: "pt", label: "PT", name: "Português" },
  { id: "es", label: "ES", name: "Español" },
];

type Copy = {
  nav: string[];
  open: string; location: string; role: string; intro: string;
  workCta: string; cv: string; cvIreland: string; experienceMetric: string; stackMetric: string;
  workTitle: string; featured: string;
  demo: string; source: string; evidence: string; expand: string; close: string;
  bankCategory: string; bankDescription: string; bankNote: string;
  bankFacts: [string, string][]; bankScreens: string[];
  logisticsCategory: string; logisticsDescription: string; logisticsNote: string;
  logisticsFacts: [string, string][];
  logisticsScreens: string[]; comandoCategory: string; comandoDescription: string;
  comandoNote: string; comandoScreens: string[]; comandoFacts: [string, string][];
  expertiseTitle: string; skillGroups: string[];
  aboutTitle: string; aboutDescription: string; languages: string[];
  experienceTitle: string; job: string; jobDescription: string;
  education: string; educationDescription: string; postgraduate: string; postgraduateDescription: string; completed: string; jobDates: string; educationDates: string;
  credentialsTitle: string; credentialsDescription: string; credentials: { title: string; detail: string }[];
  contactTitle: string; contactDescription: string; email: string; footer: string;
};

export const copy: Record<Language, Copy> = {
  en: {
    nav: ["Projects", "Expertise", "Experience", "Contact"],
    open: "Open to global opportunities",
    location: "Brasília, Brazil",
    role: "Full Stack Developer",
    intro: "I develop web applications with Java, Spring Boot, React and TypeScript, from backend APIs and databases to frontend interfaces.",
    workCta: "Explore projects", cv: "Download CV", cvIreland: "Ireland CV",
    experienceMetric: "Years in development & IT", stackMetric: "Backend to frontend",
    workTitle: "Selected projects", featured: "Flagship project",
    demo: "Launch demo", source: "Source code", evidence: "Engineering documentation", expand: "View full image", close: "Close image",
    bankCategory: "Digital banking sandbox · EUR",
    bankDescription: "A full-stack banking simulation built around an immutable double-entry ledger and a modular Java core. It combines internal transfers, account management, savings, card and investment simulations with a responsive Next.js interface and a same-origin backend-for-frontend.",
    bankNote: "The local release passed 66 acceptance gates, including security, load, observability and recovery checks. GitHub Actions passed the release pipeline. All funds and card operations are simulated; no public banking service or production deployment is offered.",
    bankFacts: [["66/66", "Local acceptance gates"], ["18", "Database migrations"], ["9", "Interface languages"]],
    bankScreens: ["Dashboard", "Credit cards", "Investments"],
    logisticsCategory: "Logistics operations platform",
    logisticsDescription: "A transport control tower for fleet coordination, delivery execution, interactive route tracking and operational analytics. Designed with a Java microservice architecture and a React interface.",
    logisticsNote: "2,119 automated tests and three microservices in the documented local release. The hosted demo is a separate Java/PostgreSQL application with simulated fleet data — not the complete enterprise stack.",
    logisticsFacts: [["2,119", "Tests passed locally"], ["3", "Local microservices"], ["3", "Interface languages"]],
    logisticsScreens: ["Control tower", "Driver analysis"],
    comandoCategory: "School leadership organizer · Local & cloud",
    comandoDescription: "A full-stack organizer for school leadership, with an event calendar, meeting records, duty schedules, educational planning and document management. The hosted edition uses Next.js and Supabase with an original, rule-based Portuguese-language assistant that drafts events and personnel records for human confirmation.",
    comandoNote: "The private cloud release was deployed and accepted. Cloud verification: 26 authentication checks, 21 assistant checks and 16 integration groups. The separate Java edition passed 312 contract checks and 150 Java tests. Screenshots are from an empty isolated demo; production access and data are not public.",
    comandoScreens: ["Overview"],
    comandoFacts: [["26/26", "Cloud auth checks"], ["21/21", "Assistant checks"], ["16/16", "Integration groups"]],
    expertiseTitle: "Technical expertise",
    skillGroups: ["Backend & data", "Frontend & product", "Infrastructure & quality"],
    aboutTitle: "About me",
    aboutDescription: "I’m a software developer based in Brasília with over three years of professional experience at IEE — Instituto Evolutivo de Educação. I hold a Bachelor’s degree in Information Systems from Faculdade Apogeu and have completed a postgraduate specialisation in Artificial Intelligence. I combine software engineering, practical IT support and an interest in intelligent systems to build reliable applications.",
    languages: ["Portuguese · Native", "Spanish · Fluent", "English · Intermediate (B1)"],
    experienceTitle: "Experience & education",
    job: "Full Stack Developer & IT Support Specialist",
    jobDescription: "Developed and maintained web applications using Java, Spring Boot, Node.js, JavaScript, TypeScript, React and Next.js. Integrated authentication and PostgreSQL/Supabase services, diagnosed software issues, supported users and documented technical solutions.",
    education: "Bachelor’s in Information Systems",
    educationDescription: "Completed in August 2026. Academic foundation in software development, information systems and technology-driven problem solving.",
    postgraduate: "Postgraduate Specialisation (Lato Sensu) in Artificial Intelligence",
    postgraduateDescription: "Machine learning, deep learning, generative AI, natural language processing, intelligent automation, data analysis and AI ethics.",
    completed: "Completed", jobDates: "Jul 2023 — Oct 2026", educationDates: "Jul 2022 — Aug 2026",
    credentialsTitle: "Courses & credentials", credentialsDescription: "Continuous professional development across software engineering and artificial intelligence.",
    credentials: [
      { title: "Java 25 e Spring Boot 4", detail: "Completed · OOP, Stream API, JDBC, JPA/Hibernate, Maven, Spring Data JPA and MongoDB" },
      { title: "JavaScript & TypeScript Specialisation", detail: "Completed · Modern frontend/backend and typed web development" },
      { title: "Itaú — Java with Artificial Intelligence", detail: "Introductory bootcamp module · 1 hour" },
      { title: "Modern AI Fundamentals", detail: "Machine Learning, LLMs, Generative AI & Agents · 2 hours" },
      { title: "AI for Learning & Career Development", detail: "Chatbots, Copilots & Agents · 2 hours" },
    ],
    contactTitle: "Let’s build something together.", contactDescription: "Open to remote opportunities worldwide and relocation across Europe. I welcome conversations about software engineering, backend and full-stack roles.",
    email: "Get in touch", footer: "Software engineering portfolio",
  },
  pt: {
    nav: ["Projetos", "Tecnologias", "Experiência", "Contato"],
    open: "Aberto a oportunidades internacionais", location: "Brasília, Brasil",
    role: "Desenvolvedor Full Stack",
    intro: "Desenvolvo aplicações web com Java, Spring Boot, React e TypeScript, das APIs e bancos de dados às interfaces frontend.",
    workCta: "Explorar projetos", cv: "Baixar currículo", cvIreland: "CV para Irlanda",
    experienceMetric: "Anos em desenvolvimento e TI", stackMetric: "Do backend ao frontend",
    workTitle: "Projetos", featured: "Projeto principal",
    demo: "Abrir demonstração", source: "Código-fonte", evidence: "Documentação técnica", expand: "Ampliar imagem", close: "Fechar imagem",
    bankCategory: "Simulação bancária digital · EUR",
    bankDescription: "Uma simulação bancária full stack baseada em um ledger imutável de partidas dobradas e um núcleo modular em Java. Reúne transferências internas, gestão de contas, cofrinhos, simulações de cartões e investimentos em uma interface Next.js responsiva com backend-for-frontend de mesma origem.",
    bankNote: "A versão local aprovou 66 etapas de homologação, incluindo segurança, carga, observabilidade e recuperação. O pipeline no GitHub Actions foi aprovado. Todo o dinheiro e as operações com cartões são simulados; não há serviço bancário público nem implantação em produção.",
    bankFacts: [["66/66", "Etapas locais aprovadas"], ["18", "Migrações de banco"], ["9", "Idiomas na interface"]],
    bankScreens: ["Visão geral", "Cartões de crédito", "Investimentos"],
    logisticsCategory: "Plataforma de operações logísticas",
    logisticsDescription: "Uma torre de controle de transportes para coordenação de frota, execução de entregas, rastreamento interativo de rotas e análise operacional. Projetada com arquitetura de microsserviços Java e interface React.",
    logisticsNote: "2.119 testes automatizados e três microsserviços na versão local documentada. A demonstração pública é uma aplicação Java/PostgreSQL separada, com dados de frota simulados — não a plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Testes locais aprovados"], ["3", "Microsserviços locais"], ["3", "Idiomas na interface"]],
    logisticsScreens: ["Torre de controle", "Análise do motorista"],
    comandoCategory: "Organização da gestão escolar · Local e cloud",
    comandoDescription: "Organizador full stack para liderança escolar, com agenda de eventos, pautas, escalas de serviço, planejamento pedagógico e documentos. A edição hospedada utiliza Next.js e Supabase e um assistente próprio, baseado em regras de linguagem natural em português, que propõe eventos e cadastros de pessoal para confirmação humana.",
    comandoNote: "Edição cloud privada implantada e homologada. Validação cloud: 26 verificações de autenticação, 21 do assistente e 16 grupos de integração. A edição Java separada aprovou 312 verificações de contrato e 150 testes Java. Capturas da demo isolada com banco vazio; acesso e dados de produção não são públicos.",
    comandoScreens: ["Visão geral"],
    comandoFacts: [["26/26", "Verificações de autenticação"], ["21/21", "Verificações do assistente"], ["16/16", "Grupos de integração"]],
    expertiseTitle: "Competências técnicas",
    skillGroups: ["Backend e dados", "Frontend e produto", "Infraestrutura e qualidade"],
    aboutTitle: "Sobre mim",
    aboutDescription: "Sou desenvolvedor de software em Brasília, com mais de três anos de experiência profissional no IEE — Instituto Evolutivo de Educação. Sou bacharel em Sistemas de Informação pela Faculdade Apogeu e concluí uma pós-graduação em Inteligência Artificial. Combino engenharia de software, experiência prática em suporte de TI e conhecimento em sistemas inteligentes para construir aplicações confiáveis.",
    languages: ["Português · Nativo", "Espanhol · Fluente", "Inglês · Intermediário (B1)"],
    experienceTitle: "Experiência e formação",
    job: "Desenvolvedor Full Stack e Suporte de TI",
    jobDescription: "Desenvolvimento e manutenção de aplicações web com Java, Spring Boot, Node.js, JavaScript, TypeScript, React e Next.js. Integração de autenticação e serviços PostgreSQL/Supabase, diagnóstico de falhas, suporte aos usuários e documentação de soluções técnicas.",
    education: "Bacharelado em Sistemas de Informação",
    educationDescription: "Concluído em agosto de 2026. Formação em desenvolvimento de software, sistemas de informação e resolução de problemas por meio da tecnologia.",
    postgraduate: "Pós-graduação Lato Sensu em Inteligência Artificial",
    postgraduateDescription: "Machine learning, deep learning, IA generativa, processamento de linguagem natural, automação inteligente, análise de dados e ética em IA.",
    completed: "Concluída", jobDates: "Jul 2023 — Out 2026", educationDates: "Jul 2022 — Ago 2026",
    credentialsTitle: "Cursos e certificações", credentialsDescription: "Desenvolvimento profissional contínuo em engenharia de software e inteligência artificial.",
    credentials: [
      { title: "Java 25 e Spring Boot 4", detail: "Concluído · POO, Stream API, JDBC, JPA/Hibernate, Maven, Spring Data JPA e MongoDB" },
      { title: "Especialização em JavaScript e TypeScript", detail: "Concluída · Desenvolvimento web moderno, frontend/backend e programação tipada" },
      { title: "Itaú — Java com Inteligência Artificial", detail: "Módulo introdutório do bootcamp · 1 hora" },
      { title: "Fundamentos modernos de IA", detail: "Machine Learning, LLMs, IA generativa e agentes · 2 horas" },
      { title: "IA para aprendizagem e carreira", detail: "Chatbots, copilotos e agentes · 2 horas" },
    ],
    contactTitle: "Vamos construir algo juntos.", contactDescription: "Aberto a oportunidades remotas no mundo e à mudança para a Europa. Disponível para conversar sobre vagas de engenharia de software, backend e full stack.",
    email: "Entrar em contato", footer: "Portfólio de engenharia de software",
  },
  es: {
    nav: ["Proyectos", "Tecnologías", "Experiencia", "Contacto"],
    open: "Abierto a oportunidades internacionales", location: "Brasilia, Brasil",
    role: "Desarrollador Full Stack",
    intro: "Desarrollo aplicaciones web con Java, Spring Boot, React y TypeScript, desde las API y bases de datos hasta las interfaces frontend.",
    workCta: "Explorar proyectos", cv: "Descargar CV", cvIreland: "CV para Irlanda",
    experienceMetric: "Años en desarrollo y TI", stackMetric: "Del backend al frontend",
    workTitle: "Proyectos", featured: "Proyecto principal",
    demo: "Abrir demostración", source: "Código fuente", evidence: "Documentación técnica", expand: "Ampliar imagen", close: "Cerrar imagen",
    bankCategory: "Simulación bancaria digital · EUR",
    bankDescription: "Una simulación bancaria full stack basada en un registro contable inmutable de partida doble y un núcleo modular en Java. Integra transferencias internas, gestión de cuentas, ahorro, simulaciones de tarjetas e inversiones en una interfaz Next.js adaptable con un backend-for-frontend del mismo origen.",
    bankNote: "La versión local superó 66 etapas de aceptación, incluidas seguridad, carga, observabilidad y recuperación. El pipeline de GitHub Actions fue aprobado. Todos los fondos y operaciones con tarjetas son simulados; no se ofrece un servicio bancario público ni un despliegue en producción.",
    bankFacts: [["66/66", "Etapas locales superadas"], ["18", "Migraciones de base de datos"], ["9", "Idiomas de interfaz"]],
    bankScreens: ["Vista general", "Tarjetas de crédito", "Inversiones"],
    logisticsCategory: "Plataforma de operaciones logísticas",
    logisticsDescription: "Una torre de control de transporte para coordinar flotas, ejecutar entregas, seguir rutas de manera interactiva y analizar operaciones. Diseñada con una arquitectura de microservicios Java y una interfaz React.",
    logisticsNote: "2.119 pruebas automatizadas y tres microservicios en la versión local documentada. La demostración pública es una aplicación Java/PostgreSQL separada con datos de flota simulados, no la plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Pruebas locales superadas"], ["3", "Microservicios locales"], ["3", "Idiomas de interfaz"]],
    logisticsScreens: ["Torre de control", "Análisis del conductor"],
    comandoCategory: "Organización de la gestión escolar · Local y cloud",
    comandoDescription: "Organizador full stack para la dirección escolar con agenda de eventos, reuniones, turnos, planificación educativa y documentos. La edición alojada utiliza Next.js y Supabase con un asistente propio basado en reglas de lenguaje natural en portugués que propone eventos y registros de personal para confirmación humana.",
    comandoNote: "Edición cloud privada desplegada y aceptada. Validación cloud: 26 comprobaciones de autenticación, 21 del asistente y 16 grupos de integración. La edición Java independiente superó 312 comprobaciones de contrato y 150 pruebas Java. Capturas de una demo aislada con base de datos vacía; el acceso y los datos de producción no son públicos.",
    comandoScreens: ["Vista general"],
    comandoFacts: [["26/26", "Comprobaciones de autenticación"], ["21/21", "Comprobaciones del asistente"], ["16/16", "Grupos de integración"]],
    expertiseTitle: "Competencias técnicas",
    skillGroups: ["Backend y datos", "Frontend y producto", "Infraestructura y calidad"],
    aboutTitle: "Sobre mí",
    aboutDescription: "Soy desarrollador de software en Brasilia, con más de tres años de experiencia profesional en IEE — Instituto Evolutivo de Educação. Soy graduado en Sistemas de Información por Faculdade Apogeu y he finalizado un posgrado en Inteligencia Artificial. Combino ingeniería de software, experiencia práctica en soporte informático y conocimientos en sistemas inteligentes para crear aplicaciones fiables.",
    languages: ["Portugués · Nativo", "Español · Fluido", "Inglés · Intermedio (B1)"],
    experienceTitle: "Experiencia y formación",
    job: "Desarrollador Full Stack y Soporte de TI",
    jobDescription: "Desarrollo y mantenimiento de aplicaciones web con Java, Spring Boot, Node.js, JavaScript, TypeScript, React y Next.js. Integración de autenticación y servicios PostgreSQL/Supabase, diagnóstico de problemas, soporte a usuarios y documentación de soluciones técnicas.",
    education: "Grado en Sistemas de Información",
    educationDescription: "Finalizado en agosto de 2026. Formación académica en desarrollo de software, sistemas de información y resolución de problemas tecnológicos.",
    postgraduate: "Posgrado Lato Sensu en Inteligencia Artificial",
    postgraduateDescription: "Aprendizaje automático, aprendizaje profundo, IA generativa, procesamiento del lenguaje natural, automatización inteligente, análisis de datos y ética de la IA.",
    completed: "Finalizado", jobDates: "Jul 2023 — Oct 2026", educationDates: "Jul 2022 — Ago 2026",
    credentialsTitle: "Cursos y certificaciones", credentialsDescription: "Desarrollo profesional continuo en ingeniería de software e inteligencia artificial.",
    credentials: [
      { title: "Java 25 e Spring Boot 4", detail: "Finalizado · POO, Stream API, JDBC, JPA/Hibernate, Maven, Spring Data JPA y MongoDB" },
      { title: "Especialización en JavaScript y TypeScript", detail: "Finalizada · Desarrollo web moderno, frontend/backend y programación tipada" },
      { title: "Itaú — Java con Inteligencia Artificial", detail: "Módulo introductorio del bootcamp · 1 hora" },
      { title: "Fundamentos modernos de IA", detail: "Machine Learning, LLMs, IA generativa y agentes · 2 horas" },
      { title: "IA para aprendizaje y carrera", detail: "Chatbots, copilotos y agentes · 2 horas" },
    ],
    contactTitle: "Construyamos algo juntos.", contactDescription: "Abierto a oportunidades remotas internacionales y a trasladarme a Europa. Disponible para conversar sobre puestos de ingeniería de software, backend y full stack.",
    email: "Contactar", footer: "Portafolio de ingeniería de software",
  },
};

export const skillSets = [
  ["Java", "Spring Boot", "Node.js", "REST APIs", "PostgreSQL", "Supabase", "Spring Security", "JWT", "SQL"],
  ["TypeScript", "JavaScript", "React", "Next.js", "Vite", "Tailwind CSS", "HTML / CSS", "Responsive design"],
  ["Docker", "Docker Compose", "Git / GitHub", "GitHub Actions", "JUnit", "Testcontainers", "Vitest", "Prometheus", "Grafana", "Vercel"],
];

export const projects = [
  {
    id: "wj-bank", name: "WJ BANK", flagship: true,
    live: null,
    repository: "https://github.com/wilsonjr-create/WJ-BANK",
    documentation: "https://github.com/wilsonjr-create/WJ-BANK#architecture",
    pictures: [
      "/images/wj-bank/dashboard-desktop.png",
      "/images/wj-bank/credit.png",
      "/images/wj-bank/investments.png",
    ],
    devicePreviews: { tablet: "/images/wj-bank/dashboard-tablet.png", phone: "/images/wj-bank/dashboard-mobile.png" },
    stack: ["Java 25", "Spring Boot 4", "Next.js 16", "TypeScript", "PostgreSQL 17", "Flyway", "Docker", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    id: "wj-logistics", name: "WJ LOGISTICS", flagship: true,
    live: "https://wj-logistics-demo.vercel.app/",
    repository: "https://github.com/wilsonjr-create/WJ-LOGISTICS",
    documentation: "https://github.com/wilsonjr-create/WJ-LOGISTICS/blob/main/docs/architecture/system-design.md",
    pictures: [
      "/images/logistics/operations-overview.jpg",
      "/images/logistics/driver-analysis.jpg",
    ],
    devicePreviews: { tablet: "/images/logistics/tablet.webp", phone: "/images/logistics/phone.webp" },
    stack: ["Java 25", "Spring Boot 4", "React", "TypeScript", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
  },
  {
    id: "wilson-comando", name: "WILSON COMANDO", flagship: false,
    live: null,
    repository: "https://github.com/wilsonjr-create/WILSON-COMANDO",
    documentation: "https://github.com/wilsonjr-create/WILSON-COMANDO/blob/cloud/1.0.0/docs/CLOUD-ARCHITECTURE.md",
    pictures: ["/images/wilson-comando/dashboard.webp"],
    devicePreviews: { tablet: "/images/wilson-comando/tablet.webp", phone: "/images/wilson-comando/phone.webp" },
    stack: ["Java 25", "Spring Boot 4", "Next.js 16", "TypeScript", "PostgreSQL 17", "Supabase Auth", "Vercel", "Rule-based NLP"],
  },
];

export const credentialsProviders = ["Udemy", "Udemy", "Itaú / DIO", "DIO", "DIO"];

export const cvFiles: Record<Language, string> = {
  en: "/cv/Wilson_Europass_English.pdf",
  pt: "/cv/Wilson_CV_Portugues.pdf",
  es: "/cv/Wilson_Europass_Espanol.pdf",
};
