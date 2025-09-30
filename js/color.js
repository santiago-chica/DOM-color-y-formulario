const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

$$('p').forEach(e => {
    e.style.color = 'red';
});