# LifeOS (nome provisório)

Fundação inicial de um planner privado para duas pessoas. **Ainda não está pronto para uso com dados reais**: o vínculo familiar, a autorização por membro e os módulos do produto não estão implementados. Consulte [STATUS](docs/STATUS.md) antes de usar.

## Desenvolvimento

Requer Node.js 24 e npm. Execute `npm ci` e `npm run dev`. Sem configuração Firebase, a aplicação mostra instruções em vez da tela de login.

Para experimentar autenticação local, copie `.env.example` para `.env.local` e configure os valores de um projeto **demo** Firebase (sem credenciais administrativas). Defina `VITE_USE_FIREBASE_EMULATOR=true`, instale o Firebase CLI separadamente e execute `firebase emulators:start --project demo-lifeos`. Habilite e provisione usuários de e-mail/senha no emulador; o aplicativo não cria contas. Use o mesmo project ID na configuração e no comando. Não use credenciais reais no emulador.

O acesso ao Firestore está negado para todos nas regras locais. O aplicativo ainda não lê nem grava dados de planner. Nenhum projeto Firebase real é criado ou alterado por este repositório. Não faça deploy para produção enquanto membership e regras não forem implementados e testados.

## Verificações

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Não há ainda exportação, backup, instalação PWA ou procedimento de deploy de produção. A sessão de autenticação é mantida apenas em memória e não persiste após recarregar a página.
