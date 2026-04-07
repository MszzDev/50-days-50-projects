const textEl = document.getElementById("text");
const speedEl = document.getElementById("speed");
const text = "We Love Programming!"; // O texto que será digitado
let idx = 1; // Índice inicial do caractere
let speed = 300 / speedEl.value; // Cálculo da velocidade inicial

writeText();

function writeText() {
  // Exibe uma fatia do texto do índice 0 até o índice atual (idx)
  textEl.innerText = text.slice(0, idx);

  idx++;

  // Se o índice ultrapassar o tamanho do texto, reseta para o início
  if (idx > text.length) {
    idx = 1;
  }

  // Chama a função novamente após o tempo definido em 'speed'
  setTimeout(writeText, speed);
}

// Listener para atualizar a velocidade em tempo real conforme o input muda
speedEl.addEventListener("input", (e) => (speed = 300 / e.target.value));
