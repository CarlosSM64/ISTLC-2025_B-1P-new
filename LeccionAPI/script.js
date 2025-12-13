class PersonajeDragonBall {
    constructor(id, nombre, especie, BaseKI, TotalKi, Afiliacion){
        this.id = id;
        this.nombre = nombre;
        this.especie = especie;
        this.BaseKI = BaseKI;
        this.TotalKi = TotalKi;
        this.Afiliacion = Afiliacion;
    }
};

let personaje1 = new PersonajeDragonBall(1,`Goku`,`Saiyajin`,3000,5000,`Guerreros Z`);
let personaje2 = new PersonajeDragonBall(2,`Vegeta`,`Saiyajin`,2800,4800,`Guerreros Z`);
let personaje3 = new PersonajeDragonBall(3,`Freezer`,`Alienigena`,3500,6000,`Ejercito de Freezer`);
let personaje4 = new PersonajeDragonBall(4,`Cell`,`Android`,3200,5500,`Androide`);
console.log(personaje1);
console.log(personaje2);
console.log(personaje3);
console.log(personaje4);
