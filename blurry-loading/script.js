const loadText = document.querySelector(".loading-text");
const bg = document.querySelector(".bg");

let load = 0;

// Define um intervalo para executar a função a cada 30 milissegundos
let int = setInterval(blurring, 30);

function blurring() {
  load++;

  // Para a execução quando atingir 100%
  if (load > 99) {
    clearInterval(int);
  }

  // Atualiza o texto na tela
  loadText.innerText = `${load}%`;

  // Mapeia o valor de 'load' (0 a 100) para a opacidade do texto (1 a 0)
  loadText.style.opacity = scale(load, 0, 100, 1, 0);

  // Mapeia o valor de 'load' (0 a 100) para o desfoque do fundo (30px a 0px)
  bg.style.filter = `blur(${scale(load, 0, 100, 30, 0)}px)`;
}

/**
 * Função para mapear um intervalo de números para outro intervalo.
 * Útil para converter progresso (0-100) em valores de CSS (como opacidade ou pixels).
 * Referência: https://stackoverflow.com/questions/10756313/javascript-jquery-map-a-range-of-numbers-to-another-range-of-numbers
 */
const scale = (num, in_min, in_max, out_min, out_max) => {
  return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
};
