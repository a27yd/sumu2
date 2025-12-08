/* ========================================
   📦 ملف البيانات - هنا كل بيانات الموقع
   ========================================
   
   🔥 يا صديقي هذا الملف هو اللي راح تغيره!
   
   📌 شلون تستخدمه:
   ----------------
   1. كل البيانات موجودة هنا بشكل واضح
   2. غيّر البيانات وراح يتغير الموقع تلقائياً
   3. لو تريد تربط بـ Database، بدّل البيانات بـ fetch
   
   💡 ملاحظة مهمة:
   ---------------
   - كل عنصر له id فريد (لا تكرره)
   - الصور لازم تكون موجودة بمجلد assets/images
   - لو صورة مو موجودة راح تختفي تلقائياً
   
   ======================================== */


// ==========================================
// 🏢 بيانات الشركة الأساسية
// ==========================================
// هاي البيانات تظهر بالـ Header و Footer
const COMPANY = {
    name: 'سمو النبلاء',
    slogan: 'للمقاولات العامة المحدودة',
    tagline: 'نبني أحلامكم بأيدٍ عراقية',
    badge: 'شركة مقاولات عراقية رائدة',
    logo: 'assets/images/logo/logo.png',
    
    // بيانات التواصل - غيّرها حسب بيانات الشركة الحقيقية
    contact: {
        phone: '+964 XXX XXX XXXX',      // رقم الهاتف
        email: 'info@sumoalnublaa.com',   // الإيميل
        location: 'العراق - النجف الأشرف' // العنوان
    }
};


// ==========================================
// 📊 الإحصائيات
// ==========================================
// هاي الأرقام تظهر بقسم "عن الشركة"
const STATS = [
    { number: '١٥+', label: 'سنوات خبرة' },
    { number: '٥٠+', label: 'مشروع منجز' },
    { number: '١٠٠+', label: 'عميل راضي' },
    { number: '٢٠٠+', label: 'موظف متخصص' }
];


// ==========================================
// 🎯 أهداف الشركة
// ==========================================
// كل هدف له: icon (اسم الأيقونة) + title + description + color
// الأيقونات من: https://fonts.google.com/icons
const GOALS = [
    {
        id: 1,
        icon: 'handshake',           // أيقونة المصافحة
        title: 'بناء علاقات قوية',
        description: 'بناء علاقات قوية مع العملاء والموردين',
        color: '#4FC3F7'             // لون سماوي
    },
    {
        id: 2,
        icon: 'lightbulb',           // أيقونة المصباح
        title: 'الابتكار والتطوير',
        description: 'الابتكار والتطوير المستمر في جميع المجالات',
        color: '#FFB300'             // لون ذهبي
    },
    {
        id: 3,
        icon: 'verified',            // أيقونة التحقق
        title: 'خدمات عالية الجودة',
        description: 'تقديم خدمات عالية الجودة تفوق التوقعات',
        color: '#81C784'             // لون أخضر
    },
    {
        id: 4,
        icon: 'people',              // أيقونة الناس
        title: 'التنمية المجتمعية',
        description: 'المساهمة في التنمية المجتمعية',
        color: '#BA68C8'             // لون بنفسجي
    },
    {
        id: 5,
        icon: 'schedule',            // أيقونة الساعة
        title: 'الالتزام بالمواعيد',
        description: 'الالتزام بالمواعيد الزمنية لإنجاز المشاريع',
        color: '#E57373'             // لون أحمر
    },
    {
        id: 6,
        icon: 'trending_up',         // أيقونة السهم للأعلى
        title: 'النمو والتوسع',
        description: 'السعي للتوسع في السوق وزيادة الحصة السوقية',
        color: '#4DD0E1'             // لون تركواز
    }
];


// ==========================================
// 🛠️ الخدمات
// ==========================================
const SERVICES = [
    {
        id: 1,
        icon: 'home_work',
        title: 'المباني السكنية',
        description: 'بناء وتطوير المجمعات السكنية الحديثة'
    },
    {
        id: 2,
        icon: 'store',
        title: 'المباني التجارية',
        description: 'إنشاء المراكز التجارية والمعارض'
    },
    {
        id: 3,
        icon: 'factory',
        title: 'المباني الصناعية',
        description: 'بناء المصانع والمنشآت الصناعية'
    },
    {
        id: 4,
        icon: 'route',
        title: 'الطرق والجسور',
        description: 'تنفيذ مشاريع البنية التحتية'
    },
    {
        id: 5,
        icon: 'water_drop',
        title: 'مشاريع المياه',
        description: 'محطات التنقية والضخ والتوزيع'
    },
    {
        id: 6,
        icon: 'build',
        title: 'الصيانة',
        description: 'خدمات صيانة دورية وطارئة'
    }
];


// ==========================================
// 🏗️ المشاريع
// ==========================================
// 💡 هذا أهم قسم - كل مشروع له:
//    - id: رقم فريد (لا تكرره)
//    - icon: أيقونة من Material Icons
//    - title: اسم المشروع
//    - badge: نوع المشروع
//    - description: وصف تفصيلي
//    - features: قائمة المميزات
//    - images: قائمة الصور (المسار الكامل)
//    - status: الحالة (completed, in_progress, planned)

const PROJECTS = [
    {
        id: 'water1',
        icon: 'water_drop',
        title: 'مجمع ماء الحيدرية',
        badge: 'مشروع مائي - سعة ١٠٠٠م',
        description: 'مشروع متكامل لتوفير المياه النظيفة يشمل محطة ضخ حديثة ومنظومة تنقية متطورة وشبكة توزيع واسعة. تم تنفيذ المشروع بأعلى المعايير الهندسية العالمية لضمان جودة المياه وكفاءة التوزيع.',
        features: [
            'محطة ضخ بسعة ١٠٠٠ متر مكعب',
            'منظومة تنقية متطورة',
            'خزانات تخزين كبيرة',
            'شبكة أنابيب حديثة',
            'لوحات تحكم إلكترونية',
            'صيانة دورية مستمرة'
        ],
        images: [
            'assets/images/projects/water_complex/IMG_5194.JPG',
            'assets/images/projects/water_complex/IMG_5195.JPG',
            'assets/images/projects/water_complex/IMG_5198.JPG',
            'assets/images/projects/water_complex/IMG_5199.JPG',
            'assets/images/projects/water_complex/IMG_5200.JPG'
        ],
        status: 'completed'
    },
    {
        id: 'water2',
        icon: 'waves',
        title: 'مجمع ماء العبير',
        badge: 'مشروع مائي متكامل',
        description: 'مشروع مائي شامل يوفر المياه النقية للمنطقة. يتضمن أحدث تقنيات معالجة وتنقية المياه مع منظومة توزيع فعالة.',
        features: [
            'أحواض معالجة حديثة',
            'مضخات صناعية قوية',
            'نظام تحكم آلي',
            'محطة سحب على النهر',
            'فلاتر رملية متعددة'
        ],
        images: [
            'assets/images/projects/water_complex/IMG_5201.JPG',
            'assets/images/projects/water_complex/IMG_5202.JPG',
            'assets/images/projects/water_complex/IMG_5203.JPG',
            'assets/images/projects/water_complex/IMG_5205.JPG',
            'assets/images/projects/water_complex/IMG_5206.JPG'
        ],
        status: 'completed'
    },
    {
        id: 'exhibition',
        icon: 'museum',
        title: 'معرض النجف الدولي',
        badge: 'تصميم وتنفيذ',
        description: 'معرض دولي متكامل تم تصميمه وتنفيذه بأحدث المواصفات العالمية. يضم قاعات عرض واسعة ومرافق خدمية متكاملة.',
        features: [
            'قاعات عرض واسعة',
            'تصميم معماري حديث',
            'أنظمة إضاءة متطورة',
            'تكييف مركزي',
            'مواقف سيارات'
        ],
        images: [
            'assets/images/projects/water_complex/photo_1_2025-12-02_11-40-16.jpg',
            'assets/images/projects/water_complex/photo_2_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'yasser',
        icon: 'apartment',
        title: 'مجمع الياسر السكني',
        badge: 'مجمع سكني نموذجي',
        description: 'مجمع سكني متكامل يضم وحدات سكنية حديثة مع كافة الخدمات والمرافق.',
        features: [
            'وحدات سكنية متنوعة',
            'مساحات خضراء واسعة',
            'مواقف سيارات',
            'خدمات أمنية',
            'ملاعب للأطفال'
        ],
        images: [
            'assets/images/projects/water_complex/photo_3_2025-12-02_11-40-16.jpg',
            'assets/images/projects/water_complex/photo_4_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'peace',
        icon: 'home',
        title: 'مجمع قرية السلام',
        badge: 'مجمع سكني نموذجي',
        description: 'مشروع سكني راقي يوفر بيئة معيشية هادئة وآمنة.',
        features: [
            'تصميم عصري',
            'بيئة هادئة',
            'خدمات متكاملة',
            'موقع متميز'
        ],
        images: [
            'assets/images/projects/water_complex/photo_5_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'alfdar',
        icon: 'location_city',
        title: 'مجمع الألف دار',
        badge: 'مجمع سكني متكامل',
        description: 'مشروع ضخم يضم ألف وحدة سكنية مع مرافق خدمية شاملة.',
        features: [
            'ألف وحدة سكنية',
            'مرافق خدمية شاملة',
            'مساحات خضراء',
            'مدارس ومساجد',
            'مراكز تجارية'
        ],
        images: [],  // لسه ما عدنا صور - ضيف الصور هنا
        status: 'completed'
    },
    {
        id: 'roads',
        icon: 'add_road',
        title: 'طرق حي المكرمة',
        badge: 'بنية تحتية - النجف',
        description: 'مشروع تطوير البنية التحتية يشمل تعبيد الطرق وتركيب الإنارة.',
        features: [
            'طرق معبدة حديثة',
            'إنارة LED',
            'شبكة صرف صحي',
            'أرصفة للمشاة'
        ],
        images: [],
        status: 'completed'
    },
    {
        id: 'schools',
        icon: 'school',
        title: 'مدارس بغداد',
        badge: 'إنشاء مدارس',
        description: 'بناء مدارس حديثة بمواصفات عالمية.',
        features: [
            'فصول دراسية مجهزة',
            'مختبرات علمية',
            'ملاعب رياضية',
            'قاعات متعددة الأغراض'
        ],
        images: [],
        status: 'completed'
    }
];


// ==========================================
// 📈 المشاريع المخططة (قيد التنفيذ)
// ==========================================
const PLANNED_PROJECTS = [
    {
        id: 1,
        title: 'استثمار مجمع سكني في النجف',
        percentage: 23  // نسبة الإنجاز
    },
    {
        id: 2,
        title: 'استثمار مجمع الحسام السكني',
        percentage: 15
    },
    {
        id: 3,
        title: 'استثمارات أخرى قيد التنفيذ',
        percentage: 35
    }
];


// ==========================================
// 🔧 للربط مع Database
// ==========================================
/*
   🔥 يا صديقي لو تريد تربط بـ Database، اتبع هاي الخطوات:
   
   ========================================
   الطريقة 1: استخدام API (الأسهل)
   ========================================
   
   بدل ما تكتب البيانات يدوياً، اجلبها من API:
   
   // مثال: جلب المشاريع من API
   async function loadProjects() {
       try {
           const response = await fetch('https://your-api.com/projects');
           const data = await response.json();
           return data;
       } catch (error) {
           console.log('خطأ بجلب البيانات:', error);
           return PROJECTS; // استخدم البيانات المحلية كـ backup
       }
   }
   
   ========================================
   الطريقة 2: استخدام Firebase
   ========================================
   
   1. روح على https://firebase.google.com
   2. اعمل مشروع جديد
   3. فعّل Firestore Database
   4. انسخ الـ config
   
   // أضف هذا الكود:
   import { initializeApp } from 'firebase/app';
   import { getFirestore, collection, getDocs } from 'firebase/firestore';
   
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project-id"
   };
   
   const app = initializeApp(firebaseConfig);
   const db = getFirestore(app);
   
   // جلب المشاريع
   async function getProjects() {
       const snapshot = await getDocs(collection(db, 'projects'));
       return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
   }
   
   ========================================
   الطريقة 3: استخدام Supabase
   ========================================
   
   1. روح على https://supabase.com
   2. اعمل مشروع جديد
   3. اعمل table اسمه projects
   
   import { createClient } from '@supabase/supabase-js';
   
   const supabase = createClient('YOUR_URL', 'YOUR_KEY');
   
   async function getProjects() {
       const { data, error } = await supabase
           .from('projects')
           .select('*');
       return data;
   }
   
   ========================================
   الطريقة 4: PHP + MySQL (للسيرفر العادي)
   ========================================
   
   اعمل ملف PHP بالسيرفر:
   
   <?php
   // get-projects.php
   header('Content-Type: application/json');
   header('Access-Control-Allow-Origin: *');
   
   $conn = new mysqli("localhost", "username", "password", "database");
   $result = $conn->query("SELECT * FROM projects");
   
   $projects = [];
   while ($row = $result->fetch_assoc()) {
       $projects[] = $row;
   }
   
   echo json_encode($projects);
   ?>
   
   // وبالـ JavaScript:
   async function getProjects() {
       const response = await fetch('https://your-site.com/get-projects.php');
       return await response.json();
   }

*/


// ==========================================
// 📤 تصدير البيانات (لا تمسح هذا السطر!)
// ==========================================
// هاي الأسطر تخلي البيانات متاحة للاستخدام بالصفحة
window.SumoData = {
    COMPANY,
    STATS,
    GOALS,
    SERVICES,
    PROJECTS,
    PLANNED_PROJECTS
};

console.log('✅ تم تحميل بيانات الموقع بنجاح!');
console.log('📊 عدد المشاريع:', PROJECTS.length);
console.log('🛠️ عدد الخدمات:', SERVICES.length);
