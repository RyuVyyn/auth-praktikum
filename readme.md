# Auth

## Informasi Mahasiswa

- Nama : Muhammad Kevin
- NIM : 2410501040
- Kelas : B

## Deskripsi Aplikasi

Aplikasi mobile React Native Expo dengan sistem authentication menggunakan Firebase.

## Fitur Utama

- **Firebase Authentication**: Authentication menggunakan Firebase Auth dengan penyedia (provider) Email dan Password untuk
proses registrasi dan login pengguna.
- **AuthContext & Protected Routes**: State global untuk authentication menggunakan React Context API yang secara dinamis
mengatur perpindahan akses layar antara `AuthStack` (layar belum login) dan `AppStack` (layar sudah login).
- **Email Verification**: Pengiriman email verifikasi secara otomatis sesaat setelah pengguna berhasil mendaftarkan akun baru.
- **Password Reset**: Fitur pemulihan kata sandi yang memungkinkan pengguna meminta link pengaturan ulang melalui
email yang telah terdaftar.
- **Biometric Login**: Autentikasi akses cepat menggunakan perangkat biometrik bawaan HP (seperti sidik jari) via
`expo-local-authentication`, dengan memanfaatkan kredensial yang disimpan saat login pertama.
- **Session Persistence**: Penyimpanan token akses dan kredensial login secara aman di level OS
menggunakan `expo-secure-store` sehingga sesi pengguna tetap bertahan meskipun aplikasi ditutup.

## Fitur Pilihan

- **Auto-Logout Idle**: Mekanisme keamanan tambahan yang akan secara otomatis mengeluarkan pengguna (*logout*) dan kembali ke
layar login apabila aplikasi ditinggalkan (idle) lebih dari 5 menit, diimplementasikan menggunakan pendeteksi `AppState` dan
timestamp

## Video demo

[Video Demo di Google Drive](https://drive.google.com/file/d/16uogEuPYZeXE0J3iH1NZEgqSeS801f1A/view?usp=sharing)

## Cara Menjalankan

1. Clone the repository:
   ```bash
   git clone https://github.com/RyuVyyn/auth-praktikum.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Firebase:
   - Buat file `.env` di root project
   - Tambahkan kredensial Firebase:
     ```env
     EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
     EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
     EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
     EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
     EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
     EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
     ```
4. Start the development server:
   ```bash
   npx expo start
   ```