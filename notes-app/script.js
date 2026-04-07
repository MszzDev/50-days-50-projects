const addBtn = document.getElementById("add");

// Busca as notas salvas no LocalStorage e as converte de volta para objeto/array
const notes = JSON.parse(localStorage.getItem("notes"));

// Se existirem notas salvas, renderiza cada uma na tela ao carregar
if (notes) {
  notes.forEach((note) => addNewNote(note));
}

addBtn.addEventListener("click", () => addNewNote());

function addNewNote(text = "") {
  const note = document.createElement("div");
  note.classList.add("note");

  // Estrutura dinâmica da nota com alternância entre visualização e edição
  note.innerHTML = `
    <div class="tools">
        <button class="edit"><i class="fas fa-edit"></i></button>
        <button class="delete"><i class="fas fa-trash-alt"></i></button>
    </div>

    <div class="main ${text ? "" : "hidden"}"></div>
    <textarea class="${text ? "hidden" : ""}"></textarea>
    `;

  const editBtn = note.querySelector(".edit");
  const deleteBtn = note.querySelector(".delete");
  const main = note.querySelector(".main");
  const textArea = note.querySelector("textarea");

  textArea.value = text;
  main.innerHTML = marked(text); // Renderiza o Markdown inicial

  deleteBtn.addEventListener("click", () => {
    note.remove();
    updateLS(); // Atualiza o armazenamento após deletar
  });

  editBtn.addEventListener("click", () => {
    // Alterna a visibilidade entre a div de leitura e a área de texto de edição
    main.classList.toggle("hidden");
    textArea.classList.toggle("hidden");
  });

  textArea.addEventListener("input", (e) => {
    const { value } = e.target;
    main.innerHTML = marked(value); // Atualiza o HTML conforme o usuário digita
    updateLS(); // Salva automaticamente a cada alteração
  });

  document.body.appendChild(note);
}

/**
 * Função de Persistência:
 * Captura todos os textos das notas e salva no LocalStorage como uma string JSON.
 */
function updateLS() {
  const notesText = document.querySelectorAll("textarea");
  const notes = [];

  notesText.forEach((note) => notes.push(note.value));

  localStorage.setItem("notes", JSON.stringify(notes));
}
