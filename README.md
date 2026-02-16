# Task App (Next.js 16 + Jest)

Aplicação simples de tarefas criada com **Next.js 16** e **React 19**, com foco em testes unitários de componentes e hooks.

## Tecnologias

- Next.js `16.1.6`
- React `19.2.3`
- TypeScript
- Jest + Testing Library
- Tailwind CSS 4

## Pré-requisitos

- Node.js 20+
- npm 10+

## Como rodar o projeto

1. Instale as dependências:

	`npm install`

2. Inicie o servidor de desenvolvimento:

	`npm run dev`

3. Acesse no navegador:

	[http://localhost:3000](http://localhost:3000)

## Scripts disponíveis

- `npm run dev` — inicia o ambiente de desenvolvimento
- `npm run build` — gera build de produção
- `npm run start` — inicia app em modo produção
- `npm run lint` — executa lint com ESLint
- `npm run test` — executa testes com Jest
- `npm run test:watch` — executa testes em modo watch

## Testes

Os testes estão configurados com:

- ambiente `jest-environment-jsdom`
- setup global em `jest.setup.ts`
- padrão de arquivos: `**/*.test.ts` e `**/*.test.tsx`

Principais arquivos de teste no projeto:

- `app/componenets/tests/NewTask.test.tsx`
- `app/componenets/tests/page.test.tsx`
- `app/componenets/tests/useTaskCounter.test.ts`

## Estrutura principal

`task-app/`

- `app/page.tsx` — página principal
- `app/componenets/NewTask/NewTask.tsx` — componente de criação de tarefa
- `app/componenets/hooks/useTaskCounter.ts` — hook para contagem de tarefas
- `app/componenets/lib/tasks.ts` — utilitários/modelo de tarefas
- `jest.config.ts` — configuração do Jest

> Observação: o diretório `componenets` está com esse nome no projeto (grafia atual mantida).

## Próximos passos sugeridos

- Adicionar testes para fluxos de erro e edge cases
- Cobertura de testes com relatório (`--coverage`)
- Pipeline CI para lint + testes automáticos
