console.log("A")



console.log(sumar(5,2))

function sumar(num1,num2){
    return num1 +  num2
}

console.log(sumar(3,3))


//console.log(suma); No se puede hacer
/* Función Expresada*/

const suma = function(a,b){

    return a + b;
}

console.log(suma(4,3));

//funcion flecha

const multiplicacion = (d,c) => {
    return d * c
}

console.log(multiplicacion(22,1))

const division = (x,y) => x/y 
console.log(division(2,1))

const persona = {
    nombre : `Estudiante`,
    saludarNormal : function(){
        console.log(`Hola a todos soy `+ this.nombre)
    },
    saludarflecha: () => {
        console.log(`Hola a todos soy `+ this.nombre)
    }
}

console.log(persona.saludarNormal());
console.log(persona.saludarflecha());

setTimeout(function() {
   console.log(`Hola a todos despues de 9 segundos`); 
}, 2000);

class Persona {
    constructor(nombre,apellido){
        this._nombre = nombre;
        this._apellido = apellido;
    }

    get nombrecompleto(){
        return this._nombre + ` ` + this._apellido;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
    
  
}

let person1 = new Persona(`Pepito`,`Perez`);
console.log(person1.nombrecompleto);
person1.nombre = `Carlos`;
console.log(person1);
console.log(person1.nombrecompleto);
let persona2 = new Persona(`Jhon`,`Gonzalez`);
console.log(persona2);



try {
    y = hola;
}
catch(error){
    console.log(error);
}
finally {
    console.log(`Termina la revisión de errores`);
}

console.log(`continuamos...`);


let promesa = new Promise((resolve, reject) => {
    let todobien = true;
    if (todobien) {
        resolve("Todo bien");
    } else {
        reject("Lo sentimos, todo mal");
    }
});

promesa.then(repuesta => console.log(respuesta)).catch(error => console.log(error))
