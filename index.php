<?php
session_start();
require_once 'database/db_connect.php';

// Initialize database connection
$db = Database::getInstance();

// Check if user is logged in
$isLoggedIn = isset($_SESSION['user_id']);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Learning Platform</title>
    <link rel="stylesheet" href="home.css">
</head>
<body>
    <header>
        <nav>
            <div class="logo">Learning Platform</div>
            <ul>
                <li><a href="index.php">Home</a></li>
                <?php if ($isLoggedIn): ?>
                    <li><a href="dashboard.html">Dashboard</a></li>
                    <li><a href="logout.php">Logout</a></li>
                <?php else: ?>
                    <li><a href="login.HTML">Login</a></li>
                <?php endif; ?>
            </ul>
        </nav>
    </header>

    <main>
        <section class="hero">
            <h1>Welcome to Learning Platform</h1>
            <p>Start your learning journey today</p>
            <?php if (!$isLoggedIn): ?>
                <a href="login.HTML" class="cta-button">Get Started</a>
            <?php endif; ?>
        </section>

        <section class="courses">
            <h2>Available Courses</h2>
            <div class="course-grid">
                <?php
                // Fetch courses from database
                $result = $db->query("SELECT * FROM courses LIMIT 4");
                while ($course = mysqli_fetch_assoc($result)) {
                    echo "<div class='course-card'>";
                    echo "<h3>{$course['title']}</h3>";
                    echo "<p>{$course['description']}</p>";
                    echo "<a href='course.php?id={$course['id']}' class='course-button'>Learn More</a>";
                    echo "</div>";
                }
                ?>
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2024 Learning Platform. All rights reserved.</p>
    </footer>

    <script src="home.js"></script>
</body>
</html>

<?php
$db->close();
?> 