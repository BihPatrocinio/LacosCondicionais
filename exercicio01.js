//Laço Condicional If - testa uma única condição ou variável que caso seja verdadeiro, vai executar um ou mais processamentos ou saídas de dados.
//Laço Condicional If/Else - ELSE , em conjunto com a estrutura IF , permite criar uma resposta tanto para a condição verdadeira quanto para a condição falsa

//Exercicio 1 - Desenvolva um algoritmo que leia 3 valores inteiros A, B e C e imprima na tela se a soma de A + B é maior, menor ou igual a C.


//Importação de readline-sync para entrada de dados
const leia = require("readline-sync");

//Variaveis
let numeroA, numeroB, numeroC, soma;

//Vetores
console.log("Digite o número A:");
numeroA = leia.questionInt();
console.log("Digite o número B: ");
numeroB = leia.questionInt();
console.log("Digite o número C: ");
numeroC = leia.questionInt();

//Processamento
soma = (numeroA + numeroB);
if (soma > numeroC){
    console.log("A Soma de A + B é Maior do que C");
} else if (soma < numeroC) {
    console.log("A Soma de A + B é Menor do que C");
}else {
    console.log("A Soma de A + B é Igual a C");
}