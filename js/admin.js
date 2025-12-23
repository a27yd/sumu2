/**
 * ========================================
 * SUMU AL NUBALA - Admin Panel JavaScript
 * ========================================
 * 
 * Handles:
 * - Project CRUD operations (Create, Read, Update, Delete)
 * - Image upload
 * - Database sync
 * 
 * ======================================== */


// ==========================================
// GLOBAL VARIABLES
// ==========================================
let projectsData = [...PROJECTS]; // Copy from data.js
let currentEditId = null;
let deleteTargetId = null;
let uploadedImages = [];


// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
});


// ==========================================
// PROJECTS CRUD
// ==========================================

/**
 * Load and display all projects
 */
function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    
    if (projectsData.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <span class="material-icons">folder_open</span>
                <h3>لا توجد مشاريع</h3>
                <p>انقر على "إضافة مشروع" لإضافة أول مشروع</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = projectsData.map(project => `
        <div class="project-card" data-id="${project.id}">
            <div class="project-card-image">
                ${project.images && project.images.length > 0 
                    ? `<img src="${project.images[0]}" alt="${project.title_ar}" onerror="this.parentElement.innerHTML='<div class=\\'placeholder\\'><span class=\\'material-icons\\'>${project.icon}</span></div>'">` 
                    : `<div class="placeholder"><span class="material-icons">${project.icon}</span></div>`
                }
                <span class="project-status status-${project.status || 'completed'}">
                    ${getStatusLabel(project.status)}
                </span>
            </div>
            <div class="project-card-body">
                <h3 class="project-card-title">${project.title_ar}</h3>
                <p class="project-card-desc">${project.description_ar}</p>
                <div class="project-card-footer">
                    <button class="btn-icon" onclick="editProject('${project.id}')" title="تعديل">
                        <span class="material-icons">edit</span>
                    </button>
                    <button class="btn-icon" onclick="viewProject('${project.id}')" title="عرض">
                        <span class="material-icons">visibility</span>
                    </button>
                    <button class="btn-icon delete" onclick="deleteProject('${project.id}')" title="حذف">
                        <span class="material-icons">delete</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Get status label in Arabic
 */
function getStatusLabel(status) {
    const labels = {
        'completed': 'مكتمل',
        'in_progress': 'قيد التنفيذ',
        'planned': 'مخطط'
    };
    return labels[status] || labels.completed;
}

/**
 * Filter projects by status
 */
function filterProjects() {
    const status = document.getElementById('statusFilter').value;
    
    if (status === 'all') {
        projectsData = [...PROJECTS];
    } else {
        projectsData = PROJECTS.filter(p => p.status === status);
    }
    
    loadProjects();
}


// ==========================================
// ADD PROJECT
// ==========================================

/**
 * Open modal for adding new project
 */
function openAddProjectModal() {
    currentEditId = null;
    uploadedImages = [];
    
    document.getElementById('modalTitle').textContent = 'إضافة مشروع جديد';
    document.getElementById('projectForm').reset();
    document.getElementById('projectId').value = '';
    document.getElementById('imagePreview').innerHTML = '';
    
    document.getElementById('projectModal').classList.add('active');
}


// ==========================================
// EDIT PROJECT
// ==========================================

/**
 * Open modal for editing project
 */
function editProject(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;
    
    currentEditId = id;
    uploadedImages = project.images ? [...project.images] : [];
    
    document.getElementById('modalTitle').textContent = 'تعديل المشروع';
    document.getElementById('projectId').value = id;
    document.getElementById('titleAr').value = project.title_ar || '';
    document.getElementById('titleEn').value = project.title_en || '';
    document.getElementById('badgeAr').value = project.badge_ar || '';
    document.getElementById('badgeEn').value = project.badge_en || '';
    document.getElementById('descriptionAr').value = project.description_ar || '';
    document.getElementById('descriptionEn').value = project.description_en || '';
    document.getElementById('projectIcon').value = project.icon || 'water_drop';
    document.getElementById('projectStatus').value = project.status || 'completed';
    document.getElementById('featuresAr').value = (project.features_ar || []).join('\n');
    document.getElementById('featuresEn').value = (project.features_en || []).join('\n');
    
    // Show existing images
    renderImagePreview();
    
    document.getElementById('projectModal').classList.add('active');
}

/**
 * View project in new tab
 */
function viewProject(id) {
    window.open(`index.html#projects`, '_blank');
}


// ==========================================
// SAVE PROJECT
// ==========================================

/**
 * Save project (add or update)
 */
async function saveProject(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const id = formData.get('id') || generateId();
    
    const projectData = {
        id: id,
        icon: formData.get('icon'),
        title_ar: formData.get('title_ar'),
        title_en: formData.get('title_en'),
        badge_ar: formData.get('badge_ar'),
        badge_en: formData.get('badge_en'),
        description_ar: formData.get('description_ar'),
        description_en: formData.get('description_en'),
        features_ar: formData.get('features_ar').split('\n').filter(f => f.trim()),
        features_en: formData.get('features_en').split('\n').filter(f => f.trim()),
        images: uploadedImages,
        status: formData.get('status')
    };
    
    // ========================================
    // SAVE TO DATABASE
    // ========================================
    // Uncomment the method you want to use:
    
    // Option 1: REST API
    // await saveProjectToAPI(projectData);
    
    // Option 2: Firebase
    // await saveProjectToFirebase(projectData);
    
    // Option 3: Supabase
    // await saveProjectToSupabase(projectData);
    
    // Option 4: PHP/MySQL
    // await saveProjectToPHP(projectData);
    
    // ========================================
    // LOCAL SAVE (temporary)
    // ========================================
    if (currentEditId) {
        // Update existing
        const index = projectsData.findIndex(p => p.id === currentEditId);
        if (index !== -1) {
            projectsData[index] = projectData;
            PROJECTS[index] = projectData;
        }
        showToast('تم تحديث المشروع بنجاح', 'success');
    } else {
        // Add new
        projectsData.push(projectData);
        PROJECTS.push(projectData);
        showToast('تم إضافة المشروع بنجاح', 'success');
    }
    
    closeProjectModal();
    loadProjects();
}

/**
 * Generate unique ID for new project
 */
function generateId() {
    return 'project_' + Date.now();
}


// ==========================================
// DELETE PROJECT
// ==========================================

/**
 * Show delete confirmation modal
 */
function deleteProject(id) {
    deleteTargetId = id;
    document.getElementById('deleteModal').classList.add('active');
}

/**
 * Confirm and delete project
 */
async function confirmDelete() {
    if (!deleteTargetId) return;
    
    // ========================================
    // DELETE FROM DATABASE
    // ========================================
    // await deleteProjectFromAPI(deleteTargetId);
    // await deleteProjectFromFirebase(deleteTargetId);
    // await deleteProjectFromSupabase(deleteTargetId);
    
    // ========================================
    // LOCAL DELETE (temporary)
    // ========================================
    projectsData = projectsData.filter(p => p.id !== deleteTargetId);
    const globalIndex = PROJECTS.findIndex(p => p.id === deleteTargetId);
    if (globalIndex !== -1) PROJECTS.splice(globalIndex, 1);
    
    closeDeleteModal();
    loadProjects();
    showToast('تم حذف المشروع بنجاح', 'success');
}

function closeDeleteModal() {
    deleteTargetId = null;
    document.getElementById('deleteModal').classList.remove('active');
}


// ==========================================
// IMAGE HANDLING
// ==========================================

/**
 * Handle image upload
 */
function handleImageUpload(event) {
    const files = event.target.files;
    
    for (let file of files) {
        if (!file.type.startsWith('image/')) continue;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            // For demo: store base64
            // For production: upload to server and store URL
            uploadedImages.push(e.target.result);
            renderImagePreview();
        };
        reader.readAsDataURL(file);
    }
    
    // Reset input
    event.target.value = '';
}

/**
 * Render image preview
 */
function renderImagePreview() {
    const preview = document.getElementById('imagePreview');
    
    preview.innerHTML = uploadedImages.map((img, index) => `
        <div class="image-preview-item">
            <img src="${img}" alt="Image ${index + 1}">
            <button type="button" class="remove-btn" onclick="removeImage(${index})">
                <span class="material-icons">close</span>
            </button>
        </div>
    `).join('');
}

/**
 * Remove image from preview
 */
function removeImage(index) {
    uploadedImages.splice(index, 1);
    renderImagePreview();
}


// ==========================================
// MODAL HANDLERS
// ==========================================

function closeProjectModal() {
    currentEditId = null;
    uploadedImages = [];
    document.getElementById('projectModal').classList.remove('active');
}


// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const icon = document.getElementById('toastIcon');
    const msg = document.getElementById('toastMessage');
    
    msg.textContent = message;
    icon.textContent = type === 'success' ? 'check_circle' : 'error';
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}


// ==========================================
// DATABASE FUNCTIONS
// ==========================================

/**
 * Save project to REST API
 */
async function saveProjectToAPI(project) {
    if (!CONFIG.api.baseUrl) {
        console.warn('API not configured');
        return false;
    }
    
    try {
        const endpoint = project.id && currentEditId 
            ? `${CONFIG.api.endpoints.projects}/${project.id}` 
            : CONFIG.api.endpoints.projects;
        
        const method = currentEditId ? 'PUT' : 'POST';
        
        const response = await fetch(CONFIG.api.baseUrl + endpoint, {
            method: method,
            headers: CONFIG.api.headers,
            body: JSON.stringify(project)
        });
        
        return response.ok;
    } catch (error) {
        console.error('Error saving project:', error);
        showToast('حدث خطأ في الحفظ', 'error');
        return false;
    }
}

/**
 * Delete project from REST API
 */
async function deleteProjectFromAPI(id) {
    if (!CONFIG.api.baseUrl) return false;
    
    try {
        const response = await fetch(`${CONFIG.api.baseUrl}${CONFIG.api.endpoints.projects}/${id}`, {
            method: 'DELETE',
            headers: CONFIG.api.headers
        });
        return response.ok;
    } catch (error) {
        console.error('Error deleting project:', error);
        return false;
    }
}

/**
 * Save project to Firebase
 */
async function saveProjectToFirebase(project) {
    if (!CONFIG.firebase.enabled) {
        console.warn('Firebase not configured');
        return false;
    }
    
    try {
        const db = firebase.firestore();
        const collection = CONFIG.firebase.collections.projects;
        
        if (currentEditId) {
            await db.collection(collection).doc(project.id).update(project);
        } else {
            await db.collection(collection).doc(project.id).set(project);
        }
        return true;
    } catch (error) {
        console.error('Firebase error:', error);
        return false;
    }
}

/**
 * Delete project from Firebase
 */
async function deleteProjectFromFirebase(id) {
    if (!CONFIG.firebase.enabled) return false;
    
    try {
        const db = firebase.firestore();
        await db.collection(CONFIG.firebase.collections.projects).doc(id).delete();
        return true;
    } catch (error) {
        console.error('Firebase error:', error);
        return false;
    }
}

/**
 * Save project to Supabase
 */
async function saveProjectToSupabase(project) {
    if (!CONFIG.supabase.enabled) {
        console.warn('Supabase not configured');
        return false;
    }
    
    try {
        const supabase = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
        
        if (currentEditId) {
            await supabase.from(CONFIG.supabase.tables.projects).update(project).eq('id', project.id);
        } else {
            await supabase.from(CONFIG.supabase.tables.projects).insert(project);
        }
        return true;
    } catch (error) {
        console.error('Supabase error:', error);
        return false;
    }
}

/**
 * Delete project from Supabase
 */
async function deleteProjectFromSupabase(id) {
    if (!CONFIG.supabase.enabled) return false;
    
    try {
        const supabase = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
        await supabase.from(CONFIG.supabase.tables.projects).delete().eq('id', id);
        return true;
    } catch (error) {
        console.error('Supabase error:', error);
        return false;
    }
}

/**
 * Save project to PHP/MySQL backend
 */
async function saveProjectToPHP(project) {
    try {
        const endpoint = currentEditId ? 'update-project.php' : 'add-project.php';
        
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project)
        });
        
        const result = await response.json();
        return result.success;
    } catch (error) {
        console.error('PHP error:', error);
        return false;
    }
}


// ==========================================
// LOAD DATA FROM DATABASE
// ==========================================

/**
 * Load projects from API (call on page load)
 */
async function loadProjectsFromAPI() {
    if (!CONFIG.api.baseUrl) return;
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + CONFIG.api.endpoints.projects);
        const data = await response.json();
        
        if (data && Array.isArray(data)) {
            projectsData = data;
            window.PROJECTS = data;
            loadProjects();
        }
    } catch (error) {
        console.error('Error loading from API:', error);
    }
}

/**
 * Load projects from Firebase
 */
async function loadProjectsFromFirebase() {
    if (!CONFIG.firebase.enabled) return;
    
    try {
        const db = firebase.firestore();
        const snapshot = await db.collection(CONFIG.firebase.collections.projects).get();
        
        projectsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        window.PROJECTS = projectsData;
        loadProjects();
    } catch (error) {
        console.error('Firebase error:', error);
    }
}

/**
 * Load projects from Supabase
 */
async function loadProjectsFromSupabase() {
    if (!CONFIG.supabase.enabled) return;
    
    try {
        const supabase = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
        const { data, error } = await supabase.from(CONFIG.supabase.tables.projects).select('*');
        
        if (!error && data) {
            projectsData = data;
            window.PROJECTS = data;
            loadProjects();
        }
    } catch (error) {
        console.error('Supabase error:', error);
    }
}



