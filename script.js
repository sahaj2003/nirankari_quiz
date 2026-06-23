// ===============================
// NIRANKARI QUIZ SCRIPT - PART 1
// ===============================

let currentQuestion = 0;
let score = 0;
let timer = 15;
let timerInterval;

// Player Name
const playerName = localStorage.getItem("playerName") || "Guest";

// HTML Elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const progressElement = document.getElementById("progress");
const currentQuestionElement = document.getElementById("currentQuestion");
const totalQuestionsElement = document.getElementById("totalQuestions");

// Total Questions
totalQuestionsElement.innerText = questions.length;

// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion(){

    clearInterval(timerInterval);

    timer = 15;
    timerElement.innerText = timer;

    currentQuestionElement.innerText = currentQuestion + 1;

    let q = questions[currentQuestion];

    questionElement.innerText = q.question;

    optionsElement.innerHTML = "";

    q.options.forEach((option,index)=>{

        let button = document.createElement("button");

        button.classList.add("option");

        button.innerText = option;

        button.onclick = ()=>checkAnswer(index);

        optionsElement.appendChild(button);

    });

    let progress=((currentQuestion+1)/questions.length)*100;

    progressElement.style.width=progress+"%";

    startTimer();

}

// ===============================
// TIMER
// ===============================

function startTimer(){

    timerInterval = setInterval(() => {

        timer--;

        timerElement.innerText = timer;

        // Timer Color

        if(timer <= 5){

            timerElement.style.color = "#ff9800";

        }

        if(timer <= 3){

            timerElement.style.color = "#ff0000";

        }

        if(timer <= 0){

            clearInterval(timerInterval);

            nextQuestion();

        }

    },1000);

}

// ===============================
// CHECK ANSWER
// ===============================

function checkAnswer(selected){

    clearInterval(timerInterval);

    const buttons = document.querySelectorAll(".option");

    let correct = questions[currentQuestion].answer;

    buttons.forEach((button,index)=>{

        button.disabled = true;

        if(index === correct){

            button.classList.add("correct");

        }

        if(index === selected && selected !== correct){

            button.classList.add("wrong");

        }

    });

    if(selected === correct){

        score += 10;

        scoreElement.innerText = score;

    }

    setTimeout(()=>{

        nextQuestion();

    },1200);

}

// ===============================
// NEXT QUESTION
// ===============================

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < questions.length){

        timerElement.style.color = "#FFD700";

        loadQuestion();

    }else{

        finishQuiz();

    }

}

// ===============================
// FINISH QUIZ
// ===============================

function finishQuiz(){

    localStorage.setItem("score",score);

    window.location.href="result.html";

}

// ===============================
// START QUIZ
// ===============================

loadQuestion();