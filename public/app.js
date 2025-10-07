// Dados dos passeios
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

// Função para criar cards na home
function montarHome() {
  const container = document.querySelector('.row');
  if (!container) return;

  dados.forEach(item => {
    const col = document.createElement('div');
    col.className = "col-12 col-sm-6 col-lg-4 d-flex justify-content-center";

    col.innerHTML = `
      <a href="detalhes.html?id=${item.id}" class="text-decoration-none text-dark">
        <div class="card h-100" style="width: 22rem;">
          <img src="${item.imagem}" class="card-img-top" alt="${item.titulo}">
          <div class="card-body text-center">
            <p class="card-title fw-bold">${item.titulo}</p>
            <p class="card-text">${item.conteudo}</p>
          </div>
        </div>
      </a>
    `;

    container.appendChild(col);
  });
}

// Função para pegar parâmetro da URL
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Função para montar página de detalhes
function montarDetalhes() {
  const detalhesContainer = document.getElementById('detalhes-container');
  if (!detalhesContainer) return;

  const id = getQueryParam('id');
  const item = dados.find(d => d.id == id);

  if (item) {
    detalhesContainer.innerHTML = `
      <div class="card mx-auto" style="max-width: 700px;">
        <img src="${item.imagem}" class="card-img-top" alt="${item.titulo}">
        <div class="card-body">
          <h2 class="card-title fw-bold">${item.titulo}</h2>
          <p class="card-text">${item.conteudo}</p>
          <a href="index.html" class="btn btn-primary mt-3">Voltar</a>
        </div>
      </div>
    `;
  } else {
    detalhesContainer.innerHTML = `<p class="text-center">Item não encontrado.</p>`;
  }
}

// Detecta em qual página estamos e chama a função correta
if (document.querySelector('.row')) {
  montarHome();
} else if (document.getElementById('detalhes-container')) {
  montarDetalhes();
}
