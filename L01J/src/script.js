//  Exercício 10: Conversão de dólar em real.
let cotacao = parseFloat(prompt("Digite a cotação do dólar: "));
let dolares = parseFloat(prompt("Digite a quantidade de dolares: "));

let valor = (dolares * cotacao);

alert(`Depois de convertido o valor em reais é de: R$ ${valor.toFixed(2)}`)