import { quizData } from "./data.js";

let currentQuestionIndex = 0;
let score = parseInt(localStorage.getItem("quizScore")) || 0;

export function initQuiz() {
    const scoreDisplay = document.getElementById("score-display");
    const questionText = document.getElementById("question-text");
    const btn1 = document.getElementById("btn-answer-1");
    const btn2 = document.getElementById("btn-answer-2");

    scoreDisplay.textContent = `Score : ${score}`;

    function loadQuestion() {
        const q = quizData[currentQuestionIndex];
        questionText.textContent = q.q;
        btn1.textContent = q.a[0];
        btn2.textContent = q.a[1];
    }

    function handleAnswer(index) {
        if (index === quizData[currentQuestionIndex].correct) {
            score++;
            localStorage.setItem("quizScore", score);
            scoreDisplay.textContent = `Score : ${score}`;
        }
        currentQuestionIndex = (currentQuestionIndex + 1) % quizData.length;
        loadQuestion();
    }

    btn1.addEventListener("click", () => handleAnswer(0));
    btn2.addEventListener("click", () => handleAnswer(1));

    loadQuestion();
}
