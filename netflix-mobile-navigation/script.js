const open_btn = document.querySelector(".open-btn");
const close_btn = document.querySelector(".close-btn");
// Seleciona todas as camadas que possuem a classe .nav
const nav = document.querySelectorAll(".nav");

/**
 * Ao abrir, adicionamos a classe 'visible' em todas as camadas.
 * O CSS cuidará da ordem de aparecimento através dos delays.
 */
open_btn.addEventListener("click", () => {
  nav.forEach((nav_el) => nav_el.classList.add("visible"));
});

/**
 * Ao fechar, removemos a classe 'visible'.
 * Os delays são invertidos no CSS para que as camadas sumam na ordem correta.
 */
close_btn.addEventListener("click", () => {
  nav.forEach((nav_el) => nav_el.classList.remove("visible"));
});
