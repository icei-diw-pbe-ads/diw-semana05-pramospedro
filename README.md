# Trabalho Prático 05 - Semanas 7 e 8

**Páginas de detalhes dinâmicas**

Nessa etapa, vamos evoluir o trabalho anterior, acrescentando a página de detalhes, conforme o  projeto escolhido. Imagine que a página principal (home-page) mostre um visão dos vários itens que existem no seu site. Ao clicar em um item, você é direcionado pra a página de detalhes. A página de detalhe vai mostrar todas as informações sobre o item do seu projeto. seja esse item uma notícia, filme, receita, lugar turístico ou evento.

Leia o enunciado completo no Canvas. 

**IMPORTANTE:** Assim como informado anteriormente, capriche na etapa pois você vai precisar dessa parte para as próximas semanas. 

**IMPORTANTE:** Você deve trabalhar e alterar apenas arquivos dentro da pasta **`public`,** mantendo os arquivos **`index.html`**, **`styles.css`** e **`app.js`** com estes nomes, conforme enunciado. Deixe todos os demais arquivos e pastas desse repositório inalterados. **PRESTE MUITA ATENÇÃO NISSO.**

## Informações Gerais

- Nome: Pedro Henrique De Oliveira Ramos
- Matricula: 906453
- Proposta de projeto escolhida: Lugares e Experiências
- Breve descrição sobre seu projeto: Site que mostra ao usuário ideias de passeios em cidades históricas reconhecidas pela UNESCO.

## Print da Home-Page

[!Home  page](./public/images/Homepage.jpeg)

## Print da página de detalhes do item

[!Detalhes](./public/images/Detalhes.jpeg)

## Cole aqui abaixo a estrutura JSON utilizada no app.js

```javascript
const dados = [
  {
    id: 1,
    titulo: "Ouro Preto (MG)",
    descricao: "Card: Ouro Preto",
    conteudo: "Ouro Preto, primeira cidade brasileira reconhecida pela UNESCO, encanta pelo seu centro histórico repleto de arte barroca, igrejas imponentes e casarões coloniais. Foi o epicentro do ciclo do ouro e preserva ruas que contam a história do Brasil colonial.",
    imagem: "images/ouropreto.JPG"
  },
  {
    id: 2,
    titulo: "Olinda (PE)",
    descricao: "Card: Olinda",
    conteudo: "Olinda se destaca por sua arquitetura colonial preservada e pelo Carnaval, considerado Patrimônio Imaterial da Humanidade, onde música, cores e tradição se misturam em um espetáculo vibrante de alegria.",
    imagem: "images/olinda.jpg"
  },
  {
    id: 3,
    titulo: "Paraty (RJ)",
    descricao: "Card: Paraty",
    conteudo: "Paraty, cidade histórica com ruas de pedra e casario colonial, é famosa por sua beleza natural e patrimônio cultural. Além das praias e cachoeiras, sedia a Festa Literária Internacional (Flip).",
    imagem: "images/paraty.JPG"
  },
  {
    id: 4,
    titulo: "São Luís (MA)",
    descricao: "Card: São Luís",
    conteudo: "São Luís impressiona com casarões coloniais, azulejos decorativos e ruas de paralelepípedo. A cidade mantém viva sua cultura tradicional, com música, dança e festivais que celebram séculos de história.",
    imagem: "images/saoluis.jpg"
  },
  {
    id: 5,
    titulo: "Salvador (BA)",
    descricao: "Card: Salvador",
    conteudo: "Salvador, primeira capital do Brasil, é um polo cultural vibrante. Seu centro histórico, o Pelourinho, preserva casarões e igrejas barrocas, enquanto a cultura afro-brasileira se manifesta na música e na gastronomia.",
    imagem: "images/salvador.jpg"
  },
  {
    id: 6,
    titulo: "Diamantina (MG)",
    descricao: "Card: Diamantina",
    conteudo: "Diamantina é conhecida por seu patrimônio cultural e arquitetura colonial. Suas ruas de pedra e festivais tradicionais oferecem uma autêntica experiência da história e cultura mineira.",
    imagem: "images/diamantina.jpg"
  },
  {
    id: 7,
    titulo: "Goiás (GO)",
    descricao: "Card: Goiás",
    conteudo: "Goiás preserva seu centro histórico com casarões e igrejas do século XVIII. É famosa pela Procissão do Fogaréu e pela atmosfera colonial que encanta os visitantes.",
    imagem: "images/goias.jpg"
  },
  {
    id: 8,
    titulo: "Alcântara (MA)",
    descricao: "Card: Alcântara",
    conteudo: "Alcântara é uma cidade histórica com ruas de pedra, igrejas e casarões coloniais. Suas festas e tradições mantêm viva a herança cultural brasileira.",
    imagem: "images/alcantara.jpg"
  }
];
```