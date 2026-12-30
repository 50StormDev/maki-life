# Arquitetura

A aplicação é React, Vite e TypeScript em modo strict. A configuração pública do Firebase vem de variáveis `VITE_`; segredos administrativos nunca pertencem ao cliente. Firebase Authentication é inicializado apenas com configuração completa, com persistência em memória. O modo emulador aponta apenas para `127.0.0.1`.

As regras locais do Firestore negam todas as leituras e escritas. Ainda não há acesso ao banco, modelo persistente, membership ou convite. Antes de permitir dados compartilhados, implementar provisionamento confiável, validação de dados e testes de regras com emulador, inclusive acesso direto por terceiros e privacidade entre parceiros.

Não há service worker nem cache offline de dados privados. Tema claro/escuro acompanha o sistema operacional; preferências individuais ainda não são persistidas.
