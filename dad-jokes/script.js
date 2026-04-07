const jokeEl = document.getElementById("joke");
const jokeBtn = document.getElementById("jokeBtn");

// Adiciona o evento de clique para buscar uma nova piada
jokeBtn.addEventListener("click", generateJoke);

// Chama a função uma vez ao carregar a página para já exibir uma piada inicial
generateJoke();

/**
 * BUSCA DE DADOS USANDO ASYNC/AWAIT
 * Esta é a forma moderna e preferida na Engenharia de Software por ser mais legível.
 */
async function generateJoke() {
  // Configuração necessária para a API saber que queremos os dados em JSON
  const config = {
    headers: {
      Accept: "application/json",
    },
  };

  // Faz a requisição e aguarda (await) a resposta
  const res = await fetch("https://icanhazdadjoke.com", config);

  // Converte a resposta bruta para um objeto JSON
  const data = await res.json();

  // Injeta o conteúdo da piada no elemento do DOM
  jokeEl.innerHTML = data.joke;
}

/**
 * EXEMPLO USANDO .then() (Comentado no original)
 * Útil para entender como promessas (Promises) funcionam por trás dos panos.
 */
// function generateJoke() {
//   const config = {
//     headers: {
//       Accept: 'application/json',
//     },
//   }

//   fetch('https://icanhazdadjoke.com', config)
//     .then((res) => res.json())
//     .then((data) => {
//       jokeEl.innerHTML = data.joke
//     })
// }
