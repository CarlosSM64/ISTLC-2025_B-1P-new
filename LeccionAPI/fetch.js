// https://crudcrud.com/api/b48ae3f8142949b38ef21f8193e5b1d5 

const fetch = require(`node-fetch`);;
const url = "https://crudcrud.com/api/b71b76658f4e439baa7e32486909e78a/";

function ObtenerDescripcionPorID(id){
    fetch(`https://crudcrud.com/api/b71b76658f4e439baa7e32486909e78a/descripcion/${id}`)
    .then(respuesta => respuesta.json())
    .then(data => console.log(data))
    .catch(error => console.log(error))
}