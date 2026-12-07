# Portfolio (Astro + Tailwind)

## Jalankan di komputer
    npm install
    npm run dev        # http://localhost:4321  (Indonesia: /id/)
    npm run build      # hasil produksi di folder dist

## Admin panel (/admin)
Formulir untuk mengelola proyek, pencapaian, testimoni, blog (Inggris dan Indonesia), serta profil, kontak, skill, pengalaman, dan pendidikan. Memakai Sveltia CMS. Setiap kali Anda menekan Save, perubahan masuk ke GitHub sebagai commit, lalu Vercel membangun ulang situs sekitar satu menit.

Persiapan sekali saja:
1. Buka `public/admin/config.yml`, ganti `repo: USERNAME/REPO` dengan repositori GitHub Anda (contoh `endyzann/portfolio`) dan pastikan `branch` benar. Push ke GitHub.
2. Buat token GitHub: Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token. Pilih Only select repositories (repositori ini saja), lalu beri izin Repository permissions > Contents: Read and write. Salin tokennya.
3. Buka `https://domain-anda/admin/`, pilih masuk dengan token, dan tempel token tadi. Token hanya disimpan di browser Anda. Jangan bagikan token itu, dan buat token baru bila hilang.

Cara lain tanpa token (di komputer, Chrome atau Edge): jalankan `npm run dev`, buka `http://localhost:4321/admin/`, klik Work with Local Repository, lalu pilih folder proyek. Perubahan langsung menjadi file di komputer Anda; Anda tinggal commit dan push sendiri.

Catatan:
- Versi CMS di `public/admin/index.html` dikunci pada versi tertentu. Naikkan nomornya dengan sengaja bila ingin versi baru.
- Gambar yang diunggah dari CMS masuk ke `public/projects`, `public/certs`, atau `public/uploads`.
- Satu tulisan blog punya dua file (Inggris dan Indonesia) yang dihubungkan oleh kolom Translation key. Isi nilai yang sama di keduanya.
- Isi `web3formsKey`, URL situs, dan nomor telepon tetap diatur di file seperti dijelaskan di bawah; CV diganti dengan menimpa `public/cv.pdf`.

## Menambah konten lewat perintah (alternatif tanpa admin)
Buat file dari template dengan satu perintah, lalu isi:

    npm run new -- project nama-proyek     -> src/content/projects/nama-proyek.yaml
    npm run new -- cert nama-sertifikat    -> src/content/achievements/nama-sertifikat.yaml
    npm run new -- quote nama-orang        -> src/content/testimonials/nama-orang.yaml
    npm run new -- post judul-tulisan      -> src/content/blog/en/... dan blog/id/...

- Gambar proyek taruh di `public/projects/`, gambar sertifikat di `public/certs/`, lalu tulis jalurnya di file (contoh `/projects/foto-1.png`).
- `order` kecil tampil lebih dulu. `sample: true` memunculkan label "Example"; ubah ke `false` atau hapus barisnya untuk konten asli.
- Data diri, skill, pengalaman, pendidikan, dan sosmed ada di `src/data/profile.json` (bisa diedit lewat /admin). Teks antarmuka dan `web3formsKey` ada di `src/data/site.ts`.
- Kalau ada field wajib yang salah, `npm run build` berhenti dengan pesan yang menyebut file dan barisnya.

## Alur cepat: GitHub + Vercel
1. Buat repositori kosong di GitHub, lalu di folder ini:

       git init && git add . && git commit -m "first commit"
       git branch -M main
       git remote add origin https://github.com/USERNAME/NAMA-REPO.git
       git push -u origin main

2. Di vercel.com pilih Add New > Project, impor repositori itu. Vercel mengenali Astro otomatis, tidak perlu pengaturan tambahan. Klik Deploy.
3. Setelah itu, setiap perubahan yang masuk ke branch `main` membangun ulang situs sekitar satu menit.
4. Mengubah tanpa komputer: buka repositori di github.com (di ponsel pun bisa), tekan tombol `.` untuk editor di browser, atau pilih Add file > Upload files untuk menambah gambar. Simpan (commit) dan tunggu Vercel selesai.
5. Kalau build gagal, Vercel tetap menampilkan versi sebelumnya, jadi situs tidak rusak. Lihat pesan error di tab Deployments.

## Sebelum publikasi
- Ganti `site` di `astro.config.mjs` dan domain di `public/robots.txt`.
- Isi `web3formsKey` di `src/data/site.ts` agar "Send directly" bekerja.
- Ganti semua konten bertanda sample, foto (`public/photo.svg`), dan `public/cv.pdf`.
