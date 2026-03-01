document.getElementById('start-quiz').addEventListener('click', function () {
    document.getElementById('quiz-info').classList.toggle('hidden');
});

const categoryButtons = document.querySelectorAll('.category-button');
categoryButtons.forEach(button => {
    button.addEventListener('click', function () {
        document.getElementById('quiz-info').classList.add('hidden');
        document.getElementById('quiz-instructions').classList.remove('hidden');
    });
});

document.getElementById('begin-quiz').addEventListener('click', function () {
    alert("Starting the quiz!");})