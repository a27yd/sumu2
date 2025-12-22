# Sumu Al Nubala - Construction Company Website

A bilingual (Arabic/English) construction company website with admin panel.

## 📁 Project Structure

```
sumo-website/
├── index.html              # Main website
├── admin.html              # ⭐ Admin panel for managing projects
├── css/
│   ├── style.css           # Website styles
│   └── admin.css           # Admin panel styles
├── js/
│   ├── data.js             # All website data
│   ├── config.js           # Database settings
│   ├── app.js              # Website logic
│   └── admin.js            # Admin panel logic
├── assets/
│   └── images/             # All images
└── backend-examples/
    ├── php/                # PHP + MySQL backend
    │   ├── config.php
    │   ├── database.sql
    │   ├── projects.php
    │   └── upload.php
    └── nodejs/             # Node.js + SQLite backend
        ├── server.js
        └── package.json
```

## 🚀 Quick Start

1. Open `index.html` in browser - View the website
2. Open `admin.html` in browser - Manage projects
3. Edit data in `js/data.js` - Change content

---

## 🛠️ Admin Panel

The admin panel (`admin.html`) allows you to:
- ✅ View all projects
- ✅ Add new projects
- ✅ Edit existing projects
- ✅ Delete projects
- ✅ Upload images

### Using Admin Panel Locally

1. Open `admin.html` in your browser
2. Changes are saved temporarily in browser memory
3. To make changes permanent, connect to a database (see below)

---

## 🔗 Database Connection

### Option 1: PHP + MySQL (Recommended for shared hosting)

**Step 1:** Upload `backend-examples/php/` files to your server

**Step 2:** Run `database.sql` in phpMyAdmin to create tables

**Step 3:** Edit `config.php` with your database credentials:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'sumo_website');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

**Step 4:** Update `js/config.js`:

```javascript
CONFIG.api.baseUrl = 'https://your-site.com/api';
```

**Step 5:** Uncomment in `js/admin.js`:

```javascript
// In saveProject() function:
await saveProjectToAPI(projectData);

// In confirmDelete() function:
await deleteProjectFromAPI(deleteTargetId);
```

---

### Option 2: Node.js + SQLite (Recommended for VPS/local)

**Step 1:** Navigate to `backend-examples/nodejs/`

**Step 2:** Install dependencies:

```bash
npm install
```

**Step 3:** Start server:

```bash
npm start
```

**Step 4:** Update `js/config.js`:

```javascript
CONFIG.api.baseUrl = 'http://localhost:3000/api';
```

**API Endpoints:**
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Add new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/upload` - Upload image

---

### Option 3: Firebase (Cloud database)

**Step 1:** Add Firebase SDK to `index.html` and `admin.html`:

```html
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>
```

**Step 2:** Configure in `js/config.js`:

```javascript
CONFIG.firebase.enabled = true;
CONFIG.firebase.config = {
    apiKey: "YOUR_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id"
};
```

**Step 3:** Uncomment Firebase functions in `js/admin.js`

---

### Option 4: Supabase (PostgreSQL cloud)

**Step 1:** Create account at supabase.com

**Step 2:** Create table with this SQL:

```sql
CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    icon TEXT DEFAULT 'water_drop',
    title_ar TEXT NOT NULL,
    title_en TEXT NOT NULL,
    badge_ar TEXT,
    badge_en TEXT,
    description_ar TEXT,
    description_en TEXT,
    features_ar JSONB,
    features_en JSONB,
    images JSONB,
    status TEXT DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT NOW()
);
```

**Step 3:** Add Supabase SDK:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

**Step 4:** Configure in `js/config.js`:

```javascript
CONFIG.supabase.enabled = true;
CONFIG.supabase.url = 'https://xxx.supabase.co';
CONFIG.supabase.anonKey = 'your-anon-key';
```

---

## 📝 Data Structure

### Project Object

```javascript
{
    id: 'unique-id',              // Unique identifier
    icon: 'water_drop',           // Material icon name
    title_ar: 'عنوان بالعربي',     // Arabic title
    title_en: 'English Title',    // English title
    badge_ar: 'نوع المشروع',       // Arabic badge
    badge_en: 'Project Type',     // English badge
    description_ar: 'وصف...',     // Arabic description
    description_en: 'Description', // English description
    features_ar: ['ميزة 1', 'ميزة 2'], // Arabic features
    features_en: ['Feature 1', 'Feature 2'], // English features
    images: ['path/to/image.jpg'], // Image URLs
    status: 'completed'           // completed, in_progress, planned
}
```

### Available Icons

| Icon Name | Description |
|-----------|-------------|
| water_drop | Water projects |
| apartment | Residential |
| store | Commercial |
| factory | Industrial |
| route | Roads |
| school | Schools |
| museum | Exhibitions |
| home | Houses |

---

## 🎨 Customization

### Change Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --gold: #FFB300;        /* Primary accent */
    --bg-primary: #0A0E1A;  /* Dark background */
    --text-white: #ffffff;  /* Text color */
}
```

### Add New Project via Code

Add to `PROJECTS` array in `js/data.js`:

```javascript
{
    id: 'new-project',
    icon: 'apartment',
    title_ar: 'مشروع جديد',
    title_en: 'New Project',
    badge_ar: 'سكني',
    badge_en: 'Residential',
    description_ar: 'وصف المشروع...',
    description_en: 'Project description...',
    features_ar: ['ميزة 1', 'ميزة 2'],
    features_en: ['Feature 1', 'Feature 2'],
    images: ['assets/images/projects/new-project.jpg'],
    status: 'completed'
}
```

---

## 🌐 Deployment

### Shared Hosting (cPanel)

1. Upload all files to `public_html`
2. Upload PHP files to `public_html/api/`
3. Create MySQL database in cPanel
4. Import `database.sql`
5. Update `api/config.php` with credentials
6. Update `js/config.js` with API URL

### Vercel / Netlify (Static)

1. Push to GitHub
2. Connect repository
3. Deploy automatically
4. Use Firebase or Supabase for database

### VPS (DigitalOcean, AWS, etc.)

1. Install Node.js
2. Clone repository
3. `cd backend-examples/nodejs && npm install`
4. Use PM2: `pm2 start server.js`
5. Configure Nginx as reverse proxy

---

## 📞 Support

For support, email: info@sumunubala.com
