// dashboard.js

// Sample data for the chart
const quizData = {
    labels: ["Quiz 1", "Quiz 2", "Quiz 3", "Quiz 4", "Quiz 5"],
    datasets: [{
        label: 'Quiz Attempts',
        data: [5, 8, 3, 7, 6],
        backgroundColor: [
            '#FF5252',
            '#6A98F0',
            '#F3A953',
            '#ce52ff',
            '#113279'
        ],
        borderColor: '#ffffff',
        borderWidth: 1
    }]
};

// Configuring the chart
const config = {
    type: 'bar',
    data: quizData,
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
};

// Rendering the chart on the canvas
window.addEventListener('load', () => {
    const ctx = document.getElementById('quizChart').getContext('2d');
    new Chart(ctx, config);
});

// Display greeting with user's name if available
document.addEventListener('DOMContentLoaded', function () {
    const userName = "User";  // Replace this with dynamic user data if available
    document.querySelector('.user-info').innerHTML = <p>Welcome, ${userName}!</p>;
});

// Optional: Navigation handlers
document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        const targetPage = this.getAttribute('href');
        alert('Navigating to: ${targetPage}');
        // Redirect to target page after confirmation
        window.location.href = targetPage;
    });
});