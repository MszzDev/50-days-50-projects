const button = document.getElementById("button");
const toasts = document.getElementById("toasts");

const messages = [
  "Message One",
  "Message Two",
  "Message Three",
  "Message Four",
];

const types = ["info", "success", "error"];

button.addEventListener("click", () => createNotification());

function createNotification(message = null, type = null) {
  // Cria o elemento da notificação dinamicamente
  const notif = document.createElement("div");
  notif.classList.add("toast");

  // Define a cor/tipo da notificação (aleatório se não for passado por parâmetro)
  notif.classList.add(type ? type : getRandomType());

  // Define o texto (aleatório se não for passado por parâmetro)
  notif.innerText = message ? message : getRandomMessage();

  toasts.appendChild(notif);

  /**
   * Gerenciamento de Memória:
   * Remove o elemento do DOM após 3 segundos para evitar
   * acúmulo de elementos invisíveis na árvore do documento.
   */
  setTimeout(() => {
    notif.remove();
  }, 3000);
}

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

function getRandomType() {
  return types[Math.floor(Math.random() * types.length)];
}
