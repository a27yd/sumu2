/**
 * ========================================
 * SUMU AL NUBALA - Main Application
 * ========================================
 * 
 * This file handles:
 * - Language switching
 * - Hero slider
 * - Project modal
 * - Image viewer
 * - Contact form
 * 
 * Data comes from: js/data.js
 * Config in: js/config.js
 * 
 * ======================================== */


// ==========================================
// GLOBAL VARIABLES
// ==========================================
let currentLang = localStorage.getItem('lang') || 'ar';
let currentImages = [];
let currentImageIndex = 0;
let currentSlide = 0;
let slideInterval;


// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    applyLanguage(currentLang);
    initSlider();
    setupKeyboardShortcuts();
});


// ==========================================
// LANGUAGE SYSTEM
// ==========================================

/**
 * Toggle between Arabic and English
 */
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
}

/**
 * Apply language to all elements
 * @param {string} lang - 'ar' or 'en'
 */
function applyLanguage(lang) {
    // Change page direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update language button
    const langText = document.getElementById('langText');
    if (langText) langText.textContent = lang === 'ar' ? 'EN' : 'عربي';
    
    // Update all elements with data-ar and data-en attributes
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        el.textContent = el.getAttribute('data-' + lang);
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach(el => {
        el.placeholder = el.getAttribute('data-placeholder-' + lang);
    });
}

/**
 * Get text by language from object
 * @param {object} obj - Object with _ar and _en properties
 * @param {string} key - Property name without suffix
 */
function getText(obj, key) {
    return obj[key + '_' + currentLang] || obj[key + '_ar'] || obj[key] || '';
}


// ==========================================
// HERO SLIDER
// ==========================================

function initSlider() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length > 0) {
        startSlideTimer();
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    
    resetSlideTimer();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    
    resetSlideTimer();
}

function startSlideTimer() {
    slideInterval = setInterval(() => changeSlide(1), 5000);
}

function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
}


// ==========================================
// PROJECT MODAL
// ==========================================

/**
 * Open project details modal
 * @param {string} projectId - Project ID from PROJECTS array
 */
function openProject(projectId) {
    // Find project from data.js
    const project = PROJECTS.find(p => p.id === projectId);
    if (!project) return;
    
    // Set modal content
    document.getElementById('modalIcon').innerHTML = `<span class="material-icons">${project.icon}</span>`;
    document.getElementById('modalTitle').textContent = getText(project, 'title');
    document.getElementById('modalBadge').textContent = getText(project, 'badge');
    document.getElementById('modalDescription').textContent = getText(project, 'description');
    
    // Set features
    const features = project['features_' + currentLang] || project.features_ar || [];
    document.getElementById('modalFeatures').innerHTML = features.map(f => `<li>${f}</li>`).join('');
    
    // Set images
    const gallerySection = document.getElementById('modalGallery');
    const imagesContainer = document.getElementById('modalImages');
    
    if (project.images && project.images.length > 0) {
        gallerySection.style.display = 'block';
        currentImages = project.images;
        imagesContainer.innerHTML = project.images.map((img, index) => `
            <div class="modal-image" onclick="openImageViewer(${index})">
                <img src="${img}" alt="Image ${index + 1}" onerror="this.parentElement.style.display='none'">
                <div class="image-overlay"><span class="material-icons">zoom_in</span></div>
            </div>
        `).join('');
    } else {
        gallerySection.style.display = 'none';
    }
    
    // Show modal
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = '';
}


// ==========================================
// IMAGE VIEWER
// ==========================================

function openImageViewer(index) {
    currentImageIndex = index;
    updateViewerImage();
    document.getElementById('imageViewer').classList.add('active');
}

function closeImageViewer() {
    document.getElementById('imageViewer').classList.remove('active');
}

function updateViewerImage() {
    if (!currentImages || currentImages.length === 0) return;
    document.getElementById('viewerImage').src = currentImages[currentImageIndex];
    document.getElementById('viewerCounter').textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
}

function prevImage() {
    if (!currentImages || currentImages.length === 0) return;
    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
    updateViewerImage();
}

function nextImage() {
    if (!currentImages || currentImages.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
    updateViewerImage();
}


// ==========================================
// CONTACT FORM
// ==========================================

/**
 * Handle contact form submission
 * TODO: Connect to your API or database
 */
function handleContactSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };
    
    console.log('Contact form data:', data);
    
    // ========================================
    // TODO: Send to your database
    // ========================================
    // 
    // Option 1: REST API
    // postToAPI(CONFIG.api.endpoints.submitContact, data);
    // 
    // Option 2: Firebase
    // firebase.firestore().collection('contacts').add(data);
    // 
    // Option 3: Supabase
    // supabase.from('contacts').insert(data);
    // 
    // ========================================
    
    alert(currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Your message has been sent successfully!');
    event.target.reset();
}


// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeImageViewer();
        }
        if (e.key === 'ArrowLeft') nextImage();
        if (e.key === 'ArrowRight') prevImage();
    });
}


// ==========================================
// DATABASE CONNECTION (Examples)
// ==========================================

/**
 * Load projects from API
 * Call this function to replace local data with API data
 */
async function loadProjectsFromAPI() {
    if (!CONFIG.api.baseUrl) {
        console.log('API not configured. Using local data.');
        return;
    }
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + CONFIG.api.endpoints.projects);
        const data = await response.json();
        
        // Replace local PROJECTS with API data
        window.PROJECTS = data;
        console.log('Loaded projects from API:', data.length);
        
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

/**
 * Load all data from API
 */
async function loadAllDataFromAPI() {
    if (!CONFIG.api.baseUrl) return;
    
    try {
        // Load all data in parallel
        const [company, stats, goals, services, projects, planned] = await Promise.all([
            fetchFromAPI(CONFIG.api.endpoints.company),
            fetchFromAPI(CONFIG.api.endpoints.stats),
            fetchFromAPI(CONFIG.api.endpoints.goals),
            fetchFromAPI(CONFIG.api.endpoints.services),
            fetchFromAPI(CONFIG.api.endpoints.projects),
            fetchFromAPI(CONFIG.api.endpoints.planned)
        ]);
        
        // Replace local data
        if (company) window.COMPANY = company;
        if (stats) window.STATS = stats;
        if (goals) window.GOALS = goals;
        if (services) window.SERVICES = services;
        if (projects) window.PROJECTS = projects;
        if (planned) window.PLANNED_PROJECTS = planned;
        
        console.log('All data loaded from API');
        
    } catch (error) {
        console.error('Error loading data:', error);
    }
}
