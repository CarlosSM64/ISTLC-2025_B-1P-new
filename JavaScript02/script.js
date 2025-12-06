
let carros = ['BMW', 'Chevy', 'Chevyrolt', 'Hola', 'Adios' ];

console.log(carros)
console.log(carros[0])
console.log(carros[1])
console.log(carros[2])
console.log(carros[3])
console.log(carros[4])

carros.splice(0,1,'Tesla')
console.log(carros);

carros.push('Ferrari');
console.log(carros)

carros.pop();
console.log(carros);

carros.splice(0,1)
console.log(carros);

carros.forEach( Element => 
    { console.log(`El Vehiculo es ${Element}`)}
)


    
let arreglonumeroico = [1, 2, 3, 4, 5 ];

console.log(arreglonumeroico)
console.log(arreglonumeroico[0])
console.log(arreglonumeroico[1])
console.log(arreglonumeroico[2])
console.log(arreglonumeroico[3])
console.log(arreglonumeroico[4])

arreglonumeroico.pop()
console.log(arreglonumeroico)

arreglonumeroico.push(6)
console.log(arreglonumeroico)

arreglonumeroico.splice(2)
console.log(arreglonumeroico);



let estudiante = {
    nombre: [],
    apellido: [],
    edad: 0,
    soltero: false
}

estudiante.nombre = "Carlos";
estudiante.apellido = "Mantilla";
estudiante.edad = 12;
estudiante.soltero = false;

console.log(estudiante);
console.log(estudiante.nombre);
console.log(estudiante.apellido);
console.log(estudiante.edad);
console.log(estudiante.soltero);

let arregloestudiante = [ 
    { id: 1, nombre: 'Erick' , apellido: 'Candelo', edad:20, soltero: false},
    { id: 2, nombre: 'Carlos' , apellido: 'Mantilla', edad:22, soltero: true},
    { id: 3, nombre: 'Kevin' , apellido: 'Lozano', edad:21, soltero: true},
    { id: 4, nombre: 'Pedro' , apellido: 'Mal', edad:19, soltero: false}
];


console.log(arregloestudiante);

arregloestudiante.pop()
console.log(arregloestudiante)

arregloestudiante.push({ id:5, nombre: 'Jonathan' , apellido: 'Banks', edad:19, soltero: false})
console.log(arregloestudiante)

arregloestudiante.splice(2)
console.log(arregloestudiante)

console.log(arregloestudiante)
arregloestudiante.forEach(Element =>
    {if (Element.id == 1){
        console.log(`El estudiante es ${JSON.stringify(Element)}`)
    }
});

let estudianteEncontrar = arregloestudiante.find(x => x.id==2);
if(estudianteEncontrar == null) {
    console.log('Estudiante no encontrado')
} else {
    console.log(estudianteEncontrar);
}

let ace = [1, 2, 3];


for (let x = 0; x < arregloestudiante.length; x++) {
    console.log(arregloestudiante[x].nombre);
}

let x = 0;
while(x < arregloestudiante.length){
    console.log(arregloestudiante[x]);
    x++;
}

let y = 0;
do {
    console.log(arregloestudiante[y]);
    y++;
} while (y < arregloestudiante.length);


let arreglomixto = [1, 2, `Maria`,`Pedro`, 3];
console.log(arreglomixto)

arreglomixto.forEach(element =>
    console.log(`El elemento es ${element} y su tipo de dato es ${typeof element}`)
);

let identificacion = 2.5;

if(typeof identificacion != `string`){
    console.log(`Digite correctamente su id`)
}  


