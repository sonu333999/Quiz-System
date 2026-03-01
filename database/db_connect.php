<?php
require_once 'config.php';

class Database {
    private $connection;
    private static $instance = null;

    private function __construct() {
        $this->connection = mysqli_connect(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);
        
        if($this->connection === false){
            die("ERROR: Could not connect. " . mysqli_connect_error());
        }
    }

    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getConnection() {
        return $this->connection;
    }

    public function query($sql) {
        $result = mysqli_query($this->connection, $sql);
        if($result === false) {
            die("ERROR: Could not execute query. " . mysqli_error($this->connection));
        }
        return $result;
    }

    public function escape($value) {
        return mysqli_real_escape_string($this->connection, $value);
    }

    public function close() {
        if($this->connection) {
            mysqli_close($this->connection);
        }
    }
}
?> 