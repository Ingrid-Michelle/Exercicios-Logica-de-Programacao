// Exercício 05 - O usuario calcula o valor da prestação com juros 
let valor = parseFloat(prompt("Digite o valor da prestação:"));
let taxa = parseFloat(prompt("Digite o valor da taxa de juros (%):"));
let tempo = parseFloat(prompt("Digite o tempo de atraso (quantidade de dias/meses):"));

let prestacao = valor + (valor * (taxa / 100) * tempo);

alert(`O valor da prestação em atraso é de: R$ ${prestacao.toFixed(2)} `);