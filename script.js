const questions = [
    {
        question: "what makes me happy with you?",
        answers: [
            { text: "your smile", correct: true },
            { text: "Talking for hours", correct: false },
            { text: "Food", correct: false },
        ]
    },
    {
        question: "what is my favorite color?",
        answers: [
            { text: "Purple", correct: true },
            { text: "Blue", correct: false },
            { text: "Green", correct: false },
        ]
    },
    {
        question: "what is my biggest green flag?",
        answers: [
            { text: "I listen to you", correct: true },
            { text: "I'm a human", correct: false },
            { text: "I'm a cat", correct: false },
        ]
    },
    {
        question: "Do you love me?",
        answers: [
            { text: "Yes", correct: true },
            { text: "absolutely", correct: true },
            { text: "Hell Yeah You are my good boy Mommy loves you", correct: true },
        ]
    },
    {
        question: "Are you happy now?",
        answers: [
            { text: "Yes", correct: true },
            { text: "absolutely", correct: true },
            { text: "Hell Yeah You are my cute girl", correct: true },
        ]
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");

function showQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    answersEl.innerHTML = "";
    progressEl.textContent = `Question ${currentQuestion + 1} / ${questions.length}`;

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer.text;
        btn.onclick = () => selectAnswer(answer.correct);
        answersEl.appendChild(btn);
    });
}

function selectAnswer(correct) {
    if (correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionEl.textContent = `You scored ${score} out of ${questions.length}`;
    answersEl.innerHTML = "";
    progressEl.textContent = "Quiz Completed!";

    const msg = document.createElement("p");

    if (score === questions.length) {
        msg.textContent = "I just wanted to make you happy. If you are happy now send me a cute message. I love you 💜";
    } else {
        msg.textContent = "I just wanted to make you happy. If you are happy now send me a cute message. I love you 💜";
    }

    answersEl.appendChild(msg);
}

showQuestion();