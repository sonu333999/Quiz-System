document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents the form from submitting the usual way
    
    // Example validation (for demonstration, replace with actual validation logic)
    const username = document.getElementById('username').value;
const password = document.getElementById('password').value;
    if(username === "user" ) {
        // Redirect to the dashboard page if login is successful
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password.");
    }
});
