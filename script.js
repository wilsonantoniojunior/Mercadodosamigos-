// ===== FILTRAR CATEGORIA =====
function filtrarCategoria(categoria) {
  if (categoria === "Todos") {
    renderizar(itens);
  } else {
    const filtrados = itens.filter(item => item.categoria === categoria);
    renderizar(filtrados);
  }
}

// ===== MODAL DETALHES =====
function abrirModal(item) {
  const m = document.getElementById("modal");
  if (!m) return;

  m.style.display = "block";
  document.getElementById("modal-img").src = item.img;
  document.getElementById("modal-nome").innerText = item.nome;
  document.getElementById("modal-preco").innerText = "Preço: " + item.preco;
  document.getElementById("modal-estado").innerText = "Estado: " + item.estado;
  document.getElementById("modal-descricao").innerText = item.descricao;
  document.getElementById("btn-comprar").onclick = () => comprar(item.nome, item.preco);
}

function fecharModal() {
  const m = document.getElementById("modal");
  if (m) m.style.display = "none";
}

// ===== MODAL IMAGEM =====
function abrirImagem(src) {
  const m = document.getElementById("modalImagem");
  if (!m) return;
  m.style.display = "block";
  document.getElementById("imgGrande").src = src;
}

function fecharImagem() {
  const m = document.getElementById("modalImagem");
  if (m) m.style.display = "none";
}

// ===== MODAL CONTACTO =====
function abrircontacto() {
  const m = document.getElementById("modalcontacto");
  if (m) m.style.display = "block";
}

function fecharcontacto() {
  const m = document.getElementById("modalcontacto");
  if (m) m.style.display = "none";
}

// ===== MODAL VENDA =====
function abrirvenda() {
  const m = document.getElementById("modalvenda");
  if (m) m.style.display = "block";
}

function fecharvenda() {
  const m = document.getElementById("modalvenda");
  if (m) m.style.display = "none";
}

// ===== WHATSAPP =====
function comprar(nome, preco) {
  const texto = `Olá! Quero comprar o item: ${nome} – ${preco}`;
  const url = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}

// ===== FECHAR MODAIS CLICANDO FORA =====
window.onclick = function(event) {
  const modais = ["modal", "modalImagem", "modalcontacto", "modalvenda"];
  modais.forEach(id => {
    const m = document.getElementById(id);
    if (m && event.target === m) {
      m.style.display = "none";
    }
  });
};

// ===== PESQUISA =====
function pesquisarProduto() {
  const input = document.getElementById("barraPesquisa");
  if (!input) return;

  const texto = input.value.toLowerCase().trim();

  if (texto === "") {
    renderizar(itens);
    return;
  }

  const resultados = itens.filter(item =>
    item.nome.toLowerCase().includes(texto) ||
    item.descricao.toLowerCase().includes(texto) ||
    item.categoria.toLowerCase().includes(texto)
  );

  renderizar(resultados);
}

// ===== MOSTRAR / ESCONDER CATEGORIAS =====
function mostrarCategorias() {
  const categorias = document.getElementById("categorias");
  if (!categorias) return;

  if (categorias.style.display === "none" || categorias.style.display === "") {
    categorias.style.display = "block";
  } else {
    categorias.style.display = "none";
  }
}