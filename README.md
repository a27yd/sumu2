# 🏗️ موقع سمو النبلاء للمقاولات العامة

---

## 🔥 يا صديقي شلون تشتغل على الموقع؟

### 📁 الملفات المهمة:

| الملف | شنو يسوي |
|-------|----------|
| `index.html` | الصفحة الرئيسية - لا تغير شي فيها إلا لو تعرف شتسوي |
| `js/data.js` | **⭐ هذا الملف المهم - كل البيانات هنا!** |
| `css/style.css` | التصميم والألوان |
| `assets/images/` | مجلد الصور |

---

## 🚀 شلون أشغّل الموقع؟

### الطريقة 1: Live Server (الأسهل)
1. افتح المجلد بـ **VS Code** أو **Cursor**
2. نزّل إضافة **Live Server**
3. اضغط يمين على `index.html`
4. اختار **Open with Live Server**

### الطريقة 2: Python
```bash
cd C:\Users\ali\sumo-website
python -m http.server 3000
# افتح: http://localhost:3000
```

---

## 📝 شلون أضيف/أعدّل مشروع؟

### 1️⃣ افتح ملف `js/data.js`

### 2️⃣ دور على قسم `PROJECTS`

### 3️⃣ ضيف مشروع جديد بهاي الطريقة:

```javascript
{
    id: 'my_project',              // 🔑 رقم فريد - لا تكرره!
    icon: 'apartment',             // 🎨 أيقونة من Material Icons
    title: 'اسم المشروع',          // 📌 العنوان
    badge: 'نوع المشروع',          // 🏷️ الوصف القصير
    description: 'وصف تفصيلي...',  // 📝 الوصف الكامل
    features: [                    // ⭐ المميزات
        'ميزة 1',
        'ميزة 2',
        'ميزة 3'
    ],
    images: [                      // 🖼️ الصور
        'assets/images/projects/folder/image1.jpg',
        'assets/images/projects/folder/image2.jpg'
    ],
    status: 'completed'            // 📊 الحالة
}
```

### 4️⃣ احفظ الملف واعمل refresh للصفحة

---

## 🖼️ شلون أضيف صور للمشروع؟

### 1️⃣ حط الصور بمجلد:
```
assets/images/projects/اسم_المشروع/
```

### 2️⃣ ضيف مسار الصور بملف `data.js`:
```javascript
images: [
    'assets/images/projects/water_project/1.jpg',
    'assets/images/projects/water_project/2.jpg',
    'assets/images/projects/water_project/3.jpg'
]
```

### 💡 ملاحظة:
- لو الصورة مو موجودة، راح تختفي تلقائياً (ما راح يطلع خطأ)
- حاول تستخدم صور بحجم معقول (أقل من 2MB)

---

## 🎨 الأيقونات المتاحة

الأيقونات من **Material Icons**. هاي أهم الأيقونات:

| الأيقونة | الاسم | الاستخدام |
|----------|-------|-----------|
| 🏠 | `home` | سكني |
| 🏢 | `apartment` | مجمع سكني |
| 🏛️ | `museum` | معرض |
| 💧 | `water_drop` | مياه |
| 🌊 | `waves` | مائي |
| 🏭 | `factory` | صناعي |
| 🛣️ | `add_road` | طرق |
| 🏫 | `school` | مدارس |
| 🏗️ | `construction` | بناء |
| 🔧 | `build` | صيانة |

### 🔍 للمزيد من الأيقونات:
https://fonts.google.com/icons

---

## 🔗 شلون أربط بـ Database؟

### الخيار 1: Firebase (مجاني وسهل)

#### الخطوة 1: اعمل حساب
1. روح على https://firebase.google.com
2. اعمل مشروع جديد
3. فعّل **Firestore Database**

#### الخطوة 2: انسخ الـ Config
من إعدادات المشروع، انسخ الـ config

#### الخطوة 3: أضف الكود
بملف `index.html` قبل `</body>`:

```html
<!-- Firebase -->
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>

<script>
    // حط الـ config حقك هنا
    const firebaseConfig = {
        apiKey: "xxx",
        authDomain: "xxx.firebaseapp.com",
        projectId: "xxx"
    };
    
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    
    // جلب المشاريع من Firebase
    async function loadProjectsFromDB() {
        const snapshot = await db.collection('projects').get();
        const projects = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        console.log('المشاريع من Firebase:', projects);
        // استخدم projects بدل PROJECTS
    }
    
    loadProjectsFromDB();
</script>
```

---

### الخيار 2: Supabase (بديل مجاني لـ Firebase)

#### الخطوة 1:
1. روح على https://supabase.com
2. اعمل مشروع جديد
3. اعمل table اسمه `projects`

#### الخطوة 2:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<script>
    const supabase = window.supabase.createClient(
        'https://xxx.supabase.co',  // URL حقك
        'xxx'                        // anon key حقك
    );
    
    async function loadProjectsFromDB() {
        const { data, error } = await supabase
            .from('projects')
            .select('*');
        
        if (!error) {
            console.log('المشاريع:', data);
        }
    }
    
    loadProjectsFromDB();
</script>
```

---

### الخيار 3: PHP + MySQL (للسيرفر العادي)

#### ملف `api/get-projects.php`:
```php
<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// الاتصال بقاعدة البيانات
$host = 'localhost';
$user = 'username';
$pass = 'password';
$db   = 'sumo_db';

$conn = new mysqli($host, $user, $pass, $db);
$conn->set_charset('utf8mb4');

// جلب المشاريع
$result = $conn->query("SELECT * FROM projects ORDER BY id DESC");
$projects = [];

while ($row = $result->fetch_assoc()) {
    // تحويل الـ features و images من JSON
    $row['features'] = json_decode($row['features']);
    $row['images'] = json_decode($row['images']);
    $projects[] = $row;
}

echo json_encode($projects, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
```

#### هيكل جدول MySQL:
```sql
CREATE TABLE projects (
    id VARCHAR(50) PRIMARY KEY,
    icon VARCHAR(50),
    title VARCHAR(255),
    badge VARCHAR(255),
    description TEXT,
    features JSON,
    images JSON,
    status VARCHAR(50) DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### بالـ JavaScript:
```javascript
async function loadProjectsFromDB() {
    const response = await fetch('https://your-site.com/api/get-projects.php');
    const projects = await response.json();
    console.log('المشاريع:', projects);
}
```

---

## 📞 معلومات التواصل

لتغيير معلومات التواصل، عدّل بملف `js/data.js`:

```javascript
const COMPANY = {
    // ...
    contact: {
        phone: '+964 770 123 4567',      // غيّر الرقم
        email: 'info@company.com',        // غيّر الإيميل
        location: 'العراق - بغداد'        // غيّر العنوان
    }
};
```

وأيضاً عدّل بملف `index.html` بقسم الـ Footer.

---

## ❓ أسئلة شائعة

### س: الصور ما تظهر؟
**ج:** تأكد إنو:
1. الصورة موجودة بالمجلد الصحيح
2. المسار مكتوب صح (حساس لحالة الأحرف)
3. الصورة بصيغة JPG أو PNG

### س: شلون أغير الألوان؟
**ج:** افتح `css/style.css` وعدّل المتغيرات بالأعلى:
```css
:root {
    --gold: #FFB300;        /* اللون الذهبي */
    --bg-primary: #0A0E1A;  /* لون الخلفية */
}
```

### س: شلون أضيف صفحة جديدة؟
**ج:** هذا الموقع صفحة واحدة (Single Page). لو تريد صفحات متعددة، راح تحتاج تعدل أكثر.

---

## 📦 الملفات والمجلدات

```
sumo-website/
├── index.html              ← الصفحة الرئيسية
├── README.md               ← هذا الملف (الدليل)
│
├── css/
│   └── style.css           ← التصميم
│
├── js/
│   └── data.js             ← ⭐ البيانات (الملف المهم!)
│
└── assets/
    └── images/
        ├── logo/           ← شعار الشركة
        └── projects/       ← صور المشاريع
            └── water_complex/
```

---

## 💡 نصائح مهمة

1. **دائماً اعمل نسخة احتياطية** قبل ما تغير شي
2. **جرب التغييرات محلياً** قبل ما ترفع للسيرفر
3. **استخدم صور بحجم معقول** (أقل من 2MB)
4. **لو صار خطأ**، افتح Console بالمتصفح (F12) وشوف الرسائل

---

## 📄 الترخيص

جميع الحقوق محفوظة © ٢٠٢٤ شركة سمو النبلاء للمقاولات العامة المحدودة

---

**تم إعداد هذا الدليل بكل حب للأخوة المبتدئين 💚**

لو عدك أي سؤال، لا تتردد! 🙌
