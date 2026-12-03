import type { ProjectId, ProjectRole } from "../data/projects";

export type Locale = "pt" | "en" | "es";

export type TechId =
  | "react"
  | "nextjs"
  | "typescript"
  | "csharp"
  | "nodejs"
  | "blazor"
  | "remix"
  | "tailwind"
  | "gsap"
  | "postgres"
  | "sqlserver"
  | "efcore"
  | "jwt"
  | "testing"
  | "e2e"
  | "docker"
  | "cloud"
  | "git"
  | "ai"
  | "architecture";

export const LOCALES: {
  code: Locale;
  shortLabel: string;
  label: string;
  htmlLang: string;
}[] = [
  { code: "pt", shortLabel: "PT", label: "Português", htmlLang: "pt-BR" },
  { code: "en", shortLabel: "EN", label: "English", htmlLang: "en" },
  { code: "es", shortLabel: "ES", label: "Español", htmlLang: "es" },
];

export interface Translations {
  meta: {
    title: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    resume: string;
    toggleMenu: string;
    selectLanguage: string;
  };
  hero: {
    badge: string;
    rolePrefix: string;
    roleItalic: string;
    roleSuffix: string;
    description: string;
    hireMe: string;
    viewWork: string;
    contactMe: string;
  };
  hiringModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    closeLabel: string;
    experienceLabel: string;
    experienceValue: string;
    languagesLabel: string;
    languagesValue: string;
    modelLabel: string;
    modelValue: string;
    educationLabel: string;
    educationValue: string;
    contactLabel: string;
    copyEmail: string;
    copiedEmail: string;
    resumeTitle: string;
    resumeSubtitle: string;
    viewResume: string;
    downloadResume: string;
  };
  about: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    paragraph1: string;
    paragraph2: string;
    stats: {
      experience: string;
      projects: string;
      languages: string;
    };
    techLabel: string;
  };
  projects: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    scrollHint: string;
    viewProject: string;
    inspectCase: string;
    closePreview: string;
    previousCase: string;
    nextCase: string;
    roles: Record<ProjectRole, string>;
    items: Record<
      ProjectId,
      {
        title: string;
        type: string;
        description: string;
      }
    >;
    contactOverlay: {
      eyebrow: string;
      headingLine1: string;
      headingLine2Prefix: string;
      headingItalic: string;
      description: string;
      sendMessage: string;
      copyright: string;
      builtWith: string;
    };
  };
  projectsPage: {
    backHome: string;
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subtitle: string;
    contactSuccessBadge: string;
    contactSuccessTitle: string;
    contactSuccessSubtitle: string;
    thankYouHeadingPrefix: string;
    thankYouHeadingItalic: string;
    exploreProjects: string;
    catalogSectionTitle: string;
    dismissNotice: string;
    filterAll: string;
    filterFullstack: string;
    filterFrontend: string;
    visitLive: string;
    linkSoon: string;
    sendAnotherMessage: string;
  };
  skills: {
    eyebrow: string;
    subtitle: string;
    inspectHint: string;
    capacity: string;
    categories: Record<TechId, string>;
  };
  contact: {
    eyebrow: string;
    headingLine1: string;
    headingItalic: string;
    description: string;
    location: string;
    sentTitle: string;
    sentSubtitle: string;
    sentAnother: string;
    errorTitle: string;
    errorGeneric: string;
    errorNotConfigured: string;
    errorRecaptcha: string;
    privacyLink: string;
    consentPrefix: string;
    consentSuffix: string;
    recaptchaNoticePrefix: string;
    recaptchaPrivacy: string;
    recaptchaAnd: string;
    recaptchaTerms: string;
    recaptchaNoticeSuffix: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitIdle: string;
      submitSending: string;
    };
    copyright: string;
    backToTop: string;
  };
  cookies: {
    title: string;
    description: string;
    acceptAll: string;
    essentialOnly: string;
    policyLink: string;
  };
  whatsapp: {
    openChat: string;
    closeChat: string;
    onlineStatus: string;
    greeting: string;
    placeholder: string;
    sendLabel: string;
    quickReplies: string[];
  };
  privacy: {
    backHome: string;
    eyebrow: string;
    title: string;
    lastUpdated: string;
    intro: string;
    sections: {
      title: string;
      body: string;
    }[];
  };
}

export const translations: Record<Locale, Translations> = {
  pt: {
    meta: {
      title: "Joji Ariki | Desenvolvedor Full-Stack (.NET · React · Next.js)",
    },
    nav: {
      home: "Início",
      about: "Sobre",
      projects: "Projetos",
      skills: "Skills",
      contact: "Contato",
      resume: "Currículo",
      toggleMenu: "Abrir ou fechar menu",
      selectLanguage: "Selecionar idioma",
    },
    hero: {
      badge: "Disponível para Projetos & Vagas",
      rolePrefix: "Transformando desafios em ",
      roleItalic: "plataformas digitais",
      roleSuffix: " de alto impacto. Eu sou",
      description:
        "Engenheiro Full-Stack com +5 anos entregando aplicações escaláveis para empresas e multinacionais em .NET, React, Next.js, TypeScript e IA.",
      hireMe: "Contratação",
      viewWork: "Ver Projetos",
      contactMe: "Falar Comigo",
    },
    hiringModal: {
      eyebrow: "Contratação",
      title: "Joji Ariki",
      subtitle: "Full-Stack Developer · Disponível para vagas & projetos",
      closeLabel: "Fechar janela",
      experienceLabel: "Experiência",
      experienceValue: "+5 anos em produção",
      languagesLabel: "Idiomas",
      languagesValue: "Português · Inglês · Espanhol",
      modelLabel: "Formato",
      modelValue: "Remoto · Full-time / Projetos",
      educationLabel: "Formação",
      educationValue: "Ciências da Computação",
      contactLabel: "Contato direto",
      copyEmail: "Copiar",
      copiedEmail: "Copiado!",
      resumeTitle: "Currículo Atualizado (PDF)",
      resumeSubtitle:
        "Versão mais recente em inglês com experiência, projetos e stack completa.",
      viewResume: "Visualizar Currículo",
      downloadResume: "Baixar PDF",
    },
    about: {
      eyebrow: "Sobre Mim",
      headingPrefix: "Engenharia com foco em ",
      headingItalic: "produto",
      paragraph1:
        "Sou um desenvolvedor apaixonado por transformar ideias em produtos digitais que realmente fazem sentido para quem usa. Ao longo dos últimos 5 anos, aprendi que bom software não é só código funcionando: é clareza, cuidado nos detalhes e a capacidade de ouvir o negócio para resolver o problema certo.",
      paragraph2:
        "Formado em Ciências da Computação, transito com naturalidade entre o design da interface e a lógica por trás do sistema, sempre buscando simplicidade, performance e autonomia. Uso inteligência artificial no dia a dia para criar e iterar mais rápido, sem abrir mão do acabamento, seja integrando um time de produto ou conduzindo um projeto do zero com clientes.",
      stats: {
        experience: "Anos de Experiência",
        projects: "Projetos",
        languages: "Idiomas (PT · EN · ES)",
      },
      techLabel: "Stack principal",
    },
    projects: {
      eyebrow: "Trabalhos Selecionados",
      headingPrefix: "Coisas que ",
      headingItalic: "construí",
      scrollHint: "role para explorar →",
      viewProject: "Ver Projeto",
      inspectCase: "Ampliar Case",
      closePreview: "Fechar visualização",
      previousCase: "Case anterior",
      nextCase: "Próximo case",
      roles: {
        fullstack: "Atuação Full-Stack",
        frontend: "Atuação Front-End",
      },
      items: {
        bayer: {
          title: "Bayer: Programa Prosperar",
          type: "Web App B2B",
          description:
            "Desenvolvimento full-stack de novos módulos e funcionalidades no ecossistema B2B da Bayer, unindo regras de negócio e integrações em .NET com ABP Framework e DDD à construção de interfaces corporativas em Blazor e MudBlazor.",
        },
        alexa: {
          title: "Descubra a nova Alexa+",
          type: "Landing Page",
          description:
            "Atuação front-end na implementação e otimização da landing page oficial da Alexa+, com foco em arquitetura moderna em Next.js e TypeScript, SEO técnico, Core Web Vitals e máxima performance de carregamento.",
        },
        wtc: {
          title: "World Trade Center Ribeirão Preto",
          type: "Plataforma Institucional",
          description:
            "Desenvolvimento full-stack do portal institucional em arquitetura híbrida Blazor Web App (.NET), conectando lógica de servidor escalável, fidelidade visual ao Figma e entrega contínua via Azure DevOps.",
        },
        brahma: {
          title: "Brahma Barbearia",
          type: "Landing Page",
          description:
            "Desenvolvimento front-end da landing page oficial em Blazor Web App (.NET 8), estruturada com arquitetura modular baseada em componentes reutilizáveis e total fidelidade ao layout fornecido pelo cliente.",
        },
        spl: {
          title: "SPL Engenharia",
          type: "Site Institucional & Comercial",
          description:
            "Desenvolvimento full-stack da plataforma institucional e comercial em Blazor Web App (.NET 10), cobrindo arquitetura modular em .NET, camada de interface responsiva e integração de ponta a ponta com o time de design.",
        },
        dabi: {
          title: "Dabi Business Park",
          type: "Site Institucional",
          description:
            "Desenvolvimento full-stack do site institucional em ASP.NET Core MVC (C#), integrando estrutura de back-end, views dinâmicas responsivas e colaboração direta com o time de design desde os rafes até a publicação.",
        },
        terrasaltas: {
          title: "Terras Altas",
          type: "Site Institucional",
          description:
            "Desenvolvimento full-stack do portal institucional em ASP.NET Core MVC (C#), participando da arquitetura de aplicação, implementação front-end responsiva, homologação técnica e deploy em produção via Azure DevOps.",
        },
        kipapp: {
          title: "Kipapp",
          type: "Landing Page · UI/UX",
          description:
            "Atuação front-end e UI na concepção de landing page voltada à conversão, incluindo estruturação de wireframes, definição de Design System escalável e prototipação navegável no Figma.",
        },
        srmenu: {
          title: "Sr. Menu",
          type: "Cardápio Digital · UI/UX",
          description:
            "Atuação front-end e UI na criação visual e arquitetura de temas para plataforma de cardápio digital, com biblioteca de componentes reutilizáveis, wireframes e prototipagem interativa no Figma.",
        },
      },
      contactOverlay: {
        eyebrow: "Vamos Trabalhar Juntos",
        headingLine1: "Tem um projeto",
        headingLine2Prefix: "em ",
        headingItalic: "mente?",
        description:
          "Disponível para projetos sob demanda, consultoria técnica e posições full-time remotas. Envie uma mensagem e vamos conversar.",
        sendMessage: "Enviar Mensagem",
        copyright: "© 2026 Joji Ariki. Todos os direitos reservados",
        builtWith: "Feito com Next.js & GSAP",
      },
    },
    skills: {
      eyebrow: "04 / ARQUITETURA DE SISTEMAS",
      subtitle:
        "Ecossistema Microsoft (.NET / C# / Azure), front-end moderno (React / Next.js / TypeScript), cloud e engenharia assistida por IA.",
      inspectHint: "// PASSE O MOUSE NOS MÓDULOS PARA INSPECIONAR",
      capacity: "Capacidade",
      categories: {
        react: "SSR · SPA · Design Systems",
        nextjs: "App Router · Core Web Vitals",
        typescript: "Tipagem Estática & Arquitetura",
        csharp: "ASP.NET MVC · APIs RESTful",
        nodejs: "Serviços & Integrações REST",
        blazor: "Interfaces Web em .NET",
        remix: "SSR · Jamstack & Performance",
        tailwind: "Tailwind · SASS · UI Responsiva",
        gsap: "GSAP · Lenis · Motion Web",
        postgres: "Modelagem & Queries SQL",
        sqlserver: "Banco Corporativo Microsoft",
        efcore: "Entity Framework · Dapper · Prisma",
        jwt: "Autenticação & Segurança",
        testing: "Jest · Vitest · xUnit",
        e2e: "Playwright · Cypress",
        docker: "Containers & Pipelines",
        cloud: "Deploy & Infraestrutura Cloud",
        git: "Versionamento & Agile / ClickUp",
        ai: "Claude · Gemini · Codex · Agentes",
        architecture: "Clean Code · SEO · Acessibilidade",
      },
    },
    contact: {
      eyebrow: "Contato",
      headingLine1: "Vamos trabalhar",
      headingItalic: "juntos",
      description:
        "Disponível para projetos sob demanda, consultoria técnica e posições full-time remotas. Me mande uma mensagem direta ou preencha o formulário.",
      location: "Ribeirão Preto, SP, Brasil",
      sentTitle: "Mensagem enviada!",
      sentSubtitle:
        "Recebi seu contato e responderei em joji.contato@hotmail.com o mais breve possível.",
      sentAnother: "Enviar outra mensagem",
      errorTitle: "Não foi possível enviar",
      errorGeneric:
        "Algo deu errado ao enviar. Tente novamente ou escreva direto para joji.contato@hotmail.com.",
      errorNotConfigured:
        "O envio automático ainda está sendo ativado. Por favor, escreva diretamente para joji.contato@hotmail.com.",
      errorRecaptcha: "Falha na verificação de segurança (reCAPTCHA). Tente novamente.",
      privacyLink: "Política de Privacidade",
      consentPrefix: "Li e concordo com a ",
      consentSuffix: " e autorizo o uso dos meus dados para retorno do contato.",
      recaptchaNoticePrefix: "Este site é protegido pelo reCAPTCHA e aplicam-se a ",
      recaptchaPrivacy: "Política de Privacidade",
      recaptchaAnd: " e os ",
      recaptchaTerms: "Termos de Serviço",
      recaptchaNoticeSuffix: " do Google.",
      form: {
        nameLabel: "Nome",
        namePlaceholder: "Seu nome",
        emailLabel: "E-mail",
        emailPlaceholder: "voce@email.com",
        subjectLabel: "Assunto",
        subjectPlaceholder: "Sobre o que vamos falar?",
        messageLabel: "Mensagem",
        messagePlaceholder: "Conte-me sobre o seu projeto ou vaga...",
        submitIdle: "Enviar Mensagem →",
        submitSending: "Enviando…",
      },
      copyright: "© 2026 Joji Ariki. Todos os direitos reservados",
      backToTop: "Voltar ao topo ↑",
    },
    cookies: {
      title: "Preferências de Cookies",
      description:
        "Utilizamos armazenamento local essencial para lembrar seu idioma e sua escolha de privacidade, além de proteção anti-spam no formulário. Saiba mais na",
      acceptAll: "Aceitar todos",
      essentialOnly: "Apenas essenciais",
      policyLink: "Política de Privacidade",
    },
    whatsapp: {
      openChat: "Abrir chat no WhatsApp",
      closeChat: "Fechar chat",
      onlineStatus: "Responde rápido",
      greeting:
        "Olá! Como posso ajudar com o seu projeto ou vaga? Escreva sua mensagem abaixo e continue direto no WhatsApp.",
      placeholder: "Digite sua mensagem...",
      sendLabel: "Enviar no WhatsApp",
      quickReplies: [
        "Quero um orçamento",
        "Oportunidade / Vaga",
        "Tirar uma dúvida",
      ],
    },
    privacy: {
      backHome: "Voltar ao portfólio",
      eyebrow: "LGPD & GDPR",
      title: "Política de Privacidade",
      lastUpdated: "Última atualização: Novembro de 2026",
      intro:
        "Esta Política de Privacidade explica como seus dados pessoais são tratados ao navegar neste portfólio ou enviar uma mensagem pelo formulário de contato, em conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018) e com o Regulamento Geral sobre a Proteção de Dados (GDPR).",
      sections: [
        {
          title: "1. Controlador e Contato",
          body: "O responsável pelo tratamento dos dados é Joji Ariki, desenvolvedor full-stack residente em Ribeirão Preto, SP, Brasil. Para qualquer dúvida, solicitação de acesso, correção ou exclusão de dados, escreva para joji.contato@hotmail.com.",
        },
        {
          title: "2. Dados Coletados",
          body: "Coletamos apenas os dados que você informa voluntariamente no formulário de contato (nome, endereço de e-mail, assunto e mensagem), além da sua confirmação de consentimento e validação anti-spam via Google reCAPTCHA quando habilitada.",
        },
        {
          title: "3. Finalidade e Base Legal",
          body: "Os dados enviados são utilizados exclusivamente para responder às suas solicitações profissionais, propostas de trabalho ou contato comercial, com base no seu consentimento explícito (opt-in) e no legítimo interesse de resposta.",
        },
        {
          title: "4. Compartilhamento e Operadores",
          body: "Não vendemos nem compartilhamos seus dados para fins de marketing. As mensagens do formulário são transmitidas com segurança por meio do serviço de e-mail Resend até a caixa de entrada joji.contato@hotmail.com, e a proteção contra bots pode utilizar o Google reCAPTCHA sujeito às políticas do Google.",
        },
        {
          title: "5. Cookies e Armazenamento Local",
          body: "Este site armazena no navegador (localStorage) apenas suas preferências de idioma (PT, EN ou ES) e sua escolha no banner de cookies. Caso você aceite todos os recursos ou interaja com o reCAPTCHA, cookies técnicos necessários para verificação de segurança podem ser definidos pelo provedor.",
        },
        {
          title: "6. Seus Direitos e Retenção",
          body: "Você pode solicitar a confirmação, acesso, retificação ou exclusão dos seus dados pessoais a qualquer momento pelo e-mail joji.contato@hotmail.com. As mensagens são mantidas apenas pelo tempo necessário para o atendimento e eventual histórico profissional.",
        },
      ],
    },
    projectsPage: {
      backHome: "Voltar ao portfólio",
      eyebrow: "Catálogo Completo",
      headingPrefix: "Todos os ",
      headingItalic: "Projetos",
      subtitle:
        "Uma visão direta das plataformas, sistemas B2B, landing pages e interfaces construídas em produção.",
      contactSuccessBadge: "Mensagem Enviada",
      contactSuccessTitle: "Obrigado pelo contato!",
      contactSuccessSubtitle:
        "Recebi sua mensagem e vou responder o quanto antes. Enquanto isso, explore abaixo os projetos que construí e acesse cada plataforma em produção.",
      thankYouHeadingPrefix: "Obrigado pelo ",
      thankYouHeadingItalic: "contato",
      exploreProjects: "Explorar projetos",
      catalogSectionTitle: "Projetos em Produção",
      dismissNotice: "Fechar aviso",
      filterAll: "Todos",
      filterFullstack: "Full-Stack",
      filterFrontend: "Front-End",
      visitLive: "Acessar em produção",
      linkSoon: "Link em produção em breve",
      sendAnotherMessage: "Enviar outra mensagem",
    },
  },
  en: {
    meta: {
      title: "Joji Ariki | Full-Stack Developer (.NET · React · Next.js)",
    },
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      resume: "Resume",
      toggleMenu: "Toggle menu",
      selectLanguage: "Select language",
    },
    hero: {
      badge: "Available for Projects & Roles",
      rolePrefix: "Turning bold ideas into ",
      roleItalic: "digital platforms",
      roleSuffix: " built to scale. I'm",
      description:
        "Full-Stack Engineer with 5+ years shipping high-performance web applications for corporate and multinational teams with .NET, React, Next.js, TypeScript, and AI.",
      hireMe: "Hire Me",
      viewWork: "View Work",
      contactMe: "Contact Me",
    },
    hiringModal: {
      eyebrow: "Hiring",
      title: "Joji Ariki",
      subtitle: "Full-Stack Developer · Available for roles & contracts",
      closeLabel: "Close modal",
      experienceLabel: "Experience",
      experienceValue: "5+ years in production",
      languagesLabel: "Languages",
      languagesValue: "Portuguese · English · Spanish",
      modelLabel: "Engagement",
      modelValue: "Remote · Full-time / Contracts",
      educationLabel: "Education",
      educationValue: "B.Sc. Computer Science",
      contactLabel: "Direct contact",
      copyEmail: "Copy",
      copiedEmail: "Copied!",
      resumeTitle: "Updated Resume (PDF)",
      resumeSubtitle:
        "Latest English CV with full career track, platforms, and technical stack.",
      viewResume: "View Resume",
      downloadResume: "Download PDF",
    },
    about: {
      eyebrow: "About Me",
      headingPrefix: "Engineering focused on ",
      headingItalic: "product",
      paragraph1:
        "I'm a developer who genuinely enjoys turning ideas into digital products that feel right to the people using them. Over the past 5+ years, I've learned that great software isn't just working code: it's clarity, attention to detail, and listening closely to solve the right problem.",
      paragraph2:
        "With a background in Computer Science, I move comfortably between thoughtful interfaces and the architecture behind them, always aiming for simplicity and reliability. I use AI every day to build and iterate faster without sacrificing craft, whether joining a product team or partnering directly with clients from idea to launch.",
      stats: {
        experience: "Years Experience",
        projects: "Projects",
        languages: "Languages (PT · EN · ES)",
      },
      techLabel: "Core stack",
    },
    projects: {
      eyebrow: "Selected Work",
      headingPrefix: "Things I've ",
      headingItalic: "built",
      scrollHint: "scroll to explore →",
      viewProject: "View Project",
      inspectCase: "Inspect Case",
      closePreview: "Close preview",
      previousCase: "Previous case",
      nextCase: "Next case",
      roles: {
        fullstack: "Full-Stack Role",
        frontend: "Front-End Role",
      },
      items: {
        bayer: {
          title: "Bayer: Programa Prosperar",
          type: "B2B Web App",
          description:
            "Full-stack development of new modules and features across Bayer's B2B ecosystem, combining .NET business logic, ABP Framework, and DDD-driven integrations with enterprise interfaces built in Blazor and MudBlazor.",
        },
        alexa: {
          title: "Meet the New Alexa+",
          type: "Landing Page",
          description:
            "Front-end engineering and optimization of the official Alexa+ landing page using Next.js, React, and TypeScript, focused on technical SEO, Core Web Vitals, and high-speed rendering.",
        },
        wtc: {
          title: "World Trade Center Ribeirão Preto",
          type: "Institutional Platform",
          description:
            "Full-stack development of the institutional web platform on a hybrid Blazor Web App (.NET) architecture, pairing scalable server-side engineering with pixel-faithful UI from Figma and Azure DevOps delivery.",
        },
        brahma: {
          title: "Brahma Barbearia",
          type: "Landing Page",
          description:
            "Front-end development of the official landing page in Blazor Web App (.NET 8), built with a modular, component-based architecture faithfully translating the client's brand layout.",
        },
        spl: {
          title: "SPL Engenharia",
          type: "Corporate & Commercial Site",
          description:
            "Full-stack engineering of the corporate and commercial web platform in Blazor Web App (.NET 10), spanning modular .NET architecture, responsive component UI, and end-to-end delivery alongside the design team.",
        },
        dabi: {
          title: "Dabi Business Park",
          type: "Corporate Website",
          description:
            "Full-stack implementation of the corporate website in ASP.NET Core MVC (C#), combining server-side architecture, dynamic responsive views, and close collaboration with design from early wireframes to launch.",
        },
        terrasaltas: {
          title: "Terras Altas",
          type: "Corporate Website",
          description:
            "Full-stack development of the institutional website in ASP.NET Core MVC (C#), covering application architecture, responsive front-end implementation, QA staging, and production release via Azure DevOps.",
        },
        kipapp: {
          title: "Kipapp",
          type: "Landing Page · UI/UX",
          description:
            "Front-end and UI work on a conversion-focused landing page, spanning wireframes, a scalable Design System, and interactive prototyping in Figma.",
        },
        srmenu: {
          title: "Sr. Menu",
          type: "Digital Menu · UI/UX",
          description:
            "Front-end and UI contribution to visual theming and interface architecture for a digital menu platform, delivering reusable component libraries, wireframes, and navigable prototypes in Figma.",
        },
      },
      contactOverlay: {
        eyebrow: "Let's Work Together",
        headingLine1: "Got a project",
        headingLine2Prefix: "in ",
        headingItalic: "mind?",
        description:
          "Available for freelance contracts, technical consulting, and remote full-time roles. Drop me a message and let's build something great.",
        sendMessage: "Send a Message",
        copyright: "© 2026 Joji Ariki. All rights reserved",
        builtWith: "Built with Next.js & GSAP",
      },
    },
    skills: {
      eyebrow: "04 / SYSTEM ARCHITECTURE",
      subtitle:
        "Microsoft ecosystem (.NET / C# / Azure), modern front-end (React / Next.js / TypeScript), cloud DevOps, and AI-powered engineering.",
      inspectHint: "// HOVER OVER MODULES TO INSPECT",
      capacity: "Capacity",
      categories: {
        react: "SSR · SPA · Design Systems",
        nextjs: "App Router · Core Web Vitals",
        typescript: "Static Typing & Architecture",
        csharp: "ASP.NET MVC · RESTful APIs",
        nodejs: "Services & REST Integrations",
        blazor: ".NET Web Interfaces",
        remix: "SSR · Jamstack & Performance",
        tailwind: "Tailwind · SASS · Responsive UI",
        gsap: "GSAP · Lenis · Web Motion",
        postgres: "Relational Modeling & SQL",
        sqlserver: "Microsoft Enterprise Data",
        efcore: "Entity Framework · Dapper · Prisma",
        jwt: "Authentication & Security",
        testing: "Jest · Vitest · xUnit",
        e2e: "Playwright · Cypress",
        docker: "Containers & CI/CD Pipelines",
        cloud: "Cloud Deploy & Infrastructure",
        git: "Version Control & Agile / ClickUp",
        ai: "Claude · Gemini · Codex · Agents",
        architecture: "Clean Code · SEO · Accessibility",
      },
    },
    contact: {
      eyebrow: "Contact",
      headingLine1: "Let's work",
      headingItalic: "together",
      description:
        "Available for freelance contracts, technical consulting, and remote full-time roles. Reach out directly or send a message using the form.",
      location: "Ribeirão Preto, SP, Brazil",
      sentTitle: "Message sent!",
      sentSubtitle:
        "Thanks for reaching out. I'll reply from joji.contato@hotmail.com as soon as possible.",
      sentAnother: "Send another message",
      errorTitle: "Could not send message",
      errorGeneric:
        "Something went wrong while sending. Please try again or email joji.contato@hotmail.com directly.",
      errorNotConfigured:
        "The email service is still being activated. Please email joji.contato@hotmail.com directly.",
      errorRecaptcha: "Security verification (reCAPTCHA) failed. Please try again.",
      privacyLink: "Privacy Policy",
      consentPrefix: "I have read and agree to the ",
      consentSuffix: " and authorize the use of my data to reply to this inquiry.",
      recaptchaNoticePrefix: "This site is protected by reCAPTCHA and the Google ",
      recaptchaPrivacy: "Privacy Policy",
      recaptchaAnd: " and ",
      recaptchaTerms: "Terms of Service",
      recaptchaNoticeSuffix: " apply.",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@email.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "What's this about?",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your project or role...",
        submitIdle: "Send Message →",
        submitSending: "Sending…",
      },
      copyright: "© 2026 Joji Ariki. All rights reserved",
      backToTop: "Back to top ↑",
    },
    cookies: {
      title: "Cookie Preferences",
      description:
        "We use essential local storage to remember your language and privacy choice, plus anti-spam protection on the contact form. Read more in our",
      acceptAll: "Accept all",
      essentialOnly: "Essential only",
      policyLink: "Privacy Policy",
    },
    whatsapp: {
      openChat: "Open WhatsApp chat",
      closeChat: "Close chat",
      onlineStatus: "Replies fast",
      greeting:
        "Hi there! How can I help with your project or role? Write your message below and continue directly on WhatsApp.",
      placeholder: "Type your message...",
      sendLabel: "Send on WhatsApp",
      quickReplies: [
        "Project quote",
        "Job opportunity",
        "Quick question",
      ],
    },
    privacy: {
      backHome: "Back to portfolio",
      eyebrow: "LGPD & GDPR",
      title: "Privacy Policy",
      lastUpdated: "Last updated: November 2026",
      intro:
        "This Privacy Policy explains how your personal data is handled when you browse this portfolio or submit a message through the contact form, in accordance with Brazil's LGPD (Law No. 13.709/2018) and the EU General Data Protection Regulation (GDPR).",
      sections: [
        {
          title: "1. Data Controller & Contact",
          body: "The data controller is Joji Ariki, Full-Stack Developer based in Ribeirão Preto, SP, Brazil. For any privacy questions or requests to access, correct, or delete your personal data, contact joji.contato@hotmail.com.",
        },
        {
          title: "2. Data Collected",
          body: "We collect only the information you voluntarily provide in the contact form (name, email address, subject, and message), along with your explicit consent checkbox and anti-spam verification via Google reCAPTCHA when enabled.",
        },
        {
          title: "3. Purpose & Legal Basis",
          body: "Submitted details are used solely to reply to your professional inquiries, freelance proposals, or recruitment opportunities, based on your explicit consent (opt-in) and legitimate interest in responding.",
        },
        {
          title: "4. Processors & Third Parties",
          body: "We never sell or share your data for marketing. Contact submissions are securely delivered through Resend to joji.contato@hotmail.com, and bot protection may rely on Google reCAPTCHA subject to Google's Privacy Policy and Terms.",
        },
        {
          title: "5. Cookies & Local Storage",
          body: "This site stores only your language preference (PT, EN, or ES) and cookie banner choice in browser localStorage. When full cookies are accepted or reCAPTCHA is loaded, security cookies strictly required for verification may be set by the provider.",
        },
        {
          title: "6. Your Rights & Retention",
          body: "You may request confirmation, access, correction, or deletion of your personal data at any time by emailing joji.contato@hotmail.com. Messages are retained only as long as needed for ongoing professional communication.",
        },
      ],
    },
    projectsPage: {
      backHome: "Back to portfolio",
      eyebrow: "Complete Catalog",
      headingPrefix: "All ",
      headingItalic: "Projects",
      subtitle:
        "A direct look at the web platforms, B2B systems, landing pages, and interfaces shipped to production.",
      contactSuccessBadge: "Message Sent",
      contactSuccessTitle: "Thanks for reaching out!",
      contactSuccessSubtitle:
        "I received your message and will reply as soon as possible. In the meantime, explore the platforms I built below and visit each live project.",
      thankYouHeadingPrefix: "Thanks for ",
      thankYouHeadingItalic: "reaching out",
      exploreProjects: "Explore projects",
      catalogSectionTitle: "Live Projects",
      dismissNotice: "Dismiss notice",
      filterAll: "All",
      filterFullstack: "Full-Stack",
      filterFrontend: "Front-End",
      visitLive: "Visit live project",
      linkSoon: "Production link coming soon",
      sendAnotherMessage: "Send another message",
    },
  },
  es: {
    meta: {
      title: "Joji Ariki | Desarrollador Full-Stack (.NET · React · Next.js)",
    },
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      skills: "Skills",
      contact: "Contacto",
      resume: "Currículum",
      toggleMenu: "Abrir o cerrar menú",
      selectLanguage: "Seleccionar idioma",
    },
    hero: {
      badge: "Disponible para Proyectos y Puestos",
      rolePrefix: "Convirtiendo desafíos en ",
      roleItalic: "plataformas digitales",
      roleSuffix: " de alto impacto. Soy",
      description:
        "Ingeniero Full-Stack con +5 años creando aplicaciones escalables para empresas y multinacionales con .NET, React, Next.js, TypeScript e IA.",
      hireMe: "Contratación",
      viewWork: "Ver Proyectos",
      contactMe: "Contáctame",
    },
    hiringModal: {
      eyebrow: "Contratación",
      title: "Joji Ariki",
      subtitle: "Full-Stack Developer · Disponible para puestos y proyectos",
      closeLabel: "Cerrar ventana",
      experienceLabel: "Experiencia",
      experienceValue: "+5 años en producción",
      languagesLabel: "Idiomas",
      languagesValue: "Portugués · Inglés · Español",
      modelLabel: "Modalidad",
      modelValue: "Remoto · Full-time / Proyectos",
      educationLabel: "Formación",
      educationValue: "Ciencias de la Computación",
      contactLabel: "Contacto directo",
      copyEmail: "Copiar",
      copiedEmail: "¡Copiado!",
      resumeTitle: "Currículum Actualizado (PDF)",
      resumeSubtitle:
        "Versión más reciente en inglés con trayectoria, plataformas y stack técnico.",
      viewResume: "Ver Currículum",
      downloadResume: "Descargar PDF",
    },
    about: {
      eyebrow: "Sobre Mí",
      headingPrefix: "Ingeniería enfocada en ",
      headingItalic: "producto",
      paragraph1:
        "Soy un desarrollador apasionado por transformar ideas en productos digitales que realmente tengan sentido para quien los usa. A lo largo de más de 5 años, aprendí que un buen software no es solo código que funciona: es claridad, cuidado en los detalles y saber escuchar para resolver el problema correcto.",
      paragraph2:
        "Graduado en Ciencias de la Computación, me muevo con naturalidad entre el diseño de la interfaz y la lógica detrás del sistema, buscando siempre simplicidad y buen rendimiento. Uso la inteligencia artificial en mi día a día para crear e iterar más rápido sin perder el nivel de detalle, ya sea integrándome a un equipo de producto o llevando un proyecto de principio a fin con clientes.",
      stats: {
        experience: "Años de Experiencia",
        projects: "Proyectos",
        languages: "Idiomas (PT · EN · ES)",
      },
      techLabel: "Stack principal",
    },
    projects: {
      eyebrow: "Trabajo Seleccionado",
      headingPrefix: "Cosas que he ",
      headingItalic: "creado",
      scrollHint: "desliza para explorar →",
      viewProject: "Ver Proyecto",
      inspectCase: "Ampliar Case",
      closePreview: "Cerrar vista previa",
      previousCase: "Case anterior",
      nextCase: "Siguiente case",
      roles: {
        fullstack: "Rol Full-Stack",
        frontend: "Rol Front-End",
      },
      items: {
        bayer: {
          title: "Bayer: Programa Prosperar",
          type: "Web App B2B",
          description:
            "Desarrollo full-stack de nuevos módulos y funcionalidades en el ecosistema B2B de Bayer, integrando reglas de negocio e integraciones en .NET con ABP Framework y DDD junto a interfaces corporativas en Blazor y MudBlazor.",
        },
        alexa: {
          title: "Descubre la nueva Alexa+",
          type: "Landing Page",
          description:
            "Desarrollo front-end y optimización de la landing page oficial de Alexa+ con Next.js, React y TypeScript, enfocado en SEO técnico, Core Web Vitals y máximo rendimiento.",
        },
        wtc: {
          title: "World Trade Center Ribeirão Preto",
          type: "Plataforma Institucional",
          description:
            "Desarrollo full-stack del portal institucional en arquitectura híbrida Blazor Web App (.NET), combinando lógica de servidor escalable, fidelidad visual al diseño en Figma y entrega continua con Azure DevOps.",
        },
        brahma: {
          title: "Brahma Barbearia",
          type: "Landing Page",
          description:
            "Desarrollo front-end de la landing page oficial en Blazor Web App (.NET 8), estructurada con arquitectura modular basada en componentes reutilizables y total fidelidad al diseño del cliente.",
        },
        spl: {
          title: "SPL Engenharia",
          type: "Sitio Institucional y Comercial",
          description:
            "Desarrollo full-stack de la plataforma institucional y comercial en Blazor Web App (.NET 10), abarcando arquitectura modular en .NET, interfaz responsiva y entrega integral junto al equipo de diseño.",
        },
        dabi: {
          title: "Dabi Business Park",
          type: "Sitio Institucional",
          description:
            "Desarrollo full-stack del sitio institucional en ASP.NET Core MVC (C#), integrando lógica de servidor, vistas dinámicas responsivas y trabajo conjunto con diseño desde los bocetos hasta el lanzamiento.",
        },
        terrasaltas: {
          title: "Terras Altas",
          type: "Sitio Institucional",
          description:
            "Desarrollo full-stack del portal institucional en ASP.NET Core MVC (C#), abarcando arquitectura de la aplicación, implementación front-end responsiva, homologación y despliegue en producción con Azure DevOps.",
        },
        kipapp: {
          title: "Kipapp",
          type: "Landing Page · UI/UX",
          description:
            "Trabajo de front-end y UI en una landing page orientada a la conversión, incluyendo wireframes, definición de un Design System escalable y prototipado interactivo en Figma.",
        },
        srmenu: {
          title: "Sr. Menu",
          type: "Menú Digital · UI/UX",
          description:
            "Participación en front-end y UI para la creación visual y arquitectura de temas de una plataforma de menú digital, con librería de componentes reutilizables, wireframes y prototipos navegables en Figma.",
        },
      },
      contactOverlay: {
        eyebrow: "Trabajemos Juntos",
        headingLine1: "¿Tienes un proyecto",
        headingLine2Prefix: "en ",
        headingItalic: "mente?",
        description:
          "Disponible para proyectos a medida, consultoría técnica y puestos full-time en remoto. Envíame un mensaje y conversemos.",
        sendMessage: "Enviar Mensaje",
        copyright: "© 2026 Joji Ariki. Todos los derechos reservados",
        builtWith: "Hecho con Next.js & GSAP",
      },
    },
    skills: {
      eyebrow: "04 / ARQUITECTURA DE SISTEMAS",
      subtitle:
        "Ecosistema Microsoft (.NET / C# / Azure), front-end moderno (React / Next.js / TypeScript), cloud DevOps e ingeniería asistida por IA.",
      inspectHint: "// PASA EL CURSOR SOBRE LOS MÓDULOS PARA INSPECCIONAR",
      capacity: "Capacidad",
      categories: {
        react: "SSR · SPA · Design Systems",
        nextjs: "App Router · Core Web Vitals",
        typescript: "Tipado Estático y Arquitectura",
        csharp: "ASP.NET MVC · APIs RESTful",
        nodejs: "Servicios e Integraciones REST",
        blazor: "Interfaces Web en .NET",
        remix: "SSR · Jamstack y Rendimiento",
        tailwind: "Tailwind · SASS · UI Responsiva",
        gsap: "GSAP · Lenis · Motion Web",
        postgres: "Modelado Relacional y SQL",
        sqlserver: "Datos Corporativos Microsoft",
        efcore: "Entity Framework · Dapper · Prisma",
        jwt: "Autenticación y Seguridad",
        testing: "Jest · Vitest · xUnit",
        e2e: "Playwright · Cypress",
        docker: "Contenedores y Pipelines CI/CD",
        cloud: "Despliegue e Infraestructura Cloud",
        git: "Control de Versiones · Agile / ClickUp",
        ai: "Claude · Gemini · Codex · Agentes",
        architecture: "Clean Code · SEO · Accesibilidad",
      },
    },
    contact: {
      eyebrow: "Contacto",
      headingLine1: "Trabajemos",
      headingItalic: "juntos",
      description:
        "Disponible para proyectos a medida, consultoría técnica y puestos full-time en remoto. Contáctame directamente o envíame un mensaje con el formulario.",
      location: "Ribeirão Preto, SP, Brasil",
      sentTitle: "¡Mensaje enviado!",
      sentSubtitle:
        "Gracias por escribir. Te responderé desde joji.contato@hotmail.com lo antes posible.",
      sentAnother: "Enviar otro mensaje",
      errorTitle: "No se pudo enviar",
      errorGeneric:
        "Ocurrió un error al enviar. Inténtalo de nuevo o escribe directamente a joji.contato@hotmail.com.",
      errorNotConfigured:
        "El servicio de correo aún está en activación. Por favor, escribe directamente a joji.contato@hotmail.com.",
      errorRecaptcha:
        "Error en la verificación de seguridad (reCAPTCHA). Inténtalo de nuevo.",
      privacyLink: "Política de Privacidad",
      consentPrefix: "He leído y acepto la ",
      consentSuffix: " y autorizo el uso de mis datos para responder a esta consulta.",
      recaptchaNoticePrefix: "Este sitio está protegido por reCAPTCHA y se aplican la ",
      recaptchaPrivacy: "Política de Privacidad",
      recaptchaAnd: " y los ",
      recaptchaTerms: "Términos de Servicio",
      recaptchaNoticeSuffix: " de Google.",
      form: {
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre",
        emailLabel: "Correo",
        emailPlaceholder: "tu@email.com",
        subjectLabel: "Asunto",
        subjectPlaceholder: "¿De qué se trata?",
        messageLabel: "Mensaje",
        messagePlaceholder: "Cuéntame sobre tu proyecto o vacante...",
        submitIdle: "Enviar Mensaje →",
        submitSending: "Enviando…",
      },
      copyright: "© 2026 Joji Ariki. Todos los derechos reservados",
      backToTop: "Volver arriba ↑",
    },
    cookies: {
      title: "Preferencias de Cookies",
      description:
        "Usamos almacenamiento local esencial para recordar tu idioma y tu elección de privacidad, además de protección anti-spam en el formulario. Más info en nuestra",
      acceptAll: "Aceptar todas",
      essentialOnly: "Solo esenciales",
      policyLink: "Política de Privacidad",
    },
    whatsapp: {
      openChat: "Abrir chat en WhatsApp",
      closeChat: "Cerrar chat",
      onlineStatus: "Responde rápido",
      greeting:
        "¡Hola! ¿Cómo puedo ayudarte con tu proyecto o vacante? Escribe tu mensaje abajo y continúa directo en WhatsApp.",
      placeholder: "Escribe tu mensaje...",
      sendLabel: "Enviar por WhatsApp",
      quickReplies: [
        "Cotizar un proyecto",
        "Oportunidad laboral",
        "Consulta rápida",
      ],
    },
    privacy: {
      backHome: "Volver al portafolio",
      eyebrow: "LGPD & GDPR",
      title: "Política de Privacidad",
      lastUpdated: "Última actualización: Noviembre de 2026",
      intro:
        "Esta Política de Privacidad explica cómo se tratan tus datos personales al navegar por este portafolio o enviar un mensaje mediante el formulario de contacto, de acuerdo con el RGPD (Reglamento General de Protección de Datos) y la LGPD de Brasil.",
      sections: [
        {
          title: "1. Responsable y Contacto",
          body: "El responsable del tratamiento es Joji Ariki, Desarrollador Full-Stack residente en Ribeirão Preto, SP, Brasil. Para consultas o solicitudes de acceso, rectificación o supresión de datos, escribe a joji.contato@hotmail.com.",
        },
        {
          title: "2. Datos Recopilados",
          body: "Recopilamos únicamente los datos que proporcionas voluntariamente en el formulario (nombre, correo electrónico, asunto y mensaje), junto con tu aceptación de consentimiento y la verificación anti-spam mediante Google reCAPTCHA cuando está activa.",
        },
        {
          title: "3. Finalidad y Base Legal",
          body: "Los datos enviados se utilizan exclusivamente para responder a tus consultas profesionales, propuestas freelance o procesos de selección, sobre la base de tu consentimiento explícito (opt-in) y el interés legítimo de respuesta.",
        },
        {
          title: "4. Encargados y Terceros",
          body: "No vendemos ni cedemos tus datos con fines comerciales. Los mensajes se envían de forma segura a través de Resend a la bandeja joji.contato@hotmail.com, y la protección frente a bots puede utilizar Google reCAPTCHA sujeto a las políticas de Google.",
        },
        {
          title: "5. Cookies y Almacenamiento Local",
          body: "Este sitio guarda en localStorage solo tu preferencia de idioma (PT, EN o ES) y tu elección en el aviso de cookies. Si aceptas todas las cookies o utilizas reCAPTCHA, el proveedor puede establecer cookies técnicas necesarias para la verificación de seguridad.",
        },
        {
          title: "6. Derechos y Conservación",
          body: "Puedes ejercer tus derechos de acceso, rectificación o supresión en cualquier momento escribiendo a joji.contato@hotmail.com. Los mensajes se conservan solo durante el tiempo necesario para gestionar la comunicación.",
        },
      ],
    },
    projectsPage: {
      backHome: "Volver al portafolio",
      eyebrow: "Catálogo Completo",
      headingPrefix: "Todos los ",
      headingItalic: "Proyectos",
      subtitle:
        "Una vista directa de las plataformas, sistemas B2B, landing pages e interfaces desplegadas en producción.",
      contactSuccessBadge: "Mensaje Enviado",
      contactSuccessTitle: "¡Gracias por escribir!",
      contactSuccessSubtitle:
        "Recibí tu mensaje y responderé lo antes posible. Mientras tanto, explora los proyectos que construí abajo y visítalos en producción.",
      thankYouHeadingPrefix: "¡Gracias por ",
      thankYouHeadingItalic: "escribir",
      exploreProjects: "Explorar proyectos",
      catalogSectionTitle: "Proyectos en Producción",
      dismissNotice: "Cerrar aviso",
      filterAll: "Todos",
      filterFullstack: "Full-Stack",
      filterFrontend: "Front-End",
      visitLive: "Ver en producción",
      linkSoon: "Enlace en producción pronto",
      sendAnotherMessage: "Enviar otro mensaje",
    },
  },
};
