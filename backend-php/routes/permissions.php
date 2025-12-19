<?php

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../data/models.php';

function handleGetPermissions() {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        sendJsonResponse(['error' => 'Method not allowed'], 405);
    }

    $role = getQueryParam('role');
    
    if (!$role) {
        sendJsonResponse([
            'success' => false,
            'error' => 'Role parameter is required'
        ], 400);
    }

    $permissions = get_permissions_by_role($role);

    if (!$permissions) {
        sendJsonResponse([
            'success' => false,
            'error' => "Permissions not found for role: {$role}"
        ], 404);
    }

    sendJsonResponse([
        "success" => true,
        "routes" => $permissions["routes"],
        "tags" => $permissions["tags"]
    ]);
}

