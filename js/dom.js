const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const titulo = $('#titulo');
const boton = $('#boton');

const possibleResponse = ["Easter EGG", "JS ta bien", "Quiero dormir porfavor ;(", "No se que mas inventarme"];
let lastResponse = "";

boton.addEventListener('click', () => {
    let randomResponse = lastResponse;
    while (randomResponse === lastResponse) {
        randomResponse = possibleResponse[Math.round(Math.random() * (possibleResponse.length - 1))];
    };

    lastResponse = randomResponse;
    titulo.textContent = randomResponse;
    titulo.style.color = 'blue';
});

// Crear un botón que al hacer click muestre un alert
const botonAlert = $('#alerta');
botonAlert.addEventListener('click', () => {
    alert('Hola, has hecho click en el botón');
});

// crear un div que cambia de color el fondo al pasar el mouse sobre el div
const divHover = $('#hover');
divHover.addEventListener('mouseenter', () => {
    divHover.style.backgroundColor = 'red';
    divHover.style.color = 'white';
    divHover.textContent = "Te veo 👁👁";

});
divHover.addEventListener('mouseleave', () => {
    divHover.style.backgroundColor = null;
    divHover.style.color = null;
    divHover.textContent = "Pasa el mouse por aquí";
});

// Crear una lista y un boton que agregue un nuevo elemento a la lista cada vez que se hace click

const botonLista = $('#lista_button');
const botonRemove = $('#remove_button');
const lista = $('#lista');
const inputText = $('#input_texto');

botonLista.addEventListener('click', () => {
    const nuevoElemento = document.createElement('li');
    const text = inputText.value || 'Sin definir';
    nuevoElemento.textContent = text;
    lista.appendChild(nuevoElemento);
});

botonRemove.addEventListener('click', () => {
    const lastChild = lista.lastElementChild;
    if (!lastChild) {
        alert('No hay más elementos que eliminar');
        return;
    };
    lista.removeChild(lista.lastElementChild);
});