<?php
// Simple test endpoint - Access: http://localhost/backend-php/test.php
header('Content-Type: application/json');
echo json_encode([
    'status' => 'OK',
    'message' => 'Backend PHP is accessible',
    'php_version' => phpversion(),
    'server' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
    'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? 'Unknown',
    'request_uri' => $_SERVER['REQUEST_URI'] ?? 'Unknown'
]);
