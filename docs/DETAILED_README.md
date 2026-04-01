Desafio Tecnico - Detalhes
==========================

Este documento apresenta uma visão mais detalhada da estrutura do projeto, componentes principais e fluxos de uso.

1. Estrutura de código (por áreas)
- app/ : Next.js App Router; layouts, rotas, e páginas principais da aplicação.
- src/ : Lógica de negócio, utilitários, hooks personalizados.
- components/ : Componentes React reutilizáveis (UI e lógica comum).
- public/ : Assets estáticos (imagens, ícones, fonts).
- styles/ : Estilos globais e tokens de design.
- tests/ : Casos de teste (unitários/integrados).
- docs/ : Documentação adicional, guias de uso, changelogs.
- README.md : Documentação do projeto (esta página).
- LICENSE : Licenca do projeto.
- .gitignore : Regras de ignorância de arquivos.
- .github/workflows/ci.yml : Configuração de CI (build/test).

2. Descrição de componentes-chave
- Header, Footer, Hero, e Cards: componentes UI reutilizáveis com props tipados.
- Theme-provider: gerenciamento de tema (se aplica). Implementa estados que afetam estilos globais.
- Hooks utilitários: use-mobile, use-toast, etc., para funcionalidade cross-cutting.

3. Fluxo de uso (desenvolvimento)
- Clone o repositório, instale dependências, rode o servidor de desenvolvimento, e verifique a aplicação.
- Os testes devem ser executados com npm test (se houver).
- Build para produção com npm run build e deploy no host escolhido.

4. Deploys e hosting
- Vercel/Netlify: sugestão de hosting com integração automática via GitHub.
- Docker (opcional): pode-se adicionar um Dockerfile para containerizar a aplicação.

5. Guia de contribuição
- Crie branches com o prefixo feat:, fix:, docs:, chore:, etc.
- Abra Pull Requests para o main (ou a branch definida).
- Certifique-se de que os testes passam e o build é concluido no CI.
