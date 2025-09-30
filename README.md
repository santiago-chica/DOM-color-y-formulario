# Ejercicio DOM, colores y formulario
A continuación se explicará porque funciona el código

## Índice
Página sencilla para la navegación de los ejercicios. Al ser un código relativamente sencillo no es necesario entrar a profundidad.
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Índice</title>
    <link rel="stylesheet" href="styles/index.css">
</head>
<body>
    <nav class="nav">
        <ol class="list">
            <li><a href="color.html">Párrafos de color rojo</a></li>
            <li><a href="dom.html">DOM</a></li>
            <li><a href="formulario.html">Formulario</a></li>
        </ol>
    </nav>
</body>
</html>
```

### Captura
![Índice](sample_images/indice.PNG)

## Colores
Este código permite convertir todos los elementos con el selector `p` en un color rojo. Se utiliza un `forEach` para iterar por todos los elementos de este tipo.
```javascript
const $$ = document.querySelectorAll.bind(document);

$$('p').forEach(e => {
    e.style.color = 'red';
});
```

### Captura
![Índice](sample_images/rojo.PNG)

## Formulario
Se selecciona el formulario, y cuando hace el `submit`, utiliza `e.preventDefault()` para evitar que haga su comportamiento predeterminado de hacer un request HTTP, y se pone una alerta para notificar al usuario
```javascript
const $ = document.querySelector.bind(document);

$('#formulario').addEventListener("submit", e => {
    e.preventDefault();
    alert("Bloqueado");
});
```
Este es el HTML. Contiene los siguientes parámetros
- Nombre
- Apellido
- Género (Masculino, Femenino u Otro)
- Teléfono
- Un checkbox para compartirnos los datos
```html
<form action="post" id="formulario">
    <div>
        <label for="first_name">Nombre</label>
        <input type="text" name="first_name" id="" required>
    </div>
    <div>
        <label for="last_name">Apellido</label>
        <input type="text" name="last_name" id="" required>
    </div>
    <div>
        <label for="gender">Género</label>
        <input type="radio" name="gender" id="" value="masculino" required>
        Masculino
        <input type="radio" name="gender" id="" value="femenino" required>
        Femenino
        <input type="radio" name="gender" id="" value="otro" required>
        Otro
    </div>
    <div>
        <label for="phone">Teléfono</label>
        <input type="tel" name="phone" id="" required>
    </div>
    <div>
        <label for="terms">¿Acepta compartirnos sus datos?</label>
        <input type="checkbox" name="terms" id="" required>
    </div>
    <div>
        <input type="reset" value="Reiniciar">
        <input type="submit" value="Ingresar" id="submitButton">
    </div>
</form>
```
Se colocaron algunos id preliminares pero ninguno esta siendo utilizado. Y se usa el atributo required para mostrar que es obligatorio

### Captura
![Índice](sample_images/formulario.PNG)

## DOM
El ejercicio del DOM está dividido en las siguientes partes
### Click a un botón para cambiar el título
Se utiliza una lista de posibles opciones y se elije una aleatoriamente. También se pone el color del texto a azúl.
```javascript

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
```
### Boton alerta
Se establece un botón que coloque una alerta
```javascript
// Crear un botón que al hacer click muestre un alert
const botonAlert = $('#alerta');
botonAlert.addEventListener('click', () => {
    alert('Hola, has hecho click en el botón');
});
```

### Div que reacciona al mouse
Con los eventos `mouseenter` y `mouseleave` se cambia acordemente un div de su color, contenido de texto y color de fondo.
```javascript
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
```
### Lista dinámica
Se coloca un input para poder colocar el nombre del nuevo elemento. Al darle click al botón se crea ese nuevo elemento. Al darle click al botón de eliminar, se busca el último nodo hijo, y se intenta eliminar con un chequeo de que NO esté vacío. En caso de que el usuario no coloque ningún texto se pone `Sin definir` predeterminadamente.
```javascript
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
```

### Captura
![Índice](sample_images/dom.PNG)

Presenta: Santiago Garzón Chica
