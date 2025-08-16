const questions = [
  {
    q: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Syntax"],
    answer: 0
  },
  {
    q: "Which language runs in the browser?",
    options: ["Python", "C++", "JavaScript"],
    answer: 2
  },
  {
    q: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Mark Language"],
    answer: 0
  }
];

let current = 0, score = 0;

function loadQuestion() {
  document.getElementById("result").innerText = "";
  const q = questions[current];
  document.getElementById("question").innerText = q.q;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(i, btn);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, btn) {
  const q = questions[current];
  if (selected === q.answer) {
    btn.style.background = "green";
    score++;
  } else {
    btn.style.background = "red";
  }
  Array.from(document.getElementById("options").children).forEach(b => b.disabled = true);
  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
    document.getElementById("nextBtn").style.display = "none";
  } else {
    document.getElementById("quiz").innerHTML = `<h2>Quiz Finished!</h2>
      <p id="result">Your Score: ${score} / ${questions.length}</p>`;
  }
}

loadQuestion();
