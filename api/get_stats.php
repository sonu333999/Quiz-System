<?php
require_once '../database/db_connect.php';
header('Content-Type: application/json');

try {
    $db = Database::getInstance();
    
    // Get total users
    $result = $db->query("SELECT COUNT(*) as count FROM users");
    $totalUsers = mysqli_fetch_assoc($result)['count'];
    
    // Get live participants (users active in last 5 minutes)
    $result = $db->query("SELECT COUNT(*) as count FROM users WHERE last_activity > DATE_SUB(NOW(), INTERVAL 5 MINUTE)");
    $liveParticipants = mysqli_fetch_assoc($result)['count'];
    
    // Get total levels completed
    $result = $db->query("SELECT COUNT(*) as count FROM user_progress WHERE status = 'completed'");
    $totalLevels = mysqli_fetch_assoc($result)['count'];
    
    // Get recent activity
    $result = $db->query("
        SELECT u.username, up.level_id, up.status, up.updated_at 
        FROM user_progress up 
        JOIN users u ON up.user_id = u.id 
        ORDER BY up.updated_at DESC 
        LIMIT 10
    ");
    
    $recentActivity = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $recentActivity[] = [
            'user' => $row['username'],
            'action' => "Completed level " . $row['level_id'],
            'time' => date('M j, Y g:i A', strtotime($row['updated_at']))
        ];
    }
    
    echo json_encode([
        'totalUsers' => $totalUsers,
        'liveParticipants' => $liveParticipants,
        'totalLevels' => $totalLevels,
        'recentActivity' => $recentActivity
    ]);
    
    $db->close();
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?> 