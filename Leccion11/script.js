let botonPagar = document.getElementById("IdBotonPagar");
console.log(botonPagar.disabled);

document.getElementById("menuPegajoso").style.position = "sticky";
document.getElementById("menuPegajoso").style.top = "0px";  

let producto = [
    { codigo: '1010', producto: 'manzana', precio: 0.25 },
    { codigo: '2020', producto: 'banana', precio: 0.15 },
    { codigo: '3030', producto: 'naranja', precio: 0.30 },
    { codigo: '4040', producto: 'pera', precio: 0.20 },
    { codigo: '5050', producto: 'uva', precio: 0.40 }
]

let arregloaAgregadoProducto = [];

function buscarAgregarProducto() {
    let obtenerCodigoProducto = document.getElementById('idProducto').value;
    console.log(obtenerCodigoProducto);

    if (obtenerCodigoProducto == null || obtenerCodigoProducto.trim() == "" || obtenerCodigoProducto == undefined) {
        EnviarAlerta('alert', 'alert-warning', 'El codigo del producto no puede estar vacio, ingrese uno para realizar busqueda');
    } else {

        let productoEncontrado = producto.find(x => x.codigo == obtenerCodigoProducto);
        console.log(productoEncontrado);

        if (productoEncontrado == null || productoEncontrado == undefined) {
            EnviarAlerta('alert', 'alert-warning', 'Producto no encontrado, ingrese un codigo valido');
        } else {

            arregloaAgregadoProducto.push(productoEncontrado);
            calcularValores();
            renderizarTabla();
            vuelto();
        }
    }
}
    function renderizarTabla() {

        document.getElementById('detalle').innerHTML = '';
        arregloaAgregadoProducto.forEach((element, index) => {
            document.getElementById('detalle').innerHTML +=
                `<tr>
                <td>${element.codigo}</td>
                <td>${element.producto}</td>
                <td>1</td>
                <td>${element.precio.toFixed(2)}</td>
                <td><span onclick='eliminarProducto(${index})' class="material-symbols-outlined">delete</span></td>
            </tr>`;
        });
    }

    //id="IdSubtotal" 
    //id="Idiva" 
    //id="IdTotal" 

function calcularValores() {
    let sumaSubtotal = 0;
    arregloaAgregadoProducto.forEach(element => {
        sumaSubtotal += element.precio;
    });
    document.getElementById('IdSubtotal').value = `$ ${sumaSubtotal.toFixed(2)}`;
    console.log(sumaSubtotal);
    let ivacobrado = sumaSubtotal * 0.15;
    document.getElementById('Idiva').value = `$ ${ivacobrado.toFixed(2)}`;
    let totalPagar = sumaSubtotal + ivacobrado;
    document.getElementById('IdTotal').value = `$ ${totalPagar.toFixed(2)}`;
    return totalPagar;
}

function eliminarProducto(index) {
    arregloaAgregadoProducto.splice(index, 1);
    renderizarTabla();
    calcularValores();
}

function EnviarAlerta(primerClase, SegundaClase, mensaje) {
    let alerta = document.getElementById('IdAlerta');
    alerta.classList.add(`${primerClase}`, `${SegundaClase}`); //alert alert-danger
    alerta.innerHTML = mensaje;

    setTimeout(() => {
        alerta.classList.remove(`${primerClase}`, `${SegundaClase}`);
        alerta.innerHTML = "";
    }, 4000);
}


document.getElementById("IdValorRecibido").addEventListener(`input`, function(){
    vuelto();
});

function vuelto(){
    let valorRecibido = document.getElementById("IdValorRecibido").value;
    let ValorTotal = calcularValores();
    let cambio = valorRecibido - ValorTotal;
    console.log(`Valor Recibido: ${valorRecibido}`);
    console.log(`Cambio: ${cambio}`);    
    let elementoCambio = document.getElementById("IdCambio");
    document.getElementById("IdCambio").value = "$ "+cambio.toFixed(2);
    if(cambio < 0){
        elementoCambio.style.color = "red";
    }else{
        botonPagar.disabled = false;
        elementoCambio.style.color = "aqua";
        elementoCambio.style.backgroundColor = "black";
    }

}

