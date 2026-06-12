const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

function inverter (Nome) {
    let Nomeinvertido = "";
    for (let i = Nome.length ; i >= 0 ; i--) {
        inverter += Nome[i];
    }
   return Nomeinvertido;
    
} 

console.log(inverter("Gabriel"));
    