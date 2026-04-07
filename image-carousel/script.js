const imgs = document.getElementById("imgs");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");
const img = document.querySelectorAll("#imgs img");

let idx = 0; // Índice que controla qual imagem está visível

// Define a execução automática do carrossel a cada 2 segundos
let interval = setInterval(run, 2000);

function run() {
  idx++;
  changeImage();
}

function changeImage() {
  /**
   * Lógica de loop:
   * Se ultrapassar a última imagem, volta para a primeira (0).
   * Se for menor que a primeira, vai para a última.
   */
  if (idx > img.length - 1) {
    idx = 0;
  } else if (idx < 0) {
    idx = img.length - 1;
  }

  // Move o container horizontalmente baseado na largura da imagem (500px)
  imgs.style.transform = `translateX(${-idx * 500}px)`;
}

/**
 * Função crucial: Reinicia o temporizador quando o usuário clica manualmente.
 * Isso evita que a imagem mude logo após o clique do usuário por causa do ciclo antigo.
 */
function resetInterval() {
  clearInterval(interval);
  interval = setInterval(run, 2000);
}

rightBtn.addEventListener("click", () => {
  idx++;
  changeImage();
  resetInterval();
});

leftBtn.addEventListener("click", () => {
  idx--;
  changeImage();
  resetInterval();
});
