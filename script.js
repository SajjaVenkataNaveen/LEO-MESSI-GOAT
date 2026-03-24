let answers = [null, null, null];

function checkAnswer(questionIndex, answer, btn) {
    answers[questionIndex] = answer;

    // remove highlight from all buttons in that question
    let parent = btn.parentElement;
    let buttons = parent.querySelectorAll("button");

    buttons.forEach(b => b.classList.remove("selected"));

    // add highlight to clicked button
    btn.classList.add("selected");
}

function showScore() {
    let score = 0;

    const correctAnswers = [8, 'barcelona', 2022];

    let questions = document.querySelectorAll(".question");

    questions.forEach((q, i) => {
        let buttons = q.querySelectorAll("button");

        buttons.forEach(btn => {
            let val = btn.innerText.toLowerCase();

            if (
                (i === 0 && Number(val) === correctAnswers[i]) ||
                (i === 1 && val === correctAnswers[i]) ||
                (i === 2 && Number(val) === correctAnswers[i])
            ) {
                btn.classList.add("correct");
            } else {
                btn.classList.add("wrong");
            }
        });

        if (answers[i] === correctAnswers[i]) score++;
    });

    let result = document.getElementById("score");

    if (score === 3) {
        result.innerText = "🐐 Perfect! You are a true Messi fan!";
    } else if (score === 2) {
        result.innerText = "🔥 Good! Almost perfect!";
    } else {
        result.innerText = "😅 You need to watch more Messi matches!";
    }
}

function resetQuiz() {
    answers = [null, null, null];

    document.getElementById("score").innerText = "";

    let buttons = document.querySelectorAll(".quiz-container button");

    buttons.forEach(btn => {
        btn.classList.remove("selected", "correct", "wrong");
        btn.disabled = false;
        btn.style.cursor = "pointer";
    });
}