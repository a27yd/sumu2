/**
 * ========================================
 * SUMU AL NUBALA - Configuration
 * ========================================
 * 
 * Database connection settings.
 * Supports: REST API, Firebase, Supabase, PHP/MySQL
 * 
 * ======================================== */


const CONFIG = {
    
    // ==================== API Settings ====================
    api: {
        baseUrl: '', // Example: 'https://api.sumunubala.com'
        
        endpoints: {
            company: '/company',
            contact: '/contact',
            stats: '/stats',
            goals: '/goals',
            services: '/services',
            projects: '/projects',
            planned: '/planned',
            submitContact: '/contact/submit'
        },
        
        headers: {
            'Content-Type': 'application/json'
            // 'Authorization': 'Bearer YOUR_TOKEN'
        }
    },
    
    // ==================== Firebase Settings ====================
    firebase: {
        enabled: false,
        config: {
            apiKey: "YOUR_API_KEY",
            authDomain: "YOUR_PROJECT.firebaseapp.com",
            projectId: "YOUR_PROJECT_ID",
            storageBucket: "YOUR_PROJECT.appspot.com",
            messagingSenderId: "YOUR_SENDER_ID",
            appId: "YOUR_APP_ID"
        },
        collections: {
            company: 'company',
            goals: 'goals',
            services: 'services',
            projects: 'projects',
            planned: 'planned_projects',
            contacts: 'contacts'
        }
    },
    
    // ==================== Supabase Settings ====================
    supabase: {
        enabled: false,
        url: 'https://YOUR_PROJECT.supabase.co',
        anonKey: 'YOUR_ANON_KEY',
        tables: {
            company: 'company',
            goals: 'goals',
            services: 'services',
            projects: 'projects',
            planned: 'planned_projects',
            contacts: 'contacts'
        }
    },
    
    // ==================== General Settings ====================
    settings: {
        defaultLang: 'ar',
        enableCache: true,
        cacheDuration: 3600000, // 1 hour
        devMode: false
    }
};


// ==========================================
// API HELPER FUNCTIONS
// ==========================================

/**
 * Fetch data from API
 * @param {string} endpoint
 * @returns {Promise<any>}
 */
async function fetchFromAPI(endpoint) {
    if (!CONFIG.api.baseUrl) {
        console.warn('API not configured. Using local data.');
        return null;
    }
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + endpoint, {
            headers: CONFIG.api.headers
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
        
    } catch (error) {
        console.error(`Error fetching from ${endpoint}:`, error);
        return null;
    }
}

/**
 * Post data to API
 * @param {string} endpoint
 * @param {object} data
 * @returns {Promise<any>}
 */
async function postToAPI(endpoint, data) {
    if (!CONFIG.api.baseUrl) {
        console.warn('API not configured.');
        return { success: false, message: 'API not configured' };
    }
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + endpoint, {
            method: 'POST',
            headers: CONFIG.api.headers,
            body: JSON.stringify(data)
        });
        
        return await response.json();
        
    } catch (error) {
        console.error(`Error posting to ${endpoint}:`, error);
        return { success: false, error: error.message };
    }
}


// ==========================================
// DATABASE CONNECTION EXAMPLES
// ==========================================

/*
OPTION 1: REST API
==================
CONFIG.api.baseUrl = 'https://your-api.com';

async function loadProjects() {
    const data = await fetchFromAPI(CONFIG.api.endpoints.projects);
    if (data) PROJECTS = data;
    renderProjects();
}


OPTION 2: Firebase
==================
firebase.initializeApp(CONFIG.firebase.config);
const db = firebase.firestore();

async function loadProjectsFromFirebase() {
    const snapshot = await db.collection('projects').get();
    PROJECTS = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderProjects();
}


OPTION 3: Supabase
==================
const supabase = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);

async function loadProjectsFromSupabase() {
    const { data, error } = await supabase.from('projects').select('*');
    if (!error) {
        PROJECTS = data;
        renderProjects();
    }
}


OPTION 4: PHP + MySQL
=====================
// PHP file (get-projects.php):
<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$conn = new mysqli("localhost", "user", "pass", "database");
$result = $conn->query("SELECT * FROM projects");
$projects = [];

while ($row = $result->fetch_assoc()) {
    $projects[] = $row;
}

echo json_encode($projects, JSON_UNESCAPED_UNICODE);
?>

// JavaScript:
async function loadProjects() {
    const response = await fetch('https://your-site.com/get-projects.php');
    PROJECTS = await response.json();
    renderProjects();
}
*/


// Export
window.CONFIG = CONFIG;
window.fetchFromAPI = fetchFromAPI;
window.postToAPI = postToAPI;
