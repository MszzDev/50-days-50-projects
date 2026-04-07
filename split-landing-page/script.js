// Seleciona as áreas de interação e o container pai
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const container = document.querySelector(".container");

/**
 * Eventos para o lado esquerdo:
 * Quando o mouse entra, adiciona a classe que expande o lado esquerdo.
 * Quando sai, remove a classe para retornar ao estado 50/50.
 */
left.addEventListener("mouseenter", () =>
  container.classList.add("hover-left"),
);
left.addEventListener("mouseleave", () =>
  container.classList.remove("hover-left"),
);

/**
 * Eventos para o lado direito:
 * Mesma lógica aplicada para expandir o lado do Xbox.
 */
right.addEventListener("mouseenter", () =>
  container.classList.add("hover-right"),
);
right.addEventListener("mouseleave", () =>
  container.classList.remove("hover-right"),
);
