<?php
declare(strict_types=1);
require __DIR__ . '/config.php';

cors_headers();
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

require_password($_POST);

if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['error' => 'Image upload failed']);
    exit;
}

if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0775, true);
}

$tmp = $_FILES['image']['tmp_name'];
$mime = mime_content_type($tmp);
$allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
if (!isset($allowed[$mime])) {
    http_response_code(400);
    echo json_encode(['error' => 'Unsupported image type']);
    exit;
}

$name = 'img_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $allowed[$mime];
$dest = UPLOAD_DIR . '/' . $name;
if (!move_uploaded_file($tmp, $dest)) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not store image']);
    exit;
}

$base = rtrim(str_replace('/api', '', dirname($_SERVER['SCRIPT_NAME'])), '/');
echo json_encode(['url' => ($base === '' ? '' : $base) . '/public/uploads/' . $name]);