console.log("hola")

let numerouno = 8;
let numerodos = 12;
let suma = numerouno + numerodos;

console.log(`La suma es ${suma}`);

let resta = numerodos - numerouno;

console.log(`La resta es ${resta}`);

let multiplicacion = numerodos * numerouno;

console.log(`La multiplicacion es ${multiplicacion}`);

let division = numerodos / numerouno;

console.log(`La division es ${division}`);

function testNum(a) {
  let result;
  if (a > 0) {
    result = "positive";
  } else {
    result = "NOT positive";
  }
  return result;
}

console.log(testNum(1));

let nota = 8;
let estaquedado = nota > 5 ? `Materia Aprobada` : `Reprobo la materia de Lenguaje Frontend`;
console.log(estaquedado)


let numerocuatro = `400`;
let numerocien = 100;
let sumar = parseInt(numerocuatro) + numerocien;
console.log(`El numero es ${sumar}`);

let edad = 25;

console.log(`La edad de Chantal es ${edad}`);
console.log(`La edad de Chantal es ${edad.toString()}`);

let promedio = 3;
if(promedio > 6) {
  console.log(`Usted ha aprobado`)
} else {
  console.log(`Usted ha reprobado`)
}

let diasemana = 2;

if(diasemana == 1){
  console.log(`El número ${diasemana} es el lunes`)
} else if(diasemana == 2){
  console.log(`El número ${diasemana} es el martes`)
} else if(diasemana == 3){
  console.log(`El número ${diasemana} es el miercoles`)
} else if(diasemana == 4){
  console.log(`El número ${diasemana} es el jueves`)
} else if(diasemana == 5){
  console.log(`El número ${diasemana} es el viernes`)
} else if(diasemana == 6){
  console.log(`El número ${diasemana} es el sábado`)
} else if(diasemana == 7){
  console.log(`El número ${diasemana} es el domingo`)
} else if(diasemana >= 8){
  console.log(`El número ${diasemana} no es un dia de la semana`)
}

let diasemanas = 2;

switch(diasemanas) {
   case 1: console.log(`Lunes`)
   break;
   case 2: console.log(`Martes`)
   break;
   case 3: console.log(`Miercoles`)
   break;
   case 4: console.log(`Jueves`)
   break;
   case 5: console.log(`Viernes`)
   break;
   case 6: console.log(`Sábado`)
   break;
   case 7: console.log(`Domingo`)
   break;
   default: console.log(`No existe día de la semana`)
   break;
}

let numeros = [1,2,3,4];
console.log(numeros);

numeros.forEach(num => {
  console.log(`El numero es ${num}`)
});

nombres = [Carlos, Santiago, Jose]

nombres.forEach(nom => {
  console.log(`El estudiante ${nom} es aplicado`)
});