'use strict';

class Funcionario {
  constructor(nome, idade, cargo, salario) {
    this.nome = nome;
    this.idade = Number(idade);
    this.cargo = cargo;
    this.salario = Number(salario);
  }

  toString() {
    return `${this.nome} - ${this.cargo}, R$ ${this.salario.toFixed(2)}`;
  }
}

const funcionarios = [];
let indiceEdicao = null;

// DOM
const form = document.getElementById('form-funcionario');
const nome = document.getElementById('nome');
const idade = document.getElementById('idade');
const cargo = document.getElementById('cargo');
const salario = document.getElementById('salario');
const tbody = document.getElementById('tbody-funcionarios');
const saida = document.getElementById('saida');

function limparCampos() {
  form.reset();
  indiceEdicao = null;
  nome.focus();
}

function atualizarTabela() {
  tbody.innerHTML = "";
  funcionarios.forEach((f, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${f.nome}</td>
      <td>${f.idade}</td>
      <td>${f.cargo}</td>
      <td>R$ ${f.salario.toFixed(2)}</td>
      <td>
        <button class="editar" data-i="${i}">Editar</button>
        <button class="excluir" data-i="${i}">Excluir</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

// Evento de cadastro com arrow function
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const novo = new Funcionario(nome.value, idade.value, cargo.value, salario.value);

  if (indiceEdicao === null) {
    funcionarios.push(novo);
    alert("Funcionário cadastrado!");
  } else {
    funcionarios[indiceEdicao] = novo;
    alert("Funcionário atualizado!");
  }

  atualizarTabela();
  limparCampos();
});

// Trabalhando com editar e excluir
tbody.addEventListener('click', (e) => {
  const botao = e.target;
  const i = botao.dataset.i;
  if (!i) return;

  if (botao.classList.contains('editar')) {
    const f = funcionarios[i];
    nome.value = f.nome;
    idade.value = f.idade;
    cargo.value = f.cargo;
    salario.value = f.salario;
    indiceEdicao = i;
    console.log("Editando:", f.nome);
  }

  if (botao.classList.contains('excluir')) {
    if (confirm("Tem certeza que deseja excluir?")) {
      funcionarios.splice(i, 1);
      atualizarTabela();
      alert("Funcionário removido!");
    }
  }
});

// Relatórios
document.getElementById('btn-maiores').addEventListener('click', () => {
  const altos = funcionarios.filter(f => f.salario > 5000);
  saida.textContent = altos.length
    ? altos.map(f => f.toString()).join('\n')
    : "Nenhum funcionário com salário acima de 5000.";
});

document.getElementById('btn-media').addEventListener('click', () => {
  const media = funcionarios.reduce((total, f) => total + f.salario, 0) / (funcionarios.length || 1);
  saida.textContent = `Média salarial: R$ ${media.toFixed(2)}`;
});

document.getElementById('btn-cargos').addEventListener('click', () => {
  const cargosUnicos = [...new Set(funcionarios.map(f => f.cargo))];
  saida.textContent = cargosUnicos.length
    ? "Cargos únicos:\n- " + cargosUnicos.join("\n- ")
    : "Nenhum cargo cadastrado.";
});

document.getElementById('btn-maiusculo').addEventListener('click', () => {
  const nomes = funcionarios.map(f => f.nome.toUpperCase());
  saida.textContent = nomes.length
    ? "Nomes em maiúsculo:\n- " + nomes.join("\n- ")
    : "Nenhum funcionário cadastrado.";
});

