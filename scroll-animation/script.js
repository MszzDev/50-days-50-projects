const boxes = document.querySelectorAll(".box");

// Adiciona um ouvinte de evento para o movimento de scroll da janela
window.addEventListener("scroll", checkBoxes);

// Chama a função uma vez no início para mostrar as caixas que já estão no topo
checkBoxes();

function checkBoxes() {
  /**
   * Define o ponto de gatilho da animação.
   * Dividir a altura da janela por 5 e multiplicar por 4 (80%)
   * faz com que os elementos apareçam um pouco antes de chegarem ao fundo.
   */
  const triggerBottom = (window.innerHeight / 5) * 4;

  boxes.forEach((box) => {
    /**
     * getBoundingClientRect().top retorna a distância do topo
     * do elemento em relação ao topo da janela de visualização.
     */
    const boxTop = box.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      // Se o topo da caixa entrou na área de gatilho, adiciona a classe show
      box.classList.add("show");
    } else {
      // Remove a classe se o usuário rolar para cima novamente
      box.classList.remove("show");
    }
  });
}
