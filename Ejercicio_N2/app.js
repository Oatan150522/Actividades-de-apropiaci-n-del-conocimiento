// Un programa debe calificar la velocidad de un vehiculo
import velocidad from 'prompt-sync';
const prompt = velocidad();

let VelicidadVehiculo = parseInt(prompt("Ingrese la velocidad del vehiculo: "));

if (VelicidadVehiculo <= 30) {
    console.log("Muy lento");
    

}else if (VelicidadVehiculo >= 30 && VelicidadVehiculo  <=60){
    console.log("Velocidad Moderada")
}else if (VelicidadVehiculo >= 61 && VelicidadVehiculo <=100){
    console.log("Rapido")
}else if (VelicidadVehiculo >= 100){
    console.log ("Muy rapido")
}

