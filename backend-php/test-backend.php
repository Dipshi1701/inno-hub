<?php
// Quick test script to verify backend is accessible
// Access via: http://localhost/backend-php/test-backend.php

echo "<h1>Backend PHP Test</h1>";

echo "<h2>1. PHP Version:</h2>";
echo "<p>" . phpversion() . "</p>";

echo "<h2>2. File Structure:</h2>";
echo "<pre>";
echo "Current directory: " . __DIR__ . "\n";
echo "Files in directory:\n";
$files = scandir(__DIR__);
foreach ($files as $file) {
    if ($file !== '.' && $file !== '..') {
        echo "  - $file\n";
    }
}
echo "</pre>";

echo "<h2>3. Test API Endpoints:</h2>";
echo "<ul>";
echo "<li><a href='api/health' target='_blank'>GET /api/health</a></li>";
echo "<li><a href='api/' target='_blank'>GET /api/</a></li>";
echo "</ul>";

echo "<h2>4. Test Login (POST):</h2>";
echo "<form method='POST' action='api/login' target='_blank'>";
echo "<input type='hidden' name='test' value='1'>";
echo "<p>Username: <input type='text' name='username' value='employee'></p>";
echo "<p>Password: <input type='password' name='password' value='1234'></p>";
echo "<p><button type='submit'>Test Login</button></p>";
echo "</form>";

echo "<h2>5. Server Info:</h2>";
echo "<pre>";
echo "REQUEST_URI: " . ($_SERVER['REQUEST_URI'] ?? 'N/A') . "\n";
echo "SCRIPT_NAME: " . ($_SERVER['SCRIPT_NAME'] ?? 'N/A') . "\n";
echo "DOCUMENT_ROOT: " . ($_SERVER['DOCUMENT_ROOT'] ?? 'N/A') . "\n";
echo "</pre>";

echo "<h2>6. mod_rewrite Test:</h2>";
if (function_exists('apache_get_modules')) {
    $modules = apache_get_modules();
    if (in_array('mod_rewrite', $modules)) {
        echo "<p style='color: green;'>✓ mod_rewrite is enabled</p>";
    } else {
        echo "<p style='color: red;'>✗ mod_rewrite is NOT enabled</p>";
    }
} else {
    echo "<p>Cannot check mod_rewrite status (not running as Apache module)</p>";
}
?>


