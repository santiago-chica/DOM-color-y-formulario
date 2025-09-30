const $ = document.querySelector.bind(document);

$('#formulario').addEventListener("submit", e => {
    e.preventDefault();
    alert("Bloqueado");
});