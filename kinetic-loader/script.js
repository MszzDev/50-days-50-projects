/**
 * O Kinetic Loader funciona primariamente via CSS.
 * Este script pode ser usado para esconder o loader após
 * o carregamento completo do conteúdo da página ou de uma API.
 */

window.addEventListener("load", () => {
  const loader = document.querySelector(".kinetic");

  // Exemplo: Esconder o loader após 2 segundos (simulando carregamento)
  setTimeout(() => {
    // loader.style.display = 'none';
    console.log("Loader finalizado. O conteúdo pode ser exibido.");
  }, 2000);
});
