const questions = [
    {
      question: "1. Which of the following is the correct syntax to output 'Hello World' in Python?",
      options: ["echo 'Hello World'", "print('Hello World')", "p('Hello World')", "printf('Hello World')"],
      answer: 1
    },
    {
      question: "2. Which data type is used to represent decimal values in Python?",
      options: ["int", "str", "float", "char"],
      answer: 2
    },
    {
      question: "3. Which keyword is used to define a function in Python?",
      options: ["func", "define", "def", "function"],
      answer: 2
    },
    {
      question: "4. What is the output of print(2 ** 3)?",
      options: ["6", "8", "9", "None"],
      answer: 1
    },
    {
      question: "5. How do you insert COMMENTS in Python code?",
      options: ["// This is a comment", "# This is a comment", "/* This is a comment */", "<!-- This is a comment -->"],
      answer: 1
    },
    {
      question: "6. Which method is used to add an item to the end of a list in Python?",
      options: ["add()", "append()", "insert()", "push()"],
      answer: 1
    },
    {
      question: "7. How do you start a conditional statement in Python?",
      options: ["if x > y", "if x > y:", "if (x > y)", "if (x > y):"],
      answer: 1
    },
    {
      question: "8. What is the correct way to create a dictionary in Python?",
      options: ["dict = {key: value}", "dict = [key: value]", "dict = (key, value)", "dict = <key, value>"],
      answer: 0
    },
    {
      question: "9. Which of the following is not a valid variable name in Python?",
      options: ["var_1", "1_var", "_var", "var"],
      answer: 1
    },
    {
      question: "10. How do you create a variable with the value 5 in Python?",
      options: ["x = int(5)", "x = 5", "x <- 5", "int x = 5"],
      answer: 1
    }
  ];
  
  let currentQuestionIndex = 0;
  let score = 0;
  let userAnswers = [];
  
  const questionContainer = document.getElementById("question");
  const answerButtons = document.querySelectorAll(".option-btn");
  const nextButton = document.getElementById("next-btn");
  const scoreContainer = document.getElementById("score-container");
  const answersContainer = document.getElementById("answers-container");
  
  function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionContainer.innerText = currentQuestion.question;
    answerButtons.forEach((button, index) => {
      button.innerText = currentQuestion.options[index];
      button.onclick = () => selectAnswer(index);
    });
  }
  
  function selectAnswer(selectedAnswer) {
    userAnswers[currentQuestionIndex] = selectedAnswer;
    answerButtons.forEach(button => button.classList.remove("selected"));
    answerButtons[selectedAnswer].classList.add("selected");
    nextButton.style.display = "block";
  }
  
  function resetState() {
    answerButtons.forEach(button => button.classList.remove("selected"));
    nextButton.style.display = "none";
  }
  
  function showResults() {
    questionContainer.style.display = "none";
    answerButtons.forEach(button => button.style.display = "none");
    nextButton.style.display = "none";
  
    let resultHtml = "<h3>Results:</h3>";
    questions.forEach((q, index) => {
      const userAnswer = userAnswers[index];
      const isCorrect = userAnswer === q.answer;
      if (isCorrect) score++;
      
      resultHtml += `
        <div>
          <p><strong>Q${index + 1}:</strong> ${q.question}</p>
          <p>Your Answer: ${q.options[userAnswer] || "No answer"}</p>
          <p>Correct Answer: ${q.options[q.answer]}</p>
          <p style="color: ${isCorrect ? 'green' : 'red'};">${isCorrect ? "Correct" : "Wrong"}</p>
        </div>
        <hr>
      `;
    });
  
    answersContainer.innerHTML = resultHtml;
    scoreContainer.innerText = 'Score: ${score} / ${questions.length}';
  }
  
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResults();
    }
  });
  
  showQuestion();