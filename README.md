# Site do Evilis Glenio

[![Next.js](https://img.shields.io/badge/Next.js-16-15161B)](https://nextjs.org) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3B5954)](https://www.typescriptlang.org)

Meu portfólio, no ar em **[evilis-glenio-app.vercel.app](https://evilis-glenio-app.vercel.app)**.

![Abertura do site: uma mesa de trabalho à noite, de frente para o Morro do Careca, em Natal](src/app/opengraph-image.png)

A página começa de noite, na minha mesa, e termina com o sol nascendo no mesmo mar. No meio estão os meus trabalhos, como uma mudança entra no código, o que eu uso e a minha trajetória.

## Como rodar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`. Para mostrar os botões de e-mail, copie `.env.example` para `.env.local` e preencha `CONTATO_EMAIL`.

## Por dentro do código

| Pasta                   | O que tem                                                |
| ----------------------- | -------------------------------------------------------- |
| `src/conteudo`          | Os textos: trabalhos, processo, tecnologias e trajetória |
| `src/componentes`       | Uma seção da página por arquivo                          |
| `src/componentes/cenas` | As ilustrações, em SVG                                   |
| `src/app/globals.css`   | O visual da página                                       |
| `src/app/cenas.css`     | O movimento das ilustrações                              |

- As animações são só CSS e param para quem prefere menos movimento.
- A página é estática. O único JavaScript escrito para ela é o botão "Ver mais quatro trabalhos".

## Licença

MIT. Pode usar como base para o seu.
