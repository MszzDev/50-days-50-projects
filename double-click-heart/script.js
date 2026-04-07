const loveMe = document.querySelector(".loveMe");
const times = document.querySelector("#times");

let clickTime = 0;
let timesClicked = 0;

// Implementação manual de detecção de clique duplo
loveMe.addEventListener("click", (e) => {
  if (clickTime === 0) {
    // Primeiro clique: registra o timestamp atual
    clickTime = new Date().getTime();
  } else {
    // Segundo clique: verifica se o intervalo é menor que 800ms
    if (new Date().getTime() - clickTime < 800) {
      createHeart(e);
      clickTime = 0; // Reseta o cronômetro
    } else {
      // Se demorou demais, considera este como um novo "primeiro clique"
      clickTime = new Date().getTime();
    }
  }
});

const createHeart = (e) => {
  const heart = document.createElement("i");
  heart.classList.add("fas");
  heart.classList.add("fa-heart");

  // Posição do clique na janela (viewport)
  const x = e.clientX;
  const y = e.clientY;

  // Posição do elemento pai (imagem) na página
  const leftOffset = e.target.offsetLeft;
  const topOffset = e.target.offsetTop;

  // Cálculo da posição exata DENTRO da imagem
  const xInside = x - leftOffset;
  const yInside = y - topOffset;

  heart.style.top = `${yInside}px`;
  heart.style.left = `${xInside}px`;

  loveMe.appendChild(heart);

  // Atualiza o contador de curtidas
  times.innerHTML = ++timesClicked;

  // Remove o ícone do DOM após 1 segundo para manter a performance
  setTimeout(() => heart.remove(), 1000);
};
