'use strict';

class Funcionario {
  constructor(nome, idade, cargo, salario) {
    this.nome = nome;
    this.idade = Number(idade);
    this.cargo = cargo;
    this.salario = Number(salario);
  }

  getNome() { return this.nome; }
  setNome(novo) { this.nome = novo; }

  toString() {
    return `${this.nome} - ${this.cargo}, R$ ${this.salario.toFixed(2)}`;
  }
}

