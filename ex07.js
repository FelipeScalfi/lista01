const prompt = require('prompt-sync')();
inicial = prompt('digite seu valor inicial :');
final = prompt('Digite seu valor final :');
incremento = prompt(`Digite seu incremento :`);

console.log(`Valor inicial ${inicial}, valor final ${final}, valor do incremento ${incremento}.`)
for (i = inicial; i >= final; i = i + incremento ) {
  console.log("número :", i);
}
