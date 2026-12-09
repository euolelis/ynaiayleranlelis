---
title: "Falha silenciosa: por que o sistema não avisou que o relatório saía zerado?"
seoTitle: "Falha silenciosa: o sistema não avisou"
description: "Um relatório operacional saiu zerado todo dia sem um erro no log. A lição de gestão sobre falhas silenciosas e a regra de ligar sintomas repetidos cedo."
date: 2026-12-09
category: "Gestão de Operações"
tags: ["#operacoes", "#governanca", "#setor-aereo"]
---

Porque, para o sistema, zero é um número válido. A integração que alimentava o dado parou de responder, o sistema gravou zero em todos os registros e seguiu gerando e entregando o relatório no horário, sem um erro no log. Quem percebeu foi quem recebia o relatório. Numa operação crítica do setor aéreo, esse foi o caso que mais me ensinou sobre o risco que não faz barulho: o sistema que falha e continua parecendo saudável.

## A reclamação chegou em partes

O relatório em questão sai todo dia para parceiros externos, que usam o dado em processos próprios. As reclamações não chegaram de uma vez. Chegaram espaçadas, de parceiros diferentes, por e-mail, cada uma para uma pessoa diferente do lado de cá. E cada uma foi tratada como dúvida pontual: confere esse registro, olha esse período.

Quando as evidências foram colocadas lado a lado, o quadro apareceu na hora: não era um caso, era o relatório inteiro. Todos os registros, de todos os parceiros, zerados. O problema não estava escondido. Estava espalhado.

## Zero não é erro, é dado

O sistema busca o dado numa integração com um parceiro. Quando a integração parou de responder, ele não registrou falha. Gravou zero e seguiu. Relatório gerado, relatório entregue, no horário de sempre. Pelo monitoramento, estava tudo em pé.

Essa é a natureza da falha silenciosa: ela não dispara alerta porque, do ponto de vista do sistema, nada deu errado. O dado existia na origem e chegava zerado no destino, e nenhuma peça do caminho achou que isso merecia um aviso. Quem paga a conta é quem recebe o dado.

## Sintoma parecido, problema diferente

Teve um complicador. Pouco antes, um caso parecido tinha entrado: alguns registros com valor zerado. O time investigou, achou uma regra de cálculo e corrigiu. Quando as novas reclamações chegaram, a primeira leitura foi a mais natural: é o mesmo caso, a correção já existe.

Só que "alguns registros" e "todos os registros" não são o mesmo problema. Um é regra de cálculo. O outro é integração. O sintoma era parecido, a escala era outra. Quando a escala do sintoma muda, a causa quase sempre mudou também. Responder sintoma novo com correção antiga é um dos erros mais comuns em sustentação de sistemas, e um dos mais caros, porque dá a sensação de que o assunto está tratado.

## A correção foi a parte fácil

Com o quadro completo, o diagnóstico foi direto: a causa estava na configuração de produção, não no código. Correção pequena. O time corrigiu, validou e subiu dentro de uma mudança que já estava planejada, com aprovação e janela, sem abrir exceção no processo. Enquanto a correção não subia, o cliente recebeu um contorno combinado para não deixar os parceiros sem o dado.

Conto esse pedaço porque é o padrão que eu cobro: quem investiga e resolve é o time, com critério, processo e ferramenta. Meu papel é dar prioridade, tirar bloqueio e manter o cliente informado. E, nesse caso, tirar uma lição que vale mais que a correção.

## O que virou regra

- Sintoma repetido vindo de mais de uma fonte é um incidente só. Abre no segundo aviso, com as evidências juntas, e não no quinto. Reclamação de parceiro sobre o mesmo relatório nunca mais é dúvida pontual.
- Integração que não responde gera erro, não zero. Zero é dado. Erro é alerta. Entrou na lista de ajustes do sistema, junto com um aviso de sanidade: todos os registros do dia zerados, o time fica sabendo antes do parceiro.
- Quando a escala do sintoma muda, a causa mudou. Correção antiga não explica sintoma novo. Confere antes de responder.
- Correção pequena com aprovação pendente pega carona em mudança já planejada. Processo de mudança existe para proteger a produção, não para ser contornado.

## Prevenir custa menos que diagnosticar

Falha silenciosa é o risco mais caro de uma operação crítica. Não pelo custo da correção, que costuma ser pequeno, mas pelo tempo em que o dado errado circula com cara de dado certo. E porque a conta chega primeiro no cliente, não no time.

Por isso o trabalho de quem lidera a operação não é diagnosticar rápido. É desenhar a operação para que o sistema reclame antes do cliente. Na prática, isso vira três perguntas que eu levo para cada integração sob minha responsabilidade: se esse parceiro parar de responder, o sistema avisa ou segue? Quem recebe esse dado percebe antes de nós? Quanto tempo passa entre o primeiro sinal e a abertura de um incidente?

Quem responde essas perguntas antes do problema aparecer troca horas de diagnóstico por minutos de prevenção. Diagnosticar rápido é bom. Não precisar diagnosticar é melhor.
