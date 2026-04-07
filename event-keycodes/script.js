const insert = document.getElementById("insert");

/**
 * Adiciona um listener global na janela (window) para o evento de pressionar tecla.
 * O evento 'keydown' captura o momento exato em que a tecla desce.
 */
window.addEventListener("keydown", (event) => {
  // Injeta novos elementos HTML no DOM substituindo o conteúdo anterior
  insert.innerHTML = `
  <div class="key">
    ${event.key === " " ? "Space" : event.key} 
    <small>event.key</small>
  </div>

  <div class="key">
    ${event.keyCode}
    <small>event.keyCode</small>
  </div>

  <div class="key">
    ${event.code}
    <small>event.code</small>
  </div>
  `;
});
