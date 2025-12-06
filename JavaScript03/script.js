function Sumar(x,y){
    return x + y
};

console.log(typeof Sumar())
console.log(Sumar(10,20))
console.log(typeof Sumar())

//Crea un arreglo de 5 números e imprime solo los que sean mayores a 10 usando un for.
let numeros = [4, 15, 8, 22, 10];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > 10) {
        console.log(numeros[i]);
    }
}

//Dado un arreglo de nombres, usa forEach() para contar cuántos tienen más de 5 letras.
const nombres = ["Ana", "Roberto", "Luis", "Carmen", "Sol"];
let contador = 0;

nombres.forEach(nombre => {
    if (nombre.length > 5) {
        contador++;
    }
});

console.log("Cantidad de nombres con más de 5 letras:", contador);

//Crea un arreglo vacío y usa un while para agregar los números del 1 al 5 con push().

let hueco = []
console.log(hueco)

hueco.push(1,2,3,4,5);
console.log(hueco)

//Con un arreglo de frutas, elimina la fruta en la posición 2 usando splice(). Muestra el arreglo final

let frutas = [`Sandia`, `Pera`,`Naranja`,`Manzana`,`Platano`]
console.log(frutas)

frutas.splice(2,1)
console.log(frutas)

//Crea un arreglo de 6 números y calcula el promedio usando forEach().

let valores = [1 + 2 + 3 + 4 +5 + 6]

valores.forEach(Element =>{
    console.log(Element/6)
});

// Contar del 1 al 5 con do…while, Usa un ciclo do…while para imprimir los números del 1 al 5.

let numerosf = [1,2,3,4,5]
let x = 0

do {
    console.log(numerosf[x]);
    x++;

} while (x < numerosf.length)

// Crea un arreglo de colores y usa slice() para obtener los primeros 3 colores. Impremelos

let colores = [`Rojo`,`Verde`,`Naranja`,`Azul`,`Negro`,`Morado`]
console.log(colores)

colores.splice(3)
console.log(colores)

//Crea un arreglo de objetos llamado personas, donde cada objeto tenga {nombre, edad}. 
//Imprime solo las personas con edad mayor o igual a 18.

let personas = {
    nombre : [],
    edad : 0
}

personas.nombre = "Carlos";
personas.edad = 18;

if(personas.edad >= 18) {
    console.log(`${personas.nombre} tiene más de 18 `)
} else {
    console.log(`${personas.nombre} no tiene más de 18 `)
}

// Con un arreglo de objetos productos con {nombre, precio}, usa forEach() para mostrar:
// Producto: X - Precio: Y

let arregloproductos = [ 
    { nombre: `Cebolla`, precio: 10.50 },
    { nombre: `Papas`, precio: 5.30 },
    { nombre: `Queso`, precio: 7.80 }
];

arregloproductos.forEach(Element =>
{
    console.log(`X: ${Element.nombre}, Y: ${Element.precio}`)
})

//Dado un arreglo de objetos estudiantes con {nombre, nota}, 
// usa un for para encontrar al estudiante con la nota más alta e imprime su nombre.

let arregloestudiante = [
    {nombre : `Carlos`, nota: 9},
    {nombre : `Jose`, nota: 10},
    {nombre : `Pedro`, nota: 6},
]

for( let x = 0; x > arregloestudiante; x++) {
    console.log(arregloestudiante[x].nombre)
}



