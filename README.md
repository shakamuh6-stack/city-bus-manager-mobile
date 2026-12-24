# City Bus Manager Mobile — Web Prototype 0.1

Starter PWA berbasis HTML, CSS, JavaScript, dan Three.js.

## Menjalankan
- Cara paling mudah: aktifkan GitHub Pages pada repository, branch `main`, folder `/root`.
- Buka URL GitHub Pages melalui Chrome Android.
- Tunggu Three.js dari CDN selesai dimuat pada penggunaan pertama.
- Gunakan menu Chrome > Tambahkan ke layar utama / Install app.

## Kontrol
- Tombol ↶ / ↷: putar kamera.
- Tombol + / −: zoom.
- Tombol Trayek, Armada, Pilih Kota, Perusahaan: membuka panel informasi prototipe.

## Batasan prototipe
- Ini belum game lengkap.
- Model Jetbus 3 SHD adalah interpretasi low-poly dari bentuk coach Indonesia, bukan replika presisi atau model karoseri resmi.
- Peta Indonesia, data jalan/terminal, trayek yang benar-benar berfungsi, simulasi penumpang, ekonomi, save game, dan APK native belum dibuat.
- Three.js dimuat dari jsDelivr. Service worker mencoba menyimpan modul setelah berhasil dimuat, tetapi penggunaan offline perlu diuji di perangkat. Untuk distribusi offline yang andal, library Three.js perlu dibundel secara lokal pada iterasi berikutnya.
- GitHub menyimpan kode dan dapat menerbitkan situs; GitHub sendiri bukan game engine.

## Update 0.2 — sistem chassis dan karoseri
- Menu Armada > Beli chassis membuka katalog chassis.
- Pemain memilih karoseri, lalu model bodi yang tersedia dalam prototipe.
- Konfirmasi memotong kas dan menambah jumlah armada.
- Katalog awal berisi contoh Hino RM 280, Mercedes-Benz OH 1626, Scania K360, Volvo B11R; karoseri Adiputro, Laksana, New Armada, Tentrem; serta Jetbus 3/5, SR3, Skylander R25/R22, Avante H8.
- Harga dan daftar ini adalah angka/konten simulasi prototipe, bukan penawaran komersial.
- Model 3D bus yang tampil belum otomatis berubah mengikuti bodi yang dipilih; visualisasi tiap model akan dibuat pada iterasi berikutnya.


## Update katalog 0.3
- Karoseri Morodadi Prima ditambahkan dengan pilihan bodi coach SHD/HD/HDD dan medium (label kategori prototipe/custom).
- Pilihan chassis diperluas: Hino, Scania, MAN, Mercedes-Benz, dan Volvo.
- Tipe, konfigurasi as, dan harga di katalog adalah data simulasi untuk gameplay, bukan daftar penawaran resmi pabrikan.
