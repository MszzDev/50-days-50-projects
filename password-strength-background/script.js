const password = document.getElementById("password");
const background = document.getElementById("background");

/**
 * Evento de entrada: detecta cada caractere digitado ou removido.
 */
password.addEventListener("input", (e) => {
  const input = e.target.value;
  const length = input.length;

  /**
   * Lógica do Blur:
   * Começa em 20px (totalmente desfocado).
   * A cada caractere, subtrai 2px.
   * Quando a senha atinge 10 caracteres, o desfoque chega a 0px (imagem nítida).
   */
  const blurValue = 20 - length * 2;
  background.style.filter = `blur(${blurValue}px)`;
});
