export const LOCALES = ['en', 'es', 'pt', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  ja: '日本語',
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  en: '🇺🇸',
  es: '🇪🇸',
  pt: '🇧🇷',
  ja: '🇯🇵',
};

type Translations = {
  nav: {
    about: string;
    experience: string;
    skills: string;
    education: string;
    contact: string;
  };
  hero: {
    greeting: string;
    tagline: string;
    learnMore: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
  };
  experience: {
    heading: string;
    jobs: {
      role: string;
      period: string;
      highlights: string[];
    }[];
  };
  skills: {
    heading: string;
    categories: {
      backend: string;
      frontend: string;
      data: string;
      devops: string;
      other: string;
    };
  };
  education: {
    heading: string;
    languagesHeading: string;
    items: {
      degree: string;
      description: string;
    }[];
    languages: {
      language: string;
      level: string;
    }[];
  };
  contact: {
    heading: string;
    description: string;
    sendEmail: string;
  };
  footer: {
    rights: string;
  };
};

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hi, I\u2019m Israel',
      tagline:
        'Software Engineer who loves turning complex problems into elegant, scalable solutions.',
      learnMore: 'Learn more',
    },
    about: {
      heading: 'About',
      paragraphs: [
        'I\u2019m a Brazilian Software Engineer based in S\u00e3o Paulo, currently building healthcare systems at Sa\u00fade One Sistemas. I work across the full stack with C# .NET, SQL Server, and Angular \u2014 engineering solutions that handle large volumes of medical data reliably. My backend background also includes Java and Spring Boot, built through hands-on RESTful API development.',
        'Before pivoting into tech, I worked at Suzuki Motor Corporation in Japan, where I developed strong discipline and intercultural communication skills. That experience taught me resilience and how to thrive in high-standard environments.',
        'Outside of work, I enjoy cooking traditional Japanese dishes like gyudon, listening to alternative rock (My Chemical Romance and All Time Low are staples), and spending time with my two cats, Haze and Ravena.',
      ],
    },
    experience: {
      heading: 'Experience',
      jobs: [
        {
          role: 'Software Engineer',
          period: '2022 - Present',
          highlights: [
            'Engineered critical modules for healthcare web applications using C# .NET, Entity Framework, SQL Server, and Angular.',
            'Architected and optimized databases for high performance and scalability with large volumes of medical data.',
            'Developed automation scripts reducing manual workload by ~50 hours and eliminating ~95% of entry errors.',
            'Led technical communication in international meetings, creating bilingual documentation for global alignment.',
          ],
        },
        {
          role: 'Software Engineer',
          period: '2021 - 2022',
          highlights: [
            'Developed backend projects and RESTful APIs using Java and Spring Boot.',
            'Modeled and managed relational databases using MySQL, PostgreSQL, and H2.',
            'Built responsive web frontends using Angular, TypeScript, HTML, CSS, and Bootstrap.',
          ],
        },
        {
          role: 'Factory Hand',
          period: '2020 - 2022',
          highlights: [
            'Managed inventory replenishment and supply chain logistics in a fast-paced automotive manufacturing environment.',
            'Adapted to Japanese corporate culture, demonstrating resilience and intercultural communication skills.',
          ],
        },
      ],
    },
    skills: {
      heading: 'Skills',
      categories: {
        backend: 'Backend',
        frontend: 'Frontend',
        data: 'Data & Databases',
        devops: 'DevOps & Cloud',
        other: 'Other',
      },
    },
    education: {
      heading: 'Education',
      languagesHeading: 'Languages',
      items: [
        {
          degree: 'Bachelor of Science in Software Engineering',
          description:
            'Deep focus on Clean Architecture, Microservices, Full-Stack Development (.NET & Java), Data Engineering, Cloud & Cybersecurity, and Emerging Technologies.',
        },
        {
          degree: 'Full-Stack Java Web Developer',
          description:
            'Intensive 447-hour bootcamp focused on Java/Spring Boot, MySQL, and Angular with strong emphasis on behavioral skills and agile mindset.',
        },
      ],
      languages: [
        { language: 'Portuguese', level: 'Native' },
        { language: 'English', level: 'C1 - Proficient' },
        { language: 'Spanish', level: 'A2 - Basic' },
        { language: 'Japanese', level: 'A1-A2 - Basic' },
      ],
    },
    contact: {
      heading: 'Get in touch',
      description:
        'I\u2019m always open to new opportunities and interesting projects. Whether you have a question or just want to say hi, feel free to reach out.',
      sendEmail: 'Send an email',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },

  es: {
    nav: {
      about: 'Sobre m\u00ed',
      experience: 'Experiencia',
      skills: 'Habilidades',
      education: 'Educaci\u00f3n',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy Israel',
      tagline:
        'Ingeniero de Software que disfruta transformar problemas complejos en soluciones elegantes y escalables.',
      learnMore: 'Saber m\u00e1s',
    },
    about: {
      heading: 'Sobre m\u00ed',
      paragraphs: [
        'Soy un Ingeniero de Software brasile\u00f1o radicado en S\u00e3o Paulo, actualmente desarrollando sistemas de salud en Sa\u00fade One Sistemas. Trabajo en todo el stack con C# .NET, SQL Server y Angular \u2014 construyendo soluciones que manejan grandes vol\u00famenes de datos m\u00e9dicos de manera confiable. Mi experiencia backend tambi\u00e9n incluye Java y Spring Boot, desarrollada a trav\u00e9s del desarrollo pr\u00e1ctico de APIs RESTful.',
        'Antes de dedicarme a la tecnolog\u00eda, trabaj\u00e9 en Suzuki Motor Corporation en Jap\u00f3n, donde desarroll\u00e9 una fuerte disciplina y habilidades de comunicaci\u00f3n intercultural. Esa experiencia me ense\u00f1\u00f3 resiliencia y c\u00f3mo prosperar en ambientes de alto est\u00e1ndar.',
        'Fuera del trabajo, disfruto cocinar platos japoneses tradicionales como gyudon, escuchar rock alternativo (My Chemical Romance y All Time Low son b\u00e1sicos), y pasar tiempo con mis dos gatos, Haze y Ravena.',
      ],
    },
    experience: {
      heading: 'Experiencia',
      jobs: [
        {
          role: 'Ingeniero de Software',
          period: '2022 - Presente',
          highlights: [
            'Desarroll\u00e9 m\u00f3dulos cr\u00edticos para aplicaciones web de salud usando C# .NET, Entity Framework, SQL Server y Angular.',
            'Dise\u00f1\u00e9 y optimic\u00e9 bases de datos para alto rendimiento y escalabilidad con grandes vol\u00famenes de datos m\u00e9dicos.',
            'Desarroll\u00e9 scripts de automatizaci\u00f3n reduciendo la carga manual en ~50 horas y eliminando ~95% de errores de entrada.',
            'Lider\u00e9 la comunicaci\u00f3n t\u00e9cnica en reuniones internacionales, creando documentaci\u00f3n biling\u00fce para alineaci\u00f3n global.',
          ],
        },
        {
          role: 'Ingeniero de Software',
          period: '2021 - 2022',
          highlights: [
            'Desarroll\u00e9 proyectos backend y APIs RESTful usando Java y Spring Boot.',
            'Model\u00e9 y gestion\u00e9 bases de datos relacionales usando MySQL, PostgreSQL y H2.',
            'Constru\u00ed frontends web responsivos usando Angular, TypeScript, HTML, CSS y Bootstrap.',
          ],
        },
        {
          role: 'Operario de F\u00e1brica',
          period: '2020 - 2022',
          highlights: [
            'Gestion\u00e9 el reabastecimiento de inventario y log\u00edstica de cadena de suministro en un entorno de manufactura automotriz de ritmo acelerado.',
            'Me adapt\u00e9 a la cultura corporativa japonesa, demostrando resiliencia y habilidades de comunicaci\u00f3n intercultural.',
          ],
        },
      ],
    },
    skills: {
      heading: 'Habilidades',
      categories: {
        backend: 'Backend',
        frontend: 'Frontend',
        data: 'Datos y Bases de Datos',
        devops: 'DevOps y Nube',
        other: 'Otros',
      },
    },
    education: {
      heading: 'Educaci\u00f3n',
      languagesHeading: 'Idiomas',
      items: [
        {
          degree: 'Licenciatura en Ingenier\u00eda de Software',
          description:
            'Enfoque profundo en Arquitectura Limpia, Microservicios, Desarrollo Full-Stack (.NET y Java), Ingenier\u00eda de Datos, Nube y Ciberseguridad, y Tecnolog\u00edas Emergentes.',
        },
        {
          degree: 'Desarrollador Web Full-Stack Java',
          description:
            'Bootcamp intensivo de 447 horas enfocado en Java/Spring Boot, MySQL y Angular con fuerte \u00e9nfasis en habilidades conductuales y mentalidad \u00e1gil.',
        },
      ],
      languages: [
        { language: 'Portugu\u00e9s', level: 'Nativo' },
        { language: 'Ingl\u00e9s', level: 'C1 - Competente' },
        { language: 'Espa\u00f1ol', level: 'A2 - B\u00e1sico' },
        { language: 'Japon\u00e9s', level: 'A1-A2 - B\u00e1sico' },
      ],
    },
    contact: {
      heading: 'Contacto',
      description:
        'Siempre estoy abierto a nuevas oportunidades y proyectos interesantes. Si tienes alguna pregunta o solo quieres saludar, no dudes en escribirme.',
      sendEmail: 'Enviar un email',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
  },

  pt: {
    nav: {
      about: 'Sobre',
      experience: 'Experi\u00eancia',
      skills: 'Habilidades',
      education: 'Educa\u00e7\u00e3o',
      contact: 'Contato',
    },
    hero: {
      greeting: 'Ol\u00e1, eu sou o Israel',
      tagline:
        'Engenheiro de Software que adora transformar problemas complexos em solu\u00e7\u00f5es elegantes e escal\u00e1veis.',
      learnMore: 'Saiba mais',
    },
    about: {
      heading: 'Sobre',
      paragraphs: [
        'Sou um Engenheiro de Software brasileiro baseado em S\u00e3o Paulo, atualmente desenvolvendo sistemas de sa\u00fade na Sa\u00fade One Sistemas. Trabalho em todo o stack com C# .NET, SQL Server e Angular \u2014 construindo solu\u00e7\u00f5es que lidam com grandes volumes de dados m\u00e9dicos de forma confi\u00e1vel. Minha base de backend tamb\u00e9m inclui Java e Spring Boot, desenvolvida atrav\u00e9s de experi\u00eancia pr\u00e1tica com desenvolvimento de APIs RESTful.',
        'Antes de migrar para tecnologia, trabalhei na Suzuki Motor Corporation no Jap\u00e3o, onde desenvolvi forte disciplina e habilidades de comunica\u00e7\u00e3o intercultural. Essa experi\u00eancia me ensinou resili\u00eancia e como prosperar em ambientes de alto padr\u00e3o.',
        'Fora do trabalho, gosto de cozinhar pratos japoneses tradicionais como gyudon, ouvir rock alternativo (My Chemical Romance e All Time Low s\u00e3o essenciais), e passar tempo com meus dois gatos, Haze e Ravena.',
      ],
    },
    experience: {
      heading: 'Experi\u00eancia',
      jobs: [
        {
          role: 'Engenheiro de Software',
          period: '2022 - Presente',
          highlights: [
            'Desenvolvi m\u00f3dulos cr\u00edticos para aplica\u00e7\u00f5es web de sa\u00fade usando C# .NET, Entity Framework, SQL Server e Angular.',
            'Projetei e otimizei bancos de dados para alto desempenho e escalabilidade com grandes volumes de dados m\u00e9dicos.',
            'Desenvolvi scripts de automa\u00e7\u00e3o reduzindo a carga manual em ~50 horas e eliminando ~95% dos erros de entrada.',
            'Liderei a comunica\u00e7\u00e3o t\u00e9cnica em reuni\u00f5es internacionais, criando documenta\u00e7\u00e3o bil\u00edngue para alinhamento global.',
          ],
        },
        {
          role: 'Engenheiro de Software',
          period: '2021 - 2022',
          highlights: [
            'Desenvolvi projetos backend e APIs RESTful usando Java e Spring Boot.',
            'Modelei e gerenciei bancos de dados relacionais usando MySQL, PostgreSQL e H2.',
            'Constru\u00ed frontends web responsivos usando Angular, TypeScript, HTML, CSS e Bootstrap.',
          ],
        },
        {
          role: 'Oper\u00e1rio de F\u00e1brica',
          period: '2020 - 2022',
          highlights: [
            'Gerenciei o reabastecimento de invent\u00e1rio e log\u00edstica da cadeia de suprimentos em um ambiente de manufatura automotiva de ritmo acelerado.',
            'Me adaptei \u00e0 cultura corporativa japonesa, demonstrando resili\u00eancia e habilidades de comunica\u00e7\u00e3o intercultural.',
          ],
        },
      ],
    },
    skills: {
      heading: 'Habilidades',
      categories: {
        backend: 'Backend',
        frontend: 'Frontend',
        data: 'Dados e Bancos de Dados',
        devops: 'DevOps e Nuvem',
        other: 'Outros',
      },
    },
    education: {
      heading: 'Educa\u00e7\u00e3o',
      languagesHeading: 'Idiomas',
      items: [
        {
          degree: 'Bacharelado em Engenharia de Software',
          description:
            'Foco profundo em Arquitetura Limpa, Microsservi\u00e7os, Desenvolvimento Full-Stack (.NET e Java), Engenharia de Dados, Nuvem e Ciberseguran\u00e7a, e Tecnologias Emergentes.',
        },
        {
          degree: 'Desenvolvedor Web Full-Stack Java',
          description:
            'Bootcamp intensivo de 447 horas focado em Java/Spring Boot, MySQL e Angular com forte \u00eanfase em habilidades comportamentais e mentalidade \u00e1gil.',
        },
      ],
      languages: [
        { language: 'Portugu\u00eas', level: 'Nativo' },
        { language: 'Ingl\u00eas', level: 'C1 - Proficiente' },
        { language: 'Espanhol', level: 'A2 - B\u00e1sico' },
        { language: 'Japon\u00eas', level: 'A1-A2 - B\u00e1sico' },
      ],
    },
    contact: {
      heading: 'Entre em contato',
      description:
        'Estou sempre aberto a novas oportunidades e projetos interessantes. Se voc\u00ea tem alguma pergunta ou s\u00f3 quer dizer oi, fique \u00e0 vontade para entrar em contato.',
      sendEmail: 'Enviar um email',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
    },
  },

  ja: {
    nav: {
      about: '\u7D4C\u6B74',
      experience: '\u8077\u6B74',
      skills: '\u30B9\u30AD\u30EB',
      education: '\u5B66\u6B74',
      contact: '\u304A\u554F\u3044\u5408\u308F\u305B',
    },
    hero: {
      greeting: '\u306F\u3058\u3081\u307E\u3057\u3066\u3001Israel\u3067\u3059',
      tagline:
        '\u8907\u96D1\u306A\u554F\u984C\u3092\u30A8\u30EC\u30AC\u30F3\u30C8\u3067\u30B9\u30B1\u30FC\u30E9\u30D6\u30EB\u306A\u30BD\u30EA\u30E5\u30FC\u30B7\u30E7\u30F3\u306B\u5909\u3048\u308B\u3053\u3068\u304C\u597D\u304D\u306A\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u30A8\u30F3\u30B8\u30CB\u30A2\u3002',
      learnMore: '\u8A73\u3057\u304F\u898B\u308B',
    },
    about: {
      heading: '\u7D4C\u6B74',
      paragraphs: [
        '\u30B5\u30F3\u30D1\u30A6\u30ED\u5728\u4F4F\u306E\u30D6\u30E9\u30B8\u30EB\u4EBA\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u30A8\u30F3\u30B8\u30CB\u30A2\u3067\u3059\u3002\u73FE\u5728\u3001Sa\u00fade One Sistemas\u3067\u30D8\u30EB\u30B9\u30B1\u30A2\u30B7\u30B9\u30C6\u30E0\u3092\u958B\u767A\u3057\u3066\u3044\u307E\u3059\u3002C# .NET\u3001SQL Server\u3001Angular\u3092\u4F7F\u3063\u3066\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u3067\u4ED5\u4E8B\u3092\u3057\u3001\u5927\u91CF\u306E\u533B\u7642\u30C7\u30FC\u30BF\u3092\u78BA\u5B9F\u306B\u51E6\u7406\u3059\u308B\u30BD\u30EA\u30E5\u30FC\u30B7\u30E7\u30F3\u3092\u69CB\u7BC9\u3057\u3066\u3044\u307E\u3059\u3002\u307E\u305F\u3001RESTful API\u958B\u767A\u306E\u5B9F\u52D9\u7D4C\u9A13\u3092\u901A\u3058\u3066\u3001Java\u3068Spring Boot\u306E\u30D0\u30C3\u30AF\u30A8\u30F3\u30C9\u30B9\u30AD\u30EB\u3082\u8EAB\u306B\u3064\u3051\u3066\u3044\u307E\u3059\u3002',
        '\u30C6\u30AF\u30CE\u30ED\u30B8\u30FC\u696D\u754C\u306B\u8EE2\u8EAB\u3059\u308B\u524D\u306F\u3001\u65E5\u672C\u306E\u30B9\u30BA\u30AD\u81EA\u52D5\u8ECA\u3067\u50CD\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u305D\u3053\u3067\u5F37\u3044\u898F\u5F8B\u3068\u7570\u6587\u5316\u30B3\u30DF\u30E5\u30CB\u30B1\u30FC\u30B7\u30E7\u30F3\u30B9\u30AD\u30EB\u3092\u8EAB\u306B\u3064\u3051\u307E\u3057\u305F\u3002\u305D\u306E\u7D4C\u9A13\u304B\u3089\u30EC\u30B8\u30EA\u30A8\u30F3\u30B9\u3068\u9AD8\u3044\u57FA\u6E96\u306E\u74B0\u5883\u3067\u6D3B\u8E8D\u3059\u308B\u65B9\u6CD5\u3092\u5B66\u3073\u307E\u3057\u305F\u3002',
        '\u4ED5\u4E8B\u4EE5\u5916\u3067\u306F\u3001\u725B\u4E3C\u306A\u3069\u306E\u65E5\u672C\u306E\u4F1D\u7D71\u7684\u306A\u6599\u7406\u3092\u4F5C\u308B\u3053\u3068\u3001\u30AA\u30EB\u30BF\u30CA\u30C6\u30A3\u30D6\u30ED\u30C3\u30AF\uFF08My Chemical Romance\u3084All Time Low\uFF09\u3092\u807D\u304F\u3053\u3068\u3001\u305D\u3057\u3066\u4E8C\u5339\u306E\u732B\u3001Haze\u3068Ravena\u3068\u904E\u3054\u3059\u3053\u3068\u3092\u697D\u3057\u3093\u3067\u3044\u307E\u3059\u3002',
      ],
    },
    experience: {
      heading: '\u8077\u6B74',
      jobs: [
        {
          role: '\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u30A8\u30F3\u30B8\u30CB\u30A2',
          period: '2022 - \u73FE\u5728',
          highlights: [
            'C# .NET\u3001Entity Framework\u3001SQL Server\u3001Angular\u3092\u4F7F\u7528\u3057\u3066\u30D8\u30EB\u30B9\u30B1\u30A2Web\u30A2\u30D7\u30EA\u30B1\u30FC\u30B7\u30E7\u30F3\u306E\u91CD\u8981\u306A\u30E2\u30B8\u30E5\u30FC\u30EB\u3092\u958B\u767A\u3002',
            '\u5927\u91CF\u306E\u533B\u7642\u30C7\u30FC\u30BF\u306B\u5BFE\u5FDC\u3059\u308B\u9AD8\u6027\u80FD\u3067\u30B9\u30B1\u30FC\u30E9\u30D6\u30EB\u306A\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u3092\u8A2D\u8A08\u30FB\u6700\u9069\u5316\u3002',
            '\u624B\u4F5C\u696D\u3092\u7D0450\u6642\u9593\u524A\u6E1B\u3057\u3001\u5165\u529B\u30A8\u30E9\u30FC\u306E\u7D0495%\u3092\u6392\u9664\u3059\u308B\u81EA\u52D5\u5316\u30B9\u30AF\u30EA\u30D7\u30C8\u3092\u958B\u767A\u3002',
            '\u56FD\u969B\u4F1A\u8B70\u3067\u306E\u6280\u8853\u30B3\u30DF\u30E5\u30CB\u30B1\u30FC\u30B7\u30E7\u30F3\u3092\u30EA\u30FC\u30C9\u3057\u3001\u30B0\u30ED\u30FC\u30D0\u30EB\u306A\u9023\u643A\u306E\u305F\u3081\u306E\u30D0\u30A4\u30EA\u30F3\u30AC\u30EB\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u3092\u4F5C\u6210\u3002',
          ],
        },
        {
          role: '\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u30A8\u30F3\u30B8\u30CB\u30A2',
          period: '2021 - 2022',
          highlights: [
            'Java\u3068Spring Boot\u3092\u4F7F\u7528\u3057\u3066\u30D0\u30C3\u30AF\u30A8\u30F3\u30C9\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3068RESTful API\u3092\u958B\u767A\u3002',
            'MySQL\u3001PostgreSQL\u3001H2\u3092\u4F7F\u7528\u3057\u3066\u30EA\u30EC\u30FC\u30B7\u30E7\u30CA\u30EB\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u3092\u30E2\u30C7\u30EA\u30F3\u30B0\u30FB\u7BA1\u7406\u3002',
            'Angular\u3001TypeScript\u3001HTML\u3001CSS\u3001Bootstrap\u3092\u4F7F\u7528\u3057\u3066\u30EC\u30B9\u30DD\u30F3\u30B7\u30D6\u306AWeb\u30D5\u30ED\u30F3\u30C8\u30A8\u30F3\u30C9\u3092\u69CB\u7BC9\u3002',
          ],
        },
        {
          role: '\u5DE5\u5834\u4F5C\u696D\u54E1',
          period: '2020 - 2022',
          highlights: [
            '\u30DA\u30FC\u30B9\u306E\u901F\u3044\u81EA\u52D5\u8ECA\u88FD\u9020\u74B0\u5883\u3067\u5728\u5EAB\u88DC\u5145\u3068\u30B5\u30D7\u30E9\u30A4\u30C1\u30A7\u30FC\u30F3\u7269\u6D41\u3092\u7BA1\u7406\u3002',
            '\u65E5\u672C\u306E\u4F01\u696D\u6587\u5316\u306B\u9069\u5FDC\u3057\u3001\u30EC\u30B8\u30EA\u30A8\u30F3\u30B9\u3068\u7570\u6587\u5316\u30B3\u30DF\u30E5\u30CB\u30B1\u30FC\u30B7\u30E7\u30F3\u30B9\u30AD\u30EB\u3092\u767A\u63EE\u3002',
          ],
        },
      ],
    },
    skills: {
      heading: '\u30B9\u30AD\u30EB',
      categories: {
        backend: '\u30D0\u30C3\u30AF\u30A8\u30F3\u30C9',
        frontend: '\u30D5\u30ED\u30F3\u30C8\u30A8\u30F3\u30C9',
        data: '\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9',
        devops: 'DevOps\u30FB\u30AF\u30E9\u30A6\u30C9',
        other: '\u305D\u306E\u4ED6',
      },
    },
    education: {
      heading: '\u5B66\u6B74',
      languagesHeading: '\u8A00\u8A9E',
      items: [
        {
          degree: '\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u5DE5\u5B66\u5B66\u58EB',
          description:
            '\u30AF\u30EA\u30FC\u30F3\u30A2\u30FC\u30AD\u30C6\u30AF\u30C1\u30E3\u3001\u30DE\u30A4\u30AF\u30ED\u30B5\u30FC\u30D3\u30B9\u3001\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u958B\u767A\uFF08.NET\u30FBJava\uFF09\u3001\u30C7\u30FC\u30BF\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0\u3001\u30AF\u30E9\u30A6\u30C9\u30FB\u30B5\u30A4\u30D0\u30FC\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3\u3001\u65B0\u6280\u8853\u306B\u6DF1\u304F\u7126\u70B9\u3002',
        },
        {
          degree: '\u30D5\u30EB\u30B9\u30BF\u30C3\u30AFJava Web\u30C7\u30D9\u30ED\u30C3\u30D1\u30FC',
          description:
            'Java/Spring Boot\u3001MySQL\u3001Angular\u306B\u7126\u70B9\u3092\u5F53\u3066\u305F447\u6642\u9593\u306E\u96C6\u4E2D\u30D6\u30FC\u30C8\u30AD\u30E3\u30F3\u30D7\u3002\u884C\u52D5\u30B9\u30AD\u30EB\u3068\u30A2\u30B8\u30E3\u30A4\u30EB\u30DE\u30A4\u30F3\u30C9\u30BB\u30C3\u30C8\u3092\u91CD\u8996\u3002',
        },
      ],
      languages: [
        { language: '\u30DD\u30EB\u30C8\u30AC\u30EB\u8A9E', level: '\u6BCD\u56FD\u8A9E' },
        { language: '\u82F1\u8A9E', level: 'C1 - \u719F\u7DF4' },
        { language: '\u30B9\u30DA\u30A4\u30F3\u8A9E', level: 'A2 - \u57FA\u672C' },
        { language: '\u65E5\u672C\u8A9E', level: 'A1-A2 - \u57FA\u672C' },
      ],
    },
    contact: {
      heading: '\u304A\u554F\u3044\u5408\u308F\u305B',
      description:
        '\u65B0\u3057\u3044\u6A5F\u4F1A\u3084\u8208\u5473\u6DF1\u3044\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306B\u3044\u3064\u3067\u3082\u30AA\u30FC\u30D7\u30F3\u3067\u3059\u3002\u8CEA\u554F\u304C\u3042\u308B\u5834\u5408\u3084\u3001\u6328\u62F6\u3060\u3051\u3067\u3082\u304A\u6C17\u8EFD\u306B\u3054\u9023\u7D61\u304F\u3060\u3055\u3044\u3002',
      sendEmail: '\u30E1\u30FC\u30EB\u3092\u9001\u308B',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
};
