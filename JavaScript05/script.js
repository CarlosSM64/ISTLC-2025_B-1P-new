/*
console.log(`Hola mundo desde Javascript`)

let titulo = document.getElementById("titulo");
console.log(titulo.innerHTML);

let parrafo = document.getElementById("parrafo");
console.log(parrafo.innerHTML)

titulo.innerHTML = "El mejor titulo del mundo";
console.log(titulo.innerHTML);*/

/*let titulos = document.getElementsByTagName("h1");

for (let element of titulos) {
    console.log(element.InnerHTML);
}
console.log("FOREACH");

Array.from(titulos).forEach(element => {
    console.log(element.InnerHTML);
})*/

/*let elementPorClaseCss = document.
getElementsByClassName("azul");
console.log(`No de Clase de css: ${elementPorClaseCss.length}`);
for (let element of elementPorClaseCss) {
    console.log(element.innerHTML);
}*/

let elementQuerySelector = document.
querySelectorAll("h1.azul");
console.log(`No de Clase de css: ${elementQuerySelector.length}`);
for (let element of elementQuerySelector) {
    console.log(element.innerHTML);
}
