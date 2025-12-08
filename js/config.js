/* ========================================
   إعدادات الموقع - Configuration
   ========================================
   
   📌 هذا الملف يحتوي على إعدادات الربط مع Database
   📌 عدّل هذه الإعدادات حسب احتياجاتك
   
   ======================================== */

const CONFIG = {
    
    // ==================== إعدادات API ====================
    // غيّر هذه القيم للربط مع الـ Backend الخاص بك
    api: {
        // رابط الـ API الأساسي
        baseUrl: '', // مثال: 'https://api.sumoalnublaa.com'
        
        // نقاط النهاية (Endpoints)
        endpoints: {
            company: '/company',      // بيانات الشركة
            contact: '/contact',      // بيانات التواصل
            stats: '/stats',          // الإحصائيات
            goals: '/goals',          // الأهداف
            services: '/services',    // الخدمات
            projects: '/projects',    // المشاريع
            planned: '/planned',      // المشاريع المخططة
            submitContact: '/contact/submit'  // إرسال نموذج التواصل
        },
        
        // Headers للـ API
        headers: {
            'Content-Type': 'application/json',
            // 'Authorization': 'Bearer YOUR_TOKEN' // إذا كان API محمي
        }
    },
    
    // ==================== إعدادات Firebase ====================
    // إذا كنت تستخدم Firebase
    firebase: {
        enabled: false, // غيّر إلى true لتفعيل Firebase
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
    
    // ==================== إعدادات Supabase ====================
    // إذا كنت تستخدم Supabase
    supabase: {
        enabled: false, // غيّر إلى true لتفعيل Supabase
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
    
    // ==================== إعدادات عامة ====================
    settings: {
        // اللغة الافتراضية
        defaultLang: 'ar', // 'ar' أو 'en'
        
        // تفعيل التخزين المؤقت
        enableCache: true,
        cacheDuration: 3600000, // ساعة واحدة بالميلي ثانية
        
        // تفعيل وضع التطوير (يظهر logs في Console)
        devMode: true
    }
};

// ========================================
// 🔗 دوال مساعدة للربط مع Database
// ========================================

/**
 * جلب البيانات من API
 * @param {string} endpoint - نقطة النهاية
 * @returns {Promise<any>} البيانات
 */
async function fetchFromAPI(endpoint) {
    if (!CONFIG.api.baseUrl) {
        console.warn('⚠️ API غير مُعد. استخدام البيانات المحلية.');
        return null;
    }
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + endpoint, {
            headers: CONFIG.api.headers
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        if (CONFIG.settings.devMode) console.log(`✅ تم جلب البيانات من: ${endpoint}`, data);
        return data;
        
    } catch (error) {
        console.error(`❌ خطأ في جلب البيانات من ${endpoint}:`, error);
        return null;
    }
}

/**
 * إرسال بيانات إلى API
 * @param {string} endpoint - نقطة النهاية
 * @param {object} data - البيانات للإرسال
 * @returns {Promise<any>} الاستجابة
 */
async function postToAPI(endpoint, data) {
    if (!CONFIG.api.baseUrl) {
        console.warn('⚠️ API غير مُعد. البيانات:', data);
        return { success: false, message: 'API not configured' };
    }
    
    try {
        const response = await fetch(CONFIG.api.baseUrl + endpoint, {
            method: 'POST',
            headers: CONFIG.api.headers,
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        if (CONFIG.settings.devMode) console.log(`✅ تم إرسال البيانات إلى: ${endpoint}`, result);
        return result;
        
    } catch (error) {
        console.error(`❌ خطأ في إرسال البيانات إلى ${endpoint}:`, error);
        return { success: false, error: error.message };
    }
}

// ========================================
// 📘 دليل الاستخدام السريع
// ========================================

/*
🔹 الخيار 1: استخدام API مخصص
================================
1. ضع رابط API في CONFIG.api.baseUrl
2. تأكد من أن الـ endpoints صحيحة
3. في ملف app.js، استبدل:
   - PROJECTS → await fetchFromAPI(CONFIG.api.endpoints.projects)
   - SERVICES → await fetchFromAPI(CONFIG.api.endpoints.services)
   - إلخ...

مثال:
------
// في app.js
async function loadProjects() {
    const apiData = await fetchFromAPI(CONFIG.api.endpoints.projects);
    if (apiData) {
        PROJECTS = apiData;
    }
    renderProjects();
}


🔹 الخيار 2: استخدام Firebase
================================
1. أنشئ مشروع في Firebase Console
2. انسخ config من Firebase إلى CONFIG.firebase.config
3. غيّر CONFIG.firebase.enabled = true
4. أضف Firebase SDK في index.html:
   <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>

5. استخدم هذا الكود:
------
// تهيئة Firebase
firebase.initializeApp(CONFIG.firebase.config);
const db = firebase.firestore();

// جلب المشاريع
async function loadProjectsFromFirebase() {
    const snapshot = await db.collection(CONFIG.firebase.collections.projects).get();
    PROJECTS = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderProjects();
}


🔹 الخيار 3: استخدام Supabase
================================
1. أنشئ مشروع في Supabase
2. انسخ URL و anon key إلى CONFIG.supabase
3. غيّر CONFIG.supabase.enabled = true
4. أضف Supabase SDK في index.html:
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

5. استخدم هذا الكود:
------
// تهيئة Supabase
const supabase = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);

// جلب المشاريع
async function loadProjectsFromSupabase() {
    const { data, error } = await supabase
        .from(CONFIG.supabase.tables.projects)
        .select('*');
    
    if (!error) {
        PROJECTS = data;
        renderProjects();
    }
}


🔹 الخيار 4: استخدام PHP + MySQL
================================
1. أنشئ ملفات PHP في السيرفر
2. ضع رابط API في CONFIG.api.baseUrl

مثال ملف PHP (get-projects.php):
------
<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$conn = new mysqli("localhost", "username", "password", "sumo_db");
$conn->set_charset("utf8mb4");

$result = $conn->query("SELECT * FROM projects ORDER BY id");
$projects = [];

while ($row = $result->fetch_assoc()) {
    $projects[] = $row;
}

echo json_encode($projects, JSON_UNESCAPED_UNICODE);
$conn->close();
?>

*/

// تصدير للاستخدام
window.CONFIG = CONFIG;
window.fetchFromAPI = fetchFromAPI;
window.postToAPI = postToAPI;

