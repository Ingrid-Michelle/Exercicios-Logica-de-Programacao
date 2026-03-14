// Exercício 06 : Alterando o valor de A e B.
let A = parseFloat(prompt("Digite o valor de A: "));
let B = parseFloat(prompt("Digite o valor de B: "));

let temp = A;
A = B;
B = temp;

alert (`O valor de A passa a ser = ${A}`);
alert (`O valor de B passa a ser = ${B}`);