// week 8 – rock / toggle

let rockToggle = document.getElementById("rock-toggle");
let mainBox = document.querySelector("main.box");
let body = document.body;

rockToggle?.addEventListener("click", function () {
  body.classList.toggle("toggle");
  mainBox?.classList.toggle("toggle");
});


/* week 9 – face-off poster */

let week9 = document.getElementById("week9-faceoff");
let dropdownLeft = document.getElementById("dropdown-left");
let dropdownRight = document.getElementById("dropdown-right");
let imgLeft = document.getElementById("img-left");
let imgRight = document.getElementById("img-right");
let textInput = document.getElementById("text");
let title = document.getElementById("title");
let colorInput = document.getElementById("color");
let downloadbutton9 = document.getElementById("download");

dropdownLeft?.addEventListener("change", function () {
  imgLeft && (imgLeft.src = dropdownLeft.value);
});

dropdownRight?.addEventListener("change", function () {
  imgRight && (imgRight.src = dropdownRight.value);
});

textInput?.addEventListener("input", function () {
  title && (title.innerHTML = textInput.value);
});

colorInput?.addEventListener("input", function () {
  let userColor = colorInput.value;

  week9 && (week9.style.backgroundColor = userColor);
  imgLeft && (imgLeft.style.borderColor = userColor);
  imgRight && (imgRight.style.borderColor = userColor);
});

downloadbutton9?.addEventListener("click", function () {
  window.print();
});


/* week 10 – finale game */

/* panels */
let step1 = document.getElementById("finale-step1");
let step2 = document.getElementById("finale-step2");
let step3 = document.getElementById("finale-step3");
let result = document.getElementById("finale-result");

/* buttons */
let next1 = document.getElementById("finale-next-1");
let next2 = document.getElementById("finale-next-2");
let next3 = document.getElementById("finale-next-3");
let back1 = document.getElementById("finale-back-1");
let back2 = document.getElementById("finale-back-2");
let restart = document.getElementById("finale-restart");
let printBtn = document.getElementById("download");

/* couple cards */
let coupleCards = document.querySelectorAll(".couple-card");

/* radios */
let strategyRadios = document.querySelectorAll('input[name="strategy"]');
let moodRadios = document.querySelectorAll('input[name="mood"]');

/* result bits */
let resultImg = document.getElementById("finale-result-img");
let resultName = document.getElementById("finale-result-name");
let resultText = document.getElementById("finale-result-text");
let scoreImg = document.getElementById("finale-score-img");
let scoreText = document.getElementById("finale-score-text");

/* default couple – just grab the first card if it exists */

let currentCoupleImg = "";
let currentCoupleName = "";
let currentCoupleKey = "";

let firstCard = coupleCards[0];

firstCard && firstCard.classList.add("active");
currentCoupleImg = firstCard?.dataset.img || "";
currentCoupleName = firstCard?.dataset.label || "";
currentCoupleKey = firstCard?.dataset.couple || "";

/* pick couple */

coupleCards.forEach(function (card) {
  card.addEventListener("click", function () {
    coupleCards.forEach(function (c) {
      c.classList.remove("active");
    });
    card.classList.add("active");

    currentCoupleImg = card.dataset.img;
    currentCoupleName = card.dataset.label;
    currentCoupleKey = card.dataset.couple;
  });
});


/* move between panels */

next1?.addEventListener("click", function () {
  step1?.classList.toggle("hide");
  step2?.classList.toggle("hide");
});

back1?.addEventListener("click", function () {
  step2?.classList.toggle("hide");
  step1?.classList.toggle("hide");
});

next2?.addEventListener("click", function () {
  step2?.classList.toggle("hide");
  step3?.classList.toggle("hide");
});

back2?.addEventListener("click", function () {
  step3?.classList.toggle("hide");
  step2?.classList.toggle("hide");
});


/* radio helper – same idea as the quilt demo using querySelector */

function getRadioValue(name) {
  let selected = document.querySelector('input[name="' + name + '"]:checked');
  return selected.value;
}


/* text for the little story */

let strategyText = {
  safe: "they go for a clean, classic ballroom routine.",
  balanced: "they try a mix of lifts and storytelling without going overboard.",
  chaotic: "they throw in every wild lift and trick they know."
};

let moodText = {
  strict: "the judges are stingy and hold back on perfect scores.",
  sentimental: "the judges get emotional and start handing out tens.",
  chaos: "the scores feel random and everyone in the audience is confused."
};

let endingText = {
  alix: "they end the night looking like real contenders.",
  robert: "they end the night looking like real contenders.",
  whitney: "they finish strong and the fan accounts go crazy for them.",
  dylan: "they walk off the floor with huge crowd support.",
  elaine: "the internet immediately starts calling them the people's champions.",
  jordan: "they trend online and fans rewatch their routine on repeat.",
  default: "they leave a big impression and keep the crowd talking."
};


/* score adjustment chart based on strategy + mood */

let comboAdjust = {
  "safe-strict": -1,
  "safe-sentimental": 1,
  "safe-chaos": 0,
  "balanced-strict": 0,
  "balanced-sentimental": 2,
  "balanced-chaos": 1,
  "chaotic-strict": -2,
  "chaotic-sentimental": 3,
  "chaotic-chaos": 2
};

/* bonus for certain couples */

let coupleBonus = {
  alix: 2,
  robert: 2
};

/* score → image map */

let scoreImageMap = {
  24: "judgesscores1.webp",
  25: "judgesscores1.webp",
  26: "judgesscores9.jpg",
  27: "judgesscores9.jpg",
  28: "judgesscores9.jpg",
  29: "judgesscores10.webp",
  30: "judgesscores10.webp"
};


/* build the finale result */

next3?.addEventListener("click", function () {
  let strategy = getRadioValue("strategy");
  let mood = getRadioValue("mood");

  resultImg && (resultImg.src = currentCoupleImg);
  resultName && (resultName.textContent = currentCoupleName);

  let baseStory = strategyText[strategy] || "";
  let moodLine = moodText[mood] || "";
  let endingKey = endingText[currentCoupleKey] ? currentCoupleKey : "default";
  let endingLine = endingText[endingKey];

  let fullStory = baseStory + " " + moodLine + " " + endingLine;
  resultText && (resultText.textContent = fullStory);

  /* score math */
  let score = 27;

  score += coupleBonus[currentCoupleKey] || 0;

  let comboKey = strategy + "-" + mood;
  score += comboAdjust[comboKey] || 0;

  score = Math.max(24, Math.min(30, score));

  scoreText && (scoreText.textContent = "score: " + score);

  let imgName = scoreImageMap[score];
  scoreImg && (scoreImg.src = "./assets-week10/" + imgName);

  step3?.classList.toggle("hide");
  result?.classList.toggle("hide");
});


/* restart */

restart?.addEventListener("click", function () {
  result?.classList.toggle("hide");
  step1?.classList.toggle("hide");
});


/* print */

printBtn?.addEventListener("click", function () {
  window.print();
});
