
if (document.getElementById("startBtn")) {
    document.getElementById("startBtn").addEventListener("click", function () {
        window.location.href = "quiz.html";
    });
}


if (document.getElementById("question")) {

    let questions = [
        {
            question: "Which country is known as the Land of the Rising Sun?",
            options: ["China", "Japan", "Thailand", "Korea"],
            correct: "Japan"
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
            correct: "Blue Whale"
        },
        {
            question: "How many days are there in a leap year?",
            options: ["365", "366", "364", "367"],
            correct: "366"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    let questionElement = document.getElementById("question");
    let optionsElement = document.getElementById("options");
    let nextBtn = document.getElementById("nextBtn");
    let count = document.getElementById("count");

    function showQuestion() {
        nextBtn.disabled = true;

        let question = questions[currentQuestionIndex];
        count.textContent = (currentQuestionIndex + 1) + "/" + questions.length;
        questionElement.textContent = question.question;
        optionsElement.innerHTML = "";

        question.options.forEach(function (option) {
            let button = document.createElement("button");
            button.textContent = option;

            button.addEventListener("click", function () {

                if (option === question.correct) {
                    score++;
                    button.style.backgroundColor = "green";
                } else {
                    button.style.backgroundColor = "red";
                }

                let allButtons = optionsElement.querySelectorAll("button");
                allButtons.forEach(function (btn) {
                    btn.disabled = true;
                    if (btn.textContent === question.correct) {
                        btn.style.backgroundColor = "green";
                    }
                });

                nextBtn.disabled = false;
            });

            optionsElement.appendChild(button);
        });
    }

    nextBtn.addEventListener("click", function () {
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            localStorage.setItem("finalScore", score);
            localStorage.setItem("totalQuestions", questions.length);
            window.location.href = "result.html";
        }
    });

    showQuestion();
}


if (document.getElementById("resultText")) {

    let score = localStorage.getItem("finalScore");
    let total = localStorage.getItem("totalQuestions");

    document.getElementById("resultText").textContent =
        "You got " + score + " out of " + total + " correct!";

    document.getElementById("restartBtn").addEventListener("click", function () {
        localStorage.clear();
        window.location.href = "index.html";
    });
}
 