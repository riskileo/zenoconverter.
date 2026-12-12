# ZENO Converter

Project website ZENO Converter berbasis HTML/CSS/JavaScript dengan backend Node.js + Express.

## Isi folder

- `index.html` — tampilan website asli.
- `script.js` — interaksi frontend dan komunikasi API.
- `server.js` — server, API, autentikasi admin, data, upload dan pemrosesan audio.
- `data/database.json` — penyimpanan data lokal (akun Discord, order, paket, ulasan, histori). Data lama dari `data.json` dimigrasikan otomatis saat server pertama kali membaca database.
- `.env` — konfigurasi lokal rahasia. Jangan dibagikan atau diunggah ke GitHub.
- `.env.example` — contoh variabel konfigurasi.
- `.gitignore` — mencegah file rahasia, hasil upload, dan dependency ikut terunggah.
- `package.json` — dependency dan perintah npm.

## Persyaratan

- Node.js 18 atau lebih baru (disarankan Node.js 20/22).
- Internet saat pertama kali menjalankan `npm install` untuk mengunduh dependency.

## Menjalankan di Windows

1. Ekstrak ZIP ke folder, misalnya `C:\ZENO\zeno-converter`.
2. Buka folder tersebut di File Explorer.
3. Klik address bar, ketik `cmd`, lalu tekan Enter.
4. Jalankan:

   ```bat
   npm install
   ```

5. Jalankan server:

   ```bat
   npm start
   ```

6. Buka `http://localhost:3000` di browser.
7. Panel admin tersedia di `http://localhost:3000/admin`.

Untuk mode pengembangan dengan auto-restart: `npm run dev`.

## Konfigurasi

Edit `.env` untuk mengubah port, akun admin, password admin, secret JWT, webhook Discord, email PayPal, tautan admin Discord, batas ukuran upload, dan kredensial Roblox Open Cloud. Ganti `ADMIN_PASSWORD` dan `JWT_SECRET` sebelum website dipasang ke server publik. Jangan mengirimkan `.env` kepada orang lain.

Login pengguna memakai Discord OAuth2. Buat aplikasi di Discord Developer Portal, tambahkan redirect URI `http://localhost:3000/auth/discord/callback` pada pengaturan OAuth2, lalu isi `DISCORD_CLIENT_ID` dan `DISCORD_CLIENT_SECRET` di `.env`. Pastikan `DISCORD_REDIRECT_URI` sama persis dengan redirect URI aplikasi Discord. Setelah mengubah `.env`, restart server.

Akses converter, pembuatan order, dan pengiriman ulasan memerlukan sesi Discord aktif. Akun dengan status `SUSPENDED` ditolak oleh frontend dan API.

Contoh variabel konfigurasi ada di `.env.example`.

## Pemrosesan audio

Endpoint pemrosesan menggunakan FFmpeg. File yang didukung: MP3, WAV, M4A, OGG, AAC, FLAC, dan WEBM. Hasil konversi disimpan sementara di folder `uploads/` dan diunduh melalui tautan hasil proses. Batas ukuran file diatur oleh `MAX_UPLOAD_MB`.

## Penyimpanan data

Data aplikasi disimpan di `data/database.json`; data lama dari `data.json` dipertahankan dan disalin otomatis saat migrasi pertama. Folder database tidak dilayani sebagai file publik. Buat salinan cadangan database secara berkala. File audio sementara berada di `uploads/`.

## Auto-upload ke Roblox

Auto-upload memakai Roblox Open Cloud Assets API. Buat API key di `https://create.roblox.com/credentials` dengan akses aset dan izin baca/tulis, lalu masukkan melalui modal Connect Roblox atau simpan pada `ROBLOX_OPEN_CLOUD_KEY` di `.env`. Tetapkan `ROBLOX_CREATOR_USER_ID` untuk creator User default; creator Group dapat diatur di modal. Kredensial yang dimasukkan di modal hanya disimpan di memori tab aktif, bukan di `localStorage` atau database. File hasil tetap bisa diunduh jika Roblox menolak upload; API membatasi audio hingga 20 MB dan 7 menit.

## Integrasi lain yang membutuhkan kredensial tambahan

- **Impor link YouTube:** saat ini memvalidasi URL dan menampilkan preview dasar; belum mengunduh audio dari YouTube.
- **Pembayaran:** order dicatat dan statusnya dapat diperbarui dari panel admin. Pembayaran QRIS/PayPal belum diverifikasi otomatis oleh payment gateway.

Jangan menganggap status pembayaran otomatis terkonfirmasi hanya karena pengguna menekan tombol konfirmasi; admin harus memeriksa pembayaran secara manual.

## Catatan produksi

Versi ini ditujukan untuk pengembangan lokal. Sebelum dipublikasikan, gunakan HTTPS, password admin yang kuat, secret JWT acak, backup data, pembatasan akses admin, dan layanan penyimpanan file yang sesuai. Jangan gunakan `data.json` sebagai database multi-server.


## Paket, kuota, dan pembayaran QRIS

- Metode pembayaran yang didukung hanya QRIS.
- Paket Starter menambah 25 kuota permanen dan Pro menambah 100 kuota permanen setelah admin menyetujui order.
- Login Discord memberikan 3 kuota harian; anggota server Discord yang terdeteksi melalui OAuth2 `guilds` mendapat tambahan 3 kuota.
- Kuota harian direset berdasarkan zona waktu `Asia/Jakarta` pada pukul 00:00 WIB. Kuota harian dipakai lebih dahulu sebelum kuota Starter/Pro.
- Monthly aktif selama 30 hari sejak order disetujui; Lifetime tidak kedaluwarsa.
- Tambahkan `DISCORD_GUILD_ID` ke `.env` agar sistem dapat memeriksa keanggotaan server. OAuth2 meminta scope `identify email guilds`; jika scope berubah, pengguna perlu login ulang untuk memberikan izin.
