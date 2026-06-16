const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language", "Hyper Tool Markdown Language"],
    answer: 0
  },
  {
    question: "Which CSS property controls text size?",
    options: ["text-style", "font-size", "text-size", "font-style"],
    answer: 1
  },
  {
    question: "Which symbol is used for ID selectors in CSS?",
    options: [".", "#", "*", "&"],
    answer: 1
  },
  {
    question: "What does the 'const' keyword do in JavaScript?",
    options: ["Declares a variable that can change", "Declares a constant that cannot be reassigned", "Creates a function", "Defines a loop"],
    answer: 1
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["shift()", "unshift()", "pop()", "push()"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById('questionText');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const questionCounter = document.getElementById('questionCounter');
const progressFill = document.getElementById('progressFill');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const scoreText = document.getElementById('scoreText');
const scoreMsg = document.getElementById('scoreMsg');
const restartBtn = document.getElementById('restartBtn');

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  optionsEl.innerHTML = '';
  selectedOption = null;
  nextBtn.disabled = true;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Finish' : 'Next';

  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = opt;
    div.addEventListener('click', () => selectOption(idx, div));
    optionsEl.appendChild(div);
  });

  questionCounter.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
  progressFill.style.width = `${((currentQuestion) / questions.length) * 100}%`;
}

function selectOption(idx, el) {
  if (selectedOption !== null) return;
  selectedOption = idx;
  const q = questions[currentQuestion];
  const options = document.querySelectorAll('.option');

  options.forEach((opt, i) => {
    if (i === q.answer) opt.classList.add('correct');
    else if (i === idx) opt.classList.add('incorrect');
    opt.style.cursor = 'default';
  });

  if (idx === q.answer) score++;
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreText.textContent = `${score}/${questions.length}`;

  let msg;
  const pct = (score / questions.length) * 100;
  if (pct === 100) msg = "Perfect score! 🎉";
  else if (pct >= 60) msg = "Great job!";
  else msg = "Keep practicing, you'll get there!";
  scoreMsg.textContent = msg;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  quizScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  loadQuestion();
}

loadQuestion();
