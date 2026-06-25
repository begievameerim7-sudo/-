let score = 0;
let level = 1;
let answer = 0;
let timeLeft = 60;
let playerName = "";
let timer;

function startGame() {
    playerName = document.getElementById("playerName").value;

    if (playerName.trim() === "") {
        alert("Атыңды жаз!");
        return;
    }

    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";

    document.getElementById("welcome").textContent =
        "Салам, " + playerName + "!";

    startTimer();
    newQuestion();
}

function startTimer() {
    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            finishGame();
        }

    }, 1000);
}

function newQuestion() {

    let a, b;

    if (level === 1) {

        a = random(10);
        b = random(10);

        answer = a + b;

        document.getElementById("question").textContent =
            a + " + " + b + " = ?";

    } else if (level === 2) {

        a = random(20);
        b = random(10);

        answer = a - b;

        document.getElementById("question").textContent =
            a + " - " + b + " = ?";

    } else if (level === 3) {

        a = random(10);
        b = random(10);

        answer = a * b;

        document.getElementById("question").textContent =
            a + " × " + b + " = ?";

    } else {

        b = random(9) + 1;
        a = random(10);

        answer = a;

        document.getElementById("question").textContent =
            (a * b) + " ÷ " + b + " = ?";
    }
}

function checkAnswer() {

    let userAnswer =
        Number(document.getElementById("answer").value);

    if (userAnswer === answer) {

        score += 10;

        document.getElementById("result").textContent =
            "✅ Туура жооп!";

    } else {

        document.getElementById("result").textContent =
            "❌ Туура эмес!";
    }

    if (score >= 50) level = 2;
    if (score >= 100) level = 3;
    if (score >= 150) level = 4;

    document.getElementById("score").textContent = score;
    document.getElementById("level").textContent = level;

    document.getElementById("answer").value = "";

    newQuestion();
}

function finishGame() {

    document.getElementById("gameScreen").style.display = "none";
    document.getElementById("finishScreen").style.display = "block";

    document.getElementById("finalName").textContent =
        playerName;

    document.getElementById("finalScore").textContent =
        score;
}

function random(max) {
    return Math.floor(Math.random() * max) + 1;
}