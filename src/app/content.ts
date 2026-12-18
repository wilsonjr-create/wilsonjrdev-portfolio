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
  workTitle: string; workDescription: string; featured: string;
  demo: string; source: string; evidence: string; expand: string; close: string;
  logisticsCategory: string; logisticsDescription: string; logisticsNote: string;
  logisticsFacts: [string, string][];
  logisticsScreens: string[]; financeCategory: string; financeDescription: string;
  financeNote: string; financeScreens: string[];
  expertiseTitle: string; expertiseDescription: string; skillGroups: string[];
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
    intro: "I build complete software products — from reliable APIs and data architecture to intuitive interfaces. My focus is Java, Spring Boot and modern TypeScript development.",
    workCta: "Explore projects", cv: "Download CV", cvIreland: "Ireland CV",
    experienceMetric: "Years in development & IT", stackMetric: "Backend to frontend",
    workTitle: "Selected engineering projects", workDescription: "Real implementations, interactive demos and documented technical decisions.", featured: "Flagship project",
    demo: "Launch demo", source: "Source code", evidence: "Engineering documentation", expand: "View full image", close: "Close image",
    logisticsCategory: "Logistics operations platform",
    logisticsDescription: "A transport control tower for fleet coordination, delivery execution, interactive route tracking and operational analytics. Designed with a Java microservice architecture and a React interface.",
    logisticsNote: "2,119 automated tests and three microservices in the documented local release. The hosted demo is a separate Java/PostgreSQL application with simulated fleet data — not the complete enterprise stack.",
    logisticsFacts: [["2,119", "Tests passed locally"], ["3", "Local microservices"], ["3", "Interface languages"]],
    logisticsScreens: ["Control tower", "Driver analysis"],
    financeCategory: "Multi-tenant financial SaaS",
    financeDescription: "Multi-company financial management with PostgreSQL row-level security, role-based access, cash flow, contacts and transaction management. Server-side currency conversion preserves original amounts and historical exchange rates.",
    financeNote: "Portfolio demonstration project, not a banking service.",
    financeScreens: ["Dashboard", "Cash flow", "Transactions"],
    expertiseTitle: "Technical expertise", expertiseDescription: "The technologies I use to design, build, test and deliver full-stack software.",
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
    intro: "Desenvolvo produtos de software completos — de APIs confiáveis e arquitetura de dados a interfaces intuitivas. Meu foco é Java, Spring Boot e desenvolvimento moderno com TypeScript.",
    workCta: "Explorar projetos", cv: "Baixar currículo", cvIreland: "CV para Irlanda",
    experienceMetric: "Anos em desenvolvimento e TI", stackMetric: "Do backend ao frontend",
    workTitle: "Projetos de engenharia", workDescription: "Implementações reais, demonstrações interativas e decisões técnicas documentadas.", featured: "Projeto principal",
    demo: "Abrir demonstração", source: "Código-fonte", evidence: "Documentação técnica", expand: "Ampliar imagem", close: "Fechar imagem",
    logisticsCategory: "Plataforma de operações logísticas",
    logisticsDescription: "Uma torre de controle de transportes para coordenação de frota, execução de entregas, rastreamento interativo de rotas e análise operacional. Projetada com arquitetura de microsserviços Java e interface React.",
    logisticsNote: "2.119 testes automatizados e três microsserviços na versão local documentada. A demonstração pública é uma aplicação Java/PostgreSQL separada, com dados de frota simulados — não a plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Testes locais aprovados"], ["3", "Microsserviços locais"], ["3", "Idiomas na interface"]],
    logisticsScreens: ["Torre de controle", "Análise do motorista"],
    financeCategory: "SaaS financeiro multiempresa",
    financeDescription: "Gestão financeira multiempresa com Row Level Security no PostgreSQL, acesso por função, fluxo de caixa, contatos e transações. A conversão de moedas no servidor preserva valores originais e taxas de câmbio históricas.",
    financeNote: "Projeto demonstrativo de portfólio, não é um serviço bancário.",
    financeScreens: ["Dashboard", "Fluxo de caixa", "Transações"],
    expertiseTitle: "Competências técnicas", expertiseDescription: "Tecnologias que utilizo para projetar, desenvolver, testar e entregar software full stack.",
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
    intro: "Desarrollo productos de software completos, desde APIs fiables y arquitectura de datos hasta interfaces intuitivas. Mi enfoque es Java, Spring Boot y desarrollo moderno con TypeScript.",
    workCta: "Explorar proyectos", cv: "Descargar CV", cvIreland: "CV para Irlanda",
    experienceMetric: "Años en desarrollo y TI", stackMetric: "Del backend al frontend",
    workTitle: "Proyectos de ingeniería", workDescription: "Implementaciones reales, demostraciones interactivas y decisiones técnicas documentadas.", featured: "Proyecto principal",
    demo: "Abrir demostración", source: "Código fuente", evidence: "Documentación técnica", expand: "Ampliar imagen", close: "Cerrar imagen",
    logisticsCategory: "Plataforma de operaciones logísticas",
    logisticsDescription: "Una torre de control de transporte para coordinar flotas, ejecutar entregas, seguir rutas de manera interactiva y analizar operaciones. Diseñada con una arquitectura de microservicios Java y una interfaz React.",
    logisticsNote: "2.119 pruebas automatizadas y tres microservicios en la versión local documentada. La demostración pública es una aplicación Java/PostgreSQL separada con datos de flota simulados, no la plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Pruebas locales superadas"], ["3", "Microservicios locales"], ["3", "Idiomas de interfaz"]],
    logisticsScreens: ["Torre de control", "Análisis del conductor"],
    financeCategory: "SaaS financiero multiempresa",
    financeDescription: "Gestión financiera multiempresa con Row Level Security en PostgreSQL, acceso por roles, flujo de caja, contactos y transacciones. La conversión de divisas en el servidor conserva los importes originales y los tipos de cambio históricos.",
    financeNote: "Proyecto demostrativo de portafolio, no un servicio bancario.",
    financeScreens: ["Panel", "Flujo de caja", "Transacciones"],
    expertiseTitle: "Competencias técnicas", expertiseDescription: "Tecnologías que utilizo para diseñar, desarrollar, probar y entregar software full stack.",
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
    id: "wj-logistics", name: "WJ LOGISTICS", flagship: true,
    live: "https://wj-logistics-demo.vercel.app/",
    repository: "https://github.com/wilsonjr-create/WJ-LOGISTICS",
    documentation: "https://github.com/wilsonjr-create/WJ-LOGISTICS/blob/main/docs/architecture/system-design.md",
    pictures: [
      "/images/logistics/operations-overview.jpg",
      "/images/logistics/driver-analysis.jpg",
    ],
    stack: ["Java 25", "Spring Boot 4", "React", "TypeScript", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
  },
  {
    id: "wjrfin", name: "WJRFIN", flagship: false,
    live: "https://wjrfin.vercel.app/",
    repository: "https://github.com/wilsonjr-create/WJRFIN",
    documentation: null,
    pictures: ["/images/wjrfin/dashboard.png", "/images/wjrfin/cash-flow.png", "/images/wjrfin/transactions.png"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS"],
  },
];

export const credentialsProviders = ["Udemy", "Udemy", "Itaú / DIO", "DIO", "DIO"];

export const cvFiles: Record<Language, string> = {
  en: "/cv/Wilson_Europass_English.pdf",
  pt: "/cv/Wilson_CV_Portugues.pdf",
  es: "/cv/Wilson_Europass_Espanol.pdf",
};
