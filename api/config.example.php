<?php
declare(strict_types=1);

// Copy this file to config.php and set your own password.
const ADMIN_PASSWORD = 'changeme';
const DATA_FILE = __DIR__ . '/../data/portfolio.json';
const UPLOAD_DIR = __DIR__ . '/../public/uploads';

function cors_headers(): void {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

function require_password(array $payload): void {
    $password = $payload['password'] ?? '';
    if ($password !== ADMIN_PASSWORD) {
        http_response_code(403);
        echo json_encode(['error' => 'Invalid password']);
        exit;
    }
}
