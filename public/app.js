const dados = [
  {
    id: 1,
    titulo: "Ouro Preto (MG)",
    descricao: "Card: Ouro Preto (MG)",
    conteudo: "Ouro Preto, primeira cidade brasileira reconhecida pela UNESCO, encanta pelo seu centro histórico repleto de arte barroca, igrejas imponentes e casarões coloniais. Foi o epicentro do ciclo do ouro e preserva ruas que contam a história do Brasil colonial.",
    categoria: "Turismo",
    imagem: "images/ouropreto.JPG"
  },
  {
    id: 2,
    titulo: "Olinda (PE)",
    descricao: "Card: Olinda (PE)",
    conteudo: "Olinda se destaca por sua arquitetura colonial preservada e pelo Carnaval, considerado Patrimônio Imaterial da Humanidade, onde música, cores e tradição se misturam em um espetáculo vibrante de alegria.",
    categoria: "Turismo",
    imagem: "images/olinda.jpg"
  },
  {
    id: 3,
    titulo: "Paraty (RJ)",
    descricao: "Card: Paraty (RJ)",
    conteudo: "Paraty, cidade histórica com ruas de pedra e casario colonial, é famosa por sua beleza natural e patrimônio cultural. Além das praias e cachoeiras, sedia a Festa Literária Internacional (Flip).",
    categoria: "Turismo",
    imagem: "images/paraty.JPG"
  },
  {
    id: 4,
    titulo: "São Luís (MA)",
    descricao: "Card: São Luís (MA)",
    conteudo: "São Luís impressiona com casarões coloniais, azulejos decorativos e ruas de paralelepípedo. A cidade mantém viva sua cultura tradicional, com música, dança e festivais que celebram séculos de história.",
    categoria: "Turismo",
    imagem: "images/saoluis.jpg"
  },
  {
    id: 5,
    titulo: "Salvador (BA)",
    descricao: "Card: Salvador (BA)",
    conteudo: "Salvador, primeira capital do Brasil, é um polo cultural vibrante. Seu centro histórico, o Pelourinho, preserva casarões e igrejas barrocas, enquanto a cultura afro-brasileira se manifesta na música e na gastronomia.",
    categoria: "Turismo",
    imagem: "images/salvador.jpg"
  },
  {
    id: 6,
    titulo: "Diamantina (MG)",
    descricao: "Card: Diamantina (MG)",
    conteudo: "Diamantina é conhecida por seu patrimônio cultural e arquitetura colonial. Suas ruas de pedra e festivais tradicionais oferecem uma autêntica experiência da história e cultura mineira.",
    categoria: "Turismo",
    imagem: "images/diamantina.jpg"
  },
  {
    id: 7,
    titulo: "Goiás (GO)",
    descricao: "Card: Goiás (GO)",
    conteudo: "Goiás preserva seu centro histórico com casarões e igrejas do século XVIII. É famosa pela Procissão do Fogaréu e pela atmosfera colonial que encanta os visitantes.",
    categoria: "Turismo",
    imagem: "images/goias.jpg"
  },
  {
    id: 8,
    titulo: "Alcântara (MA)",
    descricao: "Card: Alcântara (MA)",
    conteudo: "Alcântara é uma cidade histórica com ruas de pedra, igrejas e casarões coloniais. Suas festas e tradições mantêm viva a herança cultural brasileira.",
    categoria: "Turismo",
    imagem: "images/alcantara.jpg"
  }
];

const container = document.getElementById('cards-container');

dados.forEach(item => {
  const card = document.createElement('div');
  card.classList.add('col-12', 'col-sm-6', 'col-lg-4', 'd-flex', 'justify-content-center');

  card.innerHTML = `
    <div class="card h-100" style="width: 22rem;">
      <img src="${item.imagem}" class="card-img-top" alt="${item.titulo}">
      <div class="card-body text-center">
        <p class="card-title fw-bold">${item.titulo}</p>
        <p class="card-text">${item.conteudo}</p>
      </div>
    </div>
  `;

  container.appendChild(card);
});
