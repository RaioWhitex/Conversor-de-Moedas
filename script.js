const botao = document.getElementById("converter");
const inputValor = document.getElementById("valor");
const selectMoeda = document.getElementById("moeda");
const resultado = document.getElementById("resultado");
const detalhe = document.getElementById("detalhe");
const total = document.getElementById("total");

// Símbolos exibidos para cada moeda
const simbolos = {
  USD: "USD$",
  EUR: "EUR",
  GBP: "GBP"
};

// Cotações de reserva, usadas caso a API não responda
const cotacoesFallback = {
  USD: 5.7031,
  EUR: 6.20,
  GBP: 7.25
};

// Formata número no padrão brasileiro: R$ 570,31
function formatarReal(valor) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

async function buscarCotacao(moeda) {
  try {
    const resposta = await fetch(`https://economia.awesomeapi.com.br/last/${moeda}-BRL`);
    const dados = await resposta.json();
    return parseFloat(dados[`${moeda}BRL`].bid);
  } catch (erro) {
    // Se falhar, usa o valor de reserva
    return cotacoesFallback[moeda];
  }
}

async function converter() {
  const valor = parseFloat(inputValor.value);
  const moeda = selectMoeda.value;

  if (!moeda) {
    alert("Selecione uma moeda.");
    return;
  }
  if (isNaN(valor) || valor <= 0) {
    alert("Digite um valor válido.");
    return;
  }

  const cotacao = await buscarCotacao(moeda);
  const totalReais = valor * cotacao;

  detalhe.textContent = `${simbolos[moeda]} ${valor} = R$ ${formatarReal(totalReais)}`;
  total.textContent = `R$ ${formatarReal(totalReais)}`;
  resultado.classList.remove("oculto");
}

botao.addEventListener("click", converter);
