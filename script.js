const selections = {};
let quizComplete = false;

const tiles = document.querySelectorAll("[data-choice-id]");

tiles.forEach(tile => {
  tile.addEventListener("click", () => selectAnswer(tile));
});

function selectAnswer(tile) {
  if (quizComplete) return;

  const q = tile.dataset.questionId;
  const c = tile.dataset.choiceId;
  selections[q] = c;

  const group = document.querySelectorAll(`[data-question-id='${q}']`);

  group.forEach(opt => {
    const checkbox = opt.querySelector(".checkbox");
    if (opt === tile) {
      checkbox.src = "images/checked.png";
      opt.style.backgroundColor = "#cfe3ff";
      opt.style.opacity = "1";
    } else {
      checkbox.src = "images/unchecked.png";
      opt.style.opacity = "0.6";
      opt.style.backgroundColor = "";
    }
  });

  if (selections["one"] && selections["two"] && selections["three"]) {
    finishQuiz();
  }
}

function finishQuiz() {
  quizComplete = true;

  const total =
    RESULTS_MAP[selections.one].id +
    RESULTS_MAP[selections.two].id +
    RESULTS_MAP[selections.three].id;

  const score = total / 3;

  let resultKey = null;
  let diff = Infinity;

  for (let key in RESULTS_MAP) {
    let d = Math.abs(RESULTS_MAP[key].id - score);
    if (d < diff) {
      diff = d;
      resultKey = key;
    }
  }

  document.getElementById("result-title").textContent = RESULTS_MAP[resultKey].title;
  document.getElementById("result-contents").textContent = RESULTS_MAP[resultKey].contents;
  document.getElementById("quiz-results").classList.remove("hidden");
}

// ===== FIXED RESTART =====
document.getElementById("restart-btn").addEventListener("click", restart);

function restart() {
  quizComplete = false;
  for (let key in selections) delete selections[key];

  tiles.forEach(opt => {
    const checkbox = opt.querySelector(".checkbox");
    checkbox.src = "images/unchecked.png";
    opt.style.backgroundColor = "";
    opt.style.opacity = "1";
  });

  document.getElementById("quiz-results").classList.add("hidden");

  // Scroll to quiz heading, NOT the tiles
  document.querySelector(".question-name").scrollIntoView({behavior: "smooth"});
}
