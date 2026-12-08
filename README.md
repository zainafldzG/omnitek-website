# OMNITEK Web (React + Vite)

## Menjalankan
    npm install
    npm run dev

## Memasukkan gambar
### Foto sendiri untuk bagian Layanan Kami
1. Taruh foto di `public/images/layanan/` (buat foldernya jika belum ada).
2. Buka `src/images.js` dan isi path untuk layanan yang ingin diganti:
   ```js
   layanan: {
     systemIntegrator: '/images/layanan/foto-system-integrator.jpg',
     managedServices: '/images/layanan/foto-managed-services.jpg',
   },
   ```
3. Simpan file. Foto sendiri akan dipakai untuk mode terang dan gelap. Jika path dibiarkan kosong (`''`), aset light/night bawaan akan digunakan.

Untuk gambar bagian lain, taruh file di `public/images/` lalu isi path-nya di `src/images.js`, misalnya `hero: '/images/hero.jpg'`.

Slot yang kosong tetap tampil sebagai placeholder. 3 foto Dahua dari file HTML sudah terpasang.

## Struktur
- `src/components/` tampilan per bagian
- `src/data/` produk, artikel, layanan, terjemahan
- `src/lib/initSite.js` interaksi (masih JavaScript DOM seperti versi HTML, belum memakai state React)
