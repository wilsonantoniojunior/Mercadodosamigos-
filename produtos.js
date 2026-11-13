const numeroWhats = "258858504106";

const itens = [
  {
    nome: "IPHONE 12",
    preco: "18 000 MZN",
    estado: "USADO - Em bom estado",
    img: "img/iphone12.jpg",
    descricao: "128GB, Face ID off, bateria 80%, sem rachas, fora da caixa.",
    categoria: "Eletrônicos"
  },
  {
    nome: "IPHONE X",
    preco: "7 000 MZN",
    estado: "USADO - Em bom estado",
    img: "img/iphonex.jpg",
    descricao: "256GB, boa bateria, Face ID off. Às vezes desliga ao efetuar chamada.",
    categoria: "Eletrônicos"
  },
  {
    nome: "CURRICULUM VITAE",
    preco: "200 / 300 MZN",
    estado: "Normal / Urgente",
    img: "img/Cv.jpg",
    descricao: "CVs feitos com diversos modelos e prontos a serem entregues dentro do prazo.",
    categoria: "Livros"
  },
  {
    nome: "DESIGN GRÁFICO",
    preco: "Consultar",
    estado: "Disponível",
    img: "img/design.jpg",
    descricao: "Criação de imagens, vídeos, logos e marcas. Contacte para mais informação.",
    categoria: "Serviços"
  },
  {
    nome: "TÉCNICO EM INFORMÁTICA",
    preco: "Consultar",
    estado: "Disponível",
    img: "img/ti.jpg",
    descricao: "Software, hardware, montagem, reparação, instalação de drivers e muito mais!",
    categoria: "Serviços"
  },
  {
    nome: "TXUNA WIL",
    preco: "A partir de 500 MT",
    estado: "Disponível",
    img: "img/txuna.jpg",
    descricao: "Empréstimo de dinheiro a partir de 500MT, 20 dias de reembolso. Consulte os T&C.",
    categoria: "Serviços"
  },
  {
    nome: "PLAYSTATION 5",
    preco: "40 000 MZN",
    estado: "NOVO",
    img: "img/play5.jpg",
    descricao: "1TB, 1 controlo, 2 jogos.",
    categoria: "Jogos"
  },
  {
    nome: "PLAYSTATION 5 DIGITAL",
    preco: "35 000 MZN",
    estado: "USADO - Excelente estado",
    img: "img/play5digital.jpg",
    descricao: "1TB, 1 controlo, 2 jogos.",
    categoria: "Jogos"
  }
];

// Renderiza os produtos
function renderizar(lista) {
  const catalogo = document.getElementById("catalogo");
  if (!catalogo) return;

  catalogo.innerHTML = "";

  if (lista.length === 0) {
    catalogo.innerHTML = "<p style='text-align:center;padding:30px;color:#666;'>Nenhum produto encontrado.</p>";
    return;
  }

  lista.forEach(item => {
    const card = document.createElement("div");
    card.className = "item";
// Badge de destaque
let badge = "";
if (item.destaque === "novidade") {
  badge = `<span class="badge badge-novidade">NOVIDADE</span>`;
} else if (item.destaque === "promocao") {
  badge = `<span class="badge badge-promocao">PROMOÇÃO</span>`;
}

card.innerHTML = `
  <div class="img-wrap">
    ${badge}
    <img src="\( {item.img}" alt=" \){item.nome}" onclick="abrirImagem('${item.img}')" onerror="this.src='logo.png'">
  </div>
  <h3>${item.nome}</h3>
  <p>${item.preco}</p>
  <button onclick='abrirModal(${JSON.stringify(item)})'>Ver detalhes</button>
`;
    card.innerHTML = `
      <img src="${item.img}" alt="${item.nome}" onclick="abrirImagem('${item.img}')" onerror="this.src='logo.png'">
      <h3>${item.nome}</h3>
      <p>${item.preco}</p>
      <button onclick='abrirModal(${JSON.stringify(item)})'>Ver detalhes</button>
    `;
    catalogo.appendChild(card);
  });
}

// Mostra todos os produtos ao carregar a página
document.addEventListener("DOMContentLoaded", function() {
  renderizar(itens);
});