//Instalar o módulo prompt-sync (npm install promt-sync)
const prompt = require("prompt-sync")();
//solicitar um numero ao usuario
numero = prompt("Insira um numero inteiro: ");
//faço decréssimo do numero do usuario 
for (i = 1; i <= numero; i++) {
  console.log("Numero: ", i);
}
