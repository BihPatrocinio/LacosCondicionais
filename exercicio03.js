//Exercicio 3 - Doação de sangue: Ler o nome do doador (string), a idade (número inteiro) do doador e se já fez outras doações de sangue (boolean)
// Objetivo: mostrar se o doador está Apto ou Não Apto para doar sangue

//Importação de readline-sync para entrada de dados
const scanner = require('readline-sync');

//Variaveis
let nome, idade, primeiraDoacao

//Valores
nome = scanner.question("Digite o Nome do doador: ");
idade = scanner.questionInt("Digite a Idade do doador: ");
primeiraDoacao = scanner.keyInSelect([true, false] , 'Primeira doação de sangue?');

estaAptoParaDoar = (idade >= 18 && idade < 60) || ((idade >= 60 && idade <= 69) && (primeiraDoacao === 1));

//Processamento 
if (estaAptoParaDoar) {
    console.log(`${nome} está apta para doar sangue!`)
} else if (!estaAptoParaDoar) {
    console.log(`${nome} não está apto para doar sangue!`)
} 