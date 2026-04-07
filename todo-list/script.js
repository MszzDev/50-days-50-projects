const form = document.getElementById("form");
const input = document.getElementById("input");
const todosUL = document.getElementById("todos");

/**
 * Persistência: Busca as notas salvas no LocalStorage ao carregar a página.
 * Converte a string JSON de volta para um array de objetos.
 */
const todos = JSON.parse(localStorage.getItem("todos"));

if (todos) {
  todos.forEach((todo) => addTodo(todo));
}

form.addEventListener("submit", (e) => {
  // Evita o recarregamento da página (comportamento padrão do formulário)
  e.preventDefault();

  addTodo();
});

function addTodo(todo) {
  let todoText = input.value;

  // Se a função for chamada pelo loop inicial, usa o texto vindo do LocalStorage
  if (todo) {
    todoText = todo.text;
  }

  if (todoText) {
    const todoEl = document.createElement("li");

    // Verifica o estado de conclusão para aplicar a classe CSS correta
    if (todo && todo.completed) {
      todoEl.classList.add("completed");
    }

    todoEl.innerText = todoText;

    // Toggle: Clique esquerdo alterna o estado de concluído
    todoEl.addEventListener("click", () => {
      todoEl.classList.toggle("completed");
      updateLS(); // Salva o novo estado no LocalStorage
    });

    // Delete: Clique direito (contextmenu) remove o elemento
    todoEl.addEventListener("contextmenu", (e) => {
      e.preventDefault(); // Previne a abertura do menu padrão do navegador

      todoEl.remove();
      updateLS(); // Atualiza o LocalStorage após a remoção
    });

    todosUL.appendChild(todoEl);

    // Limpa o campo de entrada para a próxima tarefa
    input.value = "";

    updateLS();
  }
}

/**
 * Função de Sincronização:
 * Percorre todos os <li> atuais e salva seus textos e estados no LocalStorage.
 */
function updateLS() {
  const todosEl = document.querySelectorAll("li");
  const todos = [];

  todosEl.forEach((todoEl) => {
    todos.push({
      text: todoEl.innerText,
      completed: todoEl.classList.contains("completed"),
    });
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}
