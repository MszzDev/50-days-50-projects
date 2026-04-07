// Seleciona todos os botões de alternância da página
const toggles = document.querySelectorAll(".faq-toggle");

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    /**
     * toggle: é o botão clicado
     * parentNode: acessa a div pai (com a classe .faq)
     * classList.toggle('active'): adiciona a classe se não existir,
     * ou remove se já existir, controlando a abertura/fechamento.
     */
    toggle.parentNode.classList.toggle("active");
  });
});
