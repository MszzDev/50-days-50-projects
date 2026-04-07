// Seleciona todos os elementos com a classe panel
const panels = document.querySelectorAll(".panel");

panels.forEach((panel) => {
  // Adiciona um evento de clique para cada painel
  panel.addEventListener("click", () => {
    // Remove a classe 'active' de todos os outros antes de adicionar ao atual
    removeActiveClasses();
    panel.classList.add("active");
  });
});

function removeActiveClasses() {
  // Função utilitária para limpar o estado de todos os painéis
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}
