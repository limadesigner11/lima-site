import type { Localized } from '../i18n/types'

/** Contatos e redes (mesmos do site atual) */
export const contact = {
  email: 'matheus@limadesigner.com',
  whatsappNumber: '5541984984966',
  whatsappDefault: { pt: 'Olá, Matheus! Quero criar uma experiência incrível.', en: 'Hi Matheus! I’d like to build something great.' } as Localized,
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/matheuslimaux/',
  behance: 'https://www.behance.net/lima-designs',
  medium: 'https://medium.com/@limadesigner',
}

export const whatsappLink = (text: string) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`

/** Logos da faixa "Empresas com quem colaborei" (arquivos em /public/logos) */
export const clients = [
  { name: 'Trabalha Brasil', file: 'trabalha-brasil.svg', h: 30 },
  { name: 'BNE', file: 'bne.svg', h: 32 },
  { name: 'Ktech', file: 'ktech.svg', h: 34 },
  { name: 'RedTrabaje', file: 'redtrabaje.svg', h: 40 },
  { name: 'Jarvis', file: 'jarvis.svg', h: 30 },
  { name: 'Redação Brasil', file: 'redacao-brasil.svg', h: 36 },
  { name: 'Netuno', file: 'netuno.svg', h: 28 },
  { name: 'NewUpware', file: 'newupware.svg', h: 24 },
  { name: 'Obraly', file: 'obraly.svg', h: 30 },
  { name: 'Agricultor Digital', file: 'agricultor-digital.svg', h: 38 },
]

export interface Service {
  eyebrow: Localized
  title: Localized
  text: Localized
  image: string
}

export const services: Service[] = [
  {
    eyebrow: { pt: 'UI/UX Design', en: 'UI/UX Design' },
    title: { pt: 'Experiências que parecem simples.', en: 'Experiences that feel effortless.' },
    text: {
      pt: 'Pesquisa, estratégia e interfaces que atendem usuários e negócios: de apps e plataformas a dashboards complexos, com fluxos claros e decisões guiadas por dados.',
      en: 'Research, strategy and interfaces that serve users and businesses: from apps and platforms to complex dashboards, with clear flows and data-driven decisions.',
    },
    image: 'projects/agrofly/01.webp',
  },
  {
    eyebrow: { pt: 'Design Systems', en: 'Design Systems' },
    title: { pt: 'Consistência que escala.', en: 'Consistency that scales.' },
    text: {
      pt: 'Bibliotecas de componentes, tokens e padrões visuais que dão consistência, agilidade e escalabilidade ao produto, do design ao desenvolvimento.',
      en: 'Component libraries, tokens and visual patterns that bring consistency, speed and scale to the product, from design to development.',
    },
    image: 'images/flame-ds.webp',
  },
  {
    eyebrow: { pt: 'Brand Identity', en: 'Brand Identity' },
    title: { pt: 'Marcas que contam histórias.', en: 'Brands that tell stories.' },
    text: {
      pt: 'Identidades visuais consistentes, com conceito, cores, tipografia e elementos que traduzem a essência da marca em todos os pontos de contato.',
      en: 'Consistent visual identities, with concept, colors, typography and elements that express the brand’s essence at every touchpoint.',
    },
    image: 'images/tbr-brand.webp',
  },
  {
    eyebrow: { pt: 'Framer Developer', en: 'Framer Developer' },
    title: { pt: 'Sites que convertem.', en: 'Websites that convert.' },
    text: {
      pt: 'Sites responsivos e interativos no Framer, com animações fluidas, alta performance e fidelidade total ao design.',
      en: 'Responsive, interactive Framer websites with smooth animations, high performance and full fidelity to the design.',
    },
    image: 'images/netuno-site.webp',
  },
]

export const pillars: { title: Localized; text: Localized }[] = [
  { title: { pt: 'Visão estratégica', en: 'Strategic vision' }, text: {
    pt: 'Antes de abrir o Figma, entendo o negócio: quais metas o produto precisa atingir, quem são os usuários e o que trava a jornada deles hoje. Com isso claro, cada decisão de design tem um porquê e conecta a necessidade de quem usa ao resultado que a empresa precisa.',
    en: 'Before opening Figma, I get to know the business: what the product needs to achieve, who the users are and what blocks their journey today. With that clear, every design decision has a reason and connects what users need to the results the company is after.' } },
  { title: { pt: 'Design intuitivo', en: 'Intuitive design' }, text: {
    pt: 'Desenho interfaces claras, com hierarquia bem definida e fluxos curtos, para que a pessoa entenda o que fazer sem precisar pensar. Cuido de cada detalhe, de textos e estados vazios a mensagens de erro e acessibilidade, porque é ali que a experiência fica natural de verdade.',
    en: 'I design clear interfaces with a well-defined hierarchy and short flows, so people understand what to do without having to think. I take care of every detail, from copy and empty states to error messages and accessibility, because that is where an experience truly feels natural.' } },
  { title: { pt: 'Processo completo', en: 'End-to-end process' }, text: {
    pt: 'Participo de todas as etapas: descoberta, pesquisa, arquitetura de informação, wireframes, protótipos e interface final. Valido as ideias cedo, ajusto com base no que aprendo e acompanho o time de desenvolvimento até a entrega, para que o que foi desenhado chegue igual ao produto.',
    en: 'I take part in every step: discovery, research, information architecture, wireframes, prototypes and the final interface. I validate ideas early, adjust based on what I learn and stay close to the development team until delivery, so what was designed is what ships.' } },
  { title: { pt: 'Pensado para evoluir', en: 'Built to evolve' }, text: {
    pt: 'Crio soluções consistentes e escaláveis, apoiadas em componentes e padrões reutilizáveis de design system. Assim o produto cresce sem perder a identidade, novas telas saem mais rápido e o time ganha uma base sólida para continuar evoluindo.',
    en: 'I build consistent, scalable solutions backed by reusable design system components and patterns. That way the product grows without losing its identity, new screens ship faster and the team gets a solid foundation to keep evolving.' } },
]

export const jobs: { company: string; logo: string; role: Localized; period: Localized; current?: boolean }[] = [
  { company: 'Trabalha Brasil', logo: 'trabalha-brasil.svg', role: { pt: 'Product Designer', en: 'Product Designer' }, period: { pt: '2023 — Atual', en: '2023 — Present' }, current: true },
  { company: 'Ktech', logo: 'ktech.svg', role: { pt: 'Product Designer', en: 'Product Designer' }, period: { pt: '2025 — 2026', en: '2025 — 2026' } },
  { company: 'Banco Nacional de Empregos', logo: 'bne.svg', role: { pt: 'UI/UX Designer', en: 'UI/UX Designer' }, period: { pt: '2023', en: '2023' } },
]

/** Ícones em /public/tools (gerados a partir dos logos oficiais) */
export const tools: { name: string; file: string }[] = [
  { name: 'Figma', file: 'figma.svg' },
  { name: 'Framer', file: 'framer.svg' },
  { name: 'Photoshop', file: 'photoshop.svg' },
  { name: 'Illustrator', file: 'illustrator.svg' },
  { name: 'Premiere Pro', file: 'premiere.svg' },
  { name: 'Notion', file: 'notion.svg' },
  { name: 'Miro', file: 'miro.svg' },
  { name: 'Maze', file: 'maze.svg' },
  { name: 'Hotjar', file: 'hotjar.svg' },
  { name: 'Jira', file: 'jira.svg' },
  { name: 'Mixpanel', file: 'mixpanel.svg' },
  { name: 'Dynamics 365', file: 'dynamics-365.svg' },
  { name: 'ChatGPT', file: 'chatgpt.svg' },
  { name: 'Claude', file: 'claude.svg' },
]

export const testimonials: { name: string; role: Localized; photo: string; quote: Localized }[] = [
  {
    name: 'Ubirajara Jucá',
    role: { pt: 'Coordenador de Desenvolvimento', en: 'Development Coordinator' },
    photo: 'images/t-ubirajara.webp',
    quote: {
      pt: 'Matheus une visão estratégica e foco no usuário para criar interfaces intuitivas e consistentes, sempre com uma postura colaborativa.',
      en: 'Matheus combines strategic vision and user focus to create intuitive, consistent interfaces, always with a collaborative attitude.',
    },
  },
  {
    name: 'Paola Chu',
    role: { pt: 'QA', en: 'QA' },
    photo: 'images/t-paola.webp',
    quote: {
      pt: 'Matheus transforma as necessidades dos usuários em interfaces intuitivas e funcionais, sempre com soluções inovadoras e bem fundamentadas.',
      en: 'Matheus turns user needs into intuitive, functional interfaces, always with innovative and well-grounded solutions.',
    },
  },
  {
    name: 'Fábio Franco',
    role: { pt: 'Product Designer', en: 'Product Designer' },
    photo: 'images/t-fabio.webp',
    quote: {
      pt: 'Matheus é um profissional competente, curioso e proativo, que busca soluções criativas e entrega resultados com excelência.',
      en: 'Matheus is a skilled, curious and proactive professional who looks for creative solutions and delivers excellent results.',
    },
  },
  {
    name: 'Carlos Grochocki',
    role: { pt: 'Front-End Developer', en: 'Front-End Developer' },
    photo: 'images/t-carlos.webp',
    quote: {
      pt: 'Matheus demonstra responsabilidade, atenção aos detalhes e foco no usuário, criando soluções funcionais com uma postura sempre colaborativa.',
      en: 'Matheus shows responsibility, attention to detail and user focus, creating functional solutions with an always collaborative attitude.',
    },
  },
]

export const projectTypes: Localized[] = [
  { pt: 'Website / Landing page', en: 'Website / Landing page' },
  { pt: 'App / Plataforma', en: 'App / Platform' },
  { pt: 'Branding', en: 'Branding' },
  { pt: 'Design System', en: 'Design System' },
  { pt: 'Site no Framer', en: 'Framer website' },
]

export const companySizes: Localized[] = [
  { pt: 'Só eu', en: 'Just me' },
  { pt: '2–10 pessoas', en: '2–10 people' },
  { pt: '11–50 pessoas', en: '11–50 people' },
  { pt: '51–200 pessoas', en: '51–200 people' },
  { pt: '+200 pessoas', en: '200+ people' },
]

export const budgets: Localized[] = [
  { pt: 'Até R$ 5 mil', en: 'Up to US$ 1k' },
  { pt: 'R$ 5 mil — R$ 15 mil', en: 'US$ 1k — 3k' },
  { pt: 'R$ 15 mil — R$ 30 mil', en: 'US$ 3k — 6k' },
  { pt: '+ R$ 30 mil', en: 'US$ 6k+' },
  { pt: 'Ainda não sei', en: 'Not sure yet' },
]
