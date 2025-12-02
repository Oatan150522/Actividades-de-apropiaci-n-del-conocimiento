// Un programa debe mostrar el mes del año segun el numero ingresado (1 al 12)

import Valores from "prompt-sync";
const prompt = Valores();

let NumeroIngresado = parseInt(prompt("Ingrese un numero segun el mes ( 1 al 12): "));

switch ( NumeroIngresado){
    case 1:
        console.log("Enero - 31 días");
        break;
    case 2:
        console.log("Febrero - 28/29 días");
        break;
    case 3:
        console.log("Marzo - 31 días");
        break;
    case 4:
        console.log("Abril - 30 días");
        break;
    case 5:
        console.log("Mayo - 31 días");
        break;
    case 6:
        console.log("Junio - 30 días");
        break;
    case 7:
        console.log("Julio - 31 días");
        break;
    case 8:
        console.log("Agosto - 31 días");
        break;
    case 9:
        console.log("Septiembre - 30 días");
        break;
    case 10:
        console.log("Octubre - 31 días");
        break;
    case 11:
        console.log("Noviembre - 30 días");
        break;
    case 12:
        console.log("Diciembre - 31 días");
        break;
    default:
        console.log("Mes inválido");
}