// QUESTIONS
const questions = [
  {
    question: "What do you do first in the morning?",
    options: ["Have dinner", "Go to bed", "Get up"],
    answer: 2
  },
  {
    question: "Complete: I ____ my teeth.",
    options: ["brush", "watch", "cook"],
    answer: 0
  }
];

// STATE
let current = 0;
let score = 0;

// ELEMENTS
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

// LOAD QUESTION
function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;

    btn.onclick = () => checkAnswer(index);

    optionsEl.appendChild(btn);
  });
}

// CHECK ANSWER
function checkAnswer(index) {
  const correct = questions[current].answer;

  if (index === correct) {
    resultEl.textContent = "✅ Correct!";
    score++;
  } else {
    resultEl.textContent = "❌ Incorrect!";
  }
}

// NEXT QUESTION
function nextQuestion() {
  current++;

  if (current < questions.length) {
    loadQuestion();
    resultEl.textContent = "";
  } else {
    questionEl.textContent = "Quiz finished!";
    optionsEl.innerHTML = "";
    resultEl.textContent = `Score: ${score}/${questions.length}`;
  }
}

// START
loadQuestion();