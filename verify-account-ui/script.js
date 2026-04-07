const codes = document.querySelectorAll(".code");

// Define o foco inicial no primeiro campo de entrada assim que a página carrega
codes[0].focus();

codes.forEach((code, idx) => {
  code.addEventListener("keydown", (e) => {
    // Se a tecla for um número entre 0 e 9
    if (e.key >= 0 && e.key <= 9) {
      // Limpa o valor atual para garantir que apenas um dígito seja inserido
      codes[idx].value = "";
      /**
       * setTimeout de 10ms é usado para permitir que o navegador processe
       * a entrada antes de mover o foco para o próximo input (idx + 1).
       */
      setTimeout(() => codes[idx + 1].focus(), 10);
    }
    // Se a tecla for Backspace, move o foco para o campo anterior (idx - 1)
    else if (e.key === "Backspace") {
      setTimeout(() => codes[idx - 1].focus(), 10);
    }
  });
});
