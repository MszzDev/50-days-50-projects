const open = document.getElementById("open");
const close = document.getElementById("close");
const container = document.querySelector(".container");

/**
 * Ao clicar no botão de abrir, adicionamos a classe 'show-nav' ao container.
 * O CSS usará essa classe como gatilho para rotacionar o conteúdo e o menu circular.
 */
open.addEventListener("click", () => container.classList.add("show-nav"));

/**
 * Ao fechar, removemos a classe, retornando o container à posição original (0 graus).
 */
close.addEventListener("click", () => container.classList.remove("show-nav"));
