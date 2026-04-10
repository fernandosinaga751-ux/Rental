# 924 Sewa Mobil Medan 🚗

Website rental mobil profesional dengan CMS admin panel, Firebase backend, dan animasi penuh.

## 🚀 Fitur
- ✅ Website publik dengan animasi (hero, fleet, artikel, kontak)
- ✅ Admin panel dengan login Firebase Auth
- ✅ Kelola mobil & gambar (CRUD lengkap)
- ✅ Kelola harga per unit
- ✅ Ganti nomor HP / WhatsApp / Kontak
- ✅ Tambah / edit / hapus artikel
- ✅ Ganti password admin
- ✅ Database realtime Firebase Firestore
- ✅ Upload gambar Firebase Storage
- ✅ WhatsApp float button
- ✅ Custom cursor
- ✅ Siap deploy ke Vercel

---

## 📦 Setup & Instalasi

### 1. Clone & Install
```bash
git clone https://github.com/username/924-sewa-mobil.git
cd 924-sewa-mobil
npm install
```

### 2. Buat Project Firebase
1. Buka [https://console.firebase.google.com](https://console.firebase.google.com)
2. Klik **"Add project"** → beri nama (misal: `924-sewa-mobil`)
3. Aktifkan **Google Analytics** (opsional)
4. Klik **"Create project"**

### 3. Setup Firebase Services
Di Firebase Console, aktifkan:

**Authentication:**
- Klik **Authentication** → **Get started**
- Tab **Sign-in method** → Enable **Email/Password**
- Tab **Users** → **Add user** → masukkan email & password admin Anda

**Firestore Database:**
- Klik **Firestore Database** → **Create database**
- Pilih **"Start in test mode"** (lalu update rules dari `firestore.rules`)
- Pilih region Asia (asia-southeast1 = Singapore)

**Storage:**
- Klik **Storage** → **Get started**
- Pilih region yang sama

### 4. Ambil Config Firebase
- Klik ikon **⚙️ Project Settings**
- Scroll ke **"Your apps"** → klik **"</> Web"**
- Register app → copy `firebaseConfig`

### 5. Buat File `.env.local`
```bash
cp .env.example .env.local
```
Isi dengan nilai dari Firebase:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123...
VITE_FIREBASE_APP_ID=1:123:web:abc...
```

### 6. Update Firestore Rules
Di Firebase Console → Firestore → **Rules**, paste isi dari `firestore.rules`.

### 7. Jalankan Lokal
```bash
npm run dev
```
Buka: `http://localhost:5173`

---

## 🌐 Deploy ke Vercel

### Via Vercel Dashboard (Recommended)
1. Push ke GitHub: `git push origin main`
2. Buka [https://vercel.com](https://vercel.com) → **New Project**
3. Import repo GitHub Anda
4. Di **"Environment Variables"**, tambahkan semua `VITE_FIREBASE_*` dari `.env.local`
5. Klik **Deploy**

### Via Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

---

## 👤 Login Admin
- URL: `https://your-domain.com/admin`
- Email & password: yang Anda buat di Firebase Authentication

---

## 📁 Struktur Proyek
```
src/
├── components/
│   ├── Cursor.jsx          # Custom cursor animasi
│   ├── Navbar.jsx          # Navigasi responsif
│   ├── Hero.jsx            # Hero section animasi
│   ├── FleetSection.jsx    # Grid armada mobil
│   ├── ArticlesSection.jsx # Grid artikel
│   └── ContactSection.jsx  # Kontak + Footer + WA float
├── pages/
│   ├── AdminLogin.jsx      # Halaman login admin
│   ├── AdminDashboard.jsx  # Dashboard utama
│   └── admin/
│       ├── ManageCars.jsx      # CRUD mobil
│       ├── ManagePrices.jsx    # Update harga
│       ├── ManagePhone.jsx     # Update kontak
│       ├── ManagePassword.jsx  # Ganti password
│       └── ManageArticles.jsx  # CRUD artikel
├── context/
│   └── AuthContext.jsx     # Firebase Auth context
├── hooks/
│   └── useFirestore.js     # Semua operasi Firestore
├── firebase.js             # Config Firebase
├── App.jsx                 # Router utama
└── index.css               # Styling + animasi
```

---

## 🔧 Kustomisasi
- **Warna gold**: Edit di `tailwind.config.js` → `colors.gold`
- **Font**: Edit di `index.html` Google Fonts link & `tailwind.config.js`
- **Animasi**: Edit di `src/index.css`
- **Konten awal**: Edit di `seedInitialData()` di `useFirestore.js`

---

## 📞 Kontak
Website: 924 Sewa Mobil Medan
