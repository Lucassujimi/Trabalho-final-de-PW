let transacoes = [];
let metas = [];

let proximoId = 1;
let proximoIdMeta = 1;
let idEmEdicao = null;

// Elementos do DOM - Transações
const secaoTransacoes = document.getElementById("receitas_despesas");
const formulario = secaoTransacoes.querySelector("form");
const campoTipo = document.getElementById("tipo-transacao");
const campoDescricao = document.getElementById("nome-transacao");
const campoValor = document.getElementById("valor-transacao");
const campoData = document.getElementById("data-transacao");
const campoCategoria = document.getElementById("categoria-transacao");
const tabelaHistorico = document.querySelector("#historico tbody");
const cards = document.querySelectorAll("#dashboard .card p");
const botaoEnviar = formulario.querySelector('button[type="submit"]');

// Elementos do DOM - Metas
const formularioMeta = document.querySelector("#metas form");
const campoNomeMeta = document.getElementById("nome-meta");
const campoValorMeta = document.getElementById("valor-meta");
const campoPrazoMeta = document.getElementById("prazo-meta");
const tabelaMetas = document.querySelector("#minhas-metas tbody");

// Formataçãozinha básica
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

function obterNomeCategoria(categoria) {
    const categorias = {
        alimentacao: "Alimentação",
        moradia: "Moradia",
        transporte: "Transporte",
        educacao: "Educação",
        lazer: "Lazer",
        saude: "Saúde",
        outros: "Outros"
    };
    return categorias[categoria] || categoria;
}


function atualizarDashboard() {
    let receitas = 0;
    let despesas = 0;

    for (let i = 0; i < transacoes.length; i++) {
        if (transacoes[i].tipo === "receita") {
            receitas += transacoes[i].valor;
        } else {
            despesas += transacoes[i].valor;
        }
    }

    let saldo = receitas - despesas;

    cards[0].textContent = formatarMoeda(saldo);
    cards[1].textContent = formatarMoeda(receitas);
    cards[2].textContent = formatarMoeda(despesas);
}


function atualizarHistorico() {
    tabelaHistorico.innerHTML = "";

    for (let i = 0; i < transacoes.length; i++) {
        let transacao = transacoes[i];

        let linha = document.createElement("tr");

        let descricao = document.createElement("td");
        descricao.textContent = transacao.descricao;

        let categoria = document.createElement("td");
        categoria.textContent = obterNomeCategoria(transacao.categoria);

        let data = document.createElement("td");
        data.textContent = formatarData(transacao.data);

        let tipo = document.createElement("td");
        tipo.textContent = transacao.tipo === "receita" ? "Receita" : "Despesa";

        let valor = document.createElement("td");
        valor.textContent = formatarMoeda(transacao.valor);

        let acoes = document.createElement("td");

        let botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.type = "button";
        botaoEditar.addEventListener("click", function () {
            editarTransacao(transacao.id);
        });

        let botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.type = "button";
        botaoExcluir.addEventListener("click", function () {
            excluirTransacao(transacao.id);
        });

        acoes.appendChild(botaoEditar);
        acoes.appendChild(botaoExcluir);

        linha.appendChild(descricao);
        linha.appendChild(categoria);
        linha.appendChild(data);
        linha.appendChild(tipo);
        linha.appendChild(valor);
        linha.appendChild(acoes);

        tabelaHistorico.appendChild(linha);
    }
}


formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let descricao = campoDescricao.value.trim();
    let tipo = campoTipo.value;
    let valor = Number(campoValor.value);
    let data = campoData.value;
    let categoria = campoCategoria.value;

    if (
        descricao === "" ||
        tipo === "" ||
        !Number.isFinite(valor) ||
        valor <= 0 ||
        data === "" ||
        categoria === ""
    ) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    if (idEmEdicao === null) {
        let novaTransacao = {
            id: proximoId++,
            descricao: descricao,
            tipo: tipo,
            valor: valor,
            data: data,
            categoria: categoria
        };
        transacoes.push(novaTransacao);
    } else {
        let indice = transacoes.findIndex(function (transacao) {
            return transacao.id === idEmEdicao;
        });

        if (indice !== -1) {
            transacoes[indice].descricao = descricao;
            transacoes[indice].tipo = tipo;
            transacoes[indice].valor = valor;
            transacoes[indice].data = data;
            transacoes[indice].categoria = categoria;
        }
    }

    cancelarEdicao();
    atualizarHistorico();
    atualizarDashboard();
});

function editarTransacao(id) {
    let transacao = transacoes.find(function (item) {
        return item.id === id;
    });

    if (!transacao) return;

    campoDescricao.value = transacao.descricao;
    campoTipo.value = transacao.tipo;
    campoValor.value = transacao.valor;
    campoData.value = transacao.data;
    campoCategoria.value = transacao.categoria;

    idEmEdicao = id;
    botaoEnviar.textContent = "Salvar edição";

    if (!document.getElementById("cancelar-edicao")) {
        let botaoCancelar = document.createElement("button");
        botaoCancelar.id = "cancelar-edicao";
        botaoCancelar.type = "button";
        botaoCancelar.textContent = "Cancelar edição";
        botaoCancelar.addEventListener("click", cancelarEdicao);
        formulario.appendChild(botaoCancelar);
    }

    secaoTransacoes.scrollIntoView({ behavior: "smooth" });
}

function cancelarEdicao() {
    formulario.reset();
    idEmEdicao = null;
    botaoEnviar.textContent = "Adicionar Transação";

    let botaoCancelar = document.getElementById("cancelar-edicao");
    if (botaoCancelar) {
        botaoCancelar.remove();
    }
}

function excluirTransacao(id) {
    let confirmacao = confirm("Deseja realmente excluir esta transação?");
    if (!confirmacao) return;

    transacoes = transacoes.filter(function (transacao) {
        return transacao.id !== id;
    });

    if (idEmEdicao === id) {
        cancelarEdicao();
    }

    atualizarHistorico();
    atualizarDashboard();
}


formularioMeta.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let nome = campoNomeMeta.value.trim();
    let valor = Number(campoValorMeta.value);
    let prazo = campoPrazoMeta.value;

    if (nome === "" || !Number.isFinite(valor) || valor <= 0 || prazo === "") {
        alert("Preencha todos os campos da meta corretamente.");
        return;
    }

    let novaMeta = {
        id: proximoIdMeta++,
        nome: nome,
        valor: valor,
        prazo: prazo
    };

    metas.push(novaMeta);
    formularioMeta.reset();
    atualizarTabelaMetas();
});

function atualizarTabelaMetas() {
    tabelaMetas.innerHTML = "";

    for (let i = 0; i < metas.length; i++) {
        let meta = metas[i];
        let linha = document.createElement("tr");

        let tdNome = document.createElement("td");
        tdNome.textContent = meta.nome;

        let tdValor = document.createElement("td");
        tdValor.textContent = formatarMoeda(meta.valor);

        let tdPrazo = document.createElement("td");
        tdPrazo.textContent = formatarData(meta.prazo);

        let tdAcoes = document.createElement("td");
        let botaoExcluirMeta = document.createElement("button");
        botaoExcluirMeta.textContent = "Excluir";
        botaoExcluirMeta.type = "button";
        botaoExcluirMeta.addEventListener("click", function() {
            excluirMeta(meta.id);
        });
        tdAcoes.appendChild(botaoExcluirMeta);

        linha.appendChild(tdNome);
        linha.appendChild(tdValor);
        linha.appendChild(tdPrazo);
        linha.appendChild(tdAcoes);

        tabelaMetas.appendChild(linha);
    }
}

function excluirMeta(id) {
    let confirmacao = confirm("Deseja realmente excluir esta meta?");
    if (!confirmacao) return;

    metas = metas.filter(function (meta) {
        return meta.id !== id;
    });

    atualizarTabelaMetas();
}


atualizarHistorico();
atualizarDashboard();
atualizarTabelaMetas();

// landing.js
(function () {
  "use strict";

  var topbar = document.getElementById("topbar");
  function onScroll() {
    topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = document.querySelectorAll(".menu__btn");
  var sections = ["sobre", "servicos"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { io.observe(s); });

    var hero = document.getElementById("inicio");
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) setActive("");
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();

// Login.js
const formLogin = document.getElementById("form-login");

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault(); // Impede que a página recarregue sozinha

  
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();


    if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }
    window.location.href = "index.html";
});
