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

form.addEventListener('submit', function(e) {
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

document.getElementById('btn-limpar').addEventListener('click', limparCampos);

//mexendo com editar e excluir
tbody.addEventListener('click', function(e) {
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
