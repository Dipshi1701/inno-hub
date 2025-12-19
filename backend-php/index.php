<?php

header('Content-Type: application/json');

$allowedOrigins = [
    'http://localhost:5174',
    'http://127.0.0.1:5174',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost',
    'http://127.0.0.1',
    'https://innovation.alphanumeric.ai',
    'https://www.innovation.alphanumeric.ai',
    'https://api.innovation.alphanumeric.ai'
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    if (isset($_SERVER['HTTP_HOST']) && ($_SERVER['HTTP_HOST'] === 'localhost' || $_SERVER['HTTP_HOST'] === '127.0.0.1')) {
        header('Access-Control-Allow-Origin: http://' . $_SERVER['HTTP_HOST']);
    } else {
        header('Access-Control-Allow-Origin: https://innovation.alphanumeric.ai');
    }
}

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/data/models.php';
require_once __DIR__ . '/routes/login.php';
require_once __DIR__ . '/routes/user.php';
require_once __DIR__ . '/routes/permissions.php';

$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$requestMethod = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Get the URI path
$uri = parse_url($requestUri, PHP_URL_PATH);
$uri = strtok($uri, '?'); // Remove query string

// Simple extraction: find /api/ and get everything after it
$apiPos = strpos($uri, '/api/');
if ($apiPos !== false) {
    $uri = substr($uri, $apiPos + 5); // +5 for '/api/'
} elseif ($uri === '/api' || $uri === '/backend-php/api') {
    $uri = '/';
} elseif (strpos($uri, '/api') === 0 && strlen($uri) > 4) {
    $uri = substr($uri, 4); // Remove '/api'
}

// Ensure it starts with /
if (empty($uri) || $uri[0] !== '/') {
    $uri = '/' . $uri;
}

// Remove trailing slash except for root
$uri = rtrim($uri, '/') ?: '/';

if ($uri === '/' && $requestMethod === 'GET') {
    echo json_encode(['message' => 'Inno Hub API is running']);
    exit();
}

if ($uri === '/health' && $requestMethod === 'GET') {
    echo json_encode(['status' => 'healthy']);
    exit();
}

// Debug endpoint to see what's being received
if ($uri === '/debug' && $requestMethod === 'GET') {
    echo json_encode([
        'request_uri' => $requestUri,
        'parsed_uri' => parse_url($requestUri, PHP_URL_PATH),
        'extracted_uri' => $uri,
        'method' => $requestMethod,
        'script_name' => $_SERVER['SCRIPT_NAME'] ?? '',
        'path_info' => $_SERVER['PATH_INFO'] ?? '',
        'query_string' => $_SERVER['QUERY_STRING'] ?? '',
        'all_server' => $_SERVER
    ]);
    exit();
}

if ($requestMethod === 'POST' && $uri === '/login') {
    handleLogin();
} elseif ($requestMethod === 'GET' && $uri === '/user') {
    handleGetUser();
} elseif ($requestMethod === 'GET' && $uri === '/permissions') {
    handleGetPermissions();
} else {
    http_response_code(404);
    // Only show debug in development
    $debug = [];
    if (isset($_GET['debug']) || (isset($_SERVER['HTTP_HOST']) && strpos($_SERVER['HTTP_HOST'], 'localhost') !== false)) {
        $debug = [
            'uri' => $uri,
            'method' => $requestMethod,
            'request_uri' => $requestUri,
            'parsed_uri' => parse_url($requestUri, PHP_URL_PATH),
            'script_name' => $_SERVER['SCRIPT_NAME'] ?? '',
            'path_info' => $_SERVER['PATH_INFO'] ?? ''
        ];
    }
    echo json_encode(array_merge(['error' => 'Endpoint not found'], $debug ? ['debug' => $debug] : []));
}

