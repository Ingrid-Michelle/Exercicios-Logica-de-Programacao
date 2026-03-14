// Exercício 8 : Escreva um algoritmo para ler as dimensões de uma caixa retangular (comprimento, altura e largura), calcular e resultar no volume da caixa.

let comprimento = parseFloat(prompt("Digite o comprimento da caixa: "));
let altura = parseFloat(prompt(
    "Digite a Altura da caixa:"
));
let largura = parseFloat(prompt("Digite a largura da cixa: "));

let volume = comprimento * largura * altura;

alert(`O volume da caixa retangular é: ${volume.toFixed(2)};`)