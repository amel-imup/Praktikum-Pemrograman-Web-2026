# Petunjuk menjalankan fitur Modul 8

1. Pastikan MySQL Laragon aktif dan database `db_praktikum_p8` sudah tersedia.
2. Salin `.env.example` menjadi `.env`, lalu sesuaikan `DATABASE_URL` dengan username, password, host, dan nama database di Laragon. Ganti juga `SESSION_SECRET` dengan nilai acak milik sendiri.
3. Instal dependensi: `npm install`.
4. Sinkronkan struktur database: `npx prisma db push`.
5. Generate Prisma Client: `npx prisma generate`.
6. Jalankan aplikasi: `npm run dev`.
7. Buka `http://localhost:3000/register`, buat akun (NIM boleh dikosongkan), lalu login melalui `/login`.
8. Setelah login, buka `http://localhost:3000/dashboard/profile`. Jika cookie `praktikum_session` belum ada, rute dashboard akan diarahkan ke halaman login.

Catatan: project ini memakai folder `app/` di root project. Karena itu halaman dibuat di `app/...`, bukan `src/app/...`. File `proxy.ts` diletakkan di root project.
