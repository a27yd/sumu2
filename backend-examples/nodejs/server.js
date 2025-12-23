/**
 * ========================================
 * SUMU AL NUBALA - Node.js Backend
 * ========================================
 * 
 * Simple Express server with SQLite database
 * 
 * Setup:
 * 1. npm init -y
 * 2. npm install express cors better-sqlite3 multer
 * 3. node server.js
 * 
 * ======================================== */

const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../')));

// ==========================================
// DATABASE SETUP
// ==========================================
const db = new Database('sumo.db');

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        icon TEXT DEFAULT 'water_drop',
        title_ar TEXT NOT NULL,
        title_en TEXT NOT NULL,
        badge_ar TEXT,
        badge_en TEXT,
        description_ar TEXT,
        description_en TEXT,
        features_ar TEXT,
        features_en TEXT,
        images TEXT,
        status TEXT DEFAULT 'completed',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        message TEXT,
        is_read INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

// ==========================================
// IMAGE UPLOAD SETUP
// ==========================================
const uploadDir = path.join(__dirname, '../../assets/images/projects/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
        const uniqueName = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        cb(null, allowed.includes(file.mimetype));
    }
});

// ==========================================
// PROJECTS API
// ==========================================

// GET all projects
app.get('/api/projects', (req, res) => {
    try {
        const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
        
        // Parse JSON fields
        const parsed = projects.map(p => ({
            ...p,
            features_ar: JSON.parse(p.features_ar || '[]'),
            features_en: JSON.parse(p.features_en || '[]'),
            images: JSON.parse(p.images || '[]')
        }));
        
        res.json(parsed);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single project
app.get('/api/projects/:id', (req, res) => {
    try {
        const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
        
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        
        project.features_ar = JSON.parse(project.features_ar || '[]');
        project.features_en = JSON.parse(project.features_en || '[]');
        project.images = JSON.parse(project.images || '[]');
        
        res.json(project);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST new project
app.post('/api/projects', (req, res) => {
    try {
        const data = req.body;
        const id = data.id || `project_${Date.now()}`;
        
        const stmt = db.prepare(`
            INSERT INTO projects (id, icon, title_ar, title_en, badge_ar, badge_en, description_ar, description_en, features_ar, features_en, images, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        stmt.run(
            id,
            data.icon || 'water_drop',
            data.title_ar,
            data.title_en,
            data.badge_ar || '',
            data.badge_en || '',
            data.description_ar || '',
            data.description_en || '',
            JSON.stringify(data.features_ar || []),
            JSON.stringify(data.features_en || []),
            JSON.stringify(data.images || []),
            data.status || 'completed'
        );
        
        res.status(201).json({ success: true, id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT update project
app.put('/api/projects/:id', (req, res) => {
    try {
        const data = req.body;
        
        const existing = db.prepare('SELECT id FROM projects WHERE id = ?').get(req.params.id);
        if (!existing) {
            return res.status(404).json({ error: 'Project not found' });
        }
        
        const stmt = db.prepare(`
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
                status = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `);
        
        stmt.run(
            data.icon || 'water_drop',
            data.title_ar || '',
            data.title_en || '',
            data.badge_ar || '',
            data.badge_en || '',
            data.description_ar || '',
            data.description_en || '',
            JSON.stringify(data.features_ar || []),
            JSON.stringify(data.features_en || []),
            JSON.stringify(data.images || []),
            data.status || 'completed',
            req.params.id
        );
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE project
app.delete('/api/projects/:id', (req, res) => {
    try {
        const result = db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
        
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Project not found' });
        }
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// IMAGE UPLOAD API
// ==========================================
app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }
    
    const webPath = `assets/images/projects/uploads/${req.file.filename}`;
    res.json({ success: true, url: webPath, filename: req.file.filename });
});

// ==========================================
// CONTACT FORM API
// ==========================================
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        
        if (!name || !message) {
            return res.status(400).json({ error: 'Name and message are required' });
        }
        
        const stmt = db.prepare('INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)');
        stmt.run(name, email || '', phone || '', message);
        
        res.status(201).json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET all contacts (admin)
app.get('/api/contacts', (req, res) => {
    try {
        const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`
    ========================================
    SUMU AL NUBALA Server Running
    ========================================
    
    Server: http://localhost:${PORT}
    
    API Endpoints:
    - GET    /api/projects      - Get all projects
    - GET    /api/projects/:id  - Get single project
    - POST   /api/projects      - Add new project
    - PUT    /api/projects/:id  - Update project
    - DELETE /api/projects/:id  - Delete project
    - POST   /api/upload        - Upload image
    - POST   /api/contact       - Submit contact form
    
    ========================================
    `);
});



