/**
 * ========================================
 * SUMU AL NUBALA - Data Configuration
 * ========================================
 * 
 * This file contains all website data.
 * Easy to connect with any database (Firebase, Supabase, API, PHP).
 * 
 * Structure:
 * - COMPANY: Company info (name, contact, logo)
 * - STATS: Statistics numbers
 * - GOALS: Company goals
 * - SERVICES: Services offered
 * - PROJECTS: Completed projects
 * - PLANNED_PROJECTS: Projects in progress
 * 
 * ======================================== */


// ==========================================
// COMPANY DATA
// ==========================================
const COMPANY = {
    name_ar: 'سمو النبلاء',
    name_en: 'Sumu Al Nubala',
    
    slogan_ar: 'للمقاولات العامة المحدودة',
    slogan_en: 'For General Contracting Ltd.',
    
    tagline_ar: 'نبني أحلامكم بأيدٍ عراقية',
    tagline_en: 'Building your dreams with Iraqi hands',
    
    badge_ar: 'شركة مقاولات عراقية رائدة',
    badge_en: 'Leading Iraqi Construction Company',
    
    logo: 'assets/images/logo/logo.png',
    
    contact: {
        phone: '+964 XXX XXX XXXX',
        email: 'info@sumunubala.com',
        location_ar: 'العراق - النجف الأشرف',
        location_en: 'Iraq - Najaf'
    }
};


// ==========================================
// STATISTICS
// ==========================================
const STATS = [
    { 
        id: 1,
        number_ar: '١٥+', number_en: '15+',
        label_ar: 'سنوات خبرة', label_en: 'Years Experience'
    },
    { 
        id: 2,
        number_ar: '٥٠+', number_en: '50+',
        label_ar: 'مشروع منجز', label_en: 'Projects Done'
    },
    { 
        id: 3,
        number_ar: '١٠٠+', number_en: '100+',
        label_ar: 'عميل راضي', label_en: 'Happy Clients'
    },
    { 
        id: 4,
        number_ar: '٢٠٠+', number_en: '200+',
        label_ar: 'موظف متخصص', label_en: 'Employees'
    }
];


// ==========================================
// COMPANY GOALS
// ==========================================
// Icons: https://fonts.google.com/icons
const GOALS = [
    {
        id: 1,
        icon: 'handshake',
        color: '#4FC3F7',
        title_ar: 'بناء علاقات قوية',
        title_en: 'Building Strong Relationships',
        description_ar: 'بناء علاقات قوية مع العملاء والموردين',
        description_en: 'Building strong relationships with clients and suppliers'
    },
    {
        id: 2,
        icon: 'lightbulb',
        color: '#FFB300',
        title_ar: 'الابتكار والتطوير',
        title_en: 'Innovation & Development',
        description_ar: 'الابتكار والتطوير المستمر في جميع المجالات',
        description_en: 'Continuous innovation and development in all areas'
    },
    {
        id: 3,
        icon: 'verified',
        color: '#81C784',
        title_ar: 'خدمات عالية الجودة',
        title_en: 'High Quality Services',
        description_ar: 'تقديم خدمات عالية الجودة تفوق التوقعات',
        description_en: 'Providing high quality services that exceed expectations'
    },
    {
        id: 4,
        icon: 'people',
        color: '#BA68C8',
        title_ar: 'التنمية المجتمعية',
        title_en: 'Community Development',
        description_ar: 'المساهمة في التنمية المجتمعية',
        description_en: 'Contributing to community development'
    },
    {
        id: 5,
        icon: 'schedule',
        color: '#E57373',
        title_ar: 'الالتزام بالمواعيد',
        title_en: 'Meeting Deadlines',
        description_ar: 'الالتزام بالمواعيد الزمنية لإنجاز المشاريع',
        description_en: 'Commitment to project completion deadlines'
    },
    {
        id: 6,
        icon: 'trending_up',
        color: '#4DD0E1',
        title_ar: 'النمو والتوسع',
        title_en: 'Growth & Expansion',
        description_ar: 'السعي للتوسع في السوق وزيادة الحصة السوقية',
        description_en: 'Seeking market expansion and increasing market share'
    }
];


// ==========================================
// SERVICES
// ==========================================
const SERVICES = [
    {
        id: 1,
        icon: 'home_work',
        title_ar: 'المباني السكنية',
        title_en: 'Residential Buildings',
        description_ar: 'بناء وتطوير المجمعات السكنية الحديثة',
        description_en: 'Building and developing modern residential complexes'
    },
    {
        id: 2,
        icon: 'store',
        title_ar: 'المباني التجارية',
        title_en: 'Commercial Buildings',
        description_ar: 'إنشاء المراكز التجارية والمعارض',
        description_en: 'Construction of commercial centers and exhibitions'
    },
    {
        id: 3,
        icon: 'factory',
        title_ar: 'المباني الصناعية',
        title_en: 'Industrial Buildings',
        description_ar: 'بناء المصانع والمنشآت الصناعية',
        description_en: 'Building factories and industrial facilities'
    },
    {
        id: 4,
        icon: 'route',
        title_ar: 'الطرق والجسور',
        title_en: 'Roads & Bridges',
        description_ar: 'تنفيذ مشاريع البنية التحتية',
        description_en: 'Implementation of infrastructure projects'
    },
    {
        id: 5,
        icon: 'water_drop',
        title_ar: 'مشاريع المياه',
        title_en: 'Water Projects',
        description_ar: 'محطات التنقية والضخ والتوزيع',
        description_en: 'Purification, pumping and distribution stations'
    },
    {
        id: 6,
        icon: 'build',
        title_ar: 'الصيانة',
        title_en: 'Maintenance',
        description_ar: 'خدمات صيانة دورية وطارئة',
        description_en: 'Periodic and emergency maintenance services'
    }
];


// ==========================================
// PROJECTS
// ==========================================
const PROJECTS = [
    {
        id: 'water1',
        icon: 'water_drop',
        title_ar: 'مجمع ماء الحيدرية',
        title_en: 'Al-Haidariya Water Complex',
        badge_ar: 'مشروع مائي - سعة ١٠٠٠م',
        badge_en: 'Water Project - 1000m Capacity',
        description_ar: 'مشروع متكامل لتوفير المياه النظيفة يشمل محطة ضخ حديثة ومنظومة تنقية متطورة وشبكة توزيع واسعة.',
        description_en: 'Complete project for clean water supply including modern pumping station, advanced purification system and wide distribution network.',
        features_ar: [
            'محطة ضخ بسعة ١٠٠٠ متر مكعب',
            'منظومة تنقية متطورة',
            'خزانات تخزين كبيرة',
            'شبكة أنابيب حديثة',
            'لوحات تحكم إلكترونية'
        ],
        features_en: [
            '1000 cubic meter pumping station',
            'Advanced purification system',
            'Large storage tanks',
            'Modern pipe network',
            'Electronic control panels'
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
        title_ar: 'مجمع ماء العبير',
        title_en: 'Al-Abeer Water Complex',
        badge_ar: 'مشروع مائي متكامل',
        badge_en: 'Integrated Water Project',
        description_ar: 'مشروع مائي شامل يوفر المياه النقية للمنطقة.',
        description_en: 'Comprehensive water project providing clean water to the area.',
        features_ar: ['أحواض معالجة حديثة', 'مضخات صناعية قوية', 'نظام تحكم آلي'],
        features_en: ['Modern treatment pools', 'Powerful industrial pumps', 'Automatic control system'],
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
        title_ar: 'معرض النجف الدولي',
        title_en: 'Najaf International Exhibition',
        badge_ar: 'تصميم وتنفيذ',
        badge_en: 'Design & Build',
        description_ar: 'معرض دولي متكامل تم تصميمه وتنفيذه بأحدث المواصفات العالمية.',
        description_en: 'Integrated international exhibition designed with latest global specifications.',
        features_ar: ['قاعات عرض واسعة', 'تصميم معماري حديث', 'تكييف مركزي'],
        features_en: ['Large exhibition halls', 'Modern architectural design', 'Central air conditioning'],
        images: [
            'assets/images/projects/water_complex/photo_1_2025-12-02_11-40-16.jpg',
            'assets/images/projects/water_complex/photo_2_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'yasser',
        icon: 'apartment',
        title_ar: 'مجمع الياسر السكني',
        title_en: 'Al-Yasser Residential Complex',
        badge_ar: 'مجمع سكني نموذجي',
        badge_en: 'Model Residential Complex',
        description_ar: 'مجمع سكني متكامل يضم وحدات سكنية حديثة مع كافة الخدمات.',
        description_en: 'Integrated residential complex with modern housing units and all services.',
        features_ar: ['وحدات سكنية متنوعة', 'مساحات خضراء', 'مواقف سيارات'],
        features_en: ['Various housing units', 'Green spaces', 'Parking lots'],
        images: [
            'assets/images/projects/water_complex/photo_3_2025-12-02_11-40-16.jpg',
            'assets/images/projects/water_complex/photo_4_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'peace',
        icon: 'home',
        title_ar: 'مجمع قرية السلام',
        title_en: 'Peace Village Complex',
        badge_ar: 'مجمع سكني نموذجي',
        badge_en: 'Model Residential Complex',
        description_ar: 'مشروع سكني راقي يوفر بيئة معيشية هادئة وآمنة.',
        description_en: 'Upscale residential project providing quiet and safe living environment.',
        features_ar: ['تصميم عصري', 'بيئة هادئة', 'خدمات متكاملة'],
        features_en: ['Modern design', 'Quiet environment', 'Integrated services'],
        images: [
            'assets/images/projects/water_complex/photo_5_2025-12-02_11-40-16.jpg'
        ],
        status: 'completed'
    },
    {
        id: 'alfdar',
        icon: 'location_city',
        title_ar: 'مجمع الألف دار',
        title_en: 'Al-Alf Dar Complex',
        badge_ar: 'مجمع سكني متكامل',
        badge_en: 'Integrated Residential Complex',
        description_ar: 'مشروع ضخم يضم ألف وحدة سكنية مع مرافق خدمية شاملة.',
        description_en: 'Large project with 1000 housing units and comprehensive service facilities.',
        features_ar: ['ألف وحدة سكنية', 'مرافق خدمية شاملة', 'مساحات خضراء'],
        features_en: ['1000 housing units', 'Comprehensive facilities', 'Green spaces'],
        images: [],
        status: 'completed'
    },
    {
        id: 'roads',
        icon: 'add_road',
        title_ar: 'طرق حي المكرمة',
        title_en: 'Al-Mukarama District Roads',
        badge_ar: 'بنية تحتية - النجف',
        badge_en: 'Infrastructure - Najaf',
        description_ar: 'مشروع تطوير البنية التحتية يشمل تعبيد الطرق وتركيب الإنارة.',
        description_en: 'Infrastructure development project including road paving and lighting installation.',
        features_ar: ['طرق معبدة حديثة', 'إنارة LED', 'شبكة صرف صحي'],
        features_en: ['Modern paved roads', 'LED lighting', 'Sewage network'],
        images: [],
        status: 'completed'
    },
    {
        id: 'schools',
        icon: 'school',
        title_ar: 'مدارس بغداد',
        title_en: 'Baghdad Schools',
        badge_ar: 'إنشاء مدارس',
        badge_en: 'School Construction',
        description_ar: 'بناء مدارس حديثة بمواصفات عالمية.',
        description_en: 'Building modern schools with international specifications.',
        features_ar: ['فصول دراسية مجهزة', 'مختبرات علمية', 'ملاعب رياضية'],
        features_en: ['Equipped classrooms', 'Science labs', 'Sports fields'],
        images: [],
        status: 'completed'
    }
];


// ==========================================
// PLANNED PROJECTS
// ==========================================
const PLANNED_PROJECTS = [
    {
        id: 1,
        title_ar: 'استثمار مجمع سكني في النجف',
        title_en: 'Residential complex investment in Najaf',
        percentage: 23
    },
    {
        id: 2,
        title_ar: 'استثمار مجمع الحسام السكني',
        title_en: 'Al-Hussam residential complex investment',
        percentage: 15
    },
    {
        id: 3,
        title_ar: 'استثمارات أخرى قيد التنفيذ',
        title_en: 'Other investments under implementation',
        percentage: 35
    }
];


// ==========================================
// HERO SLIDER IMAGES
// ==========================================
const HERO_IMAGES = [
    'assets/images/projects/water_complex/IMG_5194.JPG',
    'assets/images/projects/water_complex/IMG_5201.JPG',
    'assets/images/projects/water_complex/photo_1_2025-12-02_11-40-16.jpg',
    'assets/images/projects/water_complex/photo_3_2025-12-02_11-40-16.jpg',
    'assets/images/projects/water_complex/photo_5_2025-12-02_11-40-16.jpg'
];


// ==========================================
// EXPORT DATA
// ==========================================
window.SumoData = {
    COMPANY,
    STATS,
    GOALS,
    SERVICES,
    PROJECTS,
    PLANNED_PROJECTS,
    HERO_IMAGES
};

// For direct access
window.COMPANY = COMPANY;
window.STATS = STATS;
window.GOALS = GOALS;
window.SERVICES = SERVICES;
window.PROJECTS = PROJECTS;
window.PLANNED_PROJECTS = PLANNED_PROJECTS;
window.HERO_IMAGES = HERO_IMAGES;
