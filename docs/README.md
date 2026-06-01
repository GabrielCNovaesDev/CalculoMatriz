# Guia de Inicialização — Calculadora Matricial

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (já vem com o Node.js)

## Instalação

```bash
# Clone ou acesse a pasta do projeto
cd CalculoMatriz

# Instale as dependências
npm install
```

## Executando o projeto

```bash
# Modo desenvolvimento (com hot reload)
npm run dev
```

Acesse no navegador: **http://localhost:3000**

## Build de produção

```bash
# Gerar build otimizado
npm run build

# Iniciar servidor de produção
npm start
```

## Estrutura do projeto

```
src/
├── lib/
│   └── matrix.ts          # Lógica de cálculo (determinante, cofatores, adjunta, Gauss-Jordan)
├── components/
│   ├── MatrixInput.tsx    # Componente de entrada de matriz
│   └── MatrixDisplay.tsx  # Componente de exibição de matriz
└── app/
    ├── page.tsx           # Página inicial
    ├── inversa/
    │   └── page.tsx       # Calculadora de matriz inversa (método da adjunta)
    └── gauss-jordan/
        └── page.tsx       # Resolução de sistemas lineares (Gauss-Jordan)
```

## Funcionalidades

### Matriz Inversa (Método da Adjunta)

1. Defina o tamanho da matriz (n×n)
2. Preencha os valores
3. Clique em "Calcular Inversa"
4. O sistema exibe passo a passo: determinante → cofatores → adjunta → inversa

### Gauss-Jordan (Sistemas Lineares)

1. Defina o número de equações/variáveis
2. Preencha os coeficientes (A) e as constantes (b)
3. Clique em "Resolver Sistema"
4. O sistema exibe cada operação elementar até chegar na solução

## Tecnologias

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
