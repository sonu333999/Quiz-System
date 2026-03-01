<?php
require_once 'database/db_connect.php';

try {
    $db = Database::getInstance();
    echo "Database connection successful!<br>";
    
    // Test query
    $result = $db->query("SELECT COUNT(*) as count FROM users");
    $row = mysqli_fetch_assoc($result);
    echo "Number of users in database: " . $row['count'];
    
    $db->close();
} catch (Exception $e) {
    echo "Connection failed: " . $e->getMessage();
}
?> 