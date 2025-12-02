//Crear un programa que pregunte la temperatura de una ciudad 

import Clima from 'prompt-sync';
const prompt = Clima();

let temperatura = parseInt(prompt("Ingrese la temperatura de tu ciudad: "));

if ( temperatura >= 30 ){
    console.log("Hace calor");
    
}else {
    console.log("Clima agradable")
}

