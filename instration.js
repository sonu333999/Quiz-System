function startQuiz() {

    const startConfirmation = confirm("Are you ready to start the quiz?");
    
    if (startConfirmation) {

        window.location.href = "home.html"; 
    }
}
