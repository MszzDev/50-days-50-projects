const ratings = document.querySelectorAll(".rating");
const ratingsContainer = document.querySelector(".ratings-container");
const sendBtn = document.querySelector("#send");
const panel = document.querySelector("#panel");
let selectedRating = "Satisfied";

/**
 * Event Delegation: Adicionamos o listener ao container pai (.ratings-container)
 * em vez de adicionar a cada elemento individualmente.
 */
ratingsContainer.addEventListener("click", (e) => {
  // Caso o clique ocorra na imagem (target.parentNode é a div .rating)
  if (
    e.target.parentNode.classList.contains("rating") &&
    e.target.nextElementSibling
  ) {
    removeActive();
    e.target.parentNode.classList.add("active");
    selectedRating = e.target.nextElementSibling.innerHTML;
  }
  // Caso o clique ocorra no texto <small> (target.previousElementSibling é a imagem)
  else if (
    e.target.parentNode.classList.contains("rating") &&
    e.target.previousSibling &&
    e.target.previousElementSibling.nodeName === "IMG"
  ) {
    removeActive();
    e.target.parentNode.classList.add("active");
    selectedRating = e.target.innerHTML;
  }
});

// Substitui o conteúdo do painel por uma mensagem de agradecimento ao enviar
sendBtn.addEventListener("click", (e) => {
  panel.innerHTML = `
        <i class="fas fa-heart"></i>
        <strong>Obrigado!</strong>
        <br>
        <strong>Feedback: ${selectedRating}</strong>
        <p>Usaremos seu feedback para melhorar nosso suporte ao cliente</p>
    `;
});

function removeActive() {
  for (let i = 0; i < ratings.length; i++) {
    ratings[i].classList.remove("active");
  }
}
