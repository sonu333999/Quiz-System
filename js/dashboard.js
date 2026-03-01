// Function to update dashboard statistics
function updateDashboard() {
    fetch('api/get_stats.php')
        .then(response => response.json())
        .then(data => {
            document.getElementById('totalUsers').textContent = data.totalUsers;
            document.getElementById('liveParticipants').textContent = data.liveParticipants;
            document.getElementById('totalLevels').textContent = data.totalLevels;
            
            // Update activity log
            const activityLog = document.getElementById('activityLog');
            activityLog.innerHTML = '';
            
            data.recentActivity.forEach(activity => {
                const activityItem = document.createElement('div');
                activityItem.className = 'list-group-item';
                activityItem.innerHTML = `
                    <div class="d-flex w-100 justify-content-between">
                        <h6 class="mb-1">${activity.user}</h6>
                        <small>${activity.time}</small>
                    </div>
                    <p class="mb-1">${activity.action}</p>
                `;
                activityLog.appendChild(activityItem);
            });
        })
        .catch(error => console.error('Error fetching dashboard data:', error));
}

// Update dashboard every 5 seconds
setInterval(updateDashboard, 5000);

// Initial update
updateDashboard(); 