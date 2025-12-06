const fetch = require(`node-fetch`);

const url = "https://crudcrud.com/api/b71b76658f4e439baa7e32486909e78a/";
/*
fetch(`${url}persona`)
.then(respuesta => respuesta.json())
.then(data => console.log(data))
.catch(error => console.log(error))

function obtenerPersonas(id){
    fetch("https://crudcrud.com/api/b4f99090d21449d9954aa510213ae79e/persona")
    .then(respuesta => respuesta.json())
    .then(data => console.log(data))
    .catch(error => console.log(error))

}*/

/*
function obtenerPersonaPorID(){
    fetch(`https://crudcrud.com/api/b71b76658f4e439baa7e32486909e78a/persona/${id}`)
    .then(respuesta => respuesta.json())
    .then(data => console.log(data))
    .catch(error => console.log(error))
}
*/

let persona1 = {
    nombre : "Jose",
    apellido : "Metatron",
    edad: 19
}



/*function guardarPersona(persona){
    fetch(`https://crudcrud.com/api/b71b76658f4e439baa7e32486909e78a/persona`, {
        method : `POST`,
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify(persona)
    }).then(respuesta => respuesta.json())
    .then(data => console.log(data))
    .catch((error => console.log(error)))
}
*/

let personaPorActualizar = {
    nombre: "Carlos",
    apellido: "Mantilla",
    edad: 20
}


/* 
function cambiarPersona(id, personaPorActualizar){
    fetch(`${url}persona/${id}`, {
        method : `PUT`,
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify(personaPorActualizar)
    })
        .then(data => {
            if(data.status == 200){

                console.log("Su información ha sido actualizada con éxito")
            }else{
                console.log("Lo sentimos no se pudo actualizar su información");
            }
        })
        .catch(error => console.log(error))
}*/

//cambiarPersona(`6934353ce9794a03e851e1c0`, personaPorActualizar);
//6934353ce9794a03e851e1c0

function EliminarPersonaPorID(id) {
    fetch(`${url}persona/${id}`, {
        method : `DELETE`,
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify(id)
    }).then(data => {
            if(data.status == 200){

                console.log("Su información ha sido actualizada con éxito")
            }else{
                console.log("Lo sentimos no se pudo actualizar su información");
            }
        })
        .catch(error => console.log(error))
}

// EliminarPersonaPorID(`6934383ce9794a03e851e1d1`);

//693437efe9794a03e851e1cd