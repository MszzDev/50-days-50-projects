const nav = document.querySelector(".nav");
// Monitora o evento de rolagem da janela global (window)
window.addEventListener("scroll", fixNav);

function fixNav() {
  /**
   * Lógica de gatilho:
   * Adiciona a classe 'active' quando a rolagem ultrapassa a altura da própria nav + 150px.
   * Isso cria um efeito de transição suave quando o usuário começa a descer o Hero.
   */
  if (window.scrollY > nav.offsetHeight + 150) {
    nav.classList.add("active");
  } else {
    nav.classList.remove("active");
  }
}
