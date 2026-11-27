

const questions = [
    {
        question: "Apakah nama rasmi gelaran kehormat (honorific) bagi negeri Terengganu?",
        options: [
            "Darul Iman",
            "Darul Ehsan",
            "Darul Makmur",
            "Darul Naim"
        ],
        answer: 0
    },
    {
        question: "Di manakah lokasi bandar raya utama sekaligus bandar diraja bagi negeri Terengganu?",
        options: ["Kuala Terengganu", "Dungun", "Setiu", "Kemaman"],
        answer: 0
    },
    {
        question: "Antara berikut, pulau pelancongan yang manakah tidak terletak di pesisir pantai Terengganu?",
        options: ["Pulau Redang", "Pulau Tioman", "Pulau kapas", "Pulau stop"],
        answer: 1
    },
    {
        question: "Apakah nama aktiviti menangkap sotong musim tengkujuh atau pertengahan tahun yang sangat popular di perairan Terengganu?",
        options: [
            "canduk Ikan",
            "Pancing Ketam",
            "Candat Sotong",
            "candak Udang"
        ],
        answer: 2
    },
    {
        question: "Kampung apa yang terkenal dengan orang yang bernama irfan ghani",
        options: ["tok jembal", "dungun", "Atas tol", "hahaaha"],
        answer: 2
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let answered = false;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCount = document.getElementById("question-count");
const timeDisplay = document.getElementById("time");
const feedbackSection = document.getElementById("feedback-section");
const feedbackText = document.getElementById("feedback-text");
const scoreDisplay = document.getElementById("score-display");
const quizSection = document.getElementById("quiz-section");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);

// shuffleQuestions(): Randomly shuffles the questions to ensure each quiz is different
function shuffleQuestions() {
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
}

// startQuiz(): Starts the quiz by shuffling, displaying the first question, and starting timer
function startQuiz() {
    startBtn.classList.add("hide");
    quizSection.classList.remove("hide");
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.textContent = `Score: ${score}`;
    shuffleQuestions();
    displayQuestion();
}

// displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionCount.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionText.textContent = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => checkAnswer(index));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timeDisplay.textContent = timeLeft;
    answered = false;
    feedbackSection.classList.add("hide");
    feedbackText.textContent = "";
    nextBtn.classList.add("hide");
    optionsContainer.innerHTML = "";
}

// startTimer(): Sets a countdown timer for answering each question
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    if (answered) return;
    answered = true;
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const buttons = optionsContainer.children;
    
    Array.from(buttons).forEach((button, index) => {
        button.disabled = true;
        if (index === currentQuestion.answer) {
            button.classList.add("correct");
        }
    });

    feedbackText.textContent = "Time's up!";
    feedbackText.style.color = "#d9534f";
    feedbackSection.classList.remove("hide");
    nextBtn.classList.remove("hide");
}

// checkAnswer(): Checks whether the selected answer is correct and updates the score
function checkAnswer(selectedIndex) {
    if (answered) return;
    answered = true;
    clearInterval(timer);

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const buttons = optionsContainer.children;

    Array.from(buttons).forEach((button, index) => {
        button.disabled = true;
        if (index === currentQuestion.answer) {
            button.classList.add("correct");
        }
        if (index === selectedIndex && selectedIndex !== currentQuestion.answer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === currentQuestion.answer) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
        feedbackText.textContent = "Correct!";
        feedbackText.style.color = "#28a745";
    } else {
        feedbackText.textContent = "Incorrect!";
        feedbackText.style.color = "#dc3545";
    }

    feedbackSection.classList.remove("hide");
    nextBtn.classList.remove("hide");
}

// nextQuestion(): Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
    } else {
        showScoreSummary();
    }
}

function showScoreSummary() {
    quizSection.innerHTML = `<h2>Quiz Completed!</h2><p>Your final score is <strong>${score}</strong> out of <strong>${shuffledQuestions.length}</strong>.</p>`;
    feedbackSection.classList.add("hide");
    nextBtn.classList.add("hide");
    startBtn.textContent = "Restart Quiz";
    startBtn.classList.remove("hide");
}
