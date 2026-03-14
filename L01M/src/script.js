// Exercício 13: Cálculo do quadrado da soma de A, B e C
let A = parseFloat(prompt("Informe o valor de A : "));
let B = parseFloat(prompt("Informe o valor de B : "));
let C = parseFloat(prompt("Informe o valor de C : "));

let soma = (A + B + C);
let resultado = soma * soma;

alert(`Resultado final do quadrado da soma dos três valores lidos é: ${resultado}`);