const range = document.getElementById("range");

range.addEventListener("input", (e) => {
  // Converte o valor da string para número usando o operador +
  const value = +e.target.value;
  const label = e.target.nextElementSibling;

  // Obtém as larguras atuais do input e do label via CSS computado
  const range_width = getComputedStyle(e.target).getPropertyValue("width");
  const label_width = getComputedStyle(label).getPropertyValue("width");

  // Remove o 'px' das strings de largura para realizar cálculos matemáticos
  const num_width = +range_width.substring(0, range_width.length - 2);
  const num_label_width = +label_width.substring(0, label_width.length - 2);

  const max = +e.target.max;
  const min = +e.target.min;

  /**
   * Cálculo da posição 'left' do label:
   * 1. Multiplica o valor pela proporção (largura total / valor máximo).
   * 2. Subtrai metade da largura do label para centralizá-lo.
   * 3. Aplica a função scale para compensar o deslocamento das bordas do slider.
   */
  const left =
    value * (num_width / max) -
    num_label_width / 2 +
    scale(value, min, max, 10, -10);

  label.style.left = `${left}px`;
  label.innerHTML = value;
});

/**
 * Mapeia um intervalo de números (min/max do input) para outro (deslocamento em px).
 * Referência: https://stackoverflow.com/questions/10756313/javascript-jquery-map-a-range-of-numbers-to-another-range-of-numbers
 */
const scale = (num, in_min, in_max, out_min, out_max) => {
  return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
};
