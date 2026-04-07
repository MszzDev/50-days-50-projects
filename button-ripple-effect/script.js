const buttons = document.querySelectorAll(".ripple");

buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    // Posição do clique em relação à página inteira (viewport)
    const x = e.pageX;
    const y = e.pageY;

    // Posição do botão em relação ao topo e à esquerda da página
    const buttonTop = e.target.offsetTop;
    const buttonLeft = e.target.offsetLeft;

    // Cálculo da posição exata do clique DENTRO do botão
    const xInside = x - buttonLeft;
    const yInside = y - buttonTop;

    // Criação dinâmica do elemento span que será a "onda"
    const circle = document.createElement("span");
    circle.classList.add("circle");
    circle.style.top = yInside + "px";
    circle.style.left = xInside + "px";

    // Adiciona o círculo ao botão (o 'this' refere-se ao botão clicado)
    this.appendChild(circle);

    // Remove o elemento do DOM após 500ms (tempo da animação) para evitar acúmulo de lixo
    setTimeout(() => circle.remove(), 500);
  });
});
