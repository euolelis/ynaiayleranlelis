import type { LocaleContent } from './types';
import { faqItems } from '../data/faq';

export const ptBR: LocaleContent = {
  locale: 'pt-BR',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  pathPrefix: '',
  flag: 'br',
  languageName: 'Português (Brasil)',
  meta: {
    title: 'Ynaia Yleran Lelis | Operações e Entregas de Tecnologia',
    description:
      'O Ynaia Yleran Lelis (Lelis) lidera operações e entregas de tecnologia: sistemas críticos na aviação, produtos digitais do zero e IA aplicada a negócios.',
    jobTitle: 'Líder de Operações e Entregas de Tecnologia',
    ogImageAlt: 'Ynaia Yleran Lelis, Líder de Operações e Entregas de Tecnologia',
    personDescription:
      'O Ynaia Yleran Lelis é um profissional com mais de 15 anos em tecnologia, líder de operações e entregas de tecnologia atuando no ciclo completo: operação de sistemas críticos e gestão de contratos no setor aéreo, entrega ponta a ponta de produtos digitais do zero (como plataforma de esportes e projeto de energia solar) e consultoria paralela com IA aplicada ao atendimento e à rotina de empresas, com decisão final sempre no humano.',
  },
  ui: {
    mainNav: 'Navegação principal',
    navPillars: 'Pilares',
    navArticles: 'Artigos & Casos',
    navFaq: 'FAQ',
    themeToggle: 'Alternar tema claro/escuro',
    languageSwitcher: 'Idioma',
    allTag: '#todos',
  },
  hero: {
    name: 'Ynaia Yleran Lelis',
    paragraphs: [
      'Há mais de 15 anos garanto que a tecnologia trabalhe a favor do negócio, da criação de novos produtos até a operação de sistemas que não podem parar.',
      'Construo a ponte entre o que a empresa precisa e o que o time de tecnologia entrega. Meu trabalho é garantir que sistemas essenciais continuem no ar sem sustos, que novos projetos saiam do papel no prazo combinado e que a Inteligência Artificial entre na rotina para tirar trabalho repetitivo da equipe. Quem resolve no dia a dia é o time; meu papel é dar direção, processo, clareza nos números e manter clientes e operações funcionando com previsibilidade.',
    ],
  },
  cards: [
    { label: 'Experiência', text: 'Mais de 15 anos em tecnologia, operações e entrega' },
    { label: 'Operação atual', text: 'Sistemas críticos no setor aéreo: SLA, custo e time de sustentação' },
    { label: 'Projetos do zero', text: 'Apps e sistemas ponta a ponta (esportes e energia solar)' },
    { label: 'Consultoria & IA', text: 'IA aplicada ao atendimento e à rotina de negócios das empresas' },
  ],
  articles: {
    kicker: 'Artigos & Bastidores',
    title: 'Bastidores da Operação e Entregas',
    subtitle: 'O que acontece na prática tocando operação crítica, produtos do zero e IA aplicada a negócios.',
    items: [
      {
        date: '09 dez 2026',
        category: 'Gestão de Operações',
        title: 'Falha silenciosa: por que o sistema não avisou que o relatório saía zerado?',
        summary:
          'Um relatório operacional saiu zerado todo dia, no horário, e o sistema não registrou um erro. A lição de gestão sobre falhas silenciosas, a regra de ligar sintomas repetidos no segundo aviso e por que prevenir custa menos que diagnosticar.',
        tags: ['#operacoes', '#governanca', '#setor-aereo'],
        href: '/artigos/falha-silenciosa-sistema-nao-avisou/',
      },
      {
        date: '09 dez 2026',
        category: 'Gestão de Crise',
        title: 'Login falhando em três sistemas ao mesmo tempo: o problema é a aplicação?',
        summary:
          'Três sistemas de uma operação aérea sem login na mesma madrugada, com a mesma mensagem. Como provar com evidência que a aplicação não era a causa e devolver a crise para quem era dono dela, sem mexer em produção.',
        tags: ['#operacoes', '#governanca', '#setor-aereo'],
        href: '/artigos/login-caiu-em-tres-sistemas/',
      },
      {
        date: 'Em breve',
        category: 'Governança & Escopo',
        title: 'Bug ou melhoria? A briga clássica de quem toca contrato de sustentação de sistemas',
        summary:
          'Quando um comportamento existe há anos em produção e vira incidente urgente na sexta-feira. Como usar critério técnico para transformar retrabalho em proposta de melhoria sem queimar a relação com o cliente.',
        tags: ['#governanca', '#escopo', '#operacoes'],
      },
      {
        date: 'Em breve',
        category: 'Produtos do Zero',
        title: 'Do papel à produção: o que muda entre sustentar legado e entregar um app do zero',
        summary:
          'Lições práticas entregando uma plataforma de esportes e um projeto de energia solar ponta a ponta, controlando escopo, prazo e expectativa de negócio desde o dia um.',
        tags: ['#produtos-digitais', '#entregas', '#operacoes'],
      },
      {
        date: 'Em breve',
        category: 'IA & Legado',
        title: 'Como tiramos centenas de regras de negócio de um código legado sem documentação',
        summary:
          'Sistema antigo quase nunca tem manual atualizado. O que fizemos usando IA para mapear o comportamento real direto do código e parar de depender da memória de uma ou duas pessoas do time.',
        tags: ['#ia-aplicada', '#sistemas-legados'],
      },
      {
        date: 'Em breve',
        category: 'Negócios & IA',
        title: 'IA no atendimento e na rotina: o que funciona fora do laboratório',
        summary:
          'Na operação crítica de aviação e na consultoria paralela com empresas, alucinação custa caro. Como desenhar fluxos práticos mantendo a decisão final sempre no humano.',
        tags: ['#ia-aplicada', '#consultoria', '#setor-aereo'],
      },
    ],
  },
  pillars: {
    kicker: 'Ciclo completo',
    title: 'Os 3 pilares da entrega',
    items: [
      {
        number: '01',
        title: 'Operação crítica e gestão de contratos',
        subtitle: 'SLA, prazo, custo e escopo no lugar',
        description:
          'Na operação principal do setor aéreo, respondo para que sistemas críticos fiquem de pé e o contrato dê resultado todo mês. Cuido de SLA, prazo, custo, capacidade contratada, relatório mensal de resultados e alinhamento com a liderança do cliente. Conheço código, log e banco o bastante para priorizar, medir risco e separar bug de melhoria sem depender de tradução. Quem investiga e resolve é o time: eu estruturo a análise de causa raiz, tiro bloqueio e garanto que o aprendizado vire processo.',
        items: [
          'Gestão de SLA, prazo, custo, capacidade contratada e dimensionamento do time de sustentação',
          'Relatório mensal de resultados e conversa reta com a liderança do cliente',
          'Critério técnico para prioridade, risco, análise de causa raiz como processo e defesa de escopo',
        ],
      },
      {
        number: '02',
        title: 'Entrega de produtos digitais do zero',
        subtitle: 'Do levantamento de negócio até produção',
        description:
          'Com mais de 15 anos na área, minha experiência não fica só em manter legado rodando. Já liderei e entreguei aplicativos e sistemas completos do zero, conectando regra de negócio, arquitetura, time de desenvolvimento e prazo real de lançamento. Entre as entregas ponta a ponta estão uma plataforma de esportes e um projeto de energia solar.',
        items: [
          'Concepção, escopo, execução e entrada em produção de ponta a ponta',
          'Plataforma de esportes: produto digital construído do zero até o usuário final',
          'Projeto de energia solar: sistema desenhado para operação e controle real de negócio',
        ],
      },
      {
        number: '03',
        title: 'Liderança de negócios e IA aplicada',
        subtitle: 'Na operação crítica e na consultoria paralela',
        description:
          'Uso IA onde ela tira atrito da operação e gera resultado mensurável de negócio, com decisão final sempre no humano. Na operação crítica, estruturei o diagnóstico de chamados assistido por IA, a triagem de entrada entre bug e melhoria e o mapeamento de centenas de regras de negócio direto de código legado sem documentação. Em paralelo, toco uma consultoria ajudando empresas a colocar IA no atendimento e na rotina diária.',
        items: [
          'Diagnóstico de chamados assistido por IA e triagem de entrada, com decisão final sempre no humano',
          'Base de centenas de regras de negócio extraída do código, usada pelo time inteiro',
          'Consultoria paralela: IA aplicada no atendimento e na rotina operacional de empresas',
        ],
      },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Perguntas frequentes',
    items: faqItems,
  },
  allTags: [
    '#operacoes',
    '#governanca',
    '#produtos-digitais',
    '#ia-aplicada',
    '#consultoria',
    '#sistemas-legados',
    '#setor-aereo',
    '#escopo',
    '#entregas',
  ],
};
