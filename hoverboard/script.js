const container = document.getElementById("container");
// Paleta de cores vibrantes para o efeito de neon
const colors = ["#e74c3c", "#8e44ad", "#3498db", "#e67e22", "#2ecc71"];
const SQUARES = 500; // Define a quantidade total de quadrados na grade

/**
 * Loop para criação dinâmica da grade.
 * Em vez de 500 linhas de HTML, usamos apenas 10 linhas de JS.
 */
for (let i = 0; i < SQUARES; i++) {
  const square = document.createElement("div");
  square.classList.add("square");

  // Detecta quando o mouse entra no quadrado
  square.addEventListener("mouseover", () => setColor(square));

  // Detecta quando o mouse sai do quadrado
  square.addEventListener("mouseout", () => removeColor(square));

  container.appendChild(square);
}

function setColor(element) {
  const color = getRandomColor();
  element.style.background = color;
  // Adiciona um brilho neon usando múltiplas sombras (box-shadow)
  element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`;
}

function removeColor(element) {
  // Retorna à cor de fundo padrão e remove o brilho
  element.style.background = "#1d1d1d";
  element.style.boxShadow = "0 0 2px #000";
}

function getRandomColor() {
  // Sorteia uma cor do array de cores definido no início
  return colors[Math.floor(Math.random() * colors.length)];
}
