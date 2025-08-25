// index.js

// Importa o pacote que permite receber entradas do usuário no terminal
const prompt = require('prompt-sync')();

// Importa o módulo da calculadora
const calculadora = require('./calculadora.js');

console.log('--- Calculadora Interativa ---');
console.log('Operações disponíveis: (+, -, *, /, ^2, sqrt)');
console.log('');

// Pergunta ao usuário qual operação ele deseja
const operacao = prompt('Digite a operação desejada: ');

let num1, num2;

// Realiza a operação com base na escolha do usuário
switch (operacao) {
  case '+':
    num1 = Number(prompt('Digite o primeiro número: '));
    num2 = Number(prompt('Digite o segundo número: '));
    console.log(`Resultado: ${calculadora.somar(num1, num2)}`);
    break;

  case '-':
    num1 = Number(prompt('Digite o primeiro número: '));
    num2 = Number(prompt('Digite o segundo número: '));
    console.log(`Resultado: ${calculadora.subtrair(num1, num2)}`);
    break;

  case '*':
    num1 = Number(prompt('Digite o primeiro número: '));
    num2 = Number(prompt('Digite o segundo número: '));
    console.log(`Resultado: ${calculadora.multiplicar(num1, num2)}`);
    break;

  case '/':
    num1 = Number(prompt('Digite o primeiro número: '));
    num2 = Number(prompt('Digite o segundo número: '));
    console.log(`Resultado: ${calculadora.dividir(num1, num2)}`);
    break;

  case '^2':
    num1 = Number(prompt('Digite o número que deseja elevar ao quadrado: '));
    console.log(`Resultado: ${calculadora.aoQuadrado(num1)}`);
    break;

  case 'sqrt':
    num1 = Number(prompt('Digite o número para calcular a raiz quadrada: '));
    console.log(`Resultado: ${calculadora.raizQuadrada(num1)}`);
    break;
    
  default:
    console.log('Operação inválida. Por favor, reinicie e escolha uma das operações disponíveis.');
    break;
}