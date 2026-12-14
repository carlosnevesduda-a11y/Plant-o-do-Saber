# Plantão do Saber — site oficial

Site institucional de página única do **Plantão do Saber** (@plantaodosaber.ofc).
Saúde explicada sem complicação.

Conteúdo educativo e informativo. Não substitui avaliação, diagnóstico ou
orientação de um profissional de saúde.

## Estrutura

```
Plantao-do-Saber/
├── index.html      → estrutura e textos da página
├── style.css       → identidade visual (cores, fontes, responsividade)
├── script.js       → biblioteca de publicações, filtros, pesquisa e menu
├── README.md       → este arquivo
└── assets/
    ├── logo.svg    → logo vetorial (favicon)
    └── logo.jpg    → logo original da página (referência)
```

## Como abrir localmente

**Jeito mais simples:** dê dois cliques no arquivo `index.html` — ele abre no
navegador e funciona sem internet (só as fontes do Google precisam de conexão;
sem elas, o site usa fontes alternativas do sistema).

**Com servidor local (recomendado para testar):**

```bash
cd Plantao-do-Saber
python3 -m http.server 8000
```

Depois abra http://localhost:8000 no navegador. Para parar, `Ctrl + C`.

## Como publicar gratuitamente no GitHub Pages

1. Crie uma conta gratuita em https://github.com (se ainda não tiver).
2. Clique em **New repository** e crie um repositório público chamado
   `Plantao-do-Saber`.
3. Na página do repositório, clique em **uploading an existing file** e envie
   `index.html`, `style.css`, `script.js`, `README.md` e a pasta `assets/`
   (com `logo.svg` e `logo.jpg`). Confirme com **Commit changes**.
4. Vá em **Settings → Pages**.
5. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
6. Em **Branch**, selecione `main` e a pasta `/ (root)`. Clique em **Save**.
7. Aguarde 1–2 minutos e recarregue a página de Settings → Pages: o endereço
   público aparece no topo, no formato
   `https://SEU-USUARIO.github.io/Plantao-do-Saber/`.
8. Cole esse endereço no campo de site/link da bio do Instagram
   (@plantaodosaber.ofc → Editar perfil → Links).

Para atualizar o site depois, basta editar o arquivo no GitHub (ou reenviar)
e fazer commit — o GitHub Pages republica sozinho.

## Como adicionar uma nova publicação

Abra o `script.js` e adicione um novo objeto **no início** do array `posts`
(assim ele aparece primeiro na biblioteca), seguindo o modelo:

```js
const posts = [
  {
    title: "Título da publicação",
    category: "Notícias de saúde",
    description: "Descrição curta do conteúdo.",
    date: "15/12/2026",
    url: "https://www.instagram.com/p/CODIGO/"
  },
  // ... publicações anteriores
];
```

Regras rápidas:

- **category** precisa ser exatamente uma destas quatro (senão o filtro não
  encontra): `Remédios e cuidados`, `Doenças e ciência`,
  `Notícias de saúde`, `Cérebro e hábitos`.
- Não esqueça a **vírgula** depois de `}` ao adicionar no meio da lista.
- A pesquisa do site busca no título e na descrição, então escreva palavras
  que as pessoas procurariam.

## Identidade visual

- Azul-marinho `#1A2A5E` · Verde-azulado `#1F6B6B` · Aqua `#54E9E2`
- Branco `#FFFFFF` · Cinza azulado `#B9C5D9`
- Títulos: Montserrat ExtraBold · Textos: Inter
