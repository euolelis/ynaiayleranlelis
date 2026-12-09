---
title: "Relatório regulatório zerado por um mês: por que o sistema não avisou?"
seoTitle: "Relatório zerado: o sistema não avisou"
description: "Relatório regulatório de carga por voo saiu zerado para todos os aeroportos por um mês, sem erro no log. O que falhou no processo e o que virou padrão."
date: 2026-12-09
category: "Gestão de Incidentes"
tags: ["#operacoes", "#governanca", "#setor-aereo"]
---

Porque, para o sistema, zero é um número válido. A integração que entrega o peso de carga parou de responder, o sistema gravou zero em todos os voos e seguiu gerando e enviando o relatório todo dia, sem um erro no log. Quem percebeu foram as concessionárias de aeroporto, uma de cada vez, ao longo de seis semanas. Numa grande companhia aérea, esse foi o caso em que o time de sustentação aprendeu na prática que falha silenciosa é problema de processo antes de ser problema de código.

## Seis semanas de reclamação, nenhum incidente

O relatório em questão é o arquivo de carga por voo que a companhia aérea envia todo dia para as concessionárias de aeroporto. Elas usam esse dado para estatística de movimentação e para faturamento comercial. Em agosto, uma concessionária reclamou que os campos de carga vinham zerados. A partir de setembro, mais três. Cada uma por e-mail, cada uma para um analista diferente, cada uma tratada como dúvida.

Só no começo de outubro um analista do cliente juntou as evidências das quatro e abriu um chamado único: nenhum voo, de nenhum aeroporto, com carga desde o primeiro dia de setembro. Aí virou incidente. Seis semanas depois do primeiro e-mail.

## O zero que parecia dado

Na base operacional, a carga existia. Toneladas embarcadas numa única rota em quinze dias, dezenas de conhecimentos de transporte por voo. No relatório do mesmo voo, no mesmo dia: zero. Num único aeroporto, mais de cem relatórios do mês, todos zerados.

O sistema busca o peso de carga numa API do parceiro de carga. Quando essa chamada falhava, ele não registrava erro. Gravava zero e seguia. Para o sistema, relatório gerado era relatório entregue. Ninguém tinha desenhado um alarme para "todos os voos do dia com carga zero", porque ninguém imaginou que isso aconteceria sem um erro antes.

## Agosto não era setembro

Tinha um detalhe que atrapalhou. Em julho, um chamado parecido já tinha entrado: alguns voos com carga zerada. O time investigou, achou uma regra de cálculo errada, corrigiu em agosto e deixou em homologação para o cliente validar. Quando as reclamações de setembro chegaram, a resposta natural foi: o ajuste está pronto, aguardando janela de mudança para produção.

Só que "alguns voos" e "todos os voos de todos os aeroportos" não são o mesmo problema. Um é regra. O outro é integração. O sintoma era parecido, a escala era outra. Esse é o critério que faltou aplicar no primeiro e-mail de setembro: quando a escala do sintoma muda, a causa provavelmente mudou também. Correção antiga esperando janela não explica sintoma novo.

## O endereço que não existia mais

Com o chamado consolidado na mão, o teste mais barato foi chamar a API do parceiro de carga manualmente, com o mesmo endereço que produção usa. A chamada nem saiu: o nome do host não existia no DNS. Nem no DNS interno do cliente, nem no público. O domínio do parceiro existia. Aquele subdomínio, não.

E homologação funcionava. Motivo: desenvolvimento e homologação apontavam para um endereço, produção apontava para outro. Em agosto o endereço antigo ainda respondia. Em setembro, deixou de existir, e só produção ainda usava ele. Uma variável de configuração diferente entre ambientes, que ninguém tinha comparado porque "o código é o mesmo".

## Uma linha de configuração, duas semanas para subir

A correção era trocar o endereço em produção. Uma variável. Mas produção numa operação crítica não aceita variável trocada na mão: passa por release, aprovação de mudança e janela. Enquanto isso, o cliente mandou os totais de setembro por e-mail para a concessionária mais afetada, como contorno combinado. E o time encaixou a correção numa release de segurança que já estava agendada. Subiu junto, com validação em homologação e aprovação dos gates.

Governança de mudança parece lentidão quando você está com a causa na mão. Mas é a mesma governança que impede alguém de trocar uma variável errada numa sexta à noite. O que dá para fazer é não desperdiçar a espera: contorno combinado com o cliente, comunicação para as concessionárias e a correção dentro da próxima release que já ia sair.

## O reprocessamento achou outro bug

Corrigido o endereço, faltava regerar e reenviar um mês de relatórios. E o reprocessamento em lote achou um segundo bug: reprocessar e reenviar na mesma operação quebrava para uma concessionária, enquanto reenviar sozinho funcionava. O dev do sistema mapeou o caminho, reproduziu com teste automatizado, explicou a causa em linguagem de negócio, fechou estimativa antes de começar e subiu por janela de mudança própria.

Esse pedaço eu faço questão de contar porque é o padrão que eu quero: quem investiga e resolve é o time, com teste e com estimativa. Eu dou prioridade, tiro bloqueio e mantenho o cliente informado.

## O que virou padrão

- Mesmo sintoma em mais de um lugar é um incidente só. Reclamação de concessionária sobre o mesmo relatório não vira pergunta separada. Vira um chamado com todas as evidências juntas, no dia em que a segunda reclamação chega.
- Integração que não responde gera erro, não zero. Zero é dado. Erro é alerta. Essa regra entrou na lista de ajustes do sistema, junto com um aviso de sanidade: todos os voos do dia com carga zero, alguém do time fica sabendo antes da concessionária.
- Configuração de produção comparada com homologação faz parte do diagnóstico, antes de abrir código. Mesmo código, ambiente diferente, endereço diferente.
- Quando a escala do sintoma muda, a causa mudou. Correção antiga aguardando janela não explica sintoma novo.
- Correção pequena com janela de mudança pendente: procurar release já agendada para pegar carona, em vez de abrir mais uma aprovação.

## O que eu faria diferente

O teste manual da API e as consultas de DNS fui eu que rodei. De novo. Foi rápido e deu a evidência que o chamado precisava, mas o dev do sistema teria feito a mesma coisa em meia hora e saído do incidente sabendo diagnosticar isso sozinho. Meu lugar nesse caso era outro: juntar as quatro reclamações num incidente no primeiro dia de setembro, não esperar o cliente fazer isso em outubro.

E medir. Dias entre a primeira reclamação e o chamado consolidado. Dias entre a causa confirmada e a correção em produção. São os dois números que dizem se o processo melhorou na próxima vez. Sem eles, fica no "a gente aprendeu".
