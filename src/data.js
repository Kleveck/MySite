// All site copy lives here, in English and Portuguese.
// Edit this file to update the CV; the components only render it.

export const links = {
  email: 'marco_marcelo_09@hotmail.com',
  github: 'https://github.com/Kleveck',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/...' (left empty = hidden)
  cv: '', // e.g. '/Marco_Marcelo_CV.pdf' placed in /public (left empty = hidden)
};

// Only links to github.com/Kleveck. Leave repo as null until the project is copied there;
// the card then shows "code coming soon" instead of a link.
const projects = [
  {
    id: 'leafmind',
    name: 'LeafMind',
    tags: ['React', 'Vite', 'Qwen (LLM)', 'Playwright', 'Scrum'],
    ai: true,
    repo: null,
  },
  {
    id: 'azeitona',
    name: 'Azeitona Assistant',
    tags: ['React', 'Tailwind', 'Firebase', 'Claude API', 'Vitest'],
    ai: true,
    repo: 'https://github.com/Kleveck/AzeitonaAssistant',
  },
  {
    id: 'cityfix',
    name: 'CityFix',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps'],
    repo: 'https://github.com/Kleveck/CityFix',
  },
  {
    id: 'chicotada',
    name: 'Chicotada 2026',
    tags: ['React', 'Node.js', 'Express', 'Socket.IO'],
    repo: 'https://github.com/Kleveck/Chicotada2026',
  },
  {
    id: 'deepsea',
    name: 'Deep Sea Mining',
    tags: ['Java', 'JavaFX', 'State pattern', 'JUnit'],
    repo: 'https://github.com/Kleveck/DeepSeaMining',
  },
  {
    id: 'optimization',
    name: 'OptimizationAI',
    tags: ['C', 'Metaheuristics', 'Evolutionary algorithms'],
    ai: true,
    repo: 'https://github.com/Kleveck/OptimizationAI',
  },
  {
    id: 'taxi',
    name: 'TaxiSO',
    tags: ['C', 'Unix', 'IPC', 'POSIX threads'],
    repo: 'https://github.com/Kleveck/TaxiSO',
  },
  {
    id: 'garden',
    name: 'POOGardenSim',
    tags: ['C++', 'OOP', 'Memory management'],
    repo: 'https://github.com/Kleveck/POOGardenSim',
  },
  {
    id: 'connect4',
    name: '4EmLinha',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/Kleveck/4EmLinha',
  },
];

export const cvData = {
  en: {
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    role: 'Computer Engineering student · Junior developer',
    location: 'Coimbra, Portugal',
    status: 'Looking for a curricular internship in software development — 2nd semester 2026/27',
    game: {
      start: 'Press SPACE or tap to play',
      over: 'Press SPACE or tap to try again',
      hint: 'Jump over the bugs',
      best: 'BEST',
      scroll: 'Scroll down for the CV',
    },
    aboutTitle: 'About me',
    about: [
      "I'm a Computer Engineering student at ISEC in Coimbra, coming from a background in IT support and networks. I like building software end to end, from web and mobile apps to low-level C programs, and I always try to find the most efficient way to get things done.",
      'This year I focused a lot on AI: integrating language models into real products, and working with AI coding assistants in a disciplined way, with human review and documented decisions. I enjoy teamwork and I am used to working in Scrum with code reviews and automated tests.',
    ],
    skillsTitle: 'Skills',
    skills: [
      { group: 'AI', items: ['LLM integration in apps (Qwen, Claude API)', 'Photo analysis with multimodal models', 'Prompt design and grounded generation', 'AI-assisted development (Claude Code) with review and AI usage logs', 'Metaheuristics and evolutionary algorithms'] },
      { group: 'Languages', items: ['C', 'C++', 'Java', 'Kotlin', 'JavaScript', 'Python', 'SQL'] },
      { group: 'Web & Mobile', items: ['React', 'Vite', 'Jetpack Compose', 'Flutter', 'Firebase'] },
      { group: 'Practices', items: ['Scrum', 'Git, GitHub and GitLab merge requests', 'E2E tests with Playwright', 'Unit testing', 'Architecture Decision Records'] },
      { group: 'Systems', items: ['Linux', 'Windows', 'Unix processes and IPC', 'Networks and VLANs', 'IT support'] },
    ],
    projectsTitle: 'Projects',
    aiBadge: 'AI',
    repoLabel: 'Code',
    privateRepo: 'Code coming soon on GitHub',
    projects: {
      leafmind: {
        context: 'Software Process Management · team of 5 · 2026/27',
        text: 'AI gardening assistant that reads plant photos and generates a garden plan grounded in the user\'s space and preferences. I integrated the LLM calls, wrote end-to-end tests and was Product Owner in Sprint 3.',
      },
      azeitona: {
        context: 'Personal project',
        text: 'Personal assistant and calendar for everyday life: shared tasks, shopping lists, meal planning, workouts and calorie tracking. Uses Claude to analyse meal photos and estimate calories and macros.',
      },
      chicotada: {
        context: 'Personal project',
        text: 'Multiplayer football management game that recreates the rules of the classic Elifoot 98, worked out from the original game\'s data files.',
      },
      cityfix: {
        context: 'Mobile Architectures · team project · 2026/27',
        text: 'Android app where citizens report urban issues and municipal operators track them to resolution: maps, push notifications, geofencing and Cloud Functions.',
      },
      deepsea: {
        context: 'Advanced Programming · team project · 2025/26',
        text: 'Turn-based strategy game: sail a mining ship and send drones to the seabed to recover artifacts. Built around a state machine, with a facade over the model, saved games and unit tests.',
      },
      optimization: {
        context: 'Introduction to AI',
        text: 'Solves a tourism location optimisation problem with local search, evolutionary algorithms and hybrid approaches, with a performance comparison.',
      },
      taxi: {
        context: 'Operating Systems',
        text: 'Transport platform simulator with a controller, clients and autonomous vehicles as separate processes: fork/exec, pipes, signals and threads.',
      },
      garden: {
        context: 'Object-Oriented Programming',
        text: 'Ecosystem simulation with plant growth and gardeners on a grid, using polymorphism, inheritance and manual memory management.',
      },
      connect4: {
        context: 'Script Languages',
        text: 'Fully playable Connect Four game in the browser.',
      },
    },
    experienceTitle: 'Experience',
    experiences: [
      {
        role: 'Helpdesk | IT Support',
        company: 'Ignit People, S.A.',
        period: '05/2024 – 03/2025 · Coimbra',
        text: 'IT support at the Centro Hospitalar e Universitário de Coimbra: incident management through a ticket platform, troubleshooting of hospital IT systems, hardware installation and maintenance, and Windows administration.',
      },
      {
        role: 'Internship | Helpdesk & IT Support',
        company: 'Streamline',
        period: '2021 – 2023 · Coimbra',
        text: '1100 hours of IT support and network maintenance at the Department of Electrical and Computer Engineering, University of Coimbra.',
      },
    ],
    educationTitle: 'Education',
    education: [
      { title: "Bachelor's in Computer Engineering", school: 'Instituto Superior de Engenharia de Coimbra (ISEC)', period: '09/2024 – present' },
      { title: 'Technical degree in Network Engineering', school: 'IEFP Coimbra', period: '2020 – 2023' },
    ],
    languagesTitle: 'Languages',
    languages: ['Portuguese — native', 'English — proficient'],
    contactTitle: 'Contact',
    contactText: "I'm looking for a curricular internship in software development. Coimbra or 100% remote. Let's talk!",
    downloadCv: 'Download CV',
    footer: 'Built with React. The mini-game is a small canvas engine written from scratch.',
  },
  pt: {
    nav: { about: 'Sobre', skills: 'Competências', projects: 'Projetos', experience: 'Experiência', contact: 'Contacto' },
    role: 'Estudante de Engenharia Informática · Developer júnior',
    location: 'Coimbra, Portugal',
    status: 'À procura de estágio curricular em desenvolvimento de software — 2.º semestre 2026/27',
    game: {
      start: 'Carrega ESPAÇO ou toca para jogar',
      over: 'ESPAÇO ou toca para tentar de novo',
      hint: 'Salta por cima dos bugs',
      best: 'MÁX',
      scroll: 'Desce para ver o CV',
    },
    aboutTitle: 'Sobre mim',
    about: [
      'Sou estudante de Engenharia Informática no ISEC, em Coimbra, e venho de uma experiência em suporte informático e redes. Gosto de construir software de ponta a ponta, de aplicações web e mobile a programas em C de baixo nível, e procuro sempre a forma mais eficiente de fazer as coisas.',
      'Este ano apostei muito em IA: integrar modelos de linguagem em produtos reais e trabalhar com assistentes de programação com IA de forma disciplinada, com revisão humana e decisões documentadas. Gosto de trabalhar em equipa e estou habituado a Scrum, revisões de código e testes automáticos.',
    ],
    skillsTitle: 'Competências',
    skills: [
      { group: 'IA', items: ['Integração de LLMs em aplicações (Qwen, Claude API)', 'Análise de fotos com modelos multimodais', 'Desenho de prompts e geração fundamentada', 'Desenvolvimento assistido por IA (Claude Code) com revisão e registo de uso', 'Meta-heurísticas e algoritmos evolutivos'] },
      { group: 'Linguagens', items: ['C', 'C++', 'Java', 'Kotlin', 'JavaScript', 'Python', 'SQL'] },
      { group: 'Web & Mobile', items: ['React', 'Vite', 'Jetpack Compose', 'Flutter', 'Firebase'] },
      { group: 'Práticas', items: ['Scrum', 'Git, GitHub e merge requests no GitLab', 'Testes E2E com Playwright', 'Testes unitários', 'Architecture Decision Records'] },
      { group: 'Sistemas', items: ['Linux', 'Windows', 'Processos e IPC em Unix', 'Redes e VLANs', 'Suporte informático'] },
    ],
    projectsTitle: 'Projetos',
    aiBadge: 'IA',
    repoLabel: 'Código',
    privateRepo: 'Código em breve no GitHub',
    projects: {
      leafmind: {
        context: 'Gestão de Projeto de Software · equipa de 5 · 2026/27',
        text: 'Assistente de jardinagem com IA que lê fotos de plantas e gera um plano de jardim adaptado ao espaço e às preferências do utilizador. Integrei as chamadas ao LLM, escrevi testes end-to-end e fui Product Owner no Sprint 3.',
      },
      azeitona: {
        context: 'Projeto pessoal',
        text: 'Assistente pessoal e calendário para o dia a dia: tarefas partilhadas, lista de compras, planeamento de refeições, treinos e contagem de calorias. Usa o Claude para analisar fotos de refeições e estimar calorias e macronutrientes.',
      },
      chicotada: {
        context: 'Projeto pessoal',
        text: 'Jogo de gestão de futebol multijogador que recria as regras do clássico Elifoot 98, estudadas a partir dos ficheiros de dados do jogo original.',
      },
      cityfix: {
        context: 'Arquiteturas Móveis · projeto de grupo · 2026/27',
        text: 'App Android onde os cidadãos reportam problemas urbanos e os operadores municipais os acompanham até à resolução: mapas, notificações push, geofencing e Cloud Functions.',
      },
      deepsea: {
        context: 'Programação Avançada · projeto de grupo · 2025/26',
        text: 'Jogo de estratégia por turnos: navega um navio de mineração e envia drones ao fundo do mar para recuperar artefactos. Assente numa máquina de estados, com uma fachada sobre o modelo, jogos gravados e testes unitários.',
      },
      optimization: {
        context: 'Introdução à Inteligência Artificial',
        text: 'Resolve um problema de otimização de locais turísticos com pesquisa local, algoritmos evolutivos e abordagens híbridas, com comparação de desempenho.',
      },
      taxi: {
        context: 'Sistemas Operativos',
        text: 'Simulador de uma plataforma de transportes com controlador, clientes e veículos autónomos como processos separados: fork/exec, pipes, sinais e threads.',
      },
      garden: {
        context: 'Programação Orientada a Objetos',
        text: 'Simulação de um ecossistema com crescimento de plantas e jardineiros numa grelha, com polimorfismo, herança e gestão manual de memória.',
      },
      connect4: {
        context: 'Linguagens Script',
        text: 'Jogo do 4 em Linha totalmente jogável no browser.',
      },
    },
    experienceTitle: 'Experiência',
    experiences: [
      {
        role: 'Helpdesk | Suporte Informático',
        company: 'Ignit People, S.A.',
        period: '05/2024 – 03/2025 · Coimbra',
        text: 'Suporte informático no Centro Hospitalar e Universitário de Coimbra: gestão de incidentes numa plataforma de tickets, resolução de problemas nos sistemas hospitalares, instalação e manutenção de hardware e administração de Windows.',
      },
      {
        role: 'Estágio | Helpdesk e Suporte Informático',
        company: 'Streamline',
        period: '2021 – 2023 · Coimbra',
        text: '1100 horas de suporte informático e manutenção de rede no Departamento de Engenharia Eletrotécnica e de Computadores da Universidade de Coimbra.',
      },
    ],
    educationTitle: 'Formação',
    education: [
      { title: 'Licenciatura em Engenharia Informática', school: 'Instituto Superior de Engenharia de Coimbra (ISEC)', period: '09/2024 – presente' },
      { title: 'Curso técnico de Redes', school: 'IEFP Coimbra', period: '2020 – 2023' },
    ],
    languagesTitle: 'Línguas',
    languages: ['Português — nativo', 'Inglês — avançado'],
    contactTitle: 'Contacto',
    contactText: 'Estou à procura de estágio curricular em desenvolvimento de software, em Coimbra ou 100% remoto. Vamos falar!',
    downloadCv: 'Descarregar CV',
    footer: 'Feito com React. O mini-jogo é um pequeno motor em canvas escrito de raiz.',
  },
};

export { projects };
