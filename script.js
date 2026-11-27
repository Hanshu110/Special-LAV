
const enterButton = document.getElementById("enterButton");

const surpriseMessage = document.getElementById("surpriseMessage");

const memoriesButton = document.getElementById("memoriesButton");

const memorySection = document.getElementById("memorySection");


// First button: Welcome screen

enterButton.addEventListener("click", function() {

    surpriseMessage.classList.remove("hidden");

    memoriesButton.classList.remove("hidden");

    enterButton.style.display = "none";

});


// Second button: Open memory gallery

memoriesButton.addEventListener("click", function() {

    memorySection.classList.remove("hidden");

    memoriesButton.style.display = "none";

    memorySection.scrollIntoView({
        behavior: "smooth"
    });

});


/* FIVE SECRETS FUNCTIONALITY */

const secretsButton =
    document.getElementById("secretsButton");

const secretsSection =
    document.getElementById("secretsSection");

const starButtons =
    document.querySelectorAll(".star-button");

const secretMessage =
    document.getElementById("secretMessage");

const challengeButton =
    document.getElementById("challengeButton");

const challengeSection =
    document.getElementById("challengeSection");

const clickedStars = new Set();


// Open five secrets section

secretsButton.addEventListener("click", function() {

    secretsSection.classList.remove("hidden");

    secretsButton.style.display = "none";

    secretsSection.scrollIntoView({
        behavior: "smooth"
    });

});


// Click each star

starButtons.forEach(function(star) {

    star.addEventListener("click", function() {

        starButtons.forEach(function(item) {

            item.classList.remove("selected");

            item.setAttribute("aria-pressed", "false");

        });

        star.classList.add("selected");

        star.setAttribute("aria-pressed", "true");

        clickedStars.add(star);

        secretMessage.textContent = star.dataset.message;

        secretMessage.classList.remove("hidden");


        // Unlock challenge after all five stars

        if (clickedStars.size === starButtons.length) {

            challengeButton.classList.remove("hidden");

        }

    });

});


// Open friendship challenge

challengeButton.addEventListener("click", function() {

    challengeSection.classList.remove("hidden");

    challengeSection.scrollIntoView({
        behavior: "smooth"
    });

    currentQuestion = 0;

    showQuestion();

});


/* FRIENDSHIP QUIZ */

const quizQuestions = [

{
  question: "What does our friendship mean to you?",
  options: [
    "My safe space on bad days",
    "The best part of my life",
    "Someone I never want to lose",
    "Everything and more"
  ]
},

    {
        question: "What's most likely to happen during our plans?",

        options: [
            "Someone arrives late 😂",
            "Plans suddenly change",
            "Never happens as I imagined 🥲",
            "Option 1 and 3 combined"
        ]
    },

{
  question: "What was the exact moment you knew we'd be friends forever?",
  options: [
    "The first time we laughed",
    "When you stayed during my lowest moment",
    "It didn't take a moment, I just knew",
    "Honestly, it felt like we've known each other forever"
  ]
},

{
  question: "If we lost touch for years and met again, what would happen?",
  options: [
    "Pick up right where we left off",
    "Hug and cry immediately",
    "Talk for hours like no time passed",
    "That's never happening, I'm not letting you go"
  ]
},

{
  question: "What's your favorite thing about having me in your life?",
  options: [
    "I can completely be myself around you",
    "You understand me without words",
    "You never judge me, no matter what",
    "Just knowing you're always there"
  ]
},

];


// Quiz elements

const quizCounter =
    document.getElementById("quizCounter");

const quizProgressFill =
    document.getElementById("quizProgressFill");

const quizQuestion =
    document.getElementById("quizQuestion");

const quizOptions =
    document.getElementById("quizOptions");

const quizCard =
    document.getElementById("quizCard");

const quizResult =
    document.getElementById("quizResult");

const restartQuiz =
    document.getElementById("restartQuiz");

let currentQuestion = 0;


// Display a question

function showQuestion() {

    const question = quizQuestions[currentQuestion];

    quizCounter.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    quizProgressFill.style.width =
        (currentQuestion / quizQuestions.length * 100) + "%";

    quizQuestion.textContent = question.question;

    quizOptions.innerHTML = "";


    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("quiz-option");

        button.textContent = option;


        button.addEventListener("click", function() {

            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {

                showQuestion();

            } else {

                finishQuiz();

            }

        });

        quizOptions.appendChild(button);

    });

}


// Finish the quiz

function finishQuiz() {

    quizCard.classList.add("hidden");

    quizResult.classList.remove("hidden");

    quizCounter.textContent = "Challenge completed! 🎉";

    quizProgressFill.style.width = "100%";

    setTimeout(function() {

        showBirthdayLetter();

    }, 1800);

}


// Play again

restartQuiz.addEventListener("click", function() {

    currentQuestion = 0;

    quizCard.classList.remove("hidden");

    quizResult.classList.add("hidden");

    showQuestion();

});


// Open the five secrets section

secretsButton.addEventListener("click", function() {

    secretsSection.classList.remove("hidden");

    secretsButton.style.display = "none";

    secretsSection.scrollIntoView({
        behavior: "smooth"
    });

});


// Display a message when a star is clicked

starButtons.forEach(function(star) {

    star.addEventListener("click", function() {

        // Remove selected style from all stars

        starButtons.forEach(function(item) {

            item.classList.remove("selected");

            item.setAttribute("aria-pressed", "false");

        });

        // Highlight the clicked star

        star.classList.add("selected");

        star.setAttribute("aria-pressed", "true");

        // Display its special message

        secretMessage.textContent = star.dataset.message;

        secretMessage.classList.remove("hidden");

    });

});

/* DYNAMIC FLOATING STARS */

const starField = document.getElementById("starField");

const starSymbols = ["✦", "✧", "⋆", "·", "✦"];

for (let i = 0; i < 45; i++) {

    const star = document.createElement("span");

    star.classList.add("floating-star");

    star.textContent =
        starSymbols[Math.floor(Math.random() * starSymbols.length)];

    // Random position
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    // Different star sizes
    star.style.fontSize =
        (Math.random() * 15 + 8) + "px";

    // Different animation speeds
    star.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    star.style.animationDelay =
        (Math.random() * 5) + "s";

    // Different floating directions
    star.style.setProperty(
        "--move-x",
        (Math.random() * 60 - 30) + "px"
    );

    star.style.setProperty(
        "--move-y",
        (Math.random() * 70 - 35) + "px"
    );

    starField.appendChild(star);
}


/* MAGICAL BIRTHDAY LETTER */

const letterSection =
    document.getElementById("letterSection");

const finalSurpriseButton =
    document.getElementById("finalSurpriseButton");

const finalSurprise =
    document.getElementById("finalSurprise");

const openLetterButton =
    document.getElementById("openLetterButton");

const envelope =
    document.getElementById("envelope");

let letterOpened = false;


// Show letter after completing friendship challenge

function showBirthdayLetter() {

    letterSection.classList.remove("hidden");

    letterSection.scrollIntoView({
        behavior: "smooth"
    });

}


// Open envelope

openLetterButton.addEventListener("click", function() {

    if (letterOpened) return;

    letterOpened = true;

    envelope.classList.add("open");

    openLetterButton.style.display = "none";

    setTimeout(function() {

        finalSurpriseButton.classList.remove("hidden");

    }, 1200);

});


// Reveal final surprise

finalSurpriseButton.addEventListener("click", function() {

    finalSurprise.classList.remove("hidden");

    finalSurpriseButton.style.display = "none";

    finalSurprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
