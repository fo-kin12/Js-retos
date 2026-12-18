const mes = Number(prompt("ingrese el numero del mes"));
const ano = Number(prompt("ingrese el numero del año"));


if(Number.isNaN(mes) || Number.isNaN(ano)) console.error("el dato ingresado no es un numero");
if(!Number.isInteger(mes) || !Number.isInteger(ano)) console.error("no es un numero entero");
if(mes> 12 || mes <= 0 || ano <= 0) console.error("el mes debe estar entre 1 y 12 y el año mayor  0");
const esBisiesto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

switch(mes){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
    console.log("31 dias"); break

    case 4:
    case 6:
    case 9:
    case 11:
    console.log("30 dias"); break

    case 2:
    console.log(esBisiesto ? "29 dias": "28 dias"); break
}


