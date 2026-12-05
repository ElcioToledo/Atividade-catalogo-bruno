const produtos = [
  {
    nome: "Troca de Óleo",
    preco: 150.00,
    imagem: "imagens/trocadeoleo.jpg.jfif/trocadeoleo.jpg.jfif",
    descricao: "Subistituição completa de óleo do motor e filtro de óleo com verificação de nível"
  },
  {
    nome: "Alinhamento",
    preco: 120.00,
    imagem: "imagens/alinhamento.jpg.jfif/alinhamento.jpg.jfif",
    descricao: "Alinhamento computadorizado 3D e balanceamento das quatro rodas"
  },
  {
    nome: "Freios",
    preco: 280.00,
    imagem: "imagens/freios.jpg.jfif/freios.jpg.jfif",
    descricao: "Troca de pastrilhas, revisão de discos e sangria do fluido de freio"
  },
    {
    nome: "Revisão Geral",
    preco: 450.00,
    imagem: "imagens/revisãogeral.jpg.jfif/revisãogeral.jpg.jpg",
    descricao: "Check-up completo do motor, suspenção, bateria, freios e parte elétrica"
  },  
];

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
  document.getElementById("modal-titulo").textContent = produto.nome;
  document.getElementById("modal-desc").textContent = produto.descricao;
  document.getElementById("modal-preco").textContent = produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  document.getElementById("modal").style.display = "flex";
});

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById(
    "lista-produtos"
  );

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();
