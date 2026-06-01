# Calculadora Matricial

Projeto da disciplina de Álgebra Linear — Prof. Elton Franceschi.

Aplicação web que calcula:

- **Matriz Inversa** pelo método da adjunta (menores, cofatores, determinante e adjunta).
- **Sistemas Lineares** pelo método de Gauss-Jordan (com pivoteamento parcial).

Ambas as ferramentas exibem o **passo a passo** completo de cada operação.

## Tecnologias

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run build
npm start
```

## Deploy na Vercel

O projeto está pronto para deploy direto na Vercel, sem nenhuma configuração extra:

1. Faça push do repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. A Vercel detecta o Next.js automaticamente — basta clicar em **Deploy**.

Estrutura do código de cálculo: [src/lib/matrix.ts](src/lib/matrix.ts).
