const labels = document.querySelectorAll(".form-control label");

labels.forEach((label) => {
  /**
   * Lógica de automação do label:
   * 1. innerText: obtém o texto original (ex: 'Email').
   * 2. split(''): transforma a string em um array de letras ['E', 'm', 'a', 'i', 'l'].
   * 3. map: envolve cada letra em um <span> com um 'transition-delay' incremental (0, 50, 100ms...).
   * 4. join(''): une o array de volta em uma única string de HTML.
   */
  label.innerHTML = label.innerText
    .split("")
    .map(
      (letter, idx) =>
        `<span style="transition-delay:${idx * 50}ms">${letter}</span>`,
    )
    .join("");
});
