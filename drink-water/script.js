const smallCups = document.querySelectorAll(".cup-small");
const liters = document.getElementById("liters");
const percentage = document.getElementById("percentage");
const remained = document.getElementById("remained");

// Inicializa o estado do copo grande no carregamento da página
updateBigCup();

smallCups.forEach((cup, idx) => {
  cup.addEventListener("click", () => highlightCups(idx));
});

function highlightCups(idx) {
  /**
   * Lógica para permitir desmarcar o último copo clicado:
   * Se o copo clicado já está cheio e não há um próximo copo cheio,
   * ou se é o último copo da lista, retrocedemos o índice para desmarcá-lo.
   */
  if (idx === 7 && smallCups[idx].classList.contains("full")) {
    idx--;
  } else if (
    smallCups[idx].classList.contains("full") &&
    !smallCups[idx].nextElementSibling.classList.contains("full")
  ) {
    idx--;
  }

  // Adiciona ou remove a classe 'full' baseado no índice selecionado
  smallCups.forEach((cup, idx2) => {
    if (idx2 <= idx) {
      cup.classList.add("full");
    } else {
      cup.classList.remove("full");
    }
  });

  updateBigCup();
}

function updateBigCup() {
  const fullCups = document.querySelectorAll(".cup-small.full").length;
  const totalCups = smallCups.length;

  // Gerenciamento da área de porcentagem (preenchimento azul)
  if (fullCups === 0) {
    percentage.style.visibility = "hidden";
    percentage.style.height = 0;
  } else {
    percentage.style.visibility = "visible";
    // 330px é a altura total definida no CSS para o copo grande
    percentage.style.height = `${(fullCups / totalCups) * 330}px`;
    percentage.innerText = `${(fullCups / totalCups) * 100}%`;
  }

  // Gerenciamento da área de 'restante' (espaço branco)
  if (fullCups === totalCups) {
    remained.style.visibility = "hidden";
    remained.style.height = 0;
  } else {
    remained.style.visibility = "visible";
    // Cálculo: 2L menos a soma dos copos de 250ml convertidos para litros
    liters.innerText = `${2 - (250 * fullCups) / 1000}L`;
  }
}
