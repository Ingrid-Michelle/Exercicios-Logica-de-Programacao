// Exercício 02: Transformando temperatura de Fahrenheit para Celsius
let Fahrenheit = parseFloat(prompt("Digite a temperatura em Fahrenheit : "));
let Celsius = (Fahrenheit - 32) * (5/9);

alert(`${Fahrenheit}°F é igual a ${Celsius}°C`);