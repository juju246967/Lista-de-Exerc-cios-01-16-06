function calcular(a, b, operacao) {
    return operacao(a, b);
}

let soma = (a, b) => a + b;
let subtracao = (a, b) => a - b;
let multiplicacao = (a, b) => a * b;

console.log(calcular(10, 5, soma));
console.log(calcular(10, 5, subtracao));
console.log(calcular(10, 5, multiplicacao));