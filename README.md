# README.md

# Sistem Kirim Pesan Email

Sebuah aplikasi sederhana untuk mengirim email menggunakan **Node.js**, **Express**, **Nodemailer**, dan **.env** untuk menyimpan konfigurasi sensitif seperti username dan password email.

---

## Fitur

- Mengirim email ke alamat tujuan.
- Menggunakan environment variables untuk keamanan.
- Dibuat dengan Express untuk handling request HTTP.

---

## Cara Menggunakan

1. Clone repository ini:

```bash
git clone <URL_REPO_ANDA>
cd <NAMA_FOLDER_REPO>
```

2. Install dependencies:

```bash
npm install
```

3. Buat file `.env` di root folder dengan isi seperti berikut:

```env
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_app_password
```

> Ganti `your_email@example.com` dan `your_app_password` dengan akun email dan app password kamu.

4. Jalankan aplikasi:

```bash
npm run dev
```

5. Buka browser dan akses `http://localhost:3000` (atau sesuai port yang digunakan) untuk mulai mengirim email.

---

## Catatan

Pastikan akun email yang digunakan sudah mengaktifkan **app password** jika menggunakan Gmail, atau setara untuk provider lain.

---

❤️ Dibuat dengan love oleh **MipanZuzu**