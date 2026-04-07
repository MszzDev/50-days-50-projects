const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  // Define o valor inicial visível como zero
  counter.innerText = "0";

  const updateCounter = () => {
    /**
     * O operador '+' converte a string para número.
     * target: valor final vindo do atributo HTML.
     * c: valor atual exibido no elemento.
     */
    const target = +counter.getAttribute("data-target");
    const c = +counter.innerText;

    // Define a velocidade do incremento (valor total dividido por 200)
    const increment = target / 200;

    if (c < target) {
      // Arredonda para cima e atualiza o texto
      counter.innerText = `${Math.ceil(c + increment)}`;
      // Chama a função novamente após 1ms para criar o efeito de animação
      setTimeout(updateCounter, 1);
    } else {
      // Garante que o valor final seja exatamente o target ao terminar
      counter.innerText = target;
    }
  };

  // Inicia o ciclo de animação para cada contador
  updateCounter();
});
