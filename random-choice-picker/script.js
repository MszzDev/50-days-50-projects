const tagsEl = document.getElementById("tags");
const textarea = document.getElementById("textarea");

// Foca automaticamente no campo de texto ao carregar a página
textarea.focus();

textarea.addEventListener("keyup", (e) => {
  // Cria as tags visualmente conforme o usuário digita
  createTags(e.target.value);

  // Verifica se a tecla pressionada foi o Enter para iniciar o sorteio
  if (e.key === "Enter") {
    // Limpa o textarea com um pequeno delay para não interferir no evento
    setTimeout(() => {
      e.target.value = "";
    }, 10);

    randomSelect();
  }
});

function createTags(input) {
  /**
   * Lógica de tratamento da string:
   * 1. split(','): transforma em array usando a vírgula como separador.
   * 2. filter: remove espaços vazios ou entradas inválidas.
   * 3. map: limpa espaços em branco ao redor de cada palavra.
   */
  const tags = input
    .split(",")
    .filter((tag) => tag.trim() !== "")
    .map((tag) => tag.trim());

  tagsEl.innerHTML = "";

  tags.forEach((tag) => {
    const tagEl = document.createElement("span");
    tagEl.classList.add("tag");
    tagEl.innerText = tag;
    tagsEl.appendChild(tagEl);
  });
}

function randomSelect() {
  const times = 30; // Quantidade de vezes que o destaque vai 'pular' entre as tags

  // Intervalo para criar o efeito visual de sorteio (troca a cada 100ms)
  const interval = setInterval(() => {
    const randomTag = pickRandomTag();

    if (randomTag !== undefined) {
      highlightTag(randomTag);

      // Remove o destaque após 100ms para o próximo poder brilhar
      setTimeout(() => {
        unHighlightTag(randomTag);
      }, 100);
    }
  }, 100);

  // Finaliza o sorteio após o tempo definido (times * 100ms)
  setTimeout(() => {
    clearInterval(interval);

    // Define a tag vencedora final
    setTimeout(() => {
      const randomTag = pickRandomTag();
      highlightTag(randomTag);
    }, 100);
  }, times * 100);
}

function pickRandomTag() {
  const tags = document.querySelectorAll(".tag");
  // Retorna um elemento aleatório da NodeList de tags
  return tags[Math.floor(Math.random() * tags.length)];
}

function highlightTag(tag) {
  tag.classList.add("highlight");
}

function unHighlightTag(tag) {
  tag.classList.remove("highlight");
}
