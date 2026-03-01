document.addEventListener("DOMContentLoaded", () => {
    const beginQuizButton = document.getElementById("begin-quiz");
    const quizInfo = document.getElementById("quiz-info");

    beginQuizButton.addEventListener("click", () => {
        quizInfo.classList.toggle("hidden"); 
            });

    document.querySelectorAll(".category-button").forEach(button => {
        button.addEventListener("click", (event) => {
            const category = event.target.getAttribute("data-category");
            alert(`You selected the ${category} category!`);
        });
    });
});
