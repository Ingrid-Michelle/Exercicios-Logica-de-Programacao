// Exercício 04 - O usuario vai calcular e informar a quantidade de litros gastos em uma viagem.
let tempo = parseFloat(prompt("Digite o tempo da viagem (horas): "));
let velocidade = parseFloat(prompt("Digite a velocidade média (Km/h): "));
let distancia = tempo * velocidade;
const consumoKmLitro = 12;
let litros_usados = distancia / consumoKmLitro;

alert(`Velocidade média : ${velocidade} km/h
    Tempo de viagem: ${tempo} horas
    Distancia percorrida: ${distancia} km
    Litros usados: ${litros_usados.toFixed(2)} litros
    `);