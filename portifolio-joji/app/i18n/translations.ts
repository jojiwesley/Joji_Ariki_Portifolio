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

export type ProjectNumber = "01" | "02" | "03" | "04";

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
    items: Record<
      ProjectNumber,
      {
        title: string;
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
      title: "Joji Ariki — Desenvolvedor Full-Stack (.NET · React · Next.js)",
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
      rolePrefix: "Desenvolvedor Full-Stack ",
      roleItalic: ".NET & React",
      roleSuffix: " · Next.js · TypeScript",
      description:
        "Mais de 5 anos projetando e entregando aplicações web modernas e escaláveis para empresas e multinacionais — unindo .NET / C#, React / Next.js e engenharia assistida por IA.",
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
        "Sou um desenvolvedor apaixonado por transformar ideias em produtos digitais que realmente fazem sentido para quem usa. Ao longo dos últimos 5 anos, aprendi que bom software não é só código funcionando — é clareza, cuidado nos detalhes e a capacidade de ouvir o negócio para resolver o problema certo.",
      paragraph2:
        "Formado em Ciências da Computação, transito com naturalidade entre o design da interface e a lógica por trás do sistema, sempre buscando simplicidade, performance e autonomia. Uso inteligência artificial no dia a dia para criar e iterar mais rápido, sem abrir mão do acabamento — seja integrando um time de produto ou conduzindo um projeto do zero com clientes.",
      stats: {
        experience: "Anos de Experiência",
        projects: "Plataformas em Produção",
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
      items: {
        "01": {
          title: "Plataforma de E-Commerce",
          description:
            "Loja full-stack com carrinho, checkout e pagamentos via Stripe. Construída para alta performance com Next.js App Router, Postgres e Server Actions.",
        },
        "02": {
          title: "Dashboard SaaS",
          description:
            "Painel analítico multi-tenant com dados em tempo real, controle de acesso por função e gráficos interativos construídos com Recharts.",
        },
        "03": {
          title: "Design System",
          description:
            "Biblioteca de componentes com mais de 40 primitivos acessíveis, suporte a tema claro/escuro e documentação no Storybook.",
        },
        "04": {
          title: "Ferramenta CLI DevOps",
          description:
            "Ferramenta de linha de comando para automatizar pipelines de deploy, gestão de ambientes e orquestração de contêineres Docker.",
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
        copyright: "© 2026 Joji Ariki — Todos os direitos reservados",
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
      location: "Ribeirão Preto, SP — Brasil",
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
      copyright: "© 2026 Joji Ariki — Todos os direitos reservados",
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
    privacy: {
      backHome: "Voltar ao portfólio",
      eyebrow: "LGPD & GDPR",
      title: "Política de Privacidade",
      lastUpdated: "Última atualização: Novembro de 2026",
      intro:
        "Esta Política de Privacidade explica como seus dados pessoais são tratados ao navegar neste portfólio ou enviar uma mensagem pelo formulário de contato, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e com o Regulamento Geral sobre a Proteção de Dados (GDPR).",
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
  },
  en: {
    meta: {
      title: "Joji Ariki — Full-Stack Developer (.NET · React · Next.js)",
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
      rolePrefix: "Full-Stack Developer ",
      roleItalic: ".NET & React",
      roleSuffix: " · Next.js · TypeScript",
      description:
        "5+ years designing and shipping modern, scalable web applications for corporate and multinational clients — combining .NET / C#, React / Next.js, and AI-assisted engineering.",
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
        "I'm a developer who genuinely enjoys turning ideas into digital products that feel right to the people using them. Over the past 5+ years, I've learned that great software isn't just working code — it's clarity, attention to detail, and listening closely to solve the right problem.",
      paragraph2:
        "With a background in Computer Science, I move comfortably between thoughtful interfaces and the architecture behind them, always aiming for simplicity and reliability. I use AI every day to build and iterate faster without sacrificing craft — whether joining a product team or partnering directly with clients from idea to launch.",
      stats: {
        experience: "Years Experience",
        projects: "Production Platforms",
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
      items: {
        "01": {
          title: "E-Commerce Platform",
          description:
            "Full-stack store with cart, checkout, and Stripe payments. Built for performance with Next.js App Router, Postgres, and server actions.",
        },
        "02": {
          title: "SaaS Dashboard",
          description:
            "Multi-tenant analytics dashboard with real-time data, role-based access, and interactive charts built with Recharts.",
        },
        "03": {
          title: "Design System",
          description:
            "Component library with 40+ accessible primitives, dark/light theme support, and Storybook documentation.",
        },
        "04": {
          title: "DevOps CLI Tool",
          description:
            "Command-line tool for automating deployment pipelines, environment management, and Docker container orchestration.",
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
        copyright: "© 2026 Joji Ariki — All rights reserved",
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
      location: "Ribeirão Preto, SP — Brazil",
      sentTitle: "Message sent!",
      sentSubtitle:
        "Thanks for reaching out — I'll reply from joji.contato@hotmail.com as soon as possible.",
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
      copyright: "© 2026 Joji Ariki — All rights reserved",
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
  },
  es: {
    meta: {
      title: "Joji Ariki — Desarrollador Full-Stack (.NET · React · Next.js)",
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
      rolePrefix: "Desarrollador Full-Stack ",
      roleItalic: ".NET & React",
      roleSuffix: " · Next.js · TypeScript",
      description:
        "Más de 5 años diseñando y construyendo aplicaciones web modernas y escalables para empresas y multinacionales — combinando .NET / C#, React / Next.js e ingeniería asistida por IA.",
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
        "Soy un desarrollador apasionado por transformar ideas en productos digitales que realmente tengan sentido para quien los usa. A lo largo de más de 5 años, aprendí que un buen software no es solo código que funciona — es claridad, cuidado en los detalles y saber escuchar para resolver el problema correcto.",
      paragraph2:
        "Graduado en Ciencias de la Computación, me muevo con naturalidad entre el diseño de la interfaz y la lógica detrás del sistema, buscando siempre simplicidad y buen rendimiento. Uso la inteligencia artificial en mi día a día para crear e iterar más rápido sin perder el nivel de detalle — ya sea integrándome a un equipo de producto o llevando un proyecto de principio a fin con clientes.",
      stats: {
        experience: "Años de Experiencia",
        projects: "Plataformas en Producción",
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
      items: {
        "01": {
          title: "Plataforma E-Commerce",
          description:
            "Tienda full-stack con carrito, checkout y pagos con Stripe. Construida para alto rendimiento con Next.js App Router, Postgres y Server Actions.",
        },
        "02": {
          title: "Dashboard SaaS",
          description:
            "Panel analítico multi-tenant con datos en tiempo real, acceso basado en roles y gráficos interactivos hechos con Recharts.",
        },
        "03": {
          title: "Design System",
          description:
            "Biblioteca de componentes con más de 40 primitivos accesibles, soporte para tema oscuro/claro y documentación en Storybook.",
        },
        "04": {
          title: "Herramienta CLI DevOps",
          description:
            "Herramienta de línea de comandos para automatizar pipelines de despliegue, gestión de entornos y orquestación de contenedores Docker.",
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
        copyright: "© 2026 Joji Ariki — Todos los derechos reservados",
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
      location: "Ribeirão Preto, SP — Brasil",
      sentTitle: "¡Mensaje enviado!",
      sentSubtitle:
        "Gracias por escribir — te responderé desde joji.contato@hotmail.com lo antes posible.",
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
      copyright: "© 2026 Joji Ariki — Todos los derechos reservados",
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
  },
};
