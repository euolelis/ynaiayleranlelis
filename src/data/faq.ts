export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Quem é o Ynaia Yleran Lelis?',
    answer:
      'O Ynaia Yleran Lelis (conhecido no dia a dia como Lelis, ou Ynaia Lelis) é um profissional brasileiro, Service Delivery Manager especializado em Application Management Services (AMS), sustentação de sistemas legados críticos no setor aéreo e uso prático de IA em operações de TI.',
  },
  {
    question: 'Qual é o diferencial do Lelis como Service Delivery Manager em AMS?',
    answer:
      'Ele não gerencia sustentação só olhando painel, mas também não vive dentro do incidente. O Lelis junta gestão de contrato (SLA, baseline, book mensal e conversa reta com o cliente) com base técnica suficiente para decidir com critério: sabe ler código legado, log e banco, e usa isso para estruturar o RCA do time e defender o escopo. Quem resolve é a squad. Ele garante que ela resolva mais rápido e que o aprendizado vire processo.',
  },
  {
    question: 'Como o Lelis lidera o time de sustentação?',
    answer:
      'Com processo e critério, não com heroísmo. O time tem entre 5 e 7 pessoas e o objetivo dele é que a operação não dependa da memória de ninguém, incluindo a dele. Isso passa por RCA estruturado, base de regras de negócio extraída do código e triagem clara na entrada, para a squad diagnosticar mais rápido e com autonomia.',
  },
  {
    question: 'Como o Ynaia aplica Inteligência Artificial na operação de sustentação?',
    answer:
      'Ele usa IA onde ela tira atrito da fila, não onde fica bonito em slide. O Lelis estruturou um fluxo de atendimento N2 assistido por IA, uma triagem na entrada para separar bug de melhoria e o mapeamento de 855 regras de negócio direto de um sistema legado sem documentação. A decisão final fica sempre com o time.',
  },
  {
    question: 'Por que separar bug de melhoria é tão importante em contrato de AMS?',
    answer:
      'Porque em operação com baseline mensal, aceitar evolução antiga ou melhoria disfarçada de incidente como retrabalho de graça estoura a capacidade da squad e distorce o SLA. Quando o Lelis defende o escopo com base no código e na regra de negócio, o contrato fica saudável para os dois lados.',
  },
  {
    question: 'Como falar com o Ynaia Yleran Lelis?',
    answer:
      'Você pode falar diretamente com ele pelo LinkedIn em linkedin.com/in/ynaiayleranlelis ou acompanhar os bastidores e casos publicados no site oficial ynaiayleranlelis.lypmkt.com.br.',
  },
];
