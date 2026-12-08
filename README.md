# Prompt Quizzer - JavaScript Console Quiz

**Student:** Angel Chandela  
**Roll Number:** 2601201040  
**Course:** BCA (Hons.) - Artificial Intelligence and Data Science  
**Assignment:** Web Dev I Lab - Assignment 4

## Project overview

Prompt Quizzer is a beginner-friendly JavaScript quiz game that runs entirely in a web browser's Developer Tools Console. It displays a set of questions, collects responses with `prompt()`, gives immediate feedback with `alert()`, and reports the final score.

The project practices arrays, objects, functions, `for` loops, conditionals, string methods, and basic browser input/output. It does not require an HTML page or DOM manipulation.

## Features

- Six predefined questions stored as objects in an array
- A `runQuiz()` function containing the quiz logic
- A `for` loop to ask questions one by one
- Input normalization with `toLowerCase()` and `trim()`
- Immediate feedback for correct and incorrect answers
- Score tracking and a final score alert
- Safe handling of a cancelled prompt

## Project files

```text
prompt-quizzer/
├── quiz.js
├── README.md
├── Project_Report.pdf
└── .gitignore
```

## How to run

1. Download or clone this repository.
2. Open a modern web browser.
3. Open a browser tab, then open Developer Tools:
   - Windows/Linux: usually `F12` or `Ctrl + Shift + I`
   - macOS: usually `Option + Command + I`
4. Select the **Console** tab.
5. Open `quiz.js`, copy its complete contents, and paste them into the Console.
6. Press **Enter**.
7. Answer each question in the prompt dialogs and read the feedback alerts.
8. At the end, the browser displays your score out of 6.

> This is intentionally a console-based assignment. The quiz is started by running `quiz.js` in the browser console.

## How it works

1. `quizQuestions` stores each question and its expected answer.
2. `runQuiz()` initializes `score` to `0`.
3. A `for` loop visits each question.
4. `prompt()` collects the participant's response.
5. The response is converted to lowercase and trimmed.
6. An `if-else` statement compares the response with the correct answer.
7. Correct answers increase the score; incorrect answers show the expected answer.
8. A final `alert()` displays the score.

## Concepts demonstrated

| JavaScript concept | Use in this project |
|---|---|
| Array and objects | Store questions and answers |
| Function | Organize the quiz logic |
| `for` loop | Iterate through questions |
| `prompt()` | Collect user input |
| `alert()` | Display feedback and score |
| `if-else` | Check answers |
| `toLowerCase()` | Ignore letter capitalization |
| `trim()` | Ignore surrounding whitespace |
| Score variable | Count correct answers |

## Testing checklist

- [ ] Correct answer increases the score.
- [ ] Uppercase answers are accepted when otherwise correct.
- [ ] Answers with extra spaces at the beginning or end are accepted.
- [ ] Incorrect answers display the correct answer.
- [ ] Blank or cancelled responses do not increase the score.
- [ ] The final score is displayed out of 6.

## Possible future improvements

- Add more questions and categories.
- Add multiple-choice questions.
- Add a timer for each question.
- Add hints for incorrect answers.
- Add a restart option.
- Store high scores using browser local storage.

## Author

**Angel Chandela**  
BCA (Hons.) - Artificial Intelligence and Data Science  
Roll No.: **2601201040**
