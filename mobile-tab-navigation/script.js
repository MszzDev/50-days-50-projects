// Seleciona todas as imagens (conteúdos) e todos os itens da lista de navegação
const contents = document.querySelectorAll(".content");
const listItems = document.querySelectorAll("nav ul li");

listItems.forEach((item, idx) => {
  // Adiciona o evento de clique para cada aba da navegação
  item.addEventListener("click", () => {
    // Remove as classes de exibição de todos os elementos para resetar o estado
    hideAllContents();
    hideAllItems();

    // Adiciona a classe ativa apenas ao item clicado
    item.classList.add("active");
    // Usa o índice (idx) do clique para mostrar a imagem correspondente
    contents[idx].classList.add("show");
  });
});

function hideAllContents() {
  // Percorre as imagens e remove a classe 'show'
  contents.forEach((content) => content.classList.remove("show"));
}

function hideAllItems() {
  // Percorre os itens da lista e remove a classe 'active'
  listItems.forEach((item) => item.classList.remove("active"));
}
