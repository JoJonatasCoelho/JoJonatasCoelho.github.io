const translations = {
  pt: {
    "meta.title": "Jonatas Cleyton Fonseca Coelho — Backend e Pesquisa",
    "skip": "Pular para o conteúdo",
    "nav.about": "Perfil",
    "nav.projects": "Projetos",
    "nav.experience": "Experiência",
    "nav.research": "Publicação",
    "nav.education": "Formação",
    "nav.contact": "Contato",
    "ctrl.theme.dark": "Escuro",
    "ctrl.theme.light": "Claro",
    "ctrl.menu": "Menu",

    "hero.eyebrow": "Maracanaú, CE · Ciência da Computação — IFCE",
    "hero.lead": "Desenvolvo APIs REST, microsserviços orientados a eventos e sistemas web com Java (Spring Boot), Python, Node.js, Docker e Apache Kafka.",
    "hero.sub": "Atuo nos laboratórios NUVEN, GPCE-Games e LASIC no IFCE, unindo engenharia de backend, depuração de integrações e pesquisa científica em computação de entretenimento (1º autor no SBGames 2026).",
    "hero.cta.projects": "Ver projetos",
    "hero.cta.contact": "Contato",

    "dossier.role": "Estudante de CC (IFCE)",
    "dossier.k.focus": "Foco",
    "dossier.v.focus": "Backend, APIs REST e sistemas distribuídos",
    "dossier.k.primary": "Base",
    "dossier.v.primary": "Java / Spring Boot, Python, Node.js, C#",
    "dossier.k.infra": "Infra",
    "dossier.v.infra": "Docker, Apache Kafka, PostgreSQL, Linux",
    "dossier.k.labs": "Grupos",
    "dossier.v.labs": "NUVEN · GPCE-Games · LASIC",
    "dossier.k.paper": "Artigo",
    "dossier.v.paper": "XXV SBGames 2026 (1º autor)",

    "about.title": "Perfil e Stack",
    "about.note": "Resumo direto do trabalho técnico, ferramentas do dia a dia e áreas de estudo.",
    "about.p1": "Graduando em Ciência da Computação pelo IFCE (Campus Maracanaú). Meu trabalho concentra-se na construção, manutenção e depuração de backends — de endpoints REST e controle de acesso a comunicação assíncrona entre microsserviços.",
    "about.p2": "Em projetos práticos e laboratórios de pesquisa, lido diretamente com isolamento de bugs em produção e desenvolvimento, integração com APIs externas, containerização com Docker, versionamento com GitFlow e escrita técnica em Markdown e LaTeX. Trabalho em ambiente Linux usando Neovim, tmux e zsh.",

    "spec.k.backend": "Backend e APIs",
    "spec.v.backend": "Java (Spring Boot, Spring Security, JPA/Hibernate), Python (FastAPI, Flask), Node.js (NestJS, Express), C# (.NET), REST, JWT, Swagger/OpenAPI.",
    "spec.k.data": "Dados e Infra",
    "spec.v.data": "PostgreSQL, MongoDB, SQLite, Redis, Docker, Docker Compose, Apache Kafka, TypeORM, Prisma, SQLAlchemy.",
    "spec.k.quality": "Qualidade e Fluxo",
    "spec.v.quality": "Git, GitHub, GitFlow, revisão de conflitos de merge, Jest, Robot Framework, Clean Code, SOLID, Scrum.",
    "spec.k.webgames": "Web e Jogos",
    "spec.v.webgames": "Astro, TypeScript, Vue.js, HTML, CSS, Godot Engine 4, GDScript, máquinas de estado, shaders e multiplayer.",
    "spec.k.lowlevel": "Sistemas e Base",
    "spec.v.lowlevel": "Linux, Neovim, tmux, zsh, C, Assembly x86, SystemVerilog, Sistemas Operacionais e LaTeX (padrão SBC).",

    "proj.title": "Projetos",
    "proj.note": "Trabalhos selecionados com arquitetura, decisões técnicas e links para código ou build jogável.",

    "case1.caption.left": "FIG. 01 — Fluxo de backend e integrações (Projeto MAIA e NUVEN)",
    "case1.caption.right": "Java · Spring Boot · Apache Kafka · REST · Docker",
    "case1.title": "Projeto MAIA e Microsserviços Orientados a Eventos (NUVEN)",
    "case1.desc": "Dois contextos complementares de engenharia backend: manutenção de APIs web ligadas a geração de conteúdo com IA e integração externa (MAIA), somada à construção de microsserviços assíncronos em Java/Spring Boot com Apache Kafka no NUVEN.",
    "case1.d1": "No MAIA, desenvolvi e corrigi endpoints como /dashboard e gerenciamento de tópicos, isolando defeitos de fluxo e integrando o sistema à API do RD Station.",
    "case1.d2": "No NUVEN, estruturo serviços desacoplados em Java/Spring Boot (Controllers, Services, DTOs) usando tópicos do Apache Kafka para mensageria assíncrona.",
    "case1.d3": "Ambientes isolados com Docker e documentação técnica mantida junto ao código para reduzir atrito no onboarding e na manutenção.",
    "case1.meta.context": "Contexto",
    "case1.meta.context.val": "Projeto Web Corporativo (MAIA) + Laboratório NUVEN (IFCE)",
    "case1.meta.stack": "Stack",
    "case1.meta.access": "Acesso",
    "case1.meta.private": "Repositórios privados / uso interno",

    "case2.caption.left": "FIG. 02 — Arquitetura em camadas das APIs públicas (JAcademico, NNEnterprise, SoftCards)",
    "case2.caption.right": "Spring Boot · NestJS · Express · PostgreSQL · Docker",
    "case2.title": "APIs RESTful com Autenticação, RBAC e Testes",
    "case2.desc": "Série de backends construídos para resolver gestão acadêmica (JAcademico), cadastro empresarial (NNEnterpriseManagement) e estudo por repetição espaçada (SoftCards), aplicando arquitetura em camadas e segurança desde o primeiro commit.",
    "case2.d1": "JAcademico (Java 17 / Spring Boot): gestão de alunos, disciplinas e matrículas com Spring Security, perfis ADMIN/SECRETARIA, PostgreSQL e Docker Compose.",
    "case2.d2": "NNEnterpriseManagement (NestJS / TypeScript): CRUD relacional via TypeORM, autenticação JWT, controle de roles, class-validator e Swagger.",
    "case2.d3": "SoftCards (Node.js / Express): isolamento de decks e flashcards por usuário autenticado, Helmet, rate limiting, Swagger (/api-docs) e suíte Jest.",
    "case2.meta.focus": "Decisões",
    "case2.meta.focus.val": "Separação Controller/Service, contratos OpenAPI, Docker Compose",
    "case2.meta.stack": "Stack",
    "case2.meta.links": "Repositórios",

    "case3.caption.left": "FIG. 03 — Captura oficial de Like It (Godot 4 · Equipe Softworks)",
    "case3.caption.right": "Estudo de caso do artigo XXV SBGames 2026",
    "case3.title": "Like It — Terror Psicológico e Modelagem Dinâmica de Jogadores",
    "case3.desc": "Jogo narrativo em primeira pessoa desenvolvido em Godot 4 (GDScript) com a equipe Softworks. O projeto tornou-se o estudo de caso do artigo publicado no XXV SBGames 2026 sobre orquestração de conteúdo em tempo real.",
    "case3.d1": "Estruturei sistemas de cena, interação ambiental e fluxo narrativo para Linux e Windows em Godot 4.",
    "case3.d2": "Na pesquisa (IFCE, UNICAMP e UNESP), aplicamos os cinco traços de Tondello (Aesthetic, Narrative, Goal, Social e Challenge) para parametrizar adaptações do horror.",
    "case3.d3": "Documentação formal do design e da arquitetura de orquestração publicada nos Anais Estendidos da SBC.",
    "case3.meta.role": "Papel",
    "case3.meta.role.val": "Desenvolvimento em Godot 4 e 1º autor do artigo científico",
    "case3.meta.stack": "Stack",
    "case3.meta.links": "Links",
    "case3.link.paper": "Artigo SBC OpenLib",
    "case3.link.play": "Jogar no Itch.io",

    "case4.caption.left": "FIG. 04 — Captura de Calice (Game Jam Horizonte Digital · Equipe Softworks)",
    "case4.caption.right": "Godot 4 · GDScript · Point-and-Click 2D",
    "case4.title": "Calice — Point-and-Click Surrealista em Godot 4",
    "case4.desc": "Jogo 2D investigativo de puzzles desenvolvido para a Game Jam Horizonte Digital (tema \"Raiz e Antena\"). O jogador alterna entre presente e passado dentro de um cômodo para resolver códigos e desvendar pistas.",
    "case4.d1": "Implementação modular de enigmas lógicos, manipulação de objetos (rádio/TV) e transições de estado em GDScript.",
    "case4.d2": "Versionamento em equipe usando feature branches no Git, resolução manual de conflitos de merge e GDD estruturado em JSON e Markdown.",
    "case4.meta.event": "Evento",
    "case4.meta.event.val": "Game Jam Horizonte Digital — Equipe Softworks",
    "case4.meta.stack": "Stack",
    "case4.meta.links": "Build",

    "index.heading": "Índice completo de projetos",
    "filter.all": "Todos",
    "filter.backend": "Backend",
    "filter.web": "Web",
    "filter.games": "Jogos",
    "filter.systems": "Sistemas",

    "idx.maia.type": "Backend / Web",
    "idx.maia.title": "Projeto MAIA",
    "idx.maia.desc": "Endpoints /dashboard e gerenciamento de tópicos em sistema web com geração de conteúdo via IA, correção de bugs em rotas e integração com a API do RD Station.",
    "idx.maia.note": "Repositório privado",

    "idx.jacademico.type": "Backend",
    "idx.jacademico.title": "JAcademico",
    "idx.jacademico.desc": "Controle acadêmico em Java 17 e Spring Boot (Web, Security, JPA/Hibernate, Thymeleaf) com PostgreSQL, seed de perfis (ADMIN/SECRETARIA) e Docker Compose.",

    "idx.nn.type": "Backend",
    "idx.nn.title": "NNEnterpriseManagement",
    "idx.nn.desc": "API REST para gestão de empresas, endereços, contatos e usuários com NestJS, TypeORM, PostgreSQL, autenticação JWT, controle por roles e documentação Swagger.",

    "idx.softcards.type": "Backend",
    "idx.softcards.title": "SoftCards API",
    "idx.softcards.desc": "API de flashcards com repetição espaçada em Node.js/Express, autenticação JWT + bcrypt, Helmet, rate limit, OpenAPI (/api-docs), testes com Jest e Docker.",

    "idx.gpce.type": "Web",
    "idx.gpce.title": "Site Institucional — GPCE-Games (IFCE)",
    "idx.gpce.desc": "Estruturação de páginas responsivas, componentes reutilizáveis e organização de dados para o grupo de pesquisa GPCE-Games utilizando Astro, TypeScript, HTML e CSS.",
    "idx.gpce.link": "Portal IFCE",

    "idx.focus.type": "Backend / Web",
    "idx.focus.title": "Focus Project (SoftworksFocus)",
    "idx.focus.desc": "Gestão técnica e desenvolvimento do Focus-Backend em C#/.NET integrado a clientes Web e Mobile em Vue.js para organização de grupos, tarefas e anexos.",
    "idx.focus.org": "Org GitHub",

    "idx.likeit.type": "Jogos / Pesquisa",
    "idx.likeit.title": "Like It",
    "idx.likeit.desc": "Jogo narrativo de terror psicológico em Godot 4 (equipe Softworks), utilizado como base experimental para o artigo sobre Content Orchestration no SBGames 2026.",

    "idx.calice.type": "Jogos",
    "idx.calice.title": "Calice",
    "idx.calice.desc": "Point-and-click 2D com mecânicas de viagem temporal e enigmas lógicos em Godot 4, desenvolvido na Game Jam Horizonte Digital.",

    "idx.wlb.type": "Jogos",
    "idx.wlb.title": "Who Laughs Best (Quem Ri Por Último)",
    "idx.wlb.desc": "Brawler 2D em Godot 4 com regra invertida (errar ataques estrategicamente preenche a barra de risada), controle de momento aéreo e remapeamento completo de teclas.",

    "idx.os.type": "Sistemas",
    "idx.os.title": "Simuladores de Sistemas Operacionais (LFS GC e ProcessVSMemory)",
    "idx.os.desc": "Simulações em Python comparando políticas de Garbage Collection em Log-Structured File Systems (Greedy vs. Cost-Benefit) e substituição de páginas (LRU, FIFO, OPT) sob threads concorrentes.",

    "idx.lowlevel.type": "Sistemas / HW",
    "idx.lowlevel.title": "Computação de Baixo Nível (ImageCluster e Circuitos Digitais)",
    "idx.lowlevel.desc": "Clusterização de imagens em C, exercícios em Assembly x86 e descrição de hardware em SystemVerilog (Conversor BCD, LFSR e Somador Serial).",

    "idx.more": "Ver todos os 32 repositórios públicos no GitHub ->",

    "exp.title": "Experiência",
    "exp.note": "Atuação prática em laboratórios do IFCE, projetos web e estágio.",

    "exp.nuven.tag": "Sistemas Distribuídos",
    "exp.nuven.role": "Desenvolvedor Backend — Microsserviços",
    "exp.nuven.summary": "Núcleo de Visão Computacional e Engenharia (IFCE). Construção de serviços desacoplados em Java e comunicação assíncrona.",
    "exp.nuven.b1": "Implementação de microsserviços com Java e Spring Boot (camadas de Controller, Service, DTOs e persistência).",
    "exp.nuven.b2": "Comunicação orientada a eventos utilizando Apache Kafka e ambientes reproduzíveis em Docker.",

    "exp.maia.tag": "Sistema Web + IA",
    "exp.maia.role": "Desenvolvedor Backend e Integrações",
    "exp.maia.summary": "Sistema web com análise de dados, geração de conteúdo assistida por IA e painel administrativo de marketing.",
    "exp.maia.b1": "Criação e manutenção de endpoints de API (/dashboard e gestão de tópicos) e investigação de falhas em produção/teste.",
    "exp.maia.b2": "Integração com a API do RD Station e manutenção de documentação técnica das funcionalidades.",

    "exp.gpce.tag": "Pesquisa · IFCE",
    "exp.gpce.role": "Pesquisador e Desenvolvedor Web",
    "exp.gpce.summary": "Grupo de Pesquisa em Computação de Entretenimento (IFCE – Maracanaú).",
    "exp.gpce.b1": "Primeiro autor do artigo publicado no XXV SBGames 2026 em coautoria com pesquisadores da UNICAMP e UNESP.",
    "exp.gpce.b2": "Desenvolvimento do site institucional do grupo em Astro/TypeScript e escrita científica em LaTeX (padrão SBC).",

    "exp.lasic.tag": "Laboratório · IFCE",
    "exp.lasic.role": "Voluntário em Desenvolvimento e Análise de Sistemas",
    "exp.lasic.summary": "Laboratório de Sistemas e Inteligência Computacional.",
    "exp.lasic.b1": "Programação em Python, análise de sistemas, levantamento de requisitos e rotinas ágeis com Scrum.",

    "exp.emef.tag": "Estágio",
    "exp.emef.role": "Estagiário Administrativo e Suporte em TI",
    "exp.emef.summary": "EMEF Rui Barbosa.",
    "exp.emef.b1": "Atendimento ao público, produção de documentos administrativos e suporte cotidiano em informática.",

    "res.title": "Publicação",
    "res.note": "Artigo científico revisado por pares e indexado na SBC OpenLib.",
    "res.venue": "XXV SBGames 2026 · Anais Estendidos · SBC OpenLib · 1º Autor",
    "res.abstract": "Estudo de design sobre Content Orchestration aplicada a jogos de terror imersivos, tomando o jogo Like It como objeto de análise. O trabalho aplica o modelo Five Player Traits de Tondello (Aesthetic, Narrative, Goal, Social e Challenge) para coordenar múltiplos elementos do jogo em tempo real conforme o perfil do jogador.",
    "res.link.paper": "Artigo na SBC OpenLib ->",
    "res.link.repo": "Código Like It ->",
    "res.link.itch": "Build no Itch.io ->",
    "res.link.gpce": "Grupo GPCE-Games ->",

    "edu.title": "Formação",
    "edu.note": "Graduação em andamento e qualificação técnica complementar.",
    "edu.sub.academic": "Acadêmica",
    "edu.cs.title": "Bacharelado em Ciência da Computação",
    "edu.cs.org": "Instituto Federal de Educação, Ciência e Tecnologia do Ceará (IFCE – Campus Maracanaú)",
    "edu.cs.status": "Em curso",
    "edu.hs.title": "Ensino Médio",
    "edu.hs.org": "Liceu Professor Francisco Oscar Rodrigues",
    "edu.hs.status": "Concluído",
    "edu.sub.courses": "Cursos complementares",
    "edu.c1.title": "Curso Profissionalizante em Tecnologia da Informação",
    "edu.c1.org": "Future",
    "edu.c2.title": "Informática Essencial Completo",
    "edu.c2.org": "Netway",
    "edu.c3.title": "Gestão Empresarial",
    "edu.c3.org": "IBEP",

    "contact.title": "Contato",
    "contact.note": "Canais diretos para estágio, vagas de backend e colaborações de pesquisa.",
    "contact.lead": "Disponível para oportunidades em desenvolvimento backend (Java/Spring Boot, Python, Node.js), engenharia de software web e projetos de pesquisa aplicada.",
    "contact.k.academic": "E-mail (IFCE)",
    "contact.k.personal": "E-mail pessoal",
    "contact.k.profiles": "Perfis",
    "contact.k.location": "Localização",
    "contact.v.location": "Maracanaú, Ceará — Brasil",
    "contact.copy": "Copiar",
    "contact.copied": "Copiado",

    "footer.left": "Jonatas Cleyton Fonseca Coelho (@JoJonatasCoelho)",
    "footer.right": "HTML · CSS · JS estático — GitHub Pages"
  },
  en: {
    "meta.title": "Jonatas Cleyton Fonseca Coelho — Backend & Research",
    "skip": "Skip to content",
    "nav.about": "Profile",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.research": "Publication",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "ctrl.theme.dark": "Dark",
    "ctrl.theme.light": "Light",
    "ctrl.menu": "Menu",

    "hero.eyebrow": "Maracanaú, Brazil · B.Sc. Computer Science — IFCE",
    "hero.lead": "I build REST APIs, event-driven microservices, and web systems with Java (Spring Boot), Python, Node.js, Docker, and Apache Kafka.",
    "hero.sub": "Member of the NUVEN, GPCE-Games, and LASIC labs at IFCE, combining backend engineering, integration debugging, and academic research in entertainment computing (1st author at SBGames 2026).",
    "hero.cta.projects": "View projects",
    "hero.cta.contact": "Contact",

    "dossier.role": "CS Undergraduate (IFCE)",
    "dossier.k.focus": "Focus",
    "dossier.v.focus": "Backend, REST APIs & distributed systems",
    "dossier.k.primary": "Core",
    "dossier.v.primary": "Java / Spring Boot, Python, Node.js, C#",
    "dossier.k.infra": "Infra",
    "dossier.v.infra": "Docker, Apache Kafka, PostgreSQL, Linux",
    "dossier.k.labs": "Labs",
    "dossier.v.labs": "NUVEN · GPCE-Games · LASIC",
    "dossier.k.paper": "Paper",
    "dossier.v.paper": "XXV SBGames 2026 (1st author)",

    "about.title": "Profile & Stack",
    "about.note": "Direct overview of technical scope, daily tooling, and areas of study.",
    "about.p1": "Computer Science undergraduate at the Federal Institute of Ceará (IFCE – Maracanaú Campus). My work focuses on building, maintaining, and debugging backend systems — from REST endpoints and access control to asynchronous communication across microservices.",
    "about.p2": "Across software projects and research labs, I work directly with root-cause debugging, third-party API integrations, Docker containerization, GitFlow branching, and technical writing in Markdown and LaTeX. Daily environment: Linux with Neovim, tmux, and zsh.",

    "spec.k.backend": "Backend & APIs",
    "spec.v.backend": "Java (Spring Boot, Spring Security, JPA/Hibernate), Python (FastAPI, Flask), Node.js (NestJS, Express), C# (.NET), REST, JWT, Swagger/OpenAPI.",
    "spec.k.data": "Data & Infra",
    "spec.v.data": "PostgreSQL, MongoDB, SQLite, Redis, Docker, Docker Compose, Apache Kafka, TypeORM, Prisma, SQLAlchemy.",
    "spec.k.quality": "Quality & Workflow",
    "spec.v.quality": "Git, GitHub, GitFlow, manual merge conflict resolution, Jest, Robot Framework, Clean Code, SOLID, Scrum.",
    "spec.k.webgames": "Web & Game Dev",
    "spec.v.webgames": "Astro, TypeScript, Vue.js, HTML, CSS, Godot Engine 4, GDScript, state machines, shaders, and multiplayer.",
    "spec.k.lowlevel": "Systems & CS Core",
    "spec.v.lowlevel": "Linux, Neovim, tmux, zsh, C, x86 Assembly, SystemVerilog, Operating Systems, and LaTeX (SBC template).",

    "proj.title": "Projects",
    "proj.note": "Selected engineering work with architecture, technical decisions, and links to code or playable builds.",

    "case1.caption.left": "FIG. 01 — Backend & event integration architecture (MAIA & NUVEN)",
    "case1.caption.right": "Java · Spring Boot · Apache Kafka · REST · Docker",
    "case1.title": "MAIA Platform & Event-Driven Microservices (NUVEN)",
    "case1.desc": "Two complementary backend engineering tracks: maintaining web APIs connected to AI content workflows and external CRM integration (MAIA), alongside building asynchronous Java/Spring Boot microservices with Apache Kafka at NUVEN.",
    "case1.d1": "On MAIA, built and fixed backend routes including /dashboard and topic management, isolating request defects and integrating the RD Station API.",
    "case1.d2": "At NUVEN, developed decoupled Java/Spring Boot services (Controllers, Services, DTOs) communicating asynchronously over Apache Kafka topics.",
    "case1.d3": "Containerized local/test environments with Docker and kept structured technical documentation alongside the codebase.",
    "case1.meta.context": "Context",
    "case1.meta.context.val": "Web Platform (MAIA) + NUVEN Engineering Lab (IFCE)",
    "case1.meta.stack": "Stack",
    "case1.meta.access": "Access",
    "case1.meta.private": "Private / internal repositories",

    "case2.caption.left": "FIG. 02 — Layered REST & security architecture (JAcademico, NNEnterprise, SoftCards)",
    "case2.caption.right": "Spring Boot · NestJS · Express · PostgreSQL · Docker",
    "case2.title": "RESTful APIs with Auth, RBAC, and Automated Tests",
    "case2.desc": "Backend systems built to solve academic management (JAcademico), enterprise records (NNEnterpriseManagement), and spaced-repetition study (SoftCards), enforcing clear layer boundaries and security defaults.",
    "case2.d1": "JAcademico (Java 17 / Spring Boot): manages students, courses, and enrollments with Spring Security, ADMIN/SECRETARIA roles, PostgreSQL, and Docker Compose.",
    "case2.d2": "NNEnterpriseManagement (NestJS / TypeScript): relational CRUD via TypeORM, JWT authentication, role-based access, class-validator, and Swagger docs.",
    "case2.d3": "SoftCards (Node.js / Express): per-user resource isolation for decks and flashcards, Helmet, rate limiting, Swagger (/api-docs), and Jest tests.",
    "case2.meta.focus": "Decisions",
    "case2.meta.focus.val": "Controller/Service separation, OpenAPI contracts, Docker Compose",
    "case2.meta.stack": "Stack",
    "case2.meta.links": "Repositories",

    "case3.caption.left": "FIG. 03 — Official artwork from Like It (Godot 4 · Team Softworks)",
    "case3.caption.right": "Case study for the XXV SBGames 2026 paper",
    "case3.title": "Like It — Psychological Horror & Dynamic Player Modeling",
    "case3.desc": "First-person narrative game built in Godot 4 (GDScript) with Team Softworks. The project served as the design testbed for our XXV SBGames 2026 paper on real-time content orchestration.",
    "case3.d1": "Implemented scene flow, environmental interactions, and Linux/Windows builds in Godot 4.",
    "case3.d2": "In joint research (IFCE, UNICAMP, UNESP), applied Tondello's Five Player Traits (Aesthetic, Narrative, Goal, Social, Challenge) to parameterize horror adaptation.",
    "case3.d3": "Formal design and orchestration architecture published in the SBC Extended Proceedings.",
    "case3.meta.role": "Role",
    "case3.meta.role.val": "Godot 4 development & 1st author of the scientific paper",
    "case3.meta.stack": "Stack",
    "case3.meta.links": "Links",
    "case3.link.paper": "SBC OpenLib Paper",
    "case3.link.play": "Play on Itch.io",

    "case4.caption.left": "FIG. 04 — Capture from Calice (Game Jam Horizonte Digital · Team Softworks)",
    "case4.caption.right": "Godot 4 · GDScript · 2D Point-and-Click",
    "case4.title": "Calice — Surreal Point-and-Click in Godot 4",
    "case4.desc": "2D investigative puzzle game created for Game Jam Horizonte Digital (theme \"Raiz e Antena\"). Players shift between past and present inside a single room to crack codes and uncover clues.",
    "case4.d1": "Modular puzzle logic, interactive props (radio/TV), and state transitions implemented in GDScript.",
    "case4.d2": "Team workflow structured around Git feature branches, manual merge conflict resolution, and JSON/Markdown design specs.",
    "case4.meta.event": "Event",
    "case4.meta.event.val": "Game Jam Horizonte Digital — Team Softworks",
    "case4.meta.stack": "Stack",
    "case4.meta.links": "Build",

    "index.heading": "Full project index",
    "filter.all": "All",
    "filter.backend": "Backend",
    "filter.web": "Web",
    "filter.games": "Games",
    "filter.systems": "Systems",

    "idx.maia.type": "Backend / Web",
    "idx.maia.title": "MAIA Project",
    "idx.maia.desc": "Backend /dashboard and topic management endpoints in an AI-assisted web platform, route debugging, and RD Station API integration.",
    "idx.maia.note": "Private repository",

    "idx.jacademico.type": "Backend",
    "idx.jacademico.title": "JAcademico",
    "idx.jacademico.desc": "Academic control system in Java 17 and Spring Boot (Web, Security, JPA/Hibernate, Thymeleaf) with PostgreSQL, role seeding (ADMIN/SECRETARIA), and Docker Compose.",

    "idx.nn.type": "Backend",
    "idx.nn.title": "NNEnterpriseManagement",
    "idx.nn.desc": "REST API for companies, addresses, contacts, and users built with NestJS, TypeORM, PostgreSQL, JWT auth, RBAC, and Swagger documentation.",

    "idx.softcards.type": "Backend",
    "idx.softcards.title": "SoftCards API",
    "idx.softcards.desc": "Spaced-repetition flashcard API in Node.js/Express with JWT + bcrypt auth, Helmet, rate limiting, OpenAPI (/api-docs), Jest test suite, and Docker.",

    "idx.gpce.type": "Web",
    "idx.gpce.title": "GPCE-Games Institutional Website (IFCE)",
    "idx.gpce.desc": "Responsive pages, reusable component layout, and structured research content built for the GPCE-Games lab using Astro, TypeScript, HTML, and CSS.",
    "idx.gpce.link": "IFCE Portal",

    "idx.focus.type": "Backend / Web",
    "idx.focus.title": "Focus Project (SoftworksFocus)",
    "idx.focus.desc": "Technical management and C#/.NET backend development (Focus-Backend) integrated with Vue.js Web and Mobile clients for collaborative groups and task attachments.",
    "idx.focus.org": "GitHub Org",

    "idx.likeit.type": "Games / Research",
    "idx.likeit.title": "Like It",
    "idx.likeit.desc": "First-person psychological horror game in Godot 4 (Team Softworks), used as the experimental testbed for the SBGames 2026 Content Orchestration paper.",

    "idx.calice.type": "Games",
    "idx.calice.title": "Calice",
    "idx.calice.desc": "2D point-and-click puzzle game with time-shifting mechanics built in Godot 4 for Game Jam Horizonte Digital.",

    "idx.wlb.type": "Games",
    "idx.wlb.title": "Who Laughs Best (Quem Ri Por Último)",
    "idx.wlb.desc": "2D platform brawler in Godot 4 with an inverted core rule (intentionally missing attacks fills the laughter bar), mid-air momentum control, and full input remapping.",

    "idx.os.type": "Systems",
    "idx.os.title": "Operating Systems Simulators (LFS GC & ProcessVSMemory)",
    "idx.os.desc": "Python simulators comparing Log-Structured File System Garbage Collection policies (Greedy vs. Cost-Benefit) and page replacement (LRU, FIFO, OPT) under concurrent threads.",

    "idx.lowlevel.type": "Systems / HW",
    "idx.lowlevel.title": "Low-Level Computing (ImageCluster & Digital Circuits)",
    "idx.lowlevel.desc": "Image clustering in C, x86 Assembly exercises, and SystemVerilog digital hardware designs (BCD Converter, LFSR, and Serial Adder).",

    "idx.more": "Browse all 32 public repositories on GitHub ->",

    "exp.title": "Experience",
    "exp.note": "Hands-on work across IFCE labs, web platforms, and internship.",

    "exp.nuven.tag": "Distributed Systems",
    "exp.nuven.role": "Backend Developer — Microservices",
    "exp.nuven.summary": "NUVEN — Computer Vision & Engineering Center (IFCE). Decoupled Java services and asynchronous pipelines.",
    "exp.nuven.b1": "Built Java microservices with Spring Boot (Controller, Service, DTO layers, and persistence).",
    "exp.nuven.b2": "Implemented event-driven messaging with Apache Kafka and reproducible Docker environments.",

    "exp.maia.tag": "Web System + AI",
    "exp.maia.role": "Backend & Integrations Developer",
    "exp.maia.summary": "Web platform for data analysis, AI-assisted content generation, and marketing dashboards.",
    "exp.maia.b1": "Built and maintained backend API routes (/dashboard and topic management) and debugged request/flow issues.",
    "exp.maia.b2": "Integrated the external RD Station API and authored structured technical documentation.",

    "exp.gpce.tag": "Research · IFCE",
    "exp.gpce.role": "Researcher & Web Developer",
    "exp.gpce.summary": "Entertainment Computing Research Group (IFCE – Maracanaú).",
    "exp.gpce.b1": "First author of a paper published at XXV SBGames 2026 in collaboration with UNICAMP and UNESP researchers.",
    "exp.gpce.b2": "Built the lab's institutional site with Astro/TypeScript and wrote scientific manuscripts in LaTeX (SBC standard).",

    "exp.lasic.tag": "Lab · IFCE",
    "exp.lasic.role": "Volunteer Software & Systems Analyst",
    "exp.lasic.summary": "Systems and Computational Intelligence Lab (LASIC).",
    "exp.lasic.b1": "Python programming, systems analysis, requirements specification, and agile teamwork with Scrum.",

    "exp.emef.tag": "Internship",
    "exp.emef.role": "Administrative & IT Support Intern",
    "exp.emef.summary": "EMEF Rui Barbosa.",
    "exp.emef.b1": "Public desk service, administrative document preparation, and day-to-day IT support.",

    "res.title": "Publication",
    "res.note": "Peer-reviewed scientific paper indexed in SBC OpenLib.",
    "res.venue": "XXV SBGames 2026 · Extended Proceedings · SBC OpenLib · 1st Author",
    "res.abstract": "Design investigation of Content Orchestration for immersive horror games, using Like It as a case study. The work applies Tondello's Five Player Traits model (Aesthetic, Narrative, Goal, Social, and Challenge) to coordinate multiple game elements in real time according to player profile.",
    "res.link.paper": "Read on SBC OpenLib ->",
    "res.link.repo": "Like It Code ->",
    "res.link.itch": "Play on Itch.io ->",
    "res.link.gpce": "GPCE-Games Group ->",

    "edu.title": "Education",
    "edu.note": "Undergraduate degree in progress and vocational training.",
    "edu.sub.academic": "Academic",
    "edu.cs.title": "B.Sc. in Computer Science",
    "edu.cs.org": "Federal Institute of Education, Science and Technology of Ceará (IFCE – Maracanaú Campus)",
    "edu.cs.status": "In progress",
    "edu.hs.title": "High School Diploma",
    "edu.hs.org": "Liceu Professor Francisco Oscar Rodrigues",
    "edu.hs.status": "Completed",
    "edu.sub.courses": "Courses",
    "edu.c1.title": "Vocational Course in Information Technology",
    "edu.c1.org": "Future",
    "edu.c2.title": "Essential Computing Complete Course",
    "edu.c2.org": "Netway",
    "edu.c3.title": "Business Management",
    "edu.c3.org": "IBEP",

    "contact.title": "Contact",
    "contact.note": "Direct channels for internships, backend roles, and research collaborations.",
    "contact.lead": "Open to backend engineering roles or internships (Java/Spring Boot, Python, Node.js), web engineering work, and applied research collaborations.",
    "contact.k.academic": "Academic Email",
    "contact.k.personal": "Personal Email",
    "contact.k.profiles": "Profiles",
    "contact.k.location": "Location",
    "contact.v.location": "Maracanaú, Ceará — Brazil",
    "contact.copy": "Copy",
    "contact.copied": "Copied",

    "footer.left": "Jonatas Cleyton Fonseca Coelho (@JoJonatasCoelho)",
    "footer.right": "Static HTML · CSS · JS — GitHub Pages"
  }
};

(function () {
  const root = document.documentElement;
  const langToggle = document.getElementById("lang-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navList = document.getElementById("nav-list");

  let currentLang = localStorage.getItem("portfolio-lang") || "pt";
  let currentTheme = localStorage.getItem("portfolio-theme") || "light";

  function updateThemeButton() {
    const dict = translations[currentLang];
    const nextLabel = currentTheme === "light" ? dict["ctrl.theme.dark"] : dict["ctrl.theme.light"];
    themeToggle.textContent = nextLabel;
    themeToggle.setAttribute("aria-label", nextLabel);
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", currentTheme);
    localStorage.setItem("portfolio-theme", currentTheme);
    updateThemeButton();
  }

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "pt";
    const dict = translations[currentLang];
    root.setAttribute("lang", currentLang === "pt" ? "pt-BR" : "en");
    localStorage.setItem("portfolio-lang", currentLang);

    document.title = dict["meta.title"];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langToggle.textContent = currentLang === "pt" ? "EN" : "PT";
    langToggle.setAttribute(
      "aria-label",
      currentLang === "pt" ? "Switch to English" : "Mudar para Português"
    );
    updateThemeButton();
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "pt" ? "en" : "pt");
  });

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Filter tabs for the project index
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectRows = document.querySelectorAll(".project-row");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");

      projectRows.forEach((row) => {
        const categories = (row.getAttribute("data-category") || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        row.classList.toggle("hidden", !match);
      });
    });
  });

  // Copy email buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = translations[currentLang]["contact.copied"];
        setTimeout(() => {
          btn.textContent = translations[currentLang]["contact.copy"];
        }, 1600);
      } catch {
        window.location.href = `mailto:${text}`;
      }
    });
  });

  // Active nav highlight on scroll (no content hiding / no fade animations)
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-list a");

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
