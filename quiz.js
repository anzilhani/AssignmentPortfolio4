// Prompt Quizzer - Web Dev I Lab Assignment 4
// Run this file in your browser's Developer Tools Console.

const quizQuestions = [
  {
    question: "Which keyword declares a block-scoped variable?",
    answer: "let"
  },
  {
    question: "Which method converts a string to lowercase?",
    answer: "tolowercase"
  },
  {
    question: "Which loop is commonly used when the number of iterations is known?",
    answer: "for"
  },
  {
    question: "Which function displays a message in a dialog box?",
    answer: "alert"
  },
  {
    question: "Which JavaScript data type represents true or false?",
    answer: "boolean"
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    answer: "trim"
  }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
    );

    // Treat a cancelled prompt as an empty answer.
    const userAnswer = (userInput ?? "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Not quite. The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(
    `Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`
  );
}

// Start the quiz.
runQuiz();
