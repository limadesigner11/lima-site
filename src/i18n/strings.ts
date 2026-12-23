import type { Localized } from './types'

export const strings = {
  // Navegação
  navWorks: { pt: 'Projetos', en: 'Work' },
  navAbout: { pt: 'Sobre', en: 'About' },
  navServices: { pt: 'Serviços', en: 'Services' },
  navDS: { pt: 'Design System', en: 'Design System' },
  navArticles: { pt: 'Reflexões', en: 'Articles' },
  navCta: { pt: 'Vamos conversar', en: "Let's talk" },
  navBehance: { pt: 'Behance', en: 'Behance' },
  role: { pt: 'Product Designer', en: 'Product Designer' },
  language: { pt: 'Idioma', en: 'Language' },
  openMenu: { pt: 'Abrir menu', en: 'Open menu' },
  closeMenu: { pt: 'Fechar menu', en: 'Close menu' },

  // Hero
  heroEyebrow: { pt: 'Estratégia. Experiência. Propósito.', en: 'Strategy. Experience. Purpose.' },
  heroTitle: { pt: 'Design com propósito para produtos que fazem a diferença.', en: 'Purposeful design for products that make a difference.' },
  heroText: {
    pt: 'Transformo problemas complexos em produtos digitais simples, intuitivos e relevantes: sites, apps, plataformas e marcas.',
    en: 'I turn complex problems into simple, intuitive and relevant digital products: websites, apps, platforms and brands.',
  },
  heroCta: { pt: 'Entrar em contato', en: 'Get in touch' },
  heroExplore: { pt: 'Explorar', en: 'Explore' },

  // Clientes
  clientsTitle: { pt: 'Empresas com quem colaborei', en: "Companies I've worked with" },

  // Projetos
  worksEyebrow: { pt: 'Projetos selecionados', en: 'Selected work' },
  worksTitle: { pt: 'Produtos que resolvem problemas reais.', en: 'Products that solve real problems.' },
  filterAll: { pt: 'Todos', en: 'All' },
  viewProject: { pt: 'Ver projeto', en: 'View project' },
  seeAll: { pt: 'Ver todos os projetos', en: 'See all projects' },
  allProjects: { pt: 'Todos os projetos', en: 'All projects' },
  allProjectsText: {
    pt: 'Projetos que transformam desafios complexos em experiências digitais simples, intuitivas e relevantes.',
    en: 'Projects that turn complex challenges into simple, intuitive and relevant digital experiences.',
  },
  searchPlaceholder: { pt: 'Buscar projeto…', en: 'Search projects…' },
  clearSearch: { pt: 'Limpar busca', en: 'Clear search' },
  noResults: { pt: 'Nenhum projeto encontrado.', en: 'No projects found.' },
  projectsCount: { pt: 'projetos', en: 'projects' },

  // Sobre
  aboutEyebrow: { pt: 'Sobre mim', en: 'About me' },
  aboutTitle: { pt: 'Criando experiências que resolvem problemas reais.', en: 'Creating experiences that solve real problems.' },
  aboutP1: {
    pt: 'Sou Product Designer e gosto de transformar ideias em produtos digitais que realmente fazem a diferença, unindo estratégia, criatividade e tecnologia.',
    en: 'I’m a Product Designer who loves turning ideas into digital products that truly make a difference, bringing strategy, creativity and technology together.',
  },
  aboutP2: {
    pt: 'Meu foco é desenvolver interfaces com propósito real: não apenas bonitas, mas intuitivas, funcionais e alinhadas às necessidades dos usuários e aos objetivos do negócio.',
    en: 'I focus on interfaces with real purpose: not just beautiful, but intuitive, functional and aligned with user needs and business goals.',
  },
  aboutP3: {
    pt: 'Trabalho com startups, scale-ups e marcas consolidadas, em segmentos como tecnologia, RH, e-commerce e SaaS. Da descoberta à interface final, valorizo cada etapa do processo para entregar experiências consistentes, naturais e fáceis de usar.',
    en: 'I work with startups, scale-ups and established brands across technology, HR, e-commerce and SaaS. From discovery to the final interface, I value every step of the process to deliver consistent, natural and easy-to-use experiences.',
  },
  experience: { pt: 'Experiência', en: 'Experience' },
  expMore: { pt: 'Trajetória completa no LinkedIn', en: 'Full career on LinkedIn' },
  prev: { pt: 'Anterior', en: 'Previous' },
  next: { pt: 'Próximo', en: 'Next' },
  toolsTitle: { pt: 'Ferramentas', en: 'Tools' },
  pillars: { pt: 'Como eu trabalho', en: 'How I work' },

  // Serviços
  servicesEyebrow: { pt: 'Serviços', en: 'Services' },
  servicesTitle: { pt: 'Do conceito ao lançamento.', en: 'From concept to launch.' },

  // Depoimentos
  testimonialsEyebrow: { pt: 'Depoimentos', en: 'Testimonials' },
  testimonialsTitle: { pt: 'Quem já trabalhou comigo.', en: "People I've worked with." },

  // Contato
  contactEyebrow: { pt: 'Vamos criar algo incrível', en: "Let's build something great" },
  contactTitle: { pt: 'Entre em contato', en: 'Get in touch' },
  contactText: {
    pt: 'Seja para criar um produto novo, evoluir um que já existe ou só conversar sobre design, quero ouvir você. Conte um pouco sobre o seu projeto.',
    en: 'Whether you’re building a new product, improving an existing one or just want to talk design, I’d love to hear from you. Tell me a bit about your project.',
  },
  fName: { pt: 'Seu nome', en: 'Your name' },
  fEmail: { pt: 'Seu e-mail', en: 'Your email' },
  fType: { pt: 'Tipo de projeto', en: 'Project type' },
  fMessage: { pt: 'Descreva seu projeto', en: 'Describe your project' },
  fSize: { pt: 'Tamanho da empresa', en: 'Company size' },
  fBudget: { pt: 'Orçamento previsto', en: 'Expected budget' },
  fSubmit: { pt: 'Enviar mensagem', en: 'Send message' },
  fRequired: { pt: 'Preencha nome, e-mail e a descrição do projeto.', en: 'Please fill in your name, email and project description.' },
  fReadyTitle: { pt: 'Mensagem pronta!', en: 'Message ready!' },
  fReadyText: { pt: 'É só enviar pelo e-mail. A mensagem já vai preenchida.', en: 'Just send it by email. The message is already filled in.' },
  fMail: { pt: 'Enviar por e-mail', en: 'Send via email' },
  fBack: { pt: 'Editar mensagem', en: 'Edit message' },
  sizeOnlyMe: { pt: 'Só eu', en: 'Just me' },

  // Projeto
  client: { pt: 'Cliente', en: 'Client' },
  services: { pt: 'Serviços', en: 'Services' },
  industry: { pt: 'Segmento', en: 'Industry' },
  period: { pt: 'Período', en: 'Timeline' },
  backToProjects: { pt: 'Todos os projetos', en: 'All projects' },
  notFound: { pt: 'Página não encontrada.', en: 'Page not found.' },
  goHome: { pt: 'Voltar ao início', en: 'Back to home' },

  // Footer
  footerWith: { pt: 'Com', en: 'With' },
  footerLine: { pt: 'Vamos criar experiências incríveis.', en: "Let's create amazing experiences." },
  footerEmail: { pt: 'E-mail', en: 'Email' },
  footerContact: { pt: 'Entrar em contato', en: 'Get in touch' },
  footerContactLink: { pt: 'Criar algo incrível', en: 'Build something great' },
  footerSocial: { pt: 'Redes sociais', en: 'Social' },
  footerMenu: { pt: 'Menu', en: 'Menu' },
  footerFullServices: { pt: 'Serviços completos', en: 'Full services' },
  backToTop: { pt: 'Voltar ao topo', en: 'Back to top' },
} satisfies Record<string, Localized>

export type StringKey = keyof typeof strings

/** Palavras que giram no rodapé ("Com design", "Com criatividade"…) */
export const footerWords: Localized[] = [
  { pt: 'design', en: 'design' },
  { pt: 'criatividade', en: 'creativity' },
  { pt: 'modernidade', en: 'modernity' },
]
