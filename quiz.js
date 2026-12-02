// Web Development I - Lab Assignment 4
// Prompt Quizzer: A simple JavaScript quiz game
// This program runs in the browser console.

// 1. Array of quiz questions and their correct answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is known as the Father of Computers?",
        answer: "charles babbage"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Start the score from zero
    let score = 0;

    // 4. Ask each question one by one using a for loop
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take the user's answer using prompt()
        let userAnswer = prompt(quizQuestions[i].question);

        // 6. Convert the answer to lowercase and remove extra spaces
        // This makes comparison easier.
        userAnswer = userAnswer.trim().toLowerCase();

        // 7. Check whether the answer is correct
        if (userAnswer === quizQuestions[i].answer) {

            // Increase score by 1 for a correct answer
            score++;

            // 8. Give feedback immediately
            alert("Correct answer! Well done.");

        } else {

            // Show the correct answer if the user is wrong
            alert("Incorrect answer. The correct answer is: " +
                  quizQuestions[i].answer);
        }
    }

    // 9. Show the final score after all questions
    alert("Quiz completed!\nYour final score is " +
          score + " out of " + quizQuestions.length + ".");
}

// 10. Start the quiz
runQuiz();
