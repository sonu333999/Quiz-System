const questions = [
    {
      question: "1. Which of the following is a correct way to declare an integer variable in C++?",
      options: ["int x;", "x int;", "declare int x;", "var int x;"],
      answer: 0
    },
    {
      question: "2. Which function is used to print text to the console in C++?",
      options: ["print()", "console.log()", "cout <<", "printf()"],
      answer: 2
    },
    {
      question: "3. What is the size of int data type in C++ (typically)?",
      options: ["2 bytes", "4 bytes", "8 bytes", "Depends on the compiler"],
      answer: 1
    },
    {
      question: "4. Which operator is used to access the address of a variable in C++?",
      options: ["*", "&", "#", "@"],
      answer: 1
    },
    {
      question: "5. Which of the following data types can hold a single character in C++?",
      options: ["int", "char", "float", "double"],
      answer: 1
    },
    {
      question: "6. Which keyword is used to prevent any changes to a variable in C++?",
      options: ["static", "volatile", "const", "mutable"],
      answer: 2
    },
    {
      question: "7. Which loop is guaranteed to execute at least once?",
      options: ["for loop", "while loop", "do-while loop", "None of these"],
      answer: 2
    },
    {
      question: "8. Which header file is required for using cout and cin in C++?",
      options: ["iostream", "stdio.h", "conio.h", "stdlib.h"],
      answer: 0
    },
    {
      question: "9. What is the default return type of the main() function in C++?",
      options: ["int", "void", "float", "char"],
      answer: 0
    },
    {
      question: "10. Which of the following is used for memory allocation in C++?",
      options: ["malloc", "alloc", "new", "calloc"],
      answer: 2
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

