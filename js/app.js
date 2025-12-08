/* ========================================
   التطبيق الرئيسي - Main Application
   ========================================
   
   📌 هذا الملف يتحكم في عرض البيانات والتفاعلات
   📌 البيانات تأتي من ملف data.js
   
   🔗 للربط مع Database:
   - غيّر دوال render لتستخدم fetch بدلاً من البيانات المحلية
   - انظر الأمثلة في نهاية الملف
   
   ======================================== */

// ==================== المتغيرات العامة ====================
let currentLang = 'ar';

// دالة مساعدة للحصول على النص
function getText(obj, key) {
    return obj[key + '_' + currentLang] || obj[key + '_ar'] || obj[key] || '';
}

// ==================== تحميل الصفحة ====================
document.addEventListener('DOMContentLoaded', function() {
    renderNavbar();
    renderHero();
    renderAbout();
    renderGoals();
    renderServices();
    renderProjects();
    renderGallery();
    renderPlannedProjects();
    renderContact();
    renderFooter();
    renderModal();
    
    setupNavigation();
    setupMobileMenu();
});

// ==================== عرض شريط التنقل ====================
function renderNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    const navItems = NAVIGATION.map((item, index) => `
        <a href="#${item.id}" class="nav-item ${index === 0 ? 'active' : ''}">
            ${getText(item, 'label')}
        </a>
    `).join('');
    
    navbar.innerHTML = `
        <div class="logo-container">
            <img src="assets/images/logo/logo.png" alt="Logo" class="logo-image" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="logo-fallback" style="display: none;">
                <span class="material-icons">apartment</span>
            </div>
            <div class="logo-text">
                <h1>${getText(COMPANY_DATA, 'name')}</h1>
                <span>${getText(COMPANY_DATA, 'slogan')}</span>
            </div>
        </div>
        <div class="nav-links" id="navLinks">
            ${navItems}
        </div>
        <button class="menu-btn" id="menuBtn">
            <span class="material-icons">menu</span>
        </button>
    `;
}

// ==================== عرض Hero Section ====================
function renderHero() {
    const hero = document.getElementById('home');
    if (!hero) return;
    
    const companyName = getText(COMPANY_DATA, 'name');
    const words = currentLang === 'ar' 
        ? ['شركة', ...companyName.split(' ')]
        : companyName.split(' ');
    
    const animatedWords = words.map((word, i) => 
        `<span class="word" style="--delay: ${i}">${word}</span>`
    ).join('');
    
    hero.innerHTML = `
        <div class="hero-content">
            <div class="badge">
                <span class="dot"></span>
                <span>${getText(COMPANY_DATA, 'badge')}</span>
            </div>
            <div class="animated-title">
                ${animatedWords}
            </div>
            <h2 class="subtitle">${getText(COMPANY_DATA, 'slogan')}</h2>
            <p class="tagline">${getText(COMPANY_DATA, 'tagline')}</p>
            <div class="hero-buttons">
                <a href="#contact" class="btn btn-primary">
                    ${getText(TEXTS.buttons, 'contact')}
                </a>
                <a href="#projects" class="btn btn-secondary">
                    ${getText(TEXTS.buttons, 'projects')}
                </a>
            </div>
        </div>
    `;
}

// ==================== عرض قسم عن الشركة ====================
function renderAbout() {
    const about = document.getElementById('about');
    if (!about) return;
    
    const statsHtml = STATS.map(stat => `
        <div class="stat-item">
            <span class="stat-number">${getText(stat, 'number')}</span>
            <span class="stat-label">${getText(stat, 'label')}</span>
        </div>
    `).join('');
    
    about.innerHTML = `
        <span class="section-label">${getText(TEXTS.about, 'title')}</span>
        <h2 class="section-title">${getText(COMPANY_DATA, 'name')}</h2>
        <p class="about-text">${getText(TEXTS.about, 'description')}</p>
        <div class="stats-container">
            ${statsHtml}
        </div>
    `;
}

// ==================== عرض قسم الأهداف ====================
function renderGoals() {
    const goals = document.getElementById('goals');
    if (!goals) return;
    
    const goalsHtml = GOALS.map(goal => `
        <div class="goal-card" style="--card-color: ${goal.color}">
            <div class="goal-icon" style="background-color: ${goal.color}20">
                <span class="material-icons" style="color: ${goal.color}">${goal.icon}</span>
            </div>
            <h3>${getText(goal, 'title')}</h3>
            <p>${getText(goal, 'description')}</p>
        </div>
    `).join('');
    
    goals.innerHTML = `
        <h2 class="section-title">${getText(TEXTS.goals, 'title')}</h2>
        <p class="section-subtitle"></p>
        <div class="goals-grid">
            ${goalsHtml}
        </div>
    `;
}

// ==================== عرض قسم الخدمات ====================
function renderServices() {
    const services = document.getElementById('services');
    if (!services) return;
    
    const servicesHtml = SERVICES.map(service => `
        <div class="service-card">
            <div class="service-icon">
                <span class="material-icons">${service.icon}</span>
            </div>
            <h3>${getText(service, 'title')}</h3>
            <p>${getText(service, 'description')}</p>
        </div>
    `).join('');
    
    services.innerHTML = `
        <h2 class="section-title">${getText(TEXTS.services, 'title')}</h2>
        <p class="section-subtitle"></p>
        <div class="services-grid">
            ${servicesHtml}
        </div>
    `;
}

// ==================== عرض قسم المشاريع ====================
function renderProjects() {
    const projects = document.getElementById('projects');
    if (!projects) return;
    
    const projectsHtml = PROJECTS.map(project => `
        <div class="project-card" onclick="openProjectModal(${project.id})">
            <div class="project-icon">
                <span class="material-icons">${project.icon}</span>
            </div>
            <h3>${getText(project, 'title')}</h3>
            <p>${getText(project, 'subtitle')}</p>
        </div>
    `).join('');
    
    projects.innerHTML = `
        <h2 class="section-title">${getText(TEXTS.projects, 'title')}</h2>
        <p class="section-subtitle">${getText(TEXTS.projects, 'subtitle')}</p>
        <div class="projects-grid">
            ${projectsHtml}
        </div>
    `;
}

// ==================== عرض معرض الصور ====================
function renderGallery() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    
    const galleryHtml = GALLERY_IMAGES.map(img => `
        <div class="gallery-item" onclick="openImageModal('${img.src}', '${getText(img, 'title')}')">
            <img src="${img.src}" alt="${getText(img, 'title')}" 
                 onerror="this.parentElement.style.display='none'">
            <div class="overlay">
                <span>${getText(img, 'title')}</span>
            </div>
        </div>
    `).join('');
    
    gallery.innerHTML = `
        <h2 class="section-title">${currentLang === 'ar' ? 'معرض المشاريع' : 'Projects Gallery'}</h2>
        <p class="section-subtitle">${currentLang === 'ar' ? 'صور من مشاريعنا المنجزة' : 'Photos from our completed projects'}</p>
        <div class="gallery-grid">
            ${galleryHtml}
        </div>
    `;
}

// فتح صورة بالحجم الكامل
function openImageModal(src, title) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <button class="image-modal-close" onclick="this.parentElement.parentElement.remove()">
                <span class="material-icons">close</span>
            </button>
            <img src="${src}" alt="${title}">
            <p>${title}</p>
        </div>
    `;
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    document.body.appendChild(modal);
    
    // إضافة ستايل للـ modal
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(10, 15, 26, 0.95); z-index: 3000;
        display: flex; align-items: center; justify-content: center; padding: 20px;
    `;
    modal.querySelector('.image-modal-content').style.cssText = `
        max-width: 90%; max-height: 90%; position: relative; text-align: center;
    `;
    modal.querySelector('img').style.cssText = `
        max-width: 100%; max-height: 80vh; border: 3px solid #D4A847;
    `;
    modal.querySelector('p').style.cssText = `
        color: #D4A847; margin-top: 15px; font-size: 18px;
    `;
    modal.querySelector('.image-modal-close').style.cssText = `
        position: absolute; top: -40px; left: 0; background: #1B4B82;
        border: 2px solid #D4A847; color: #D4A847; padding: 8px; cursor: pointer;
    `;
}

// ==================== عرض قسم المشاريع المخططة ====================
function renderPlannedProjects() {
    const stats = document.getElementById('stats');
    if (!stats) return;
    
    const progressHtml = PLANNED_PROJECTS.map(project => {
        const offset = 283 - (283 * project.percentage / 100);
        return `
            <div class="progress-card">
                <div class="progress-ring">
                    <svg viewBox="0 0 100 100">
                        <circle class="bg" cx="50" cy="50" r="45"/>
                        <circle class="progress" cx="50" cy="50" r="45" 
                                style="stroke-dashoffset: ${offset}"/>
                    </svg>
                    <span class="percentage">${project.percentage}%</span>
                </div>
                <p>${getText(project, 'title')}</p>
            </div>
        `;
    }).join('');
    
    stats.innerHTML = `
        <h2 class="section-title">${getText(TEXTS.planned, 'title')}</h2>
        <p class="section-subtitle">${getText(TEXTS.planned, 'subtitle')}</p>
        <div class="progress-cards">
            ${progressHtml}
        </div>
    `;
}

// ==================== عرض قسم التواصل ====================
function renderContact() {
    const contact = document.getElementById('contact');
    if (!contact) return;
    
    contact.innerHTML = `
        <h2 class="section-title">${getText(TEXTS.contact, 'title')}</h2>
        <p class="section-subtitle">${getText(TEXTS.contact, 'subtitle')}</p>
        <form class="contact-form" id="contactForm" onsubmit="handleContactSubmit(event)">
            <div class="input-group">
                <input type="text" name="name" placeholder="${getText(TEXTS.contact, 'name')}" required>
                <span class="material-icons">person_outline</span>
            </div>
            <div class="input-group">
                <input type="email" name="email" placeholder="${getText(TEXTS.contact, 'email')}" required>
                <span class="material-icons">email</span>
            </div>
            <div class="input-group">
                <input type="tel" name="phone" placeholder="${getText(TEXTS.contact, 'phone')}" required>
                <span class="material-icons">phone</span>
            </div>
            <div class="input-group">
                <textarea name="message" placeholder="${getText(TEXTS.contact, 'message')}" rows="4" required></textarea>
                <span class="material-icons">message</span>
            </div>
            <button type="submit" class="btn btn-primary">
                ${getText(TEXTS.contact, 'send')}
            </button>
        </form>
    `;
}

// ==================== عرض Footer ====================
function renderFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;
    
    footer.innerHTML = `
        <div class="footer-logo">
            <img src="assets/images/logo/logo.png" alt="Logo" class="logo-image"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="logo-fallback" style="display: none;">
                <span class="material-icons">apartment</span>
            </div>
            <div class="logo-text">
                <h3>${currentLang === 'ar' ? 'شركة سمو النبلاء' : 'Sumo Al-Nublaa Company'}</h3>
                <span>${getText(COMPANY_DATA, 'slogan')}</span>
            </div>
        </div>
        <div class="footer-contacts">
            <div class="footer-contact">
                <span class="material-icons">location_on</span>
                <span>${getText(CONTACT_DATA, 'location')}</span>
            </div>
            <div class="footer-contact">
                <span class="material-icons">phone</span>
                <span>${CONTACT_DATA.phone}</span>
            </div>
            <div class="footer-contact">
                <span class="material-icons">email</span>
                <span>${CONTACT_DATA.email}</span>
            </div>
        </div>
        <div class="footer-divider"></div>
        <p class="copyright">${getText(TEXTS.footer, 'copyright')}</p>
    `;
}

// ==================== عرض Modal ====================
function renderModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeProjectModal()">
                <span class="material-icons">close</span>
            </button>
            <div class="modal-header">
                <div class="modal-icon">
                    <span class="material-icons" id="modalIcon">museum</span>
                </div>
                <h2 id="modalTitle">عنوان المشروع</h2>
                <span class="modal-badge" id="modalSubtitle">وصف المشروع</span>
            </div>
            <div class="modal-body">
                <div class="modal-section">
                    <div class="section-header">
                        <span class="material-icons">description</span>
                        <h3>${getText(TEXTS.modal, 'overview')}</h3>
                    </div>
                    <p id="modalDescription"></p>
                </div>
                <div class="modal-section">
                    <div class="section-header">
                        <span class="material-icons">star</span>
                        <h3>${getText(TEXTS.modal, 'features')}</h3>
                    </div>
                    <ul id="modalFeatures"></ul>
                </div>
                <div class="modal-status">
                    <div class="status-item">
                        <span class="material-icons" style="color: #4CAF50; background-color: rgba(76, 175, 80, 0.1)">check_circle</span>
                        <span class="status-label">${getText(TEXTS.modal, 'status')}</span>
                        <span class="status-value" style="color: #4CAF50">${getText(TEXTS.modal, 'completed')}</span>
                    </div>
                    <div class="status-item">
                        <span class="material-icons" style="color: #FFB300; background-color: rgba(255, 179, 0, 0.1)">verified</span>
                        <span class="status-label">${getText(TEXTS.modal, 'quality')}</span>
                        <span class="status-value" style="color: #FFB300">${getText(TEXTS.modal, 'premium')}</span>
                    </div>
                    <div class="status-item">
                        <span class="material-icons" style="color: #2196F3; background-color: rgba(33, 150, 243, 0.1)">sentiment_satisfied_alt</span>
                        <span class="status-label">${getText(TEXTS.modal, 'client')}</span>
                        <span class="status-value" style="color: #2196F3">${getText(TEXTS.modal, 'satisfied')}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ==================== فتح Modal المشروع ====================
function openProjectModal(projectId) {
    const project = PROJECTS.find(p => p.id === projectId);
    if (!project) return;
    
    document.getElementById('modalIcon').textContent = project.icon;
    document.getElementById('modalTitle').textContent = getText(project, 'title');
    document.getElementById('modalSubtitle').textContent = getText(project, 'subtitle');
    document.getElementById('modalDescription').textContent = getText(project, 'description');
    
    const features = project['features_' + currentLang] || project.features_ar || [];
    document.getElementById('modalFeatures').innerHTML = features.map(f => `<li>${f}</li>`).join('');
    
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ==================== إغلاق Modal ====================
function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== إعداد التنقل ====================
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            // إزالة active من الكل
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            // إضافة active للعنصر المضغوط
            this.classList.add('active');
        });
    });
    
    // إغلاق Modal عند الضغط خارجه
    document.getElementById('projectModal')?.addEventListener('click', function(e) {
        if (e.target === this) {
        closeProjectModal();
    }
});
}

// ==================== إعداد القائمة للموبايل ====================
function setupMobileMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    
    menuBtn?.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.querySelector('.material-icons').textContent = 
            navLinks.classList.contains('active') ? 'close' : 'menu';
    });
}

// ==================== معالجة نموذج التواصل ====================
function handleContactSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
    };
    
    console.log('📧 بيانات النموذج:', data);
    
    // ========================================
    // 🔗 هنا يمكن إرسال البيانات إلى Database أو API
    // ========================================
    // مثال:
    // fetch('https://your-api.com/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // });
    
    alert(currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Your message has been sent successfully!');
    event.target.reset();
}

// ==================== تبديل اللغة ====================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // إعادة عرض جميع الأقسام
    renderNavbar();
    renderHero();
    renderAbout();
    renderGoals();
    renderServices();
    renderProjects();
    renderPlannedProjects();
    renderContact();
    renderFooter();
    renderModal();
    
    setupNavigation();
    setupMobileMenu();
}

// ========================================
// 🔗 أمثلة للربط مع Database
// ========================================

/*
// مثال 1: جلب البيانات من API
async function fetchProjects() {
    try {
        const response = await fetch('https://your-api.com/projects');
        const data = await response.json();
        PROJECTS = data; // استبدال البيانات المحلية
        renderProjects(); // إعادة العرض
    } catch (error) {
        console.error('خطأ في جلب المشاريع:', error);
    }
}

// مثال 2: استخدام Firebase
import { getFirestore, collection, getDocs } from 'firebase/firestore';

async function fetchFromFirebase() {
    const db = getFirestore();
    const querySnapshot = await getDocs(collection(db, 'projects'));
    PROJECTS = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderProjects();
}

// مثال 3: استخدام Supabase
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('YOUR_URL', 'YOUR_KEY');

async function fetchFromSupabase() {
    const { data, error } = await supabase.from('projects').select('*');
    if (!error) {
        PROJECTS = data;
        renderProjects();
    }
}
*/
