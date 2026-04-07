const search = document.querySelector(".search");
const btn = document.querySelector(".btn");
const input = document.querySelector(".input");

/**
 * Evento de clique no botão de busca.
 * Responsável por alternar a visibilidade do campo de entrada.
 */
btn.addEventListener("click", () => {
  // Adiciona ou remove a classe 'active' do container pai
  search.classList.toggle("active");

  // Foca automaticamente no input para que o usuário possa digitar imediatamente
  input.focus();
});
