export type Language = "en" | "pt" | "es";

export const languages: { id: Language; label: string; name: string }[] = [
  { id: "en", label: "EN", name: "English" },
  { id: "pt", label: "PT", name: "Português" },
  { id: "es", label: "ES", name: "Español" },
];

type Copy = {
  nav: string[];
  open: string; location: string; role: string; intro: string;
  workCta: string; cv: string; experienceMetric: string; stackMetric: string;
  workTitle: string; workDescription: string; featured: string;
  demo: string; source: string; evidence: string; expand: string; close: string;
  logisticsCategory: string; logisticsDescription: string; logisticsNote: string;
  logisticsFacts: [string, string][];
  logisticsScreens: string[]; financeCategory: string; financeDescription: string;
  financeNote: string; financeScreens: string[];
  expertiseTitle: string; expertiseDescription: string; skillGroups: string[];
  aboutTitle: string; aboutDescription: string; languages: string[];
  experienceTitle: string; job: string; jobDescription: string;
  education: string; educationDescription: string;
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
    workCta: "Explore projects", cv: "Download CV",
    experienceMetric: "Years in development & IT", stackMetric: "Backend to frontend",
    workTitle: "Selected engineering projects", workDescription: "Real implementations, interactive demos and documented technical decisions.", featured: "Flagship project",
    demo: "Launch demo", source: "Source code", evidence: "Engineering documentation", expand: "View full image", close: "Close image",
    logisticsCategory: "Logistics operations platform",
    logisticsDescription: "A transport control tower for fleet coordination, delivery execution, interactive route tracking and operational analytics. Designed with a Java microservice architecture and a React interface.",
    logisticsNote: "2,119 automated tests and three microservices in the documented local release. The hosted demo is a separate Java/PostgreSQL application with simulated fleet data — not the complete enterprise stack.",
    logisticsFacts: [["2,119", "Tests passed locally"], ["3", "Local microservices"], ["3", "Interface languages"]],
    logisticsScreens: ["Control tower", "Driver analysis"],
    financeCategory: "Multi-tenant financial SaaS",
    financeDescription: "Financial management for multiple companies with isolated data, role-based access, cash flow, transaction management and multi-currency records. Built with Next.js and PostgreSQL.",
    financeNote: "Portfolio demonstration project, not a banking service.",
    financeScreens: ["Dashboard", "Cash flow", "Transactions"],
    expertiseTitle: "Technical expertise", expertiseDescription: "The technologies I use to design, build, test and deliver full-stack software.",
    skillGroups: ["Backend & data", "Frontend & product", "Infrastructure & quality"],
    aboutTitle: "About me",
    aboutDescription: "I’m a software developer based in Brasília with three years of professional experience at IEE — Instituto Evolutivo de Educação. My background in Information Systems and hands-on IT support informs the way I develop practical, reliable systems. I value clear architecture, security boundaries and software that solves real problems.",
    languages: ["Portuguese · Native", "Spanish · Fluent", "English · Intermediate"],
    experienceTitle: "Experience & education",
    job: "Full Stack Developer & IT Support Specialist",
    jobDescription: "Developed and maintained web application features, responsive interfaces and data integrations. Worked with JavaScript, TypeScript, React, Next.js, Supabase and PostgreSQL, while supporting day-to-day IT operations and troubleshooting.",
    education: "Bachelor’s in Information Systems",
    educationDescription: "Academic foundation in software development, information systems and technology-driven problem solving.",
    credentialsTitle: "Courses & credentials", credentialsDescription: "Continuous professional development across software engineering and artificial intelligence.",
    credentials: [
      { title: "Java 25 and Spring Boot 4", detail: "Completed course" },
      { title: "JavaScript & TypeScript", detail: "Completed course" },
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
    workCta: "Explorar projetos", cv: "Baixar currículo",
    experienceMetric: "Anos em desenvolvimento e TI", stackMetric: "Do backend ao frontend",
    workTitle: "Projetos de engenharia", workDescription: "Implementações reais, demonstrações interativas e decisões técnicas documentadas.", featured: "Projeto principal",
    demo: "Abrir demonstração", source: "Código-fonte", evidence: "Documentação técnica", expand: "Ampliar imagem", close: "Fechar imagem",
    logisticsCategory: "Plataforma de operações logísticas",
    logisticsDescription: "Uma torre de controle de transportes para coordenação de frota, execução de entregas, rastreamento interativo de rotas e análise operacional. Projetada com arquitetura de microsserviços Java e interface React.",
    logisticsNote: "2.119 testes automatizados e três microsserviços na versão local documentada. A demonstração pública é uma aplicação Java/PostgreSQL separada, com dados de frota simulados — não a plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Testes locais aprovados"], ["3", "Microsserviços locais"], ["3", "Idiomas na interface"]],
    logisticsScreens: ["Torre de controle", "Análise do motorista"],
    financeCategory: "SaaS financeiro multiempresa",
    financeDescription: "Gestão financeira multiempresa com isolamento de dados, controle de acesso por função, fluxo de caixa, transações e registros em múltiplas moedas. Construído com Next.js e PostgreSQL.",
    financeNote: "Projeto demonstrativo de portfólio, não é um serviço bancário.",
    financeScreens: ["Dashboard", "Fluxo de caixa", "Transações"],
    expertiseTitle: "Competências técnicas", expertiseDescription: "Tecnologias que utilizo para projetar, desenvolver, testar e entregar software full stack.",
    skillGroups: ["Backend e dados", "Frontend e produto", "Infraestrutura e qualidade"],
    aboutTitle: "Sobre mim",
    aboutDescription: "Sou desenvolvedor de software em Brasília, com três anos de experiência profissional no IEE — Instituto Evolutivo de Educação. Minha formação em Sistemas de Informação e a experiência prática em suporte de TI orientam a forma como desenvolvo sistemas úteis e confiáveis. Valorizo arquitetura clara, segurança e soluções para problemas reais.",
    languages: ["Português · Nativo", "Espanhol · Fluente", "Inglês · Intermediário"],
    experienceTitle: "Experiência e formação",
    job: "Desenvolvedor Full Stack e Suporte de TI",
    jobDescription: "Desenvolvimento e manutenção de aplicações web, interfaces responsivas e integrações de dados. Atuação com JavaScript, TypeScript, React, Next.js, Supabase e PostgreSQL, além de suporte de TI e resolução de incidentes no dia a dia.",
    education: "Bacharelado em Sistemas de Informação",
    educationDescription: "Formação em desenvolvimento de software, sistemas de informação e resolução de problemas por meio da tecnologia.",
    credentialsTitle: "Cursos e certificações", credentialsDescription: "Desenvolvimento profissional contínuo em engenharia de software e inteligência artificial.",
    credentials: [
      { title: "Java 25 e Spring Boot 4", detail: "Curso concluído" },
      { title: "JavaScript e TypeScript", detail: "Curso concluído" },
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
    workCta: "Explorar proyectos", cv: "Descargar CV",
    experienceMetric: "Años en desarrollo y TI", stackMetric: "Del backend al frontend",
    workTitle: "Proyectos de ingeniería", workDescription: "Implementaciones reales, demostraciones interactivas y decisiones técnicas documentadas.", featured: "Proyecto principal",
    demo: "Abrir demostración", source: "Código fuente", evidence: "Documentación técnica", expand: "Ampliar imagen", close: "Cerrar imagen",
    logisticsCategory: "Plataforma de operaciones logísticas",
    logisticsDescription: "Una torre de control de transporte para coordinar flotas, ejecutar entregas, seguir rutas de manera interactiva y analizar operaciones. Diseñada con una arquitectura de microservicios Java y una interfaz React.",
    logisticsNote: "2.119 pruebas automatizadas y tres microservicios en la versión local documentada. La demostración pública es una aplicación Java/PostgreSQL separada con datos de flota simulados, no la plataforma empresarial completa.",
    logisticsFacts: [["2.119", "Pruebas locales superadas"], ["3", "Microservicios locales"], ["3", "Idiomas de interfaz"]],
    logisticsScreens: ["Torre de control", "Análisis del conductor"],
    financeCategory: "SaaS financiero multiempresa",
    financeDescription: "Gestión financiera de varias empresas con aislamiento de datos, acceso por roles, flujo de caja, transacciones y registros multidivisa. Desarrollado con Next.js y PostgreSQL.",
    financeNote: "Proyecto demostrativo de portafolio, no un servicio bancario.",
    financeScreens: ["Panel", "Flujo de caja", "Transacciones"],
    expertiseTitle: "Competencias técnicas", expertiseDescription: "Tecnologías que utilizo para diseñar, desarrollar, probar y entregar software full stack.",
    skillGroups: ["Backend y datos", "Frontend y producto", "Infraestructura y calidad"],
    aboutTitle: "Sobre mí",
    aboutDescription: "Soy desarrollador de software en Brasilia, con tres años de experiencia profesional en IEE — Instituto Evolutivo de Educação. Mi formación en Sistemas de Información y la experiencia práctica en soporte de TI orientan mi forma de construir sistemas útiles y fiables. Valoro la arquitectura clara, la seguridad y las soluciones a problemas reales.",
    languages: ["Portugués · Nativo", "Español · Fluido", "Inglés · Intermedio"],
    experienceTitle: "Experiencia y formación",
    job: "Desarrollador Full Stack y Soporte de TI",
    jobDescription: "Desarrollo y mantenimiento de aplicaciones web, interfaces adaptables e integraciones de datos. Trabajo con JavaScript, TypeScript, React, Next.js, Supabase y PostgreSQL, además de soporte informático y resolución de incidencias.",
    education: "Grado en Sistemas de Información",
    educationDescription: "Formación académica en desarrollo de software, sistemas de información y resolución de problemas tecnológicos.",
    credentialsTitle: "Cursos y certificaciones", credentialsDescription: "Desarrollo profesional continuo en ingeniería de software e inteligencia artificial.",
    credentials: [
      { title: "Java 25 y Spring Boot 4", detail: "Curso completado" },
      { title: "JavaScript y TypeScript", detail: "Curso completado" },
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
