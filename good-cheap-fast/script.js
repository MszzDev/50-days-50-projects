const toggles = document.querySelectorAll(".toggle");
const good = document.querySelector("#good");
const cheap = document.querySelector("#cheap");
const fast = document.querySelector("#fast");

// Adiciona um listener para cada mudança de estado nos switches
toggles.forEach((toggle) =>
  toggle.addEventListener("change", (e) => doTheTrick(e.target)),
);

/**
 * Lógica do Trilema:
 * Se os três estiverem marcados, um deles deve ser desmarcado automaticamente.
 * A escolha de qual desmarcar depende de qual foi o último a ser ativado.
 */
function doTheTrick(theClickedOne) {
  if (good.checked && cheap.checked && fast.checked) {
    // Se eu cliquei em 'Bom', o 'Rápido' é desmarcado
    if (good === theClickedOne) {
      fast.checked = false;
    }

    // Se eu cliquei em 'Barato', o 'Bom' é desmarcado
    if (cheap === theClickedOne) {
      good.checked = false;
    }

    // Se eu cliquei em 'Rápido', o 'Barato' é desmarcado
    if (fast === theClickedOne) {
      cheap.checked = false;
    }
  }
}
