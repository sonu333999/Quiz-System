const questions = [
    {
      question: "1. What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n log n)", "O(n^2)"],
      answer: 1
    },
    {
        question:"2. Which data structure is used in Breadth-First Search (BFS)?",
    options: ["Stack" ,"Queue", "Array", "Linked List"],
    answer:2
    },
    {
        question:"3. What is the time complexity of inserting an element at the beginning of a linked list?",
options:["O(1)", "O(n)", "O(log n)", "O(n log n)"],
answer:1
    },
    {
        question:" 4.Which sorting algorithm has the best average-case time complexity?",
        options:["Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort" ],
        answer:4
    },
    {
      question: "5. Which data structure uses LIFO?",
      options: ["Queue", "Linked List", "Stack", "Tree"],
      answer: 2
    },
    {
      question: "6. What is the best case time complexity of quicksort?",
      options: ["O(n^2)", "O(log n)", "O(n log n)", "O(n)"],
      answer: 2
    },
    {
        question:"7. What data structure would you use to check for balanced parentheses in an expression?",
options:[ "Queue", "Array", "Stack","Linked List"],
 answer:3
    },
    {
question:"8. What is the time complexity of searching for an element in an unsorted array?",
options:["O(n)",, "O(log n)", "O(1)", "O(n log n)"],
answer: 1
    },
    {
        question:"9. Which of the following algorithms is used to find the shortest path in a graph?",
        options:[ "Prim's Algorithm","Dijkstra's Algorithm", "Kruskal's Algorithm" ,"Floyd-Warshall Algorithm"],
answer: 2
    },
    {
  question: " 10. In a Max Heap, what is the relationship between a parent node and its children?",
options:["The parent is smaller than both children", "The parent is larger than both children","The parent is equal to both children","No specific relationship"],
 answer:2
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
    scoreContainer.innerText =' Score: ${score} / ${questions.length}';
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