# Database Setup Instructions

This directory contains the database configuration and setup files for the learning platform.

## Prerequisites

- MySQL Server (version 5.7 or higher)
- PHP (version 7.4 or higher)
- MySQL PHP Extension

## Setup Steps

1. Make sure MySQL server is running on your machine
2. Configure the database connection in `config.php`:
   - Set DB_SERVER (default: localhost)
   - Set DB_USERNAME (default: root)
   - Set DB_PASSWORD (default: empty)
   - Set DB_NAME (default: learning_platform)

3. Import the database schema:
   ```bash
   mysql -u root -p < schema.sql
   ```

4. Test the connection:
   ```php
   php -r "require 'db_connect.php'; \$db = Database::getInstance(); echo 'Connection successful!';"
   ```

## Database Structure

The database includes the following tables:
- users: Stores user account information
- courses: Stores course information
- user_progress: Tracks user progress in courses
- course_content: Stores the actual content of courses

## Security Notes

- Always use prepared statements when executing queries with user input
- Never store plain-text passwords; use password_hash() for password hashing
- Keep database credentials secure and never commit them to version control
- Regularly backup your database

## Usage Example

```php
require_once 'db_connect.php';

$db = Database::getInstance();

// Example query
$result = $db->query("SELECT * FROM users WHERE username = '" . $db->escape($username) . "'");

// Close connection when done
$db->close();
``` 