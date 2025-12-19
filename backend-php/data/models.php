<?php

$GLOBALS['USERS'] = [
    ["username" => "employee", "password" => "1234", "role" => "Basic User", "name" => "Employee (Basic)", "id" => 1],
    ["username" => "sandrina", "password" => "1234", "role" => "Manager", "name" => "Sandrina Clemente", "id" => 2],
    ["username" => "reginald", "password" => "1234", "role" => "Manager", "name" => "Reginald Poloni", "id" => 3],
    ["username" => "joao", "password" => "1234", "role" => "Admin", "name" => "Joao Santos", "id" => 4],
    ["username" => "patricia", "password" => "1234", "role" => "Compliance Officer", "name" => "Patricia Ferreira", "id" => 5],
    ["username" => "stephen", "password" => "1234", "role" => "Trainer", "name" => "Stephen Mathews", "id" => 6],
    ["username" => "dipshi", "password" => "1234", "role" => "R&D / Innovation", "name" => "Dipshi Jayaswal", "id" => 7],
    ["username" => "leon", "password" => "1234", "role" => "R&D / Innovation", "name" => "Leon Dias", "id" => 8],
    ["username" => "itops", "password" => "1234", "role" => "IT Operations", "name" => "IT Operations", "id" => 9],
];

$GLOBALS['TAGS'] = ["Approved", "In Review", "Internal Only", "Restricted", "Legacy", "Experimental"];

$GLOBALS['PERMISSIONS'] = [
    "Basic User" => [
        "tags" => ["Approved"],
        "routes" => ["Dashboard", "Tools", "Training"],
    ],
    "Manager" => [
        "tags" => ["Approved", "In Review"],
        "routes" => ["Dashboard", "Tools", "Demos", "Training", "Access", "Compliance"]
    ],
    "Admin" => [
        "tags" => $GLOBALS['TAGS'],
        "routes" => ["Dashboard", "Tools", "Demos", "Compliance", "Training", "Access"],
    ],
    "Compliance Officer" => [
        "tags" => $GLOBALS['TAGS'],
        "routes" => ["Dashboard", "Compliance", "Tools"],
    ],
    "Trainer" => [
        "tags" => ["Approved", "Experimental"],
        "routes" => ["Dashboard", "Tools", "Demos", "Training"],
    ],
    "R&D / Innovation" => [
        "tags" => ["Approved", "Internal Only", "Experimental", "Legacy"],
        "routes" => ["Dashboard", "Tools", "Demos"],
    ],
    "IT Operations" => [
        "tags" => $GLOBALS['TAGS'],
        "routes" => ["Dashboard", "Tools", "Demos", "Compliance", "Training", "Access"],
    ],
];

function get_user_by_username($username) {
    foreach ($GLOBALS['USERS'] as $user) {
        if ($user["username"] === $username) {
            return $user;
        }
    }
    return null;
}

function get_user_by_id($user_id) {
    foreach ($GLOBALS['USERS'] as $user) {
        if ($user["id"] === $user_id) {
            return $user;
        }
    }
    return null;
}

function verify_password($username, $password) {
    $user = get_user_by_username($username);
    if ($user && $user["password"] === $password) {
        return true;
    }
    return false;
}

function get_permissions_by_role($role) {
    return $GLOBALS['PERMISSIONS'][$role] ?? null;
}

