# Web Development I – Lab Assignment 4
## Prompt Quizzer – A Quiz Game

### Description
This is a beginner-level JavaScript quiz game. It asks questions using `prompt()`, checks the answers, gives feedback using `alert()`, and displays the final score.

The quiz runs in the browser console. It does not need an HTML page or DOM manipulation, as required in the lab instructions.

### Files
- `quiz.js` – JavaScript code for the quiz.
- `README.md` – Instructions for running the quiz.

### JavaScript concepts used
1. **Array:** `quizQuestions` stores all the questions and answers.
2. **Objects:** Each question is stored with its `question` and `answer` properties.
3. **Function:** `runQuiz()` contains the quiz program.
4. **Variable:** `score` stores the number of correct answers.
5. **For loop:** Repeats the questions one by one.
6. **prompt():** Takes the participant's answer.
7. **toLowerCase() and trim():** Convert the answer to lowercase and remove extra spaces.
8. **if-else:** Checks whether the answer is correct.
9. **alert():** Displays feedback and the final score.

### How to run the quiz
1. Open Google Chrome or Microsoft Edge.
2. Open a new tab.
3. Press `F12` or `Ctrl + Shift + J` to open Developer Tools and go to the **Console** tab.
4. Open `quiz.js` in VS Code.
5. Copy all the code from `quiz.js`.
6. Paste it into the browser Console and press `Enter`.
7. Answer the questions in the pop-up boxes.
8. Read the feedback after each answer and check your final score.

### Questions included
The quiz contains 6 questions, which meets the minimum requirement of 5 questions.

### Expected working
- A prompt appears for each question.
- A correct answer increases the score by 1.
- An alert appears after every answer.
- The final score is displayed after the last question.

### Note
This is a simple first-year-level program written using the JavaScript concepts covered in the assignment. If the participant clicks Cancel on a prompt, the program stops with an error because Cancel returns `null`; answer all questions by typing a response.
