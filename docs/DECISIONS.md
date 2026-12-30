# Decisões

- LifeOS é provisório; a identidade pode mudar.
- A primeira entrega não habilita Firestore: negar tudo é mais seguro que publicar regras de membership incompletas.
- A sessão usa memória, sem persistência offline de dados privados. Esta decisão é reversível após definição explícita da política offline.
- Contas são provisionadas fora do aplicativo; convite, limite de membros e recuperação de conta ainda precisam de projeto e testes.
- Nenhum Firebase real, serviço pago ou deploy é presumido.
