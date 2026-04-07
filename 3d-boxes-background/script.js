const boxesContainer = document.getElementById("boxes");
const btn = document.getElementById("btn");

// Toggle da classe com feedback visual
btn.addEventListener("click", () => {
  boxesContainer.classList.toggle("big");
});

function createBoxes() {
  const size = 4; // Grade 4x4
  const boxDimension = 125;

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const box = document.createElement("div");
      box.classList.add("box");

      // Usando Template Literals para clareza
      box.style.backgroundPosition = `${-j * boxDimension}px ${-i * boxDimension}px`;

      boxesContainer.appendChild(box);
    }
  }
}

createBoxes();
