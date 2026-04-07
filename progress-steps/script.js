const progress = document.getElementById("progress");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const circles = document.querySelectorAll(".circle");

// Variável de estado que rastreia o passo atual
let currentActive = 1;

next.addEventListener("click", () => {
  currentActive++;

  // Garante que o estado não ultrapasse o número de círculos
  if (currentActive > circles.length) {
    currentActive = circles.length;
  }

  update();
});

prev.addEventListener("click", () => {
  currentActive--;

  // Garante que o estado não seja menor que o primeiro passo
  if (currentActive < 1) {
    currentActive = 1;
  }

  update();
});

function update() {
  // Itera sobre os círculos para aplicar a classe 'active' baseada no estado
  circles.forEach((circle, idx) => {
    if (idx < currentActive) {
      circle.classList.add("active");
    } else {
      circle.classList.remove("active");
    }
  });

  const actives = document.querySelectorAll(".active");

  /**
   * Cálculo da largura da barra de progresso:
   * Subtraímos 1 de ambos para que a barra preencha os espaços entre os círculos.
   * 4 círculos = 3 espaços (0%, 33%, 66%, 100%).
   */
  progress.style.width =
    ((actives.length - 1) / (circles.length - 1)) * 100 + "%";

  // Gerenciamento do estado de desabilitação dos botões
  if (currentActive === 1) {
    prev.disabled = true;
  } else if (currentActive === circles.length) {
    next.disabled = true;
  } else {
    prev.disabled = false;
    next.disabled = false;
  }
}
