const canvas = document.getElementById("canvas");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const sizeEL = document.getElementById("size");
const colorEl = document.getElementById("color");
const clearEl = document.getElementById("clear");

// Obtém o contexto de renderização 2D do canvas
const ctx = canvas.getContext("2d");

let size = 10;
let isPressed = false;
colorEl.value = "black";
let color = colorEl.value;
let x;
let y;

// Evento disparado quando o botão do mouse é pressionado
canvas.addEventListener("mousedown", (e) => {
  isPressed = true;

  // Captura a posição inicial do cursor relativa ao canvas
  x = e.offsetX;
  y = e.offsetY;
});

// Evento disparado quando o botão do mouse é solto (aplicado ao documento para evitar travamentos fora do canvas)
document.addEventListener("mouseup", (e) => {
  isPressed = false;

  x = undefined;
  y = undefined;
});

// Evento disparado durante a movimentação do mouse
canvas.addEventListener("mousemove", (e) => {
  if (isPressed) {
    const x2 = e.offsetX;
    const y2 = e.offsetY;

    // Desenha um círculo no ponto atual para suavizar as curvas
    drawCircle(x2, y2);
    // Desenha uma linha entre o ponto anterior e o atual para criar o traço contínuo
    drawLine(x, y, x2, y2);

    // Atualiza a posição anterior
    x = x2;
    y = y2;
  }
});

function drawCircle(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2); // Desenha um círculo completo
  ctx.fillStyle = color;
  ctx.fill();
}

function drawLine(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 2;
  ctx.stroke();
}

function updateSizeOnScreen() {
  sizeEL.innerText = size;
}

increaseBtn.addEventListener("click", () => {
  size += 5;

  if (size > 50) {
    size = 50;
  }

  updateSizeOnScreen();
});

decreaseBtn.addEventListener("click", () => {
  size -= 5;

  if (size < 5) {
    size = 5;
  }

  updateSizeOnScreen();
});

// Atualiza a cor do pincel dinamicamente
colorEl.addEventListener("change", (e) => (color = e.target.value));

// Limpa toda a área do canvas
clearEl.addEventListener("click", () =>
  ctx.clearRect(0, 0, canvas.width, canvas.height),
);
