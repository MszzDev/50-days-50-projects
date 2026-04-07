const testimonial = document.querySelector(".testimonial");
const userImage = document.querySelector(".user-image");
const username = document.querySelector(".username");
const role = document.querySelector(".role");

// Base de dados local com os depoimentos, cargos e fotos
const testimonials = [
  {
    name: "Miyah Myles",
    position: "Marketing",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-0.3.5&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=200&fit=max&s=707b9c33066bf8808c934c8ab394dff6",
    text: "I've worked with literally hundreds of HTML/CSS developers...",
  },
  {
    name: "June Cha",
    position: "Software Engineer",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "This guy is an amazing frontend developer...",
  },
  // ... outros objetos do array
];

let idx = 1;

function updateTestimonial() {
  // Desestruturação de objeto para extrair os dados do índice atual
  const { name, position, photo, text } = testimonials[idx];

  // Atualização dinâmica do DOM
  testimonial.innerHTML = text;
  userImage.src = photo;
  username.innerHTML = name;
  role.innerHTML = position;

  idx++;

  // Reinicia o carrossel ao chegar no fim do array
  if (idx > testimonials.length - 1) {
    idx = 0;
  }
}

/**
 * Define o intervalo de 10 segundos (10000ms).
 * Este tempo deve estar sincronizado com a duração da animação 'grow' no CSS.
 */
setInterval(updateTestimonial, 10000);
