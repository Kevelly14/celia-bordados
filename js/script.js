/* Interações da vitrine: estado local, WhatsApp e foco ficam centralizados para evitar divergências. */
const produtos = [
  {
    id: "sousplat",
    nome: "Sousplat personalizado",
    categoria: "Presentes",
    filtros: ["todos", "presentes", "personalizados"],
    imagem: "assets/Sousplat.jpg",
    preco: "A partir de R$ 45,00",
    descricao: "Bordado que transforma a mesa em uma ocasião especial.",
    detalhe:
      "Sousplat personalizado para compor a mesa com nome, tema ou desenho escolhido por você.",
  },
  {
    id: "toalha",
    nome: "Toalha de banho",
    categoria: "Toalhas",
    filtros: ["todos", "toalhas", "presentes"],
    imagem: "assets/toalha_banho.jpg",
    preco: "A partir de R$ 140,00",
    descricao: "Uma toalha com bordado pensado para presentear.",
    detalhe:
      "Toalha de banho personalizada com a toalha inclusa. Jogo com 2 unidades por R$ 250,00.",
  },
  {
    id: "camiseta",
    nome: "Camiseta com logo",
    categoria: "Personalizados",
    filtros: ["todos", "personalizados"],
    imagem: "assets/logo_camiseta.jpg",
    preco: "A partir de R$ 35,00",
    descricao: "Sua marca aplicada em camisetas personalizadas.",
    detalhe:
      "Camisetas com logo personalizada: R$ 35,00 por unidade; acima de 10 unidades, R$ 30,00 por unidade.",
  },
  {
    id: "pano",
    nome: "Pano de prato",
    categoria: "Panos",
    filtros: ["todos", "panos", "presentes"],
    imagem: "assets/pano_de_prato.jpg",
    preco: "A partir de R$ 35,00",
    descricao: "Detalhes bordados para deixar a casa com a sua cara.",
    detalhe:
      "Pano de prato personalizado com tema, nome ou referência visual enviada no atendimento.",
  },
  {
    id: "kit-bebe",
    nome: "Kit fraldinhas de boca",
    categoria: "Bebê",
    filtros: ["todos", "bebê", "kits", "presentes"],
    imagem: "assets/fralda_de_boca.jpg",
    preco: "A partir de R$ 75,00",
    descricao: "Kit com 3 fraldinhas de boca personalizadas.",
    detalhe:
      "Kit com 3 fraldinhas de boca personalizadas, ideal para montar um presente de bebê.",
  },
  {
    id: "kit-ombro",
    nome: "Kit para bebê",
    categoria: "Kits",
    filtros: ["todos", "bebê", "kits", "presentes"],
    imagem: "assets/kit_fralda_ombro_boca_e_toalha_de_capuz.jpg",
    preco: "A partir de R$ 270,00",
    descricao: "Fralda de ombro, 3 fraldinhas e toalha com capuz.",
    detalhe:
      "Kit com 1 fralda de ombro, 3 fraldinhas de boca e toalha com capuz.",
  },
  {
    id: "kit-ombro-boca",
    nome: "Kit ombro e boca",
    categoria: "Kits",
    filtros: ["todos", "bebê", "kits"],
    imagem: "assets/kit_fralda_boca_e_ombro.jpg",
    preco: "A partir de R$ 150,00",
    descricao: "Fralda de ombro e 2 fraldinhas de boca.",
    detalhe: "Kit com 1 fralda de ombro e 2 fraldinhas de boca personalizadas.",
  },
  {
    id: "kit-ombro-3",
    nome: "Kit 3 fraldas de ombro",
    categoria: "Bebê",
    filtros: ["todos", "bebê", "kits"],
    imagem: "assets/kit_fralda_de_ombro.jpg",
    preco: "A partir de R$ 75,00/un.",
    descricao: "Fraldas de ombro 70 × 70 cm para o dia a dia.",
    detalhe:
      "Kit com 3 fraldas de ombro de 70 × 70 cm, a partir de R$ 75,00 por unidade.",
  },
];

const corpo = document.body;
const cabecalho = document.querySelector("[data-cabecalho]");
const menuBotao = document.querySelector(".botao-menu");
const navegacao = document.querySelector("#navegacao");
const modal = document.querySelector("[data-modal]");
let elementoAnterior = null;
const seletoresFoco =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Animate.css: anima cada bloco somente uma vez ao entrar na tela. */
function observarAnimacoes() {
  const elementos = document.querySelectorAll(
    "[data-animacao]:not([data-animacao-observada])",
  );
  if (!elementos.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elementos.forEach((elemento) =>
      elemento.setAttribute("data-animacao-observada", "true"),
    );
    return;
  }

  document.documentElement.classList.add("animacoes-ativas");

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const elemento = entrada.target;
        elemento.classList.add("animate__animated", elemento.dataset.animacao);
        elemento.setAttribute("data-animacao-observada", "true");
        observador.unobserve(elemento);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -5% 0px" },
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}

function abrirMenu() {
  navegacao.classList.add("navegacao--aberta");
  menuBotao.classList.add("botao-menu--aberto");
  menuBotao.setAttribute("aria-expanded", "true");
  menuBotao.setAttribute("aria-label", "Fechar menu");
  navegacao.querySelector("a").focus();
}
function fecharMenu() {
  navegacao.classList.remove("navegacao--aberta");
  menuBotao.classList.remove("botao-menu--aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
}
menuBotao.addEventListener("click", () =>
  navegacao.classList.contains("navegacao--aberta")
    ? fecharMenu()
    : abrirMenu(),
);
navegacao.addEventListener("click", (evento) => {
  if (evento.target.matches("a")) fecharMenu();
});
window.addEventListener(
  "scroll",
  () => cabecalho.classList.toggle("cabecalho--fixo", window.scrollY > 20),
  { passive: true },
);

function mensagemWhatsApp(nome = "") {
  return `Olá, Célia! Gostaria de solicitar um orçamento para${nome ? `:\nProduto: ${nome}` : " um bordado personalizado"}.\nQuantidade:\nPersonalização:\nData em que preciso:\nGostaria de saber o valor e o prazo, por favor.`;
}
function abrirWhatsApp(nome = "") {
  const telefone = "5511964062129";
  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(mensagemWhatsApp(nome))}`,
    "_blank",
    "noopener,noreferrer",
  );
}
document.querySelectorAll("[data-whatsapp]").forEach((link) =>
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirWhatsApp();
  }),
);

function renderizarProdutos(filtro = "todos") {
  const grade = document.querySelector("[data-grade-produtos]");
  const filtrados = produtos.filter((produto) =>
    produto.filtros.includes(filtro),
  );
  document.querySelector("[data-mensagem-vazia]").hidden = filtrados.length > 0;
  grade.innerHTML = filtrados
    .map(
      (produto) => `<article class="produto" data-animacao="animate__fadeInUp">
    <div class="produto__imagem"><img src="${produto.imagem}" alt="${produto.nome}" loading="lazy"></div>
    <p class="produto__categoria">${produto.categoria}</p><h3>${produto.nome}</h3><p class="produto__descricao">${produto.descricao}</p>
    <div class="produto__rodape"><p class="produto__preco">${produto.preco}<small>valor estimado</small></p><div class="produto__acoes"><button class="produto__detalhes" type="button" data-produto="${produto.id}">Ver detalhes</button><button class="produto__whatsapp" type="button" data-produto-whatsapp="${produto.id}" aria-label="Pedir orçamento de ${produto.nome}"><img src="assets/whatsapp.svg" alt=""></button></div></div>
  </article>`,
    )
    .join("");
  grade
    .querySelectorAll("[data-produto]")
    .forEach((botao) =>
      botao.addEventListener("click", () =>
        abrirModal(
          produtos.find((produto) => produto.id === botao.dataset.produto),
        ),
      ),
    );
  grade
    .querySelectorAll("[data-produto-whatsapp]")
    .forEach((botao) =>
      botao.addEventListener("click", () =>
        abrirWhatsApp(
          produtos.find(
            (produto) => produto.id === botao.dataset.produtoWhatsapp,
          ).nome,
        ),
      ),
    );
  observarAnimacoes();
}
document.querySelectorAll("[data-filtro]").forEach((botao) =>
  botao.addEventListener("click", () => {
    document.querySelectorAll("[data-filtro]").forEach((item) => {
      item.classList.remove("filtro--ativo");
      item.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("filtro--ativo");
    botao.setAttribute("aria-pressed", "true");
    renderizarProdutos(botao.dataset.filtro);
  }),
);

function abrirModal(produto) {
  if (!produto) return;
  elementoAnterior = document.activeElement;
  modal.querySelector("[data-modal-imagem]").src = produto.imagem;
  modal.querySelector("[data-modal-imagem]").alt = produto.nome;
  modal.querySelector("[data-modal-titulo]").textContent = produto.nome;
  modal.querySelector("[data-modal-categoria]").textContent = produto.categoria;
  modal.querySelector("[data-modal-descricao]").textContent = produto.detalhe;
  modal.querySelector("[data-modal-preco]").textContent = produto.preco;
  modal.querySelector("[data-modal-whatsapp]").onclick = (evento) => {
    evento.preventDefault();
    fecharModal();
    abrirWhatsApp(produto.nome);
  };
  modal.hidden = false;
  corpo.classList.add("modal-aberto");
  const janela = modal.querySelector(".modal__janela");
  janela.classList.remove("animate__animated", "animate__zoomIn");
  void janela.offsetWidth;
  janela.classList.add("animate__animated", "animate__zoomIn");
  modal.querySelector(".modal__fechar").focus();
}
function fecharModal() {
  modal.hidden = true;
  corpo.classList.remove("modal-aberto");
  if (elementoAnterior) elementoAnterior.focus();
}
modal
  .querySelectorAll("[data-fechar-modal]")
  .forEach((elemento) => elemento.addEventListener("click", fecharModal));
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    if (!modal.hidden) fecharModal();
    else if (navegacao.classList.contains("navegacao--aberta")) {
      fecharMenu();
      menuBotao.focus();
    }
    return;
  }
  if (evento.key !== "Tab") return;
  const grupo = !modal.hidden
    ? modal.querySelector(".modal__janela")
    : navegacao.classList.contains("navegacao--aberta")
      ? navegacao
      : null;
  if (!grupo) return;
  const focaveis = [...grupo.querySelectorAll(seletoresFoco)].filter(
    (item) => item.offsetParent !== null,
  );
  if (!focaveis.length) return;
  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (evento.shiftKey && document.activeElement === primeiro) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && document.activeElement === ultimo) {
    evento.preventDefault();
    primeiro.focus();
  }
});

// ==================== DEPOIMENTOS ====================

const depoimentos = [
  {
    texto: "Amei, tudo ficou muito lindo e impecável!",
    nome: "— Cliente da Célia",
    tipo: "Bordado personalizado"
  },

  {
    texto: "Ficou exatamente como eu imaginava. Amei!",
    nome: "— Cliente da Célia",
    tipo: "Sousplat personalizado"
  },

  {
    texto: "Amei as toalhas, ficaram lindas! Amei!",
    nome: "— Cliente da Célia",
    tipo: "Toalha de banho personalizada"
  },

  {
    texto: "Ficou lindo! Concerteza vou encomendar novamente.",
    nome: "— Cliente da Célia",
    tipo: "Kit para bebê"
  }
];

const textoDepoimento = document.querySelector(".depoimento-texto");
const nomeDepoimento = document.querySelector(".depoimento-nome");
const tipoDepoimento = document.querySelector(".depoimento-tipo");

const pontos = document.querySelectorAll(".depoimento-ponto");

const setaAnterior = document.querySelector(".depoimento-seta--anterior");
const setaProximo = document.querySelector(".depoimento-seta--proximo");

let depoimentoAtual = 0;

function mostrarDepoimento(indice) {

  textoDepoimento.textContent = depoimentos[indice].texto;
  nomeDepoimento.textContent = depoimentos[indice].nome;
  tipoDepoimento.textContent = depoimentos[indice].tipo;

  pontos.forEach((ponto, i) => {
    ponto.classList.toggle(
      "depoimento-ponto--ativo",
      i === indice
    );
  });
}

setaAnterior.addEventListener("click", () => {

  depoimentoAtual--;

  if (depoimentoAtual < 0) {
    depoimentoAtual = depoimentos.length - 1;
  }

  mostrarDepoimento(depoimentoAtual);
});

setaProximo.addEventListener("click", () => {

  depoimentoAtual++;

  if (depoimentoAtual >= depoimentos.length) {
    depoimentoAtual = 0;
  }

  mostrarDepoimento(depoimentoAtual);
});

pontos.forEach((ponto, indice) => {

  ponto.addEventListener("click", () => {

    depoimentoAtual = indice;

    mostrarDepoimento(depoimentoAtual);

  });

});

mostrarDepoimento(depoimentoAtual);


// ==================== INICIALIZAÇÃO ====================

renderizarProdutos();
observarAnimacoes();
new Accordion('#duv-coluna-1');
new Accordion('#duv-coluna-2');

