function guardarPersonas() {
    let formularioshtml = document.forms
    ['formulario']

    let nombre = formularioshtml['Idnombre'].value;
    let apellido = formularioshtml['Idapellido'].value;
    let edad = formularioshtml['Idedad'].value;
    console.log(`El estudiante es: ${nombre + ' ' + apellido} y tiene ${edad}`);

    document.getElementById("respuesta").innerHTML = `<h1>El estudiante es ${nombre + ' '+ apellido}  y tiene ${edad} </h1>`;
    mostrarPersonas(nombre,apellido, edad);
}

function mostrarPersonas(nombre,apellido,edad){
    let bodyElement = document.getElementById("detalle")
    console.log(bodyElement);

    bodyElement.innerHTML += `
    <tr>
        <th>${nombre}</th>
        <th>${apellido}</th>
        <th>${edad}</th>
    </tr>
    
    `
}