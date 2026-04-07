// Seleção de todos os elementos que receberão dados dinâmicos
const header = document.getElementById("header");
const title = document.getElementById("title");
const excerpt = document.getElementById("excerpt");
const profile_img = document.getElementById("profile_img");
const name = document.getElementById("name");
const date = document.getElementById("date");

// Seleção das classes de animação para remoção posterior
const animated_bgs = document.querySelectorAll(".animated-bg");
const animated_bg_texts = document.querySelectorAll(".animated-bg-text");

// Simula um atraso de rede de 2.5 segundos antes de mostrar os dados
setTimeout(getData, 2500);

function getData() {
  // Inserção do conteúdo real após o carregamento simulado
  header.innerHTML =
    '<img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-1.2.1&auto=format&fit=crop&w=2102&q=80" alt="Laptop" />';
  title.innerHTML = "Lorem ipsum dolor sit amet";
  excerpt.innerHTML =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis";
  profile_img.innerHTML =
    '<img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Author" />';
  name.innerHTML = "John Doe";
  date.innerHTML = "Oct 08, 2020";

  // Remove as classes de animação de fundo para revelar o conteúdo
  animated_bgs.forEach((bg) => bg.classList.remove("animated-bg"));
  animated_bg_texts.forEach((bg) => bg.classList.remove("animated-bg-text"));
}
