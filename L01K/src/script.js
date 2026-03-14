// Exercício 11: Conversão de real em dólar.
let cotacao = parseFloat(prompt("Digite a cotação do dólar: "));
let reais = parseFloat(prompt("Digite a quantidade de reais:  "));

let valorDolares = (reais / cotacao);

alert(`Depois de convertido o valor em dólares é de: US$ ${valorDolares.toFixed(2)}`);
