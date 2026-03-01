const questions = [
    {
      question: "1. Which of these is a fundamental concept of OOP?",
      options: ["Encapsulation", "Abstraction", "Inheritance", "All of the above"],
      answer: 3
    },
    {
      question: "2. Which OOP concept describes hiding internal details and showing only essential features?",
      options: ["Polymorphism", "Inheritance", "Encapsulation", "Abstraction"],
      answer: 3
    },
    {
      question: "3. Which of the following is used to achieve polymorphism?",
      options: ["Inheritance", "Overloading", "Overriding", "Both Overloading and Overriding"],
      answer: 3
    },
    {
      question: "4. What is the relationship between a class and an object?",
      options: ["Class is a blueprint for objects", "Object is a blueprint for classes", "Both are same", "None of the above"],
      answer: 0
    },
    {
      question: "5. Which keyword is used to inherit a class in most OOP languages?",
      options: ["extend", "implement", "inherits", "None of the above"],
      answer: 0
    },
    {
      question: "6. Which OOP principle is used when creating a hierarchy of classes?",
      options: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism"],
      answer: 2
    },
    {
      question: "7. What is the use of the 'super' keyword in OOP?",
      options: ["To call parent class constructor", "To define a new class", "To create an instance", "None of the above"],
      answer: 0
    },
    {
      question: "8. Which of these OOP principles promotes code reusability?",
      options: ["Inheritance", "Encapsulation", "Polymorphism", "None of the above"],
      answer: 0
    },
    {
      question: "9. Which feature of OOP allows different classes to be treated as instances of the same class?",
      options: ["Inheritance", "Polymorphism", "Abstraction", "Encapsulation"],
      answer: 1
    },
    {
      question: "10. Which of the following is true about a constructor in OOP?",
      options: ["It initializes objects", "It is called when an object is destroyed", "It can be called manually", "None of the above"],
      answer: 0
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