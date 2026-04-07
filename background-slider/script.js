const body = document.body;
const slides = document.querySelectorAll(".slide");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");

let activeSlide = 0; // Variável de controle do slide atual

// Evento para avançar o slide
rightBtn.addEventListener("click", () => {
  activeSlide++;

  // Lógica de loop infinito para frente
  if (activeSlide > slides.length - 1) {
    activeSlide = 0;
  }

  setBgToBody();
  setActiveSlide();
});

// Evento para retroceder o slide
leftBtn.addEventListener("click", () => {
  activeSlide--;

  // Lógica de loop infinito para trás
  if (activeSlide < 0) {
    activeSlide = slides.length - 1;
  }

  setBgToBody();
  setActiveSlide();
});

// Inicializa o fundo do body no carregamento
setBgToBody();

// Sincroniza o fundo do body com a imagem do slide ativo
function setBgToBody() {
  body.style.backgroundImage = slides[activeSlide].style.backgroundImage;
}

// Gerencia a classe 'active' para exibir apenas o slide atual
function setActiveSlide() {
  slides.forEach((slide) => slide.classList.remove("active"));

  slides[activeSlide].classList.add("active");
}
