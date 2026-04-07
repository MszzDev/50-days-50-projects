// Base de dados do quiz estruturada em um array de objetos
const quizData = [
  {
    question: "Qual linguagem roda no navegador web?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d",
  },
  {
    question: "O que significa CSS?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Cascading Simple Sheets",
    d: "Cars SUVs Sailboats",
    correct: "b",
  },
  {
    question: "O que significa HTML?",
    a: "Hypertext Markup Language",
    b: "Hypertext Markdown Language",
    c: "Hyperloop Machine Language",
    d: "Helicopters Terminals Motorboats Lamborginis",
    correct: "a",
  },
  {
    question: "Em que ano o JavaScript foi lançado?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "Nenhuma das anteriores",
    correct: "b",
  },
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll(".answer");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0; // Rastreador do índice da pergunta atual
let score = 0; // Contador de acertos

loadQuiz();

function loadQuiz() {
  deselectAnswers(); // Limpa seleções anteriores antes de carregar nova pergunta

  const currentQuizData = quizData[currentQuiz];

  // Injeta o conteúdo dinâmico no DOM
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
  answerEls.forEach((answerEl) => (answerEl.checked = false));
}

function getSelected() {
  let answer;

  // Identifica qual radio button foi selecionado pelo ID
  answerEls.forEach((answerEl) => {
    if (answerEl.checked) {
      answer = answerEl.id;
    }
  });

  return answer;
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();

  // Só avança se o usuário tiver selecionado uma opção
  if (answer) {
    // Validação da resposta correta
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }

    currentQuiz++;

    // Verifica se ainda existem perguntas ou se exibe o resultado final
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      // Substitui todo o conteúdo do container pela tela de pontuação
      quiz.innerHTML = `
                <h2>Você acertou ${score}/${quizData.length} questões corretamente</h2>

                <button onclick="location.reload()">Recarregar</button>
            `;
    }
  }
});
