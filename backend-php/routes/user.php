<?php

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../data/models.php';

function handleGetUser() {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        sendJsonResponse(['error' => 'Method not allowed'], 405);
    }

    $id = getQueryParam('id');
    
    if (!$id) {
        sendJsonResponse([
            'success' => false,
            'error' => 'User ID is required'
        ], 400);
    }

    $user = get_user_by_id((int)$id);

    if (!$user) {
        sendJsonResponse([
            'success' => false,
            'error' => "User not found with ID: {$id}"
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

