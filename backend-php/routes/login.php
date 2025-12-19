<?php

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../data/models.php';

function handleLogin() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendJsonResponse(['error' => 'Method not allowed'], 405);
    }

    $data = getRequestBody();
    
    if (!isset($data['username']) || !isset($data['password'])) {
        sendJsonResponse([
            'success' => false,
            'error' => 'Username and password are required'
        ], 400);
    }

    $username = $data['username'];
    $password = $data['password'];

    if (!verify_password($username, $password)) {
        sendJsonResponse([
            'success' => false,
            'error' => 'Invalid credentials'
        ], 401);
    }

    $user = get_user_by_username($username);
    if (!$user) {
        sendJsonResponse([
            'success' => false,
            'error' => 'User not found'
        ], 404);
    }

    $user_data = [
        "username" => $user["username"],
        "role" => $user["role"],
        "name" => $user["name"],
        "id" => $user["id"]
    ];

    sendJsonResponse([
        "success" => true,
        "user" => $user_data
    ]);
}

