// Simple JavaScript Quiz Game

// 1. Questions and Answers stored in arrays
let questions = [
    "What is the capital of India?",
    "Which planet is known as the Red Planet?",
    "What is the largest ocean on Earth?"
];

let answers = [
    "delhi",
    "mars",
    "pacific ocean"
];

// Score counter
let score = 0;

// 2. Loop through each question
for (let i = 0; i < questions.length; i++) {

    // Ask question using prompt()
    let userInput = prompt(questions[i]);

    // Process input: trim spaces and convert to lowercase
    userInput = userInput.trim().toLowerCase();

    // Check answer
    if (userInput === answers[i]) {
        alert("Correct!");
        score++;
    } else {
        alert("Wrong! Correct answer is: " + answers[i]);
    }
}

// 3. Final score
alert("Quiz Finished!\nYour final score is: " + score + "/" + questions.length);