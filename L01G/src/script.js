// Exercício 7: Somando e multiplicando combinações.
let A = parseInt(prompt("Digite o valor de A:"));
let B = parseInt(prompt("Digite o valor de B:"));
let C = parseInt(prompt("Digite o valor de C:"));
let D = parseInt(prompt("Digite o valor de D:"));


// Soma de 6 combinações
let soma1 = A + B;
let soma2 = A + C;
let soma3 = A + D;
let soma4 = B + C;
let soma5 = B + D;
let soma6 = C + D;

alert(`A soma de A + B é:  ${soma1}`);
alert(`A soma de A + C é:  ${soma2}`);
alert(`A soma de A + D é:  ${soma3}`);
alert(`A soma de B + C é:  ${soma4}`);
alert(`A soma de B + D é:  ${soma5}`);
alert(`A soma de C + D é:  ${soma6}`);

// Multiplicação de 6 combinações
let mult1 = A * B;
let mult2 = A * C;
let mult3 = A * D;
let mult4 = B * C;
let mult5 = B * D;
let mult6 = C * D;

alert(`A multiplicação de A * B é:  ${mult1}`);
alert(`A multiplicação de A * C é:  ${mult1}`);
alert(`A multiplicação de A * D é:  ${mult1}`);
alert(`A multiplicação de B * C é:  ${mult1}`);
alert(`A multiplicação de B * D é:  ${mult1}`);
alert(`A multiplicação de C * D é:  ${mult1}`);

