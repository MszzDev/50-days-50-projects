const resetBtn = document.querySelector("#reset");
const playBtn = document.querySelector("#play");
const timerEl = document.querySelector("#timer");
const root = document.querySelector(":root"); // Acessa as variáveis do CSS

// Configuração inicial
const totalSeconds = 60;
let playing = false;
let currentSeconds = totalSeconds;
timerEl.innerText = formatTime(totalSeconds);

// Define o intervalo que executa a cada 1 segundo (1000ms)
const timerInterval = setInterval(run, 1000);

playBtn.addEventListener("click", () => {
  playing = !playing;
  // Alterna classes visuais e ícones conforme o estado (play/pause)
  playBtn.classList.toggle("play");
  playBtn.classList.toggle("bg-green-500");
  const playIcon = playBtn.querySelector("i");
  playIcon.classList.toggle("fa-play");
  playIcon.classList.toggle("fa-pause");
});

resetBtn.addEventListener("click", resetAll);

function run() {
  if (playing) {
    currentSeconds -= 1;
    if (currentSeconds <= 0) {
      clearInterval(timerInterval);
      resetAll();
    }

    timerEl.innerText = formatTime(currentSeconds);
    // Atualiza a variável --degrees no CSS para animar o círculo e o ponteiro
    root.style.setProperty("--degrees", calcDeg());
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const newSeconds = seconds % 60;

  // Formatação com padStart para garantir dois dígitos (ex: 01:05)
  return `${minutes.toString().padStart(2, "0")}:${newSeconds
    .toString()
    .padStart(2, "0")}`;
}

function calcDeg() {
  // Converte a proporção do tempo restante em graus (0 a 360)
  return `${360 - (currentSeconds / totalSeconds) * 360}deg`;
}

function resetAll() {
  playing = false;
  // Restaura o estado inicial dos botões e do contador
  playBtn.classList.remove("play");
  playBtn.classList.remove("bg-green-500");
  const playIcon = playBtn.querySelector("i");
  playIcon.classList.remove("fa-pause");
  playIcon.classList.add("fa-play");
  currentSeconds = totalSeconds;
  timerEl.innerText = formatTime(totalSeconds);
  root.style.setProperty("--degrees", "0deg");
}
