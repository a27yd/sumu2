<?php
/**
 * ========================================
 * Projects API Endpoint
 * ========================================
 * 
 * GET /projects.php - Get all projects
 * POST /projects.php - Add new project
 * PUT /projects.php?id={id} - Update project
 * DELETE /projects.php?id={id} - Delete project
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? $_GET['id'] : null;

switch ($method) {
    case 'GET':
        getProjects($id);
        break;
    case 'POST':
        addProject();
        break;
    case 'PUT':
        updateProject($id);
        break;
    case 'DELETE':
        deleteProject($id);
        break;
    default:
        jsonResponse(['error' => 'Method not allowed'], 405);
}

/**
 * Get all projects or single project by ID
 */
function getProjects($id = null) {
    $pdo = getConnection();
    
    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM projects WHERE id = ?");
        $stmt->execute([$id]);
        $project = $stmt->fetch();
        
        if ($project) {
            // Parse JSON fields
            $project['features_ar'] = json_decode($project['features_ar'], true) ?: [];
            $project['features_en'] = json_decode($project['features_en'], true) ?: [];
            $project['images'] = json_decode($project['images'], true) ?: [];
            jsonResponse($project);
        } else {
            jsonResponse(['error' => 'Project not found'], 404);
        }
    } else {
        $stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
        $projects = $stmt->fetchAll();
        
        // Parse JSON fields for each project
        foreach ($projects as &$project) {
            $project['features_ar'] = json_decode($project['features_ar'], true) ?: [];
            $project['features_en'] = json_decode($project['features_en'], true) ?: [];
            $project['images'] = json_decode($project['images'], true) ?: [];
        }
        
        jsonResponse($projects);
    }
}

/**
 * Add new project
 */
function addProject() {
    $data = getInput();
    
    if (!isset($data['title_ar']) || !isset($data['title_en'])) {
        jsonResponse(['error' => 'Title is required'], 400);
    }
    
    $pdo = getConnection();
    
    $id = $data['id'] ?? 'project_' . time();
    
    $stmt = $pdo->prepare("
        INSERT INTO projects (id, icon, title_ar, title_en, badge_ar, badge_en, description_ar, description_en, features_ar, features_en, images, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $id,
        $data['icon'] ?? 'water_drop',
        $data['title_ar'],
        $data['title_en'],
        $data['badge_ar'] ?? '',
        $data['badge_en'] ?? '',
        $data['description_ar'] ?? '',
        $data['description_en'] ?? '',
        json_encode($data['features_ar'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($data['features_en'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($data['images'] ?? [], JSON_UNESCAPED_UNICODE),
        $data['status'] ?? 'completed'
    ]);
    
    jsonResponse([
        'success' => true,
        'message' => 'Project added successfully',
        'id' => $id
    ], 201);
}

/**
 * Update existing project
 */
function updateProject($id) {
    if (!$id) {
        jsonResponse(['error' => 'Project ID is required'], 400);
    }
    
    $data = getInput();
    $pdo = getConnection();
    
    // Check if project exists
    $stmt = $pdo->prepare("SELECT id FROM projects WHERE id = ?");
    $stmt->execute([$id]);
    if (!$stmt->fetch()) {
        jsonResponse(['error' => 'Project not found'], 404);
    }
    
    $stmt = $pdo->prepare("
        UPDATE projects SET
            icon = ?,
            title_ar = ?,
            title_en = ?,
            badge_ar = ?,
            badge_en = ?,
            description_ar = ?,
            description_en = ?,
            features_ar = ?,
            features_en = ?,
            images = ?,
            status = ?
        WHERE id = ?
    ");
    
    $stmt->execute([
        $data['icon'] ?? 'water_drop',
        $data['title_ar'] ?? '',
        $data['title_en'] ?? '',
        $data['badge_ar'] ?? '',
        $data['badge_en'] ?? '',
        $data['description_ar'] ?? '',
        $data['description_en'] ?? '',
        json_encode($data['features_ar'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($data['features_en'] ?? [], JSON_UNESCAPED_UNICODE),
        json_encode($data['images'] ?? [], JSON_UNESCAPED_UNICODE),
        $data['status'] ?? 'completed',
        $id
    ]);
    
    jsonResponse([
        'success' => true,
        'message' => 'Project updated successfully'
    ]);
}

/**
 * Delete project
 */
function deleteProject($id) {
    if (!$id) {
        jsonResponse(['error' => 'Project ID is required'], 400);
    }
    
    $pdo = getConnection();
    
    $stmt = $pdo->prepare("DELETE FROM projects WHERE id = ?");
    $stmt->execute([$id]);
    
    if ($stmt->rowCount() > 0) {
        jsonResponse([
            'success' => true,
            'message' => 'Project deleted successfully'
        ]);
    } else {
        jsonResponse(['error' => 'Project not found'], 404);
    }
}
?>



