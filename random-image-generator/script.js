const container = document.querySelector(".container");
const unsplashURL = "https://source.unsplash.com/random/";
const rows = 5;

/**
 * Loop para criar a galeria:
 * Multiplicamos as linhas (rows) por 3 para definir a quantidade total.
 */
for (let i = 0; i < rows * 3; i++) {
  const img = document.createElement("img");
  // Concatena a URL base com dimensões aleatórias para evitar cache de imagem repetida
  img.src = `${unsplashURL}${getRandomSize()}`;
  container.appendChild(img);
}

function getRandomSize() {
  // Retorna uma string no formato 'larguraxaltura' (ex: 305x308)
  return `${getRandomNr()}x${getRandomNr()}`;
}

function getRandomNr() {
  /**
   * Gera um número aleatório entre 300 e 310.
   * Pequenas variações no tamanho forçam a API a entregar imagens diferentes.
   */
  return Math.floor(Math.random() * 10) + 300;
}
