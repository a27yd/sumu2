<?php
/**
 * ========================================
 * Image Upload Endpoint
 * ========================================
 * 
 * POST /upload.php - Upload image file
 * Returns: { success: true, url: "path/to/image.jpg" }
 */

require_once 'config.php';

// Upload directory
$uploadDir = '../../assets/images/projects/uploads/';

// Create directory if not exists
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Allowed file types
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

// Max file size (5MB)
$maxSize = 5 * 1024 * 1024;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

if (!isset($_FILES['image'])) {
    jsonResponse(['error' => 'No image file uploaded'], 400);
}

$file = $_FILES['image'];

// Check for errors
if ($file['error'] !== UPLOAD_ERR_OK) {
    jsonResponse(['error' => 'Upload failed'], 400);
}

// Check file type
if (!in_array($file['type'], $allowedTypes)) {
    jsonResponse(['error' => 'Invalid file type. Allowed: jpg, png, gif, webp'], 400);
}

// Check file size
if ($file['size'] > $maxSize) {
    jsonResponse(['error' => 'File too large. Max: 5MB'], 400);
}

// Generate unique filename
$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'img_' . time() . '_' . uniqid() . '.' . $ext;
$filepath = $uploadDir . $filename;

// Move uploaded file
if (move_uploaded_file($file['tmp_name'], $filepath)) {
    // Return relative URL for web access
    $webPath = 'assets/images/projects/uploads/' . $filename;
    
    jsonResponse([
        'success' => true,
        'url' => $webPath,
        'filename' => $filename
    ]);
} else {
    jsonResponse(['error' => 'Failed to save file'], 500);
}
?>



