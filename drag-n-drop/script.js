const fill = document.querySelector(".fill");
const empties = document.querySelectorAll(".empty");
const body = document.body;

// Listeners globais para o início e fim do arrasto
body.addEventListener("dragstart", dragStart);
body.addEventListener("dragend", dragEnd);

// Adiciona os eventos de drag para cada container de destino
for (const empty of empties) {
  empty.addEventListener("dragover", dragOver);
  empty.addEventListener("dragenter", dragEnter);
  empty.addEventListener("dragleave", dragLeave);
  empty.addEventListener("drop", dragDrop);
}

function dragStart(e) {
  // Verifica se o alvo é o elemento correto
  if (!e.target.classList.contains("fill")) {
    e.preventDefault();
    return;
  }
  // Adiciona classe de feedback visual ao segurar o item
  fill.className += " hold";
  // O setTimeout de 0 permite que o elemento desapareça da posição original após o início do drag
  setTimeout(() => (fill.className = "invisible"), 0);
}

function dragEnd() {
  // Restaura a classe original ao soltar o elemento
  fill.className = "fill";
}

function dragOver(e) {
  // Previne o comportamento padrão para permitir o drop
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  // Adiciona estilo de destaque quando o item entra na zona de drop
  this.className += " hovered";
}

function dragLeave() {
  // Remove o destaque ao sair da zona de drop
  this.className = "empty";
}

function dragDrop() {
  // Reseta a classe da zona e anexa o elemento arrastável ao novo container
  this.className = "empty";
  this.append(fill);
}
