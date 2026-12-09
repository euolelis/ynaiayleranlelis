---
title: "Login falhando em três sistemas ao mesmo tempo: o problema é a aplicação?"
seoTitle: "Login caiu em três sistemas de uma vez"
description: "Três sistemas de uma operação aérea sem login na mesma madrugada. Como provar com evidência que a aplicação não era a causa e devolver a crise ao dono certo."
date: 2026-12-09
category: "Gestão de Crise"
tags: ["#operacoes", "#governanca", "#setor-aereo"]
---

Quase nunca. Quando três sistemas diferentes param de autenticar na mesma hora, com a mesma mensagem, o suspeito é o que eles compartilham, não o código de cada um. Nesta crise, numa grande companhia aérea, o trabalho do time de sustentação foi provar isso rápido, com evidência, e devolver o problema para quem era dono dele.

## A madrugada em que o login parou

Sexta-feira, começo de madrugada. O sistema de posicionamento de aeronaves e dois portais operacionais param de aceitar login. O gestor de operação reporta. O provedor de identidade conclui a autenticação normalmente, e na etapa seguinte a aplicação devolve erro de autenticação externa. Nos logs, timeout de 30 segundos. Intermitente. Em homologação, o login funcionava.

Para quem está na mesa de operação, não importa qual sistema caiu primeiro. Importa que ninguém consegue entrar.

## O primeiro sinal: três sistemas, uma mensagem

Três sistemas com o mesmo sintoma, na mesma hora, não é coincidência. É dependência compartilhada. Os três autenticam pela mesma API de autenticação, que por sua vez chama o provedor de identidade. Antes de abrir o código de qualquer um deles, a pergunta certa era: o que esses três têm em comum?

Esse é o critério mais barato que existe numa sala de crise, e o mais ignorado. A tendência é cada time olhar para o seu sistema. Alguém precisa olhar para o que está entre eles.

## Tirar a aplicação da mesa de suspeitos, com evidência

Numa crise de infra do cliente, o papel da sustentação não é achar a causa. É provar rápido o que não é a causa, para a sala parar de olhar para a aplicação. A gente fez isso em quatro passos, todos baratos:

- Produção contra homologação. Em homologação o login funcionava. Mesmo código, ambiente diferente. Primeiro sinal de que o problema não estava na aplicação.
- Saúde da API de autenticação, com o time de infra: instâncias saudáveis no cluster, nenhuma alteração recente, nenhum erro relevante nos logs.
- Rastreio do fluxo de login na ferramenta de observabilidade, junto com o dev do portal: a chamada de saída da API para o provedor de identidade estourava o timeout de 30 segundos. A falha estava na saída, não no código.
- Firewall, com a segurança do cliente: nenhum bloqueio para o provedor de identidade.

Com essas quatro evidências na mão, a aplicação saiu da mesa de suspeitos. Por escrito, no chamado, para a liderança do cliente ler.

## Fato é fato, hipótese é hipótese

Causa provável: instabilidade na resolução de DNS na nuvem do cliente, que afetou o cluster. O fornecedor de infra do cliente confirmou que o problema existia desde a madrugada e tinha atingido outros clientes da mesma nuvem. Mas ninguém na sala tinha um laudo do provedor da nuvem dizendo isso.

Então no chamado ficou escrito assim: causa provável, não confirmada. Parece detalhe. Não é. Numa análise de causa raiz, afirmar o que você não provou custa credibilidade na próxima crise. Hipótese boa se escreve como hipótese.

## Devolver a crise para o dono certo

Com a aplicação descartada e a causa apontando para a nuvem, a crise mudou de dono. O fornecedor de infra e a infra do cliente abriram chamado com o provedor da nuvem. A sustentação saiu da investigação de DNS, que não é nossa, e ficou no que é nosso: validar com a mesa de operação quando o acesso voltou e confirmar o login em produção.

Isso é governança de contrato, não burocracia. Se o time de sustentação absorve a investigação de infra do cliente, o contrato paga pela instabilidade de uma nuvem que ele não opera. Dizer "isso não é nosso" com evidência na mão é parte do trabalho.

## Nenhuma alteração em produção

Normalizou sozinho quando a resolução de DNS voltou. Zero mudança no sistema. Parece óbvio, mas numa sala de crise a pressão para fazer alguma coisa é enorme. Mexer na aplicação sem evidência teria criado um segundo problema e sujado a análise do primeiro.

## O certificado expirado que não era a causa

No meio da análise apareceu um certificado expirado havia meses no registro da aplicação no provedor de identidade. Risco real. Mas não era a causa: o login vinha funcionando com ele expirado esse tempo todo.

Entrou no chamado como ponto de atenção separado, com a frase "não é a causa" escrita. Vira um item próprio, com dono e prazo. Misturar isso na análise da crise ia confundir a liderança do cliente e atrasar a renovação.

## O que fica de padrão

- Atualização de crise em cinco blocos: sintoma, atuação, causa provável, normalização e status. Foi o formato usado nesse chamado e é o que o time passa a usar, não só eu.
- Mapa de dependência de autenticação no runbook de crise. Login falhando em mais de um sistema: olhar primeiro a API de autenticação e a saída para o provedor de identidade, antes de abrir qualquer código.
- Ponto de atenção que não é causa vira chamado próprio, fora da crise.

## O que eu faria diferente

Nessa crise, eu mesmo rodei boa parte do rastreio: o teste de produção contra homologação e a análise do fluxo na observabilidade. Deu certo, e foi rápido. Mas não deixou ninguém do time mais preparado para a próxima crise de login. Na próxima, o dev do sistema roda o teste e o rastreio, e eu fico com o que só eu faço: coordenar infra, fornecedor, segurança e operação, e manter a liderança do cliente informada.

Outra coisa: separar na ponta do lápis as horas de apoio a uma crise de infra do cliente das horas de sustentação da aplicação. Se isso não está separado, o contrato acabou de pagar pela instabilidade da nuvem.

E uma pergunta que ficou aberta. Não teve IA nessa crise. O assistente de IA que a gente usa no diagnóstico de chamados teria apontado "três sistemas, mesma API de autenticação" antes de mim? Não sei. Vale testar na próxima, porque é exatamente o tipo de padrão que ele deveria pegar.
