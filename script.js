const questionNumberEl = document.getElementById('question-number');
const questionArea = document.getElementById('question-area');
const questionText = document.getElementById('question-text');
const optionsEl = document.getElementById('options');
const monsterImg = document.querySelector('#monster img');

let currentQuestion = 0;
let score = 0;
let questions = [];

// Fetch questions from API
async function fetchQuestions() {
  const res = await fetch('https://opentdb.com/api.php?amount=10&type=multiple');
  const data = await res.json();
  questions = data.results;
  showIntro();
}

function showIntro() {
  questionNumberEl.textContent = `QUESTION ${currentQuestion + 1}`;
  questionNumberEl.classList.remove('hidden');

  setTimeout(() => {
    questionNumberEl.classList.add('hidden');
    questionArea.classList.remove('hidden');
    loadQuestion();
  }, 1500);
}

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.innerHTML = q.question;

  const answers = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
  optionsEl.innerHTML = '';

  answers.forEach(answer => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = answer;
    btn.onclick = () => checkAnswer(answer, q.correct_answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected !== correct) {
    monsterImg.style.animation = 'monsterGrow 0.4s ease';
    monsterImg.addEventListener('animationend', () => {
      monsterImg.style.animation = '';
    });
    gameOver();
  } else {
    score++;
    currentQuestion++;
    if (currentQuestion < questions.length) {
      questionArea.classList.add('hidden');
      showIntro();
    } else {
      alert(`Quiz Finished! Your score: ${score}/${questions.length}`);
    }
  }
}

function gameOver() {
  questionArea.innerHTML = `<h2>Game Over!</h2><p>Your score: ${score}</p>`;
}

fetchQuestions();