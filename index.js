let quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets","Cascading Style Sheets","Computer Style Sheets","Creative Styling System"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language","Hyper Tool Multi Language","Hyperlinks and Text Markup Language","Home Tool Markup Language"],
    answer: "HyperText Markup Language"
  },
  {
    question: "Which year was JavaScript launched?",
    options: ["1996","1995","1994","None of the above"],
    answer: "1995"
  }
];

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
quizData = shuffleArray(quizData).map(q => ({...q, options: shuffleArray(q.options)}));

let currentQuestion = 0;
let userAnswers = [];
let timePerQuestion = 30;
let timeLeft = timePerQuestion;
let timerInterval;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const quiz = document.getElementById("quiz");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");
const startBtn = document.getElementById("startBtn");
const timerEl = document.getElementById("timer");

function loadQuiz() {
  quiz.innerHTML = "";
  const qData = quizData[currentQuestion];

  const qEl = document.createElement("div");
  qEl.className = "question";
  qEl.innerText = `${currentQuestion + 1}. ${qData.question}`;
  quiz.appendChild(qEl);

  const optionsEl = document.createElement("div");
  optionsEl.className = "options";

  qData.options.forEach(opt => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = opt;

    if (userAnswers[currentQuestion] === opt) input.checked = true;
    input.addEventListener("change", () => { userAnswers[currentQuestion] = opt; });

    label.appendChild(input);
    label.appendChild(document.createTextNode(opt));
    optionsEl.appendChild(label);
  });

  quiz.appendChild(optionsEl);

  prevBtn.style.display = currentQuestion === 0 ? "none" : "inline-block";
  nextBtn.style.display = currentQuestion === quizData.length - 1 ? "none" : "inline-block";
  submitBtn.style.display = currentQuestion === quizData.length - 1 ? "inline-block" : "none";
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = timePerQuestion;
  timerEl.textContent = `⏳ Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏳ Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuiz();
        startTimer();
      } else {
        showResult();
      }
    }
  }, 1000);
}

function showResult() {
  quizScreen.classList.add("hidden");
  result.classList.remove("hidden");

  let score = 0;
  quizData.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });

  result.innerHTML = `
    🎉 You scored ${score} / ${quizData.length}! <br><br>
    <button onclick="window.location.reload()">Restart Quiz</button>
  `;
}

prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuiz();
    startTimer();
  }
});
nextBtn.addEventListener("click", () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuiz();
    startTimer();
  }
});
submitBtn.addEventListener("click", showResult);

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuiz();
  startTimer();
});
