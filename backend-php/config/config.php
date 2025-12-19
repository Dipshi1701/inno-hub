<?php

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

date_default_timezone_set('UTC');

function sendJsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

function getRequestBody() {
    $body = file_get_contents('php://input');
    return json_decode($body, true);
}

function getQueryParam($key, $default = null) {
    return $_GET[$key] ?? $default;
}

