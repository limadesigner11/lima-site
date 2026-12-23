import type { Localized } from '../i18n/types'

/** Textos da página do Flame (PT/EN). Números conferidos no Storybook de 18/12/2026. */
export const flame = {
  eyebrow: { pt: 'Flame Design System', en: 'Flame Design System' },
  title: { pt: 'Sua marca. Um produto inteiro pronto para escalar.', en: 'Your brand. A whole product, ready to scale.' },
  lead: {
    pt: 'O Flame é um design system completo, com tokens, componentes, blocos e código, que veste a identidade da sua empresa. Você troca a cor, a fonte e o arredondamento, e o produto inteiro acompanha.',
    en: 'Flame is a complete design system, with tokens, components, blocks and code, that takes on your company’s identity. Change the color, the font and the roundness, and the whole product follows.',
  },
  ctaTry: { pt: 'Testar ao vivo', en: 'Try it live' },
  ctaTalk: { pt: 'Quero o Flame na minha empresa', en: 'I want Flame at my company' },
  stats: [
    { n: '92', label: { pt: 'componentes', en: 'components' } },
    { n: '23', label: { pt: 'blocos de página', en: 'page blocks' } },
    { n: '318', label: { pt: 'ícones em 4 estilos', en: 'icons in 4 styles' } },
    { n: '2.000+', label: { pt: 'tokens', en: 'tokens' } },
  ] as { n: string; label: Localized }[],

  demoEyebrow: { pt: 'Teste ao vivo', en: 'Live test' },
  demoTitle: { pt: 'Troque a marca. O sistema inteiro acompanha.', en: 'Swap the brand. The whole system follows.' },
  demoText: {
    pt: 'Escolha uma cor, uma fonte e o arredondamento. Cada peça abaixo lê só tokens, então nada precisa ser redesenhado à mão.',
    en: 'Pick a color, a font and the roundness. Every piece below reads only tokens, so nothing has to be redrawn by hand.',
  },
  demoColor: { pt: 'Cor da marca', en: 'Brand color' },
  demoCustom: { pt: 'Sua cor', en: 'Your color' },
  demoFont: { pt: 'Fonte', en: 'Font' },
  demoRadius: { pt: 'Arredondamento', en: 'Roundness' },
  demoSquare: { pt: 'Reto', en: 'Square' },
  demoRound: { pt: 'Redondo', en: 'Round' },
  demoNote: { pt: 'Demonstração ilustrativa feita para este site.', en: 'Illustrative demo built for this site.' },

  layersEyebrow: { pt: 'Arquitetura', en: 'Architecture' },
  layersTitle: { pt: 'Do token à tela, tudo conectado.', en: 'From token to screen, all connected.' },
  layers: [
    { name: 'Base Tokens', text: { pt: 'Cores, espaçamentos, tipografia, raios e efeitos. A fundação: nenhuma tela escreve valor à mão.', en: 'Colors, spacing, type, radii and effects. The foundation: no screen hard-codes a value.' } },
    { name: 'Brands', text: { pt: 'A camada da sua marca. Suas cores e fontes viram tokens, e tudo acima herda.', en: 'Your brand layer. Your colors and fonts become tokens, and everything above inherits them.' } },
    { name: 'Components', text: { pt: '92 peças em grupos: ações, formulários, conteúdo, navegação, feedback, overlays e chat.', en: '92 pieces in groups: actions, forms, content, navigation, feedback, overlays and chat.' } },
    { name: 'Blocks', text: { pt: '23 seções de página prontas, como hero, pricing, FAQ, depoimentos e comparação.', en: '23 ready page sections, like hero, pricing, FAQ, testimonials and comparison.' } },
    { name: 'Icons', text: { pt: '318 ícones em quatro estilos: outline, solid, mini e micro.', en: '318 icons in four styles: outline, solid, mini and micro.' } },
    { name: 'Guidelines & Specs', text: { pt: 'Regras de uso, documentação e specs para um handoff sem ruído.', en: 'Usage rules, documentation and specs for a noise-free handoff.' } },
    { name: 'Brand Assets', text: { pt: 'Logotipos, símbolo e cores de marca prontos para capas, documentação e produto.', en: 'Logos, symbol and brand colors ready for covers, docs and product.' } },
    { name: 'Código + Storybook', text: { pt: 'HTML e SCSS com os mesmos nomes do Figma, e um Storybook para o time consultar.', en: 'HTML and SCSS with the same names as Figma, plus a Storybook for the team.' } },
  ] as { name: string; text: Localized }[],

  aiEyebrow: { pt: 'FlameApp', en: 'FlameApp' },
  aiTitle: { pt: 'Pronto para trabalhar com IA.', en: 'Ready to work with AI.' },
  aiText: {
    pt: 'O Flame vem com servidor MCP, skills e agentes. As ferramentas de IA montam telas usando só as peças e os tokens do sistema e, quando falta um componente, avisam em vez de inventar.',
    en: 'Flame ships with an MCP server, skills and agents. AI tools build screens using only the system’s pieces and tokens, and when a component is missing, they say so instead of improvising.',
  },
  aiCards: [
    { name: 'MCP', text: { pt: 'Da ideia à entrega: o fluxo do time do briefing ao handoff e à produção, com o design system no centro.', en: 'From idea to delivery: the team’s flow from brief to handoff and production, with the design system at the center.' } },
    { name: 'Skills & Agents', text: { pt: 'Agentes por função, cada um com as regras do Flame para o seu trabalho.', en: 'Agents by role, each with Flame’s rules for its job.' } },
    { name: 'Storybook', text: { pt: 'A documentação viva: cada peça com propriedades, exemplos e o link para o Figma.', en: 'Living documentation: every piece with properties, examples and a link to Figma.' } },
  ] as { name: string; text: Localized }[],
  roles: ['Product designer', 'Product manager', 'Product owner', 'UX writer', 'Front-end', 'Back-end', 'QA', 'Design system engineer', 'Designer de marca', 'Diretor de arte', 'SEO', 'Social media', 'CRM & e-mail', 'DevOps', 'Code review', 'Redator técnico'],
  rolesMore: { pt: '+ outros papéis', en: '+ other roles' },

  rulesEyebrow: { pt: 'Princípios', en: 'Principles' },
  rulesTitle: { pt: 'Regras simples que mantêm tudo consistente.', en: 'Simple rules that keep everything consistent.' },
  rules: [
    { title: { pt: 'Nada de valor solto', en: 'No loose values' }, text: { pt: 'Toda cor, espaço, raio e tipo vem de um token. Trocar a marca é trocar tokens.', en: 'Every color, space, radius and type comes from a token. Changing the brand means changing tokens.' } },
    { title: { pt: 'Figma = código', en: 'Figma = code' }, text: { pt: 'O nome no Figma é o nome no código. Design e desenvolvimento falam a mesma língua.', en: 'The name in Figma is the name in code. Design and development speak the same language.' } },
    { title: { pt: 'Muda sem quebrar', en: 'Changes without breaking' }, text: { pt: 'Política de versão clara: cada mudança é anotada, e o que quebra vira versão nova.', en: 'A clear versioning policy: every change is logged, and breaking ones become a new version.' } },
  ] as { title: Localized; text: Localized }[],

  ctaEyebrow: { pt: 'Para empresas', en: 'For companies' },
  ctaTitle: { pt: 'Leve o Flame para a sua empresa.', en: 'Bring Flame to your company.' },
  ctaText: {
    pt: 'Me conta sobre o seu produto e a sua marca. Eu mostro como o Flame se adapta a ela e o que o seu time ganha em consistência e velocidade.',
    en: 'Tell me about your product and your brand. I’ll show you how Flame adapts to it and what your team gains in consistency and speed.',
  },
  ctaBtn: { pt: 'Vamos conversar', en: "Let's talk" },
  back: { pt: 'Voltar ao início', en: 'Back to home' },
  knowFlame: { pt: 'Conhecer o Flame', en: 'Discover Flame' },
}
