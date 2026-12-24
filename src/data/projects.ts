import type { Localized } from '../i18n/types'

export type Category = 'website' | 'app' | 'branding'

export interface CaseSection {
  title: Localized
  paragraphs: { pt: string[]; en: string[] }
}

export interface Project {
  slug: string
  name: string
  client: string
  categories: Category[]
  /** Frase curta do card e do topo do case */
  summary: Localized
  industry: Localized
  /** Duração ou período do projeto */
  period: Localized
  /** Texto do case (Sobre, Desafios, Resultado…) */
  sections: CaseSection[]
  /** Destaque na home */
  featured?: boolean
}

export const categoryLabel: Record<Category, Localized> = {
  website: { pt: 'Website', en: 'Website' },
  app: { pt: 'App', en: 'App' },
  branding: { pt: 'Branding', en: 'Branding' },
}

export const projects: Project[] = [
  {
    slug: 'trabalha-brasil',
    name: 'Trabalha Brasil',
    client: 'Trabalha Brasil',
    categories: ['website'],
    featured: true,
    summary: { pt: 'O melhor site de empregos do Brasil.', en: "Brazil's best job board." },
    industry: { pt: 'RH e empregos', en: 'HR & jobs' },
    period: { pt: '2024 — Atual', en: '2024 — Present' },
    sections: [
      {
        title: { pt: 'Sobre o Trabalha Brasil', en: 'About Trabalha Brasil' },
        paragraphs: {
          pt: [
            'O Trabalha Brasil é uma plataforma nacional de empregos que aproxima profissionais em busca de novas oportunidades de empresas que desejam encontrar os talentos certos.',
            'A plataforma reúne duas jornadas complementares dentro de um mesmo ecossistema: a de quem procura emprego e a de quem precisa contratar.',
            'Para os candidatos, a experiência permite pesquisar oportunidades por cargo e localização, explorar vagas por áreas profissionais, cadastrar o currículo gratuitamente e se candidatar às posições disponíveis. A plataforma também oferece conteúdos e ferramentas de apoio à vida profissional, como média salarial e calculadoras de férias e rescisão.',
            'Para empresas e recrutadores, o Trabalha Brasil disponibiliza recursos para cadastrar organizações, publicar vagas, acessar um amplo banco de currículos e encontrar profissionais por cargo, localização e experiência.',
          ],
          en: [
            'Trabalha Brasil is a nationwide job platform that connects professionals looking for new opportunities with companies trying to find the right talent.',
            'The platform brings two complementary journeys into one ecosystem: people looking for a job and people who need to hire.',
            'Candidates can search openings by role and location, browse jobs by field, create a résumé for free and apply to open positions. The platform also offers content and tools for working life, such as salary averages and vacation and severance calculators.',
            'Companies and recruiters can register their organization, post jobs, access a large résumé database and find professionals by role, location and experience.',
          ],
        },
      },
      {
        title: { pt: 'Desafios', en: 'Challenges' },
        paragraphs: {
          pt: [
            'O principal desafio foi simplificar a conexão entre candidatos e empresas dentro de uma plataforma de grande alcance, usada por pessoas com necessidades e níveis de familiaridade digital muito diferentes.',
            'Para os candidatos, encontrar uma oportunidade relevante precisava ser rápido e intuitivo, e criar o currículo não podia virar um formulário cansativo. Na jornada das empresas, publicar vagas e encontrar profissionais precisava ser objetivo.',
            'Tudo isso tinha que funcionar de forma consistente em diferentes dispositivos, especialmente no celular, onde a maioria dos usuários acessa vagas e atualiza seus dados.',
          ],
          en: [
            'The main challenge was to simplify the connection between candidates and companies on a high-reach platform used by people with very different needs and levels of digital familiarity.',
            "For candidates, finding a relevant opportunity had to be fast and intuitive, and building a résumé couldn't turn into an exhausting form. For companies, posting jobs and finding professionals had to be straightforward.",
            'All of it had to work consistently across devices, especially on mobile, where most users browse jobs and update their data.',
          ],
        },
      },
      {
        title: { pt: 'Resultado', en: 'Outcome' },
        paragraphs: {
          pt: [
            'Uma experiência digital de alcance nacional que transforma a procura por emprego e a busca por talentos em jornadas mais simples, rápidas e conectadas.',
            'A arquitetura da informação separa com clareza as jornadas de candidatos e empresas sem perder a conexão entre os dois lados. Componentes reutilizáveis, padrões consistentes e uma interface responsiva deixam a experiência mais acessível e preparada para evoluir.',
            'Mais do que conectar currículos a vagas, o Trabalha Brasil aproxima pessoas de novas possibilidades e empresas dos profissionais que podem fazer parte do seu futuro.',
          ],
          en: [
            'A nationwide digital experience that turns job hunting and talent search into simpler, faster and more connected journeys.',
            'The information architecture clearly separates the candidate and company journeys without losing the link between both sides. Reusable components, consistent patterns and a responsive interface make the experience more accessible and ready to evolve.',
            'More than matching résumés to openings, Trabalha Brasil brings people closer to new possibilities and companies closer to the professionals who can be part of their future.',
          ],
        },
      },
    ],
  },
  {
    slug: 'obraly',
    name: 'Obraly',
    client: 'Obraly',
    categories: ['website'],
    featured: true,
    summary: { pt: 'A gestão de obras mais completa do Brasil.', en: "Brazil's most complete construction management." },
    industry: { pt: 'Construção civil · SaaS', en: 'Construction · SaaS' },
    period: { pt: '3 meses', en: '3 months' },
    sections: [
      {
        title: { pt: 'Sobre a Obraly', en: 'About Obraly' },
        paragraphs: {
          pt: [
            'A Obraly é uma plataforma web completa de gestão de obras que centraliza planejamento, orçamentos, medições, custos e operações financeiras em um único ambiente.',
            'Desenvolvida para construtoras, engenheiros e gestores, ela transforma dados complexos em informações claras e conecta planejamento, execução e controle financeiro.',
            'A experiência reúne gestão de obras, licitações e contratos, convênios, mapa de obras, fiscalização e bases de custos. É possível planejar uma obra do zero, cadastrar responsáveis técnicos, acompanhar prazos e progresso, importar referências do SICRO e do SINAPI e acessar orçamento, cronograma, contratos, medições e diário de obra.',
          ],
          en: [
            'Obraly is a complete web platform for construction management that brings planning, budgets, measurements, costs and financial operations into a single place.',
            'Built for construction companies, engineers and managers, it turns complex data into clear information and connects planning, execution and financial control.',
            'The experience covers project management, bids and contracts, agreements, a project map, inspections and cost databases. Users can plan a project from scratch, register technical leads, track deadlines and progress, import SICRO and SINAPI references and access budget, schedule, contracts, measurements and the site log.',
          ],
        },
      },
      {
        title: { pt: 'Desafios', en: 'Challenges' },
        paragraphs: {
          pt: [
            'Gerenciar uma obra exige lidar com grandes volumes de informações, processos e decisões. Quando esses dados ficam dispersos, o acompanhamento se torna lento, manual e sujeito a erros.',
            'O processo passou por discovery, pesquisa, definição de personas, user flow, wireframes, design system, criação das interfaces e handoff para desenvolvimento.',
            'A solução priorizou visão centralizada, monitoramento em tempo real, interface simples e decisões orientadas por dados, com status claros, relatórios e comparação entre valores previstos e realizados.',
          ],
          en: [
            'Managing a construction project means handling large volumes of information, processes and decisions. When that data is scattered, tracking becomes slow, manual and error-prone.',
            'The process went through discovery, research, personas, user flows, wireframes, a design system, interface design and handoff to development.',
            'The solution prioritized a centralized view, real-time monitoring, a simple interface and data-driven decisions, with clear statuses, reports and a comparison between planned and actual figures.',
          ],
        },
      },
      {
        title: { pt: 'Resultados', en: 'Results' },
        paragraphs: {
          pt: [
            'A Obraly transforma uma gestão fragmentada em uma experiência centralizada, organizada e orientada por dados.',
            'O projeto somou mais de 180 horas de trabalho, com 60+ interfaces e 53+ telas desenvolvidas, centralizando 100% das informações da obra em um único sistema.',
          ],
          en: [
            'Obraly turns fragmented management into a centralized, organized and data-driven experience.',
            'The project took more than 180 hours of work, with 60+ interfaces and 53+ screens designed, centralizing 100% of the project information in a single system.',
          ],
        },
      },
    ],
  },
  {
    slug: 'agricultor-digital',
    name: 'Agricultor Digital',
    client: 'Agricultor Digital',
    categories: ['app', 'branding'],
    featured: true,
    summary: { pt: 'App de comércio de produtos agrícolas, simples e direto.', en: 'A simple, direct app for buying and selling farm produce.' },
    industry: { pt: 'Agro · Marketplace', en: 'Agriculture · Marketplace' },
    period: { pt: '3 semanas', en: '3 weeks' },
    sections: [
      {
        title: { pt: 'Sobre o Agricultor Digital', en: 'About Agricultor Digital' },
        paragraphs: {
          pt: [
            'O Agricultor Digital é uma plataforma que aproxima produtores rurais e consumidores, facilitando a divulgação, a compra e a venda de alimentos frescos em uma experiência simples e acessível.',
            'Pelo aplicativo, consumidores descobrem produtores, navegam por categorias, veem detalhes dos produtos, fazem pedidos e conversam com os vendedores. Os produtores têm uma jornada própria para cadastrar produtos, organizar o catálogo, acompanhar pedidos e falar com clientes.',
            'A identidade visual usa tons de verde, elementos inspirados em alimentos frescos e a tipografia Figtree, transmitindo proximidade, sustentabilidade e conexão com o campo. Uma landing page também foi criada para apresentar a proposta.',
          ],
          en: [
            'Agricultor Digital is a platform that brings farmers and consumers closer, making it easier to promote, buy and sell fresh food in a simple, accessible experience.',
            'In the app, consumers discover producers, browse categories, see product details, place orders and chat with sellers. Producers have their own journey to add products, organize their catalog, track orders and talk to customers.',
            'The visual identity uses shades of green, elements inspired by fresh food and the Figtree typeface, conveying closeness, sustainability and a connection to the countryside. A landing page was also designed to present the product.',
          ],
        },
      },
      {
        title: { pt: 'Desafios', en: 'Challenges' },
        paragraphs: {
          pt: [
            'O principal desafio foi transformar a relação entre produtores e consumidores em uma experiência digital acessível, confiável e fácil de usar, atendendo dois públicos com necessidades diferentes sem complicar a navegação.',
            'Os fluxos foram estruturados do cadastro e escolha do perfil até a busca por produtos, a conversa entre usuários e a gestão das atividades do produtor. Wireframes ajudaram a validar as jornadas antes das interfaces finais.',
          ],
          en: [
            'The main challenge was turning the relationship between producers and consumers into an accessible, trustworthy and easy-to-use digital experience, serving two audiences with different needs without complicating navigation.',
            'Flows were structured from sign-up and profile choice to product search, chat between users and managing the producer’s activity. Wireframes helped validate the journeys before the final interfaces.',
          ],
        },
      },
      {
        title: { pt: 'Resultado', en: 'Outcome' },
        paragraphs: {
          pt: [
            'Um ecossistema com aplicativo mobile e landing page, sustentado por uma identidade visual consistente e reconhecível, que conecta quem produz diretamente a quem quer consumir alimentos frescos e locais.',
          ],
          en: [
            'An ecosystem made of a mobile app and a landing page, backed by a consistent, recognizable identity, connecting those who grow food directly with people who want fresh, local produce.',
          ],
        },
      },
    ],
  },
  {
    slug: 'redacao-brasil',
    name: 'Redação Brasil',
    client: 'Redação Brasil',
    categories: ['website', 'branding'],
    featured: true,
    summary: { pt: 'Escrever, avaliar e evoluir com IA.', en: 'Write, get graded and improve with AI.' },
    industry: { pt: 'Educação · IA', en: 'Education · AI' },
    period: { pt: '1 mês', en: '1 month' },
    sections: [
      {
        title: { pt: 'Sobre o Redação Brasil', en: 'About Redação Brasil' },
        paragraphs: {
          pt: [
            'O Redação Brasil é uma plataforma educacional que usa inteligência artificial para tornar a criação, a avaliação e o aprimoramento de redações mais simples e acessíveis.',
            'O projeto reuniu identidade visual, site institucional, plataforma web e experiência mobile em um ecossistema consistente, além de peças para as redes sociais com uma linguagem jovem e próxima dos estudantes.',
            'A identidade usa a tipografia Montserrat e uma paleta de alto contraste com azul, amarelo, preto e branco, combinando confiança, tecnologia e criatividade.',
          ],
          en: [
            'Redação Brasil is an educational platform that uses artificial intelligence to make writing, grading and improving essays simpler and more accessible.',
            'The project brought together the visual identity, a marketing website, a web platform and a mobile experience in one consistent ecosystem, plus social media pieces with a young voice close to students.',
            'The identity uses the Montserrat typeface and a high-contrast palette of blue, yellow, black and white, combining trust, technology and creativity.',
          ],
        },
      },
      {
        title: { pt: 'Desafios', en: 'Challenges' },
        paragraphs: {
          pt: [
            'O desafio foi transformar um processo educacional complexo em uma experiência simples, motivadora e fácil de acompanhar, da produção da redação à avaliação e ao acompanhamento dos resultados.',
            'Também era importante apresentar a IA de forma acessível e confiável e manter a consistência entre site, plataforma web e mobile, com padrões visuais e componentes reutilizáveis.',
          ],
          en: [
            'The challenge was to turn a complex educational process into a simple, motivating experience that is easy to follow, from writing the essay to grading and tracking results.',
            'It was also important to present the AI in an accessible, trustworthy way and keep the website, web platform and mobile app consistent, with shared visual patterns and reusable components.',
          ],
        },
      },
      {
        title: { pt: 'Resultado', en: 'Outcome' },
        paragraphs: {
          pt: [
            'Uma experiência educacional integrada que centraliza a produção, a avaliação e o acompanhamento das redações, aproximando educação e inteligência artificial de forma prática e acessível.',
          ],
          en: [
            'An integrated learning experience that brings writing, grading and progress tracking together, making education and artificial intelligence meet in a practical, accessible way.',
          ],
        },
      },
    ],
  },
  {
    slug: 'agrofly',
    name: 'Agrofly',
    client: 'Agrofly',
    categories: ['app'],
    summary: { pt: 'Gestão rural inteligente: rebanho, finanças e operação em um só lugar.', en: 'Smart farm management: herd, finances and operations in one place.' },
    industry: { pt: 'Agro · SaaS', en: 'Agriculture · SaaS' },
    period: { pt: '2025', en: '2025' },
    sections: [
      {
        title: { pt: 'Sobre o Agrofly', en: 'About Agrofly' },
        paragraphs: {
          pt: [
            'O Agrofly é uma plataforma de gestão rural que reúne os dados da propriedade em um único ambiente, com uma visão completa da operação e decisões mais estratégicas.',
            'Processos manuais e controles descentralizados dificultam acompanhar custos, estoque, rebanho e resultados financeiros. A jornada de design partiu desses desafios do produtor para chegar a uma experiência simples e organizada, com dashboards e indicadores claros.',
          ],
          en: [
            'Agrofly is a farm management platform that brings all of a property’s data into one place, giving a complete view of the operation and enabling more strategic decisions.',
            'Manual processes and scattered controls make it hard to track costs, stock, herd and financial results. The design journey started from these challenges to reach a simple, organized experience with clear dashboards and indicators.',
          ],
        },
      },
    ],
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    client: 'Jarvis',
    categories: ['app', 'branding'],
    summary: { pt: 'Ferramentas com IA para advogados, escritórios e clientes.', en: 'AI tools for lawyers, law firms and their clients.' },
    industry: { pt: 'Jurídico · IA', en: 'Legal · AI' },
    period: { pt: '2025', en: '2025' },
    sections: [
      {
        title: { pt: 'Sobre o Jarvis', en: 'About Jarvis' },
        paragraphs: {
          pt: [
            'O Jarvis oferece um conjunto completo de ferramentas com inteligência artificial para otimizar fluxos de trabalho e transformar a experiência de advogados, escritórios e clientes.',
            'Profissionais do Direito perdem tempo com tarefas repetitivas, processos lentos e informações espalhadas. A plataforma centraliza documentos, prazos e atendimento, com mais agilidade na pesquisa jurídica, na elaboração de peças e na análise de documentos.',
            'A identidade usa uma fonte sem serifa moderna, legível em qualquer tela, e uma paleta que transmite confiança e credibilidade, com cores de apoio para organizar a hierarquia da interface.',
          ],
          en: [
            'Jarvis offers a complete set of AI-powered tools to streamline workflows and transform the experience of lawyers, law firms and clients.',
            'Legal professionals lose time to repetitive tasks, slow processes and scattered information. The platform centralizes documents, deadlines and client service, speeding up legal research, drafting and document review.',
            'The identity uses a modern sans-serif that stays legible on any screen and a palette that conveys trust and credibility, with supporting colors to organize the interface hierarchy.',
          ],
        },
      },
    ],
  },
  {
    slug: 'netuno',
    name: 'Netuno',
    client: 'Netuno',
    categories: ['website', 'branding'],
    summary: { pt: 'Sites, sistemas e IA que fazem negócios crescerem.', en: 'Websites, systems and AI that help businesses grow.' },
    industry: { pt: 'Tecnologia · Agência', en: 'Technology · Studio' },
    period: { pt: '2026', en: '2026' },
    sections: [
      {
        title: { pt: 'Sobre a Netuno', en: 'About Netuno' },
        paragraphs: {
          pt: [
            'A Netuno é um estúdio de design e tecnologia de Curitiba que cria sites, lojas virtuais, sistemas e soluções com IA para negócios que querem crescer.',
            'O projeto é o novo site institucional do estúdio: direção visual, UI/UX, design system e desenvolvimento, feitos por um time de três sócios. Eu cuidei do UI/UX.',
          ],
          en: [
            'Netuno is a design and technology studio from Curitiba, Brazil, that builds websites, online stores, systems and AI solutions for businesses that want to grow.',
            'The project is the studio’s new website: visual direction, UI/UX, design system and development, made by a team of three partners. I was in charge of UI/UX.',
          ],
        },
      },
      {
        title: { pt: 'Desafios', en: 'Challenges' },
        paragraphs: {
          pt: [
            'Quem faz site para os outros precisava de um site à altura do próprio trabalho. O antigo listava o que a gente fazia; o novo precisava mostrar o que o cliente ganha.',
            'Por isso, o negócio do cliente foi para o centro da conversa, e a linguagem visual ficou mais neutra: o fundo claro deixa os projetos aparecerem e o azul da marca fica reservado para o que pede ação.',
          ],
          en: [
            'A team that builds websites for others needed one that lived up to its own work. The old site listed what we did; the new one had to show what the client gains.',
            'So the client’s business moved to the center of the conversation, and the visual language became more neutral: the light background lets the projects stand out, and the brand blue is reserved for whatever calls for action.',
          ],
        },
      },
      {
        title: { pt: 'Resultado', en: 'Outcome' },
        paragraphs: {
          pt: [
            'A home abre com um campo em que a pessoa escreve o que precisa. O Astronauta, assistente do site, tira dúvidas sobre serviços, prazos e valores e leva para a página certa ou para o WhatsApp.',
            'Os projetos ganharam páginas próprias, com o desafio, o processo e o que foi entregue. A página Sobre apresenta os três sócios antes de qualquer lista de serviços, e um kit de interface mantém ícones, botões e cartões iguais em todas as páginas.',
          ],
          en: [
            'The home page opens with a field where people type what they need. Astronauta, the site’s assistant, answers questions about services, timelines and pricing, then takes them to the right page or to WhatsApp.',
            'Projects now have their own pages, covering the challenge, the process and what was delivered. The About page introduces the three partners before any list of services, and a UI kit keeps icons, buttons and cards the same on every page.',
          ],
        },
      },
    ],
  },
  {
    slug: 'newupware',
    name: 'NewUpware',
    client: 'NewUpware',
    categories: ['website'],
    summary: { pt: 'E-commerce de tecnologia e energia solar.', en: 'E-commerce for tech and solar energy products.' },
    industry: { pt: 'Energia solar · E-commerce', en: 'Solar energy · E-commerce' },
    period: { pt: '2024', en: '2024' },
    sections: [
      {
        title: { pt: 'Sobre a NewUpware', en: 'About NewUpware' },
        paragraphs: {
          pt: [
            'A NewUpware transforma energia solar em economia, sustentabilidade e um futuro melhor. O site reúne produtos de tecnologia e produtos solares em um só lugar.',
            'A experiência destaca as formas de pagamento, o parcelamento, o envio imediato e os dados de impacto da empresa, como energia limpa gerada e redução de CO₂.',
          ],
          en: [
            'NewUpware turns solar energy into savings, sustainability and a better future. The website brings technology and solar products together in one place.',
            'The experience highlights payment options, installments, fast shipping and the company’s impact figures, such as clean energy generated and CO₂ reduction.',
          ],
        },
      },
    ],
  },
  {
    slug: 'redtrabaje',
    name: 'RedTrabaje',
    client: 'RedTrabaje',
    categories: ['website'],
    summary: { pt: 'MVP de plataforma de vagas para a América do Sul e Espanha.', en: 'MVP job platform for South America and Spain.' },
    industry: { pt: 'RH e empregos', en: 'HR & jobs' },
    period: { pt: 'MVP', en: 'MVP' },
    sections: [
      {
        title: { pt: 'Sobre o RedTrabaje', en: 'About RedTrabaje' },
        paragraphs: {
          pt: [
            'O RedTrabaje é uma plataforma de vagas para a América do Sul e a Espanha, com oportunidades remotas, presenciais e híbridas.',
            'O MVP partiu da base de design existente e trouxe um toque mais moderno, com componentes, cores mais vivas e uma jornada de cadastro de currículo simples para o candidato.',
          ],
          en: [
            'RedTrabaje is a job platform for South America and Spain, with remote, on-site and hybrid opportunities.',
            'The MVP built on the existing design foundation and gave it a more modern touch, with components, brighter colors and a simple résumé sign-up journey for candidates.',
          ],
        },
      },
    ],
  },
  {
    slug: 'ktech',
    name: 'Ktech',
    client: 'Ktech',
    categories: ['website', 'branding'],
    summary: { pt: 'Identidade e site para uma empresa de tecnologia.', en: 'Identity and website for a technology company.' },
    industry: { pt: 'Tecnologia', en: 'Technology' },
    period: { pt: '2025', en: '2025' },
    sections: [
      {
        title: { pt: 'Sobre a Ktech', en: 'About Ktech' },
        paragraphs: {
          pt: ['Identidade visual e site para a Ktech, empresa que transforma ideias em soluções digitais. Paleta em roxo vibrante sobre preto e branco, com aplicações da marca e do site.'],
          en: ['Visual identity and website for Ktech, a company that turns ideas into digital solutions. A vibrant purple palette over black and white, with brand and website applications.'],
        },
      },
    ],
  },
  {
    slug: 'abc-builder',
    name: 'ABC Builder',
    client: 'ABC Builder',
    categories: ['branding'],
    summary: { pt: 'Identidade visual para uma construtora.', en: 'Visual identity for a construction company.' },
    industry: { pt: 'Construção civil', en: 'Construction' },
    period: { pt: '2025', en: '2025' },
    sections: [
      {
        title: { pt: 'Sobre a ABC Builder', en: 'About ABC Builder' },
        paragraphs: {
          pt: ['Identidade visual para a ABC Builder, construída em torno da ideia de “construir o futuro”: símbolo, tipografia, cores e aplicações em fachada, papelaria e peças digitais.'],
          en: ['Visual identity for ABC Builder, built around the idea of “building the future”: symbol, typography, colors and applications on signage, stationery and digital pieces.'],
        },
      },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
