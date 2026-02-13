# GoDIY - Platform Belajar Kerajinan & Pertukangan

Aplikasi tutorial DIY untuk anggota Karang Taruna. Terdiri dari 3 bagian: **Backend**, **Frontend Web**, dan **Frontend Mobile**.

---

## Prasyarat

- [Node.js](https://nodejs.org/) v18+
- [MongoDB Atlas](https://www.mongodb.com/atlas) (atau MongoDB lokal)
- [Expo Go](https://expo.dev/go) di HP (untuk mobile)

---

## 1. Backend

```bash
cd backend
npm install
```

Buat file `.env` di folder `backend/`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/godiy
JWT_SECRET=rahasia_jwt_kamu
PORT=5000
```

Seed data tutorial ke database:

```bash
npm run seed
```

Jalankan server:

```bash
npm run dev
```

Server berjalan di `http://localhost:5000`.

### API Endpoints

| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | `/api/tutorials` | Semua tutorial (filter: `category`, `difficulty`, `search`) |
| GET | `/api/tutorials/:id` | Detail tutorial |
| POST | `/api/auth/register` | Registrasi (`name`, `email`, `password`) |
| POST | `/api/auth/login` | Login (`email`, `password`) |
| GET | `/api/auth/me` | Data user (perlu token) |

---

## 2. Frontend Web

```bash
cd frontend-web
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

> Pastikan backend sudah berjalan di port 5000.

---

## 3. Frontend Mobile (Expo)

```bash
cd frontend-mobile
npm install
npx expo start
```

Scan QR code dengan **Expo Go** di HP.

### Konfigurasi IP Backend

Edit file `frontend-mobile/services/api.ts`, ganti IP sesuai jaringan lokal:

```ts
const BASE_URL = Platform.OS === 'android'
  ? 'http://192.168.x.x:5000/api'   // ganti dengan IP komputer
  : 'http://localhost:5000/api';
```

Cek IP komputer:
- **Windows**: `ipconfig` → cari IPv4 Address
- **Mac/Linux**: `ifconfig` atau `ip addr`

---

## Struktur Folder

```
AplikasiDIY/
├── backend/              Express + MongoDB
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── server.js
├── frontend-web/         React + Vite
│   └── src/
│       ├── components/
│       ├── pages/
│       └── api.js
└── frontend-mobile/      React Native + Expo
    ├── app/
    │   ├── (tabs)/
    │   ├── tutorial/
    │   └── register.tsx
    ├── components/
    └── services/
```

---

## Akun Testing

Setelah `npm run seed`, daftarkan akun baru melalui halaman Register, lalu login.

Tutorial hanya bisa diakses jika sudah login.
