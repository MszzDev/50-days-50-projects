const result = document.getElementById("result");
const filter = document.getElementById("filter");
/**
 * listItems: Array de referência que armazena os nós <li> criados.
 * Isso permite filtrar os elementos sem precisar recarregar a API.
 */
const listItems = [];

// Busca inicial dos dados
getData();

// Evento 'input' captura mudanças em tempo real conforme o usuário digita
filter.addEventListener("input", (e) => filterData(e.target.value));

async function getData() {
  // Faz a requisição para a API randomuser para obter 50 usuários aleatórios
  const res = await fetch("https://randomuser.me/api?results=50");
  const { results } = await res.json();

  // Limpa a mensagem de "Carregando..." antes de inserir os dados
  result.innerHTML = "";

  results.forEach((user) => {
    const li = document.createElement("li");

    // Armazena a referência do elemento no array para uso posterior no filtro
    listItems.push(li);

    li.innerHTML = `
            <img src="${user.picture.large}" alt="${user.name.first}">
            <div class="user-info">
                <h4>${user.name.first} ${user.name.last}</h4>
                <p>${user.location.city}, ${user.location.country}</p>
            </div>
        `;

    result.appendChild(li);
  });
}

/**
 * Função de filtragem:
 * Percorre o array de elementos <li> e verifica se o texto contido
 * neles corresponde ao termo de busca, ignorando maiúsculas/minúsculas.
 */
function filterData(searchTerm) {
  listItems.forEach((item) => {
    if (item.innerText.toLowerCase().includes(searchTerm.toLowerCase())) {
      item.classList.remove("hide");
    } else {
      item.classList.add("hide");
    }
  });
}
