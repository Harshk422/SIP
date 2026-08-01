// ================================
// QUIZ GAME 2.0
// Part 1
// ================================

// ---------- Shortcut ----------
const $ = id => document.getElementById(id);

// ---------- Pages ----------
const login = $("login");
const setup = $("setup");
const quiz = $("quiz");
const result = $("result");

// ---------- Inputs ----------
const playerName = $("playerName");
const category = $("category");
const difficulty = $("difficulty");

// ---------- Buttons ----------
const startBtn = $("startBtn");
const playBtn = $("playBtn");
const restartBtn = $("restart");
const themeBtn = $("themeBtn");

const fiftyBtn = $("fifty");
const hintBtn = $("hint");
const skipBtn = $("skip");

// ---------- Quiz ----------
const player = $("player");
const question = $("question");
const options = $("options");
const timer = $("timer");
const progressBar = $("progressBar");
const message = $("message");

// ---------- Result ----------
const finalPlayer = $("finalPlayer");
const scoreText = $("score");
const percentageText = $("percentage");
const gradeText = $("grade");

// ---------- Sounds ----------
const correctSound = $("correctSound");
const wrongSound = $("wrongSound");

// ================================
// VARIABLES
// ================================

let name = "";
let score = 0;
let currentQuestion = 0;
let countdown = 10;
let timerInterval;

let questions = [];

let used5050 = false;
let usedHint = false;
let usedSkip = false;

const NEGATIVE = 0.25;

// ================================
// QUESTION BANK
// (We'll add more later)
// ================================

const quizData = [

{
category:"general",
difficulty:"easy",
question:"What is the capital of India?",
options:["Mumbai","New Delhi","Chennai","Kolkata"],
answer:1,
hint:"It is also India's national capital."
},

{
category:"general",
difficulty:"easy",
question:"How many days are there in a week?",
options:["5","6","7","8"],
answer:2,
hint:"It is more than six."
},

{
category:"computer",
difficulty:"easy",
question:"CPU stands for?",
options:[
"Central Processing Unit",
"Computer Processing Unit",
"Central Program Unit",
"Central Power Unit"
],
answer:0,
hint:"It is known as the brain of the computer."
},

{
category:"computer",
difficulty:"easy",
question:"HTML is used to create?",
options:[
"Games",
"Web Pages",
"Databases",
"Operating Systems"
],
answer:1,
hint:"Every website uses it."
},

{
category:"science",
difficulty:"easy",
question:"Water freezes at?",
options:[
"0°C",
"50°C",
"100°C",
"10°C"
],
answer:0,
hint:"Ice forms at this temperature."
},

{
category:"science",
difficulty:"easy",
question:"Which gas do plants absorb?",
options:[
"Oxygen",
"Nitrogen",
"Carbon Dioxide",
"Hydrogen"
],
answer:2,
hint:"Photosynthesis needs it."
},

{
category:"sports",
difficulty:"easy",
question:"How many players are in a cricket team?",
options:[
"9",
"10",
"11",
"12"
],
answer:2,
hint:"Football has the same number."
},

{
category:"sports",
difficulty:"easy",
question:"Olympics are held every?",
options:[
"2 Years",
"3 Years",
"4 Years",
"5 Years"
],
answer:2,
hint:"Not every two years."
}

];

// ================================
// FUNCTIONS
// ================================

function showPage(page){

[login,setup,quiz,result].forEach(p=>{

p.classList.remove("active");

});

page.classList.add("active");

}

function shuffle(arr){

return arr.sort(()=>Math.random()-0.5);

}// ================================
// PART 2
// START GAME & LOAD QUESTIONS
// ================================

// ---------- Login ----------
startBtn.addEventListener("click", () => {

    if (playerName.value.trim() == "") {
        alert("Please enter your name.");
        return;
    }

    name = playerName.value.trim();
    showPage(setup);

});

// ---------- Start Quiz ----------
playBtn.addEventListener("click", () => {

    player.innerHTML = "Player : " + name;

    score = 0;
    currentQuestion = 0;

    used5050 = false;
    usedHint = false;
    usedSkip = false;

    fiftyBtn.disabled = false;
    hintBtn.disabled = false;
    skipBtn.disabled = false;

    // Filter questions
    questions = quizData.filter(q =>
        q.category === category.value &&
        q.difficulty === difficulty.value
    );

    // If no question found use all questions
    if (questions.length === 0) {
        questions = [...quizData];
    }

    // Shuffle
    questions = shuffle(questions);

    // Make total 10 questions
    while (questions.length < 10) {
        questions.push(
            quizData[
                Math.floor(Math.random() * quizData.length)
            ]
        );
    }

    questions = questions.slice(0, 10);

    showPage(quiz);

    loadQuestion();

});

// ================================
// LOAD QUESTION
// ================================

function loadQuestion() {

    clearInterval(timerInterval);

    countdown = 10;
    timer.innerHTML = countdown;

    message.innerHTML = "";

    progressBar.style.width =
        ((currentQuestion) / questions.length) * 100 + "%";

    const q = questions[currentQuestion];

    question.innerHTML =
        (currentQuestion + 1) + ". " + q.question;

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        const btn = document.createElement("button");

        btn.innerHTML = option;

        btn.onclick = () => checkAnswer(index);

        options.appendChild(btn);

    });

    startTimer();

}

// ================================
// TIMER
// ================================

function startTimer() {

    timerInterval = setInterval(() => {

        countdown--;

        timer.innerHTML = countdown;

        if (countdown <= 0) {

            clearInterval(timerInterval);

            score -= NEGATIVE;

            message.innerHTML =
                "⏰ Time's Up!";

            setTimeout(nextQuestion, 1000);

        }

    }, 1000);

}
// ================================
// PART 3
// ANSWER CHECKING
// ================================

function checkAnswer(selected) {

    clearInterval(timerInterval);

    const q = questions[currentQuestion];

    const buttons = options.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === q.answer) {

        score++;

        buttons[selected].classList.add("correct");

        message.innerHTML = "✅ Correct Answer!";

        if (correctSound) correctSound.play();

    } else {

        score -= NEGATIVE;

        buttons[selected].classList.add("wrong");

        buttons[q.answer].classList.add("correct");

        message.innerHTML =
            "❌ Wrong! Correct Answer: " +
            q.options[q.answer];

        if (wrongSound) wrongSound.play();

    }

    setTimeout(nextQuestion, 1500);

}

// ================================
// NEXT QUESTION
// ================================

function nextQuestion() {

    currentQuestion++;

    progressBar.style.width =
        (currentQuestion / questions.length) * 100 + "%";

    if (currentQuestion >= questions.length) {

        finishQuiz();

        return;

    }

    loadQuestion();

}

// ================================
// LIFELINE : 50-50
// ================================

fiftyBtn.addEventListener("click", () => {

    if (used5050) return;

    used5050 = true;

    fiftyBtn.disabled = true;

    const q = questions[currentQuestion];

    const buttons = options.querySelectorAll("button");

    let removed = 0;

    buttons.forEach((btn, index) => {

        if (index !== q.answer && removed < 2) {

            btn.style.display = "none";

            removed++;

        }

    });

});

// ================================
// LIFELINE : HINT
// ================================

hintBtn.addEventListener("click", () => {

    if (usedHint) return;

    usedHint = true;

    hintBtn.disabled = true;

    alert("Hint:\n\n" + questions[currentQuestion].hint);

});

// ================================
// LIFELINE : SKIP
// ================================

skipBtn.addEventListener("click", () => {

    if (usedSkip) return;

    usedSkip = true;

    skipBtn.disabled = true;

    clearInterval(timerInterval);

    nextQuestion();

});
// ================================
// PART 4
// RESULT, LEADERBOARD & THEME
// ================================

// ---------- Finish Quiz ----------
function finishQuiz() {

    clearInterval(timerInterval);

    showPage(result);

    finalPlayer.innerHTML = "Player : " + name;

    score = Math.max(0, score);

    scoreText.innerHTML = score.toFixed(2) + " / " + questions.length;

    let percentage = (score / questions.length) * 100;

    percentageText.innerHTML = percentage.toFixed(2) + "%";

    let grade = "";

    if (percentage >= 90)
        grade = "A+";
    else if (percentage >= 80)
        grade = "A";
    else if (percentage >= 70)
        grade = "B";
    else if (percentage >= 60)
        grade = "C";
    else if (percentage >= 50)
        grade = "D";
    else
        grade = "F";

    gradeText.innerHTML = grade;

    saveLeaderboard();
    loadLeaderboard();

}

// ================================
// LEADERBOARD
// ================================

function saveLeaderboard() {

    let board = JSON.parse(localStorage.getItem("leaderboard")) || [];

    board.push({
        name: name,
        score: score.toFixed(2)
    });

    board.sort((a, b) => b.score - a.score);

    board = board.slice(0, 5);

    localStorage.setItem(
        "leaderboard",
        JSON.stringify(board)
    );

}

function loadLeaderboard() {

    let board = JSON.parse(localStorage.getItem("leaderboard")) || [];

    const list = $("leaderboard");

    list.innerHTML = "";

    board.forEach(player => {

        const li = document.createElement("li");

        li.innerHTML =
            player.name + " - " + player.score;

        list.appendChild(li);

    });

}

// ================================
// RESTART
// ================================

restartBtn.addEventListener("click", () => {

    playerName.value = "";

    showPage(login);

});

// ================================
// THEME
// ================================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML = "☀️";

    } else {

        themeBtn.innerHTML = "🌙";

    }

});

// ================================
// CERTIFICATE
// ================================

$("certificate").addEventListener("click", () => {

    alert(
        "🏆 Certificate\n\n" +
        "This certifies that\n\n" +
        name +
        "\n\ncompleted the Quiz Game successfully!\n\n" +
        "Score : " + score.toFixed(2) +
        "\nGrade : " + gradeText.innerHTML
    );

});

// ================================
// LOAD LEADERBOARD ON START
// ================================

loadLeaderboard();