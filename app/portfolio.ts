export const email = "nathan.cajlon@gmail.com";
export const github = "https://github.com/nathan2slime";
export const linkedin = "https://www.linkedin.com/in/jhonathan-moura";

export const projects = [
  {
    repo: "stock-sync",
    icon: "box" as const,
    featured: true,
    language: "TypeScript",
    description: {
      pt: "O controle de estoque continua mesmo sem conexão. A equipe pode revisar as alterações salvas no navegador e decidir quais sincronizar.",
      en: "Track inventory even without an internet connection. Teams can review changes saved in the browser and choose which ones to sync.",
    },
  },
  {
    repo: "ui",
    icon: "layers" as const,
    featured: true,
    language: "TypeScript",
    description: {
      pt: "Biblioteca de componentes React em TypeScript, disponível no npm. A documentação mostra como instalar o pacote e usar cada componente.",
      en: "A React component library written in TypeScript and published on npm. The docs cover installation and how to use each component.",
    },
  },
  {
    repo: "reona",
    icon: "planet" as const,
    featured: true,
    language: "Rust",
    description: {
      pt: "Rastreador de satélites em Rust. No terminal, você escolhe um ponto no globo e acompanha a órbita dos satélites que passam por ali.",
      en: "A satellite tracker built in Rust. Pick a spot on the globe and track the satellites passing overhead, right from your terminal.",
    },
  },
  {
    repo: "melisearch-cdc",
    icon: "search" as const,
    language: "Rust",
    description: {
      pt: "Mantém a busca de produtos em sincronia com o catálogo. Quando um produto muda no PostgreSQL, o Debezium envia um evento pelo Kafka e um serviço em Rust atualiza o índice do Meilisearch.",
      en: "Keeps product search in sync with the catalog. When a product changes in PostgreSQL, Debezium publishes an event to Kafka and a Rust service updates the Meilisearch index.",
    },
  },
  {
    repo: "apl-dashi",
    icon: "chat" as const,
    language: "TypeScript",
    description: {
      pt: "API para publicar mensagens, responder a conversas e anexar arquivos. A aplicação em NestJS armazena as publicações no PostgreSQL e mantém as sessões de usuário no Redis.",
      en: "An API for posting messages, replying to threads and attaching files. The NestJS application stores posts in PostgreSQL and manages user sessions in Redis.",
    },
  },
  {
    repo: "seris",
    icon: "bot" as const,
    language: "Rust",
    description: {
      pt: "Bot para Discord escrito em Rust, com lembretes por mensagem direta e comandos que consultam serviços externos. Novos comandos podem ser adicionados como plugins.",
      en: "A Discord bot written in Rust. It sends reminders by direct message and connects to external services through slash commands. Plugins make it easy to add new commands.",
    },
  },
  {
    repo: "exval",
    icon: "shield" as const,
    language: "TypeScript",
    description: {
      pt: "Biblioteca para validar requisições no Express. Permite combinar regras para os dados enviados no corpo da requisição e na URL, com suporte a Zod, Yup e class-transformer.",
      en: "An Express library for validating request bodies, route parameters and query strings. It supports Zod, Yup and class-transformer.",
    },
  },
  {
    repo: "aurelia",
    icon: "stars" as const,
    language: "TypeScript",
    description: {
      pt: "Uma água-viva flutua entre estrelas, pisca e acompanha o cursor com o olhar. A cena interativa em Three.js se adapta à preferência do visitante por movimento reduzido.",
      en: "A jellyfish floats among the stars, blinking and following the cursor with its eyes. This interactive Three.js scene respects the visitor’s reduced motion preference.",
    },
  },
  {
    repo: "tetris",
    icon: "gamepad" as const,
    language: "Rust",
    description: {
      pt: "Uma versão de Tetris para jogar no terminal, com quatro temas visuais e efeitos sonoros retrô. Uma sombra antecipa onde cada peça vai cair, ajudando a planejar a próxima jogada.",
      en: "A terminal version of Tetris with four visual themes and retro sound effects. A ghost piece shows where each block will land to help players plan their next move.",
    },
  },
];

export const experience = [
  {
    company: "Grupo Casas Bahia",
    role: { pt: "Engenheiro de Software II", en: "Software Engineer II" },
    period: { pt: "ago 2025 – ago 2026", en: "Aug 2025 – Aug 2026" },
    description: {
      pt: [
        "Modernizei produtos digitais de logística com React, TypeScript e Ant Design, incluindo fluxos de estoque virtual e margem de segurança.",
        "Revisei pull requests, apoiei decisões técnicas e participei das rotinas do time de front-end.",
        "Criei documentação técnica e testes unitários para sustentar evolução e manutenção dos produtos.",
        "Realizei spike para o portal de logística com arquitetura de micro-frontends baseada em Module Federation.",
        "Implementei um micro-frontend para gerenciamento de peças de mostruário para lojas do grupo.",
        "Implementei telas para o gerenciamento de solicitações de pré-venda para o time de Oferta Estoque.",
        "Apoio na adaptação de frontends para arquitetura em micro-frontends.",
        "Implementei um micro-frontend para gerenciamento de inventário de depósito no time de Gerenciamento de Estoque.",
        "Apoiei a adaptação de frontends nos times de Oferta Estoque e Gerenciamento de Estoque para a implementação do CNPJ alfanumérico.",
        "Apoiei o time de Oferta Estoque na criação de telas para gerenciamento do processo de aprovação e revisão de pré-venda usado pela SCM.",
        "Apoiei a criação de um micro-frontend agnóstico para gerenciamento de notificações de operações.",
        "Apoiei a criação de um micro-frontend agnóstico para gerenciamento de fluxos de aprovação.",
      ],
      en: [
        "Modernized digital logistics products with React, TypeScript, and Ant Design, including virtual stock and safety margin flows.",
        "Reviewed pull requests, supported technical decisions, and participated in front-end team routines.",
        "Created technical documentation and unit tests to sustain product evolution and maintenance.",
        "Ran a spike for the logistics portal using a micro-frontend architecture based on Module Federation.",
        "Implemented a micro-frontend to manage showroom/display units for the group’s stores.",
        "Implemented screens to manage pre-sale requests for the Inventory Offer team.",
        "Supported frontend adaptation to a micro-frontend architecture.",
        "Implemented a micro-frontend for warehouse inventory management on the Inventory Management team.",
        "Supported frontend adaptations across the Inventory Offer and Inventory Management teams for the alphanumeric CNPJ implementation.",
        "Supported the Inventory Offer team in creating screens to manage the pre-sale approval and review process used by SCM.",
        "Supported the creation of a domain-agnostic micro-frontend for operations notification management.",
        "Supported the creation of a domain-agnostic micro-frontend for approval flow management.",
      ],
    },
    stack: ["React", "TypeScript", "Ant Design", "Module Federation"],
  },
  {
    company: "AllEasy",
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
    period: { pt: "ago 2025 – mar 2026", en: "Aug 2025 – Mar 2026" },
    description: {
      pt: [
        "Prestei consultoria em desenvolvimento front-end, contribuindo para a implementação e evolução de soluções para o cliente.",
        "Desenvolvi interfaces com React e TypeScript, aplicando TDD quando adequado ao fluxo de entrega.",
        "Participei de dailies, refinamentos, SDRs, reuniões técnicas e revisões de código seguindo padrões de GitFlow.",
      ],
      en: [
        "Provided front-end development consulting, contributing to the implementation and evolution of client solutions.",
        "Built interfaces with React and TypeScript, applying TDD when appropriate for the delivery flow.",
        "Joined dailies, refinements, SDRs, technical meetings, and code reviews following GitFlow standards.",
      ],
    },
    stack: ["React", "TypeScript", "TDD", "GitFlow"],
  },
  {
    company: "Maxbot",
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
    period: { pt: "jan 2025 – ago 2025", en: "Jan 2025 – Aug 2025" },
    description: {
      pt: [
        "Evoluí a nova versão de uma plataforma omnichannel de atendimento ao cliente com Next.js, React e Node.js.",
        "Implementei i18n para suporte a múltiplos idiomas e melhoria da experiência em diferentes mercados.",
        "Desenvolvi dashboards e telas de métricas para acompanhamento de atendimentos, indicadores e performance operacional.",
        "Integrei interfaces com serviços em PHP, mantendo fluxo de versionamento com Git Flow e revisão de código.",
        "Participei de dailies, plannings e reviews para alinhamento contínuo das entregas.",
      ],
      en: [
        "Evolved the new version of an omnichannel customer service platform with Next.js, React, and Node.js.",
        "Implemented i18n to support multiple languages and improve the experience across different markets.",
        "Built dashboards and metrics screens to track conversations, indicators, and operational performance.",
        "Integrated interfaces with PHP services while keeping Git Flow versioning and code review practices.",
        "Joined dailies, plannings, and reviews to keep deliveries continuously aligned.",
      ],
    },
    stack: ["Next.js", "React", "Node.js", "i18n", "PHP"],
  },
  {
    company: "Hypn Tech",
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
    period: { pt: "mar 2025 – jul 2025", en: "Mar 2025 – Jul 2025" },
    description: {
      pt: [
        "Atuei como principal desenvolvedor front-end de um sistema de pagamentos B2B para recompensas corporativas.",
        "Estruturei o produto com Next.js, React, Tailwind CSS, Turborepo e Node.js.",
        "Integrei APIs REST e mantive comunicação consistente entre interface, serviços e regras de negócio.",
        "Criei bibliotecas de componentes reutilizáveis com React e Tailwind CSS, apoiando consistência visual e produtividade do time.",
        "Mantive fluxo de desenvolvimento com Git Trunk, revisões de código e uso diário de GitHub.",
      ],
      en: [
        "Worked as the main front-end developer for a B2B payments system for corporate rewards.",
        "Structured the product with Next.js, React, Tailwind CSS, Turborepo, and Node.js.",
        "Integrated REST APIs and kept consistent communication between interface, services, and business rules.",
        "Created reusable component libraries with React and Tailwind CSS, improving visual consistency and team productivity.",
        "Maintained a Git Trunk workflow with code reviews and daily GitHub usage.",
      ],
    },
    stack: ["Next.js", "React", "Tailwind CSS", "Turborepo"],
  },
  {
    company: "Madpine Studios",
    role: { pt: "Engenheiro de Software", en: "Software Engineer" },
    period: { pt: "out 2022 – abr 2025", en: "Oct 2022 – Apr 2025" },
    description: {
      pt: [
        "Desenvolvi aplicações web com Next.js e React, integrando APIs GraphQL e REST e experiências 3D com Three.js.",
        "Criei e mantive APIs com NestJS, Node.js, TypeScript e PostgreSQL, atuando em integrações, regras de negócio e persistência de dados.",
        "Estruturei bibliotecas de componentes orientadas a sistema de design, promovendo reutilização e consistência entre produtos.",
        "Apoiei esteiras de CI/CD e ambientes em Azure, GitHub e AWS.",
      ],
      en: [
        "Built web applications with Next.js and React, integrating GraphQL and REST APIs plus 3D experiences with Three.js.",
        "Created and maintained APIs with NestJS, Node.js, TypeScript, and PostgreSQL, working on integrations, business rules, and data persistence.",
        "Structured design-system-oriented component libraries, promoting reuse and consistency across products.",
        "Supported CI/CD pipelines and environments on Azure, GitHub, and AWS.",
      ],
    },
    stack: ["Next.js", "Three.js", "GraphQL", "NestJS", "PostgreSQL"],
  },
  {
    company: "FireGecko Studio",
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
    period: { pt: "abr 2024 – nov 2024", en: "Apr 2024 – Nov 2024" },
    description: {
      pt: [
        "Liderei o front-end do site Space Mavericks, mantendo a experiência digital conectada ao universo do jogo.",
        "Integrei Unity Web Embed ao projeto em Next.js, criando um minigame que simulava a jogabilidade real.",
        "Desenvolvi integrações com Web3 e Three.js, além de funcionalidades com Next.js 14, Docker, Turborepo, Turbopack e Tailwind CSS.",
        "Apoiei implantação e operação em produção com infraestrutura na Azure.",
      ],
      en: [
        "Led the front-end of the Space Mavericks website, keeping the digital experience connected to the game’s universe.",
        "Integrated Unity Web Embed into a Next.js project, creating a minigame that simulated the real gameplay.",
        "Built Web3 and Three.js integrations, along with features using Next.js 14, Docker, Turborepo, Turbopack, and Tailwind CSS.",
        "Supported production deployment and operations with Azure infrastructure.",
      ],
    },
    stack: ["Next.js", "Unity", "Three.js", "Docker", "Azure"],
  },
  {
    company: "Grupo Santa Cruz",
    role: { pt: "Desenvolvedor Full-stack", en: "Full-stack Developer" },
    period: { pt: "mai 2023 – out 2023", en: "May 2023 – Oct 2023" },
    description: {
      pt: [
        "Desenvolvi e evoluí aplicações de e-commerce com React, Next.js e Node.js.",
        "Sustentei microsserviços e integrações assíncronas com RabbitMQ, Redis e MongoDB.",
        "Integrei APIs REST em aplicações web, atuando com metodologias ágeis, Git Flow e GitHub Actions.",
        "Implementei testes unitários e de integração, documentação técnica e rotinas de sustentação dos sistemas.",
      ],
      en: [
        "Built and evolved e-commerce applications with React, Next.js, and Node.js.",
        "Maintained microservices and asynchronous integrations with RabbitMQ, Redis, and MongoDB.",
        "Integrated REST APIs into web applications while working with agile methods, Git Flow, and GitHub Actions.",
        "Implemented unit and integration tests, technical documentation, and system support routines.",
      ],
    },
    stack: ["React", "Next.js", "Node.js", "RabbitMQ", "Redis"],
  },
  {
    company: "Puzzl Software House",
    role: { pt: "Desenvolvedor Flutter", en: "Flutter Developer" },
    period: { pt: "jul 2022 – nov 2022", en: "Jul 2022 – Nov 2022" },
    description: {
      pt: [
        "Desenvolvi funcionalidades com Flutter e Dart, integrando APIs GraphQL em aplicações desktop.",
        "Mantive fluxo de versionamento com Git Flow e revisões de código como parte do processo de qualidade.",
        "Implementei testes unitários, testes de integração, componentes e documentação no Storybook.",
      ],
      en: [
        "Built features with Flutter and Dart, integrating GraphQL APIs in desktop applications.",
        "Maintained a Git Flow versioning process and code reviews as part of the quality workflow.",
        "Implemented unit tests, integration tests, components, and Storybook documentation.",
      ],
    },
    stack: ["Flutter", "Dart", "GraphQL", "Storybook"],
  },
  {
    company: "Puzzl Software House",
    role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
    period: { pt: "abr 2021 – jul 2022", en: "Apr 2021 – Jul 2022" },
    description: {
      pt: [
        "Desenvolvi interfaces e componentes com React, Angular, Stencil.js, Redux, Valtio e Sass.",
        "Integrei APIs GraphQL e REST em diferentes produtos, mantendo versionamento com Git Flow.",
        "Implementei testes unitários, testes de integração, componentes reutilizáveis e documentação no Storybook.",
      ],
      en: [
        "Built interfaces and components with React, Angular, Stencil.js, Redux, Valtio, and Sass.",
        "Integrated GraphQL and REST APIs across different products while maintaining Git Flow versioning.",
        "Implemented unit tests, integration tests, reusable components, and Storybook documentation.",
      ],
    },
    stack: ["React", "Angular", "Stencil.js", "Sass", "Storybook"],
  },
  {
    company: "Verzel Soluções em Sistemas",
    role: { pt: "Desenvolvedor Full-stack", en: "Full-stack Developer" },
    period: { pt: "mar 2021 – abr 2021", en: "Mar 2021 – Apr 2021" },
    description: {
      pt: [
        "Sustentei e evoluí microsserviços com Node.js, Python, Flask, Django e MySQL.",
        "Implementei funções sem servidor com AWS Lambda e integrações com APIs internas e externas.",
        "Desenvolvi aplicações web e móveis com React e React Native, usando Git, Bitbucket e GitHub no versionamento.",
        "Adotei Git Flow, revisões de código, testes unitários e testes de integração.",
      ],
      en: [
        "Maintained and evolved microservices with Node.js, Python, Flask, Django, and MySQL.",
        "Implemented serverless functions with AWS Lambda and integrations with internal and external APIs.",
        "Built web and mobile applications with React and React Native, using Git, Bitbucket, and GitHub for version control.",
        "Adopted Git Flow, code reviews, unit tests, and integration tests.",
      ],
    },
    stack: ["Node.js", "Python", "AWS Lambda", "React Native"],
  },
  {
    company: "Klutch Tecnologia",
    role: { pt: "Estagiário Front-end", en: "Front-end Intern" },
    period: { pt: "fev 2021 – mar 2021", en: "Feb 2021 – Mar 2021" },
    description: {
      pt: [
        "Sustentei e evoluí projetos front-end com Vue.js, Vuex, CSS, Sass e TypeScript, mantendo versionamento no GitLab.",
        "Participei de rotinas ágeis com Scrum e Kanban, seguindo fluxo de Git Trunk.",
      ],
      en: [
        "Maintained and evolved front-end projects with Vue.js, Vuex, CSS, Sass, and TypeScript, keeping version control in GitLab.",
        "Participated in agile routines with Scrum and Kanban, following a Git Trunk workflow.",
      ],
    },
    stack: ["Vue.js", "Vuex", "TypeScript", "Sass"],
  },
];

export const education = [
  {
    course: {
      pt: "Bacharelado em Engenharia de Software",
      en: "Bachelor’s degree in Software Engineering",
    },
    school: "Descomplica Faculdade Digital",
    period: "2026 – 2027",
  },
  {
    course: {
      pt: "Tecnologia da Informação · Láurea Acadêmica",
      en: "Undergraduate degree in Information Technology · Graduated with honors",
    },
    school: "UniFacema",
    period: "2023 – 2025",
  },
  {
    course: {
      pt: "Ensino médio técnico em Tecnologia da Informação",
      en: "Technical high school diploma in Information Technology",
    },
    school: "Instituto Federal do Maranhão",
    period: "2018 – 2021",
  },
];
