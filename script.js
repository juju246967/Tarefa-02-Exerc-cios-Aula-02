var input = require("readline-sync");

var num1 = input.questionInt("Digite o primeiro número: ");
var num2 = input.questionInt("Digite o segundo número: ");

var somar = function(a, b) {
    return a + b;
};

var subtrair = function(a, b) {
    return a - b;
};

var multiplicar = function(a, b) {
    return a * b;
};

var dividir = function(a, b) {
    if (b === 0) {
        console.log("Erro: divisão por zero");
        return 0;
    }
    return a / b;
};

console.log("Soma: " + somar(num1, num2));
console.log("Subtração: " + subtrair(num1, num2));
console.log("Multiplicação: " + multiplicar(num1, num2));
console.log("Divisão: " + dividir(num1, num2));