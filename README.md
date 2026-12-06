# CampusMap — UPN "Veteran" Yogyakarta

**CampusMap** merupakan aplikasi pemetaan digital dan layanan informasi geografis untuk membantu mahasiswa, dosen, tenaga kependidikan, serta pengunjung menemukan fasilitas di lingkungan Universitas Pembangunan Nasional "Veteran" Yogyakarta.

CampusMap mencakup dua wilayah kampus, yaitu **Kampus 1 Condongcatur** dan **Kampus 2 Babarsari**. Aplikasi ini dikembangkan dengan menerapkan konsep **Location-Based Service (LBS)** dan dasar **Geospatial Intelligence (GI)** melalui pemanfaatan data koordinat, informasi geografis, perhitungan jarak, serta analisis persebaran fasilitas.

Dibangun menggunakan HTML, CSS, dan JavaScript murni dengan pustaka [Leaflet](https://leafletjs.com/), tanpa memerlukan proses build.

---

## 1. Tujuan Proyek

Pengembangan CampusMap bertujuan untuk:

1. Menyediakan informasi lokasi fasilitas kampus dalam bentuk peta digital interaktif.
2. Membantu pengguna menemukan fasilitas berdasarkan lokasi geografis dan kategori.
3. Memberikan informasi jarak antara posisi pengguna dengan fasilitas kampus.
4. Mendukung pencarian fasilitas berdasarkan radius tertentu.
5. Menyajikan informasi persebaran dan kelengkapan data geografis fasilitas kampus.
6. Memanfaatkan data spasial untuk mendukung pemahaman terhadap distribusi fasilitas di lingkungan universitas.

## 2. Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| HTML5 | Struktur halaman aplikasi |
| CSS3 | Desain antarmuka dan responsivitas |
| JavaScript | Logika aplikasi dan pengolahan data |
| Leaflet.js | Visualisasi peta interaktif |
| OpenStreetMap | Sumber peta dasar |
| Geolocation API | Mengakses lokasi perangkat pengguna |
| Haversine Formula | Menghitung jarak geografis |
| Google Maps | Menyediakan tautan lokasi dan petunjuk arah |

## 3. Fitur Utama

### A. Location-Based Service (LBS)

Fitur LBS memungkinkan pengguna memperoleh informasi fasilitas berdasarkan lokasi geografis.

- **Interactive Map:** Peta interaktif dengan tiga pilihan peta dasar, yaitu Standar, Terang, dan Satelit.
- **Campus Selection:** Tiga mode tampilan, yaitu Semua Kampus, Kampus 1, dan Kampus 2.
- **Facility Mapping:** Menampilkan lokasi fasilitas menggunakan marker SVG berdasarkan kategori.
- **Geolocation:** Mengambil dan menampilkan posisi pengguna beserta informasi akurasi lokasi.
- **Nearby Facilities:** Menemukan dan mengurutkan fasilitas berdasarkan jarak terdekat dari posisi pengguna.
- **Radius Search:** Menyaring fasilitas dalam jangkauan 250 meter, 500 meter, 1 kilometer, dan 2 kilometer.
- **Distance Calculation:** Menghitung jarak antara posisi pengguna dan fasilitas menggunakan Haversine Formula.
- **Navigation:** Menyediakan tautan Google Maps untuk melihat lokasi dan petunjuk arah menuju fasilitas.

### B. Geospatial Intelligence (GI)

Fitur Geospatial Intelligence berfokus pada pemanfaatan dan pengolahan data geografis untuk menghasilkan informasi mengenai kondisi persebaran fasilitas kampus.

- **Geospatial Data Coverage:** Menampilkan jumlah fasilitas yang memiliki koordinat dan fasilitas yang belum memiliki koordinat.
- **Campus-Based Analysis:** Menyajikan ringkasan data geografis berdasarkan Kampus 1 dan Kampus 2.
- **Facility Category Distribution:** Menampilkan distribusi jumlah fasilitas berdasarkan kategori.
- **Geographic Data Visualization:** Menyajikan data lokasi fasilitas melalui peta interaktif dan pengelompokan berdasarkan wilayah kampus.
- **Spatial Distance Analysis:** Menggunakan koordinat geografis untuk menghitung jarak dan menentukan fasilitas dalam radius tertentu.

Analisis tersebut menjadi dasar pengembangan sistem informasi geografis yang dapat mendukung pemahaman terhadap distribusi dan aksesibilitas fasilitas kampus.

### C. Campus Information System

Selain fungsi geografis, CampusMap menyediakan fitur informasi kampus:

- **Facility Directory:** Direktori fasilitas dengan pencarian, filter kategori, filter jenis, serta pengurutan berdasarkan nama, kategori, dan jarak.
- **Faculty and Study Program:** Program studi ditampilkan melalui panel detail fakultas induknya untuk menghindari penumpukan marker.
- **Quick Search:** Pencarian cepat dengan tombol `/` dan navigasi keyboard menggunakan tombol panah, Enter, dan Esc.
- **Campus Assistant:** Asisten berbasis kata kunci yang memahami nama kampus, kategori fasilitas, dan pencarian lokasi terdekat.
- **Facility Detail:** Menampilkan informasi nama, kategori, deskripsi, serta tautan lokasi fasilitas.

## 4. Metode dan Pendekatan Geospasial

### A. Geolocation

CampusMap menggunakan Geolocation API pada browser untuk memperoleh koordinat posisi pengguna berupa latitude dan longitude.

Koordinat tersebut digunakan sebagai titik awal dalam pencarian fasilitas terdekat.

### B. Haversine Formula

Metode Haversine digunakan untuk menghitung jarak antara dua titik koordinat di permukaan bumi berdasarkan latitude dan longitude.

Hasil perhitungan digunakan untuk:

- Mengurutkan fasilitas berdasarkan jarak terdekat.
- Menampilkan informasi jarak pengguna ke fasilitas.
- Menyaring fasilitas berdasarkan radius pencarian.

Perhitungan menghasilkan jarak garis lurus, bukan jarak tempuh berdasarkan jaringan jalan.

### C. Radius-Based Search

Pencarian radius dilakukan dengan membandingkan jarak antara posisi pengguna dan setiap fasilitas yang memiliki koordinat valid.

Fasilitas yang berada dalam radius pencarian akan ditampilkan sebagai hasil pencarian.

### D. Geospatial Data Coverage

Analisis kelengkapan data dilakukan dengan membandingkan jumlah fasilitas yang memiliki koordinat valid dengan seluruh data fasilitas pada kampus yang dipilih.

Hasilnya digunakan untuk mengetahui sejauh mana data lokasi fasilitas telah tersedia dan bagian mana yang masih memerlukan pengumpulan koordinat.

## 5. Menjalankan Aplikasi

1. Ekstrak folder proyek.
2. Buka folder `campusmap-upnyk-main` menggunakan Visual Studio Code.
3. Pastikan perangkat terhubung dengan internet karena Leaflet, font, dan peta dasar menggunakan sumber eksternal.
4. Jalankan aplikasi melalui Live Server atau server lokal.

Contoh menjalankan server menggunakan Python:

```bash
python -m http.server 8000
```

Kemudian buka alamat berikut pada browser:

```text
http://localhost:8000
```

**Catatan:** Fitur Geolocation memerlukan izin lokasi dari pengguna dan konteks aman, seperti HTTPS atau localhost.

## 6. Struktur Proyek

```text
campusmap-upnyk-main/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    ├── config.js
    ├── app.js
    │
    ├── data/
    │   ├── campuses.js
    │   └── facilities.js
    │
    ├── modules/
    │   ├── map.js
    │   ├── campusManager.js
    │   ├── explore.js
    │   └── assistant.js
    │
    └── utils/
        ├── icons.js
        └── distance.js
```

### Keterangan Struktur

| File | Fungsi |
|---|---|
| `index.html` | Struktur halaman utama aplikasi |
| `css/style.css` | Desain antarmuka dan responsivitas |
| `js/config.js` | Konfigurasi kategori, ikon, dan warna |
| `js/app.js` | Navigasi, pencarian, direktori, dan panel detail |
| `js/data/campuses.js` | Data kampus, koordinat referensi, dan batas perkiraan |
| `js/data/facilities.js` | Data fasilitas, koordinat, dan fungsi pencarian |
| `js/modules/map.js` | Pengelolaan peta, marker, layer, dan lokasi pengguna |
| `js/modules/campusManager.js` | Pengelolaan kampus aktif dan statistik |
| `js/modules/explore.js` | Eksplorasi lokasi, pencarian radius, dan ringkasan data geografis |
| `js/modules/assistant.js` | Pengelolaan Campus Assistant |
| `js/utils/icons.js` | Kumpulan ikon SVG |
| `js/utils/distance.js` | Fungsi perhitungan jarak Haversine |

## 7. Memperbarui Data Fasilitas

Data fasilitas dapat diperbarui melalui file:

```text
js/data/facilities.js
```

Setiap entri fasilitas memiliki atribut:

- `id`: Identitas fasilitas.
- `name`: Nama fasilitas.
- `category`: Kategori fasilitas.
- `description`: Deskripsi fasilitas.
- `campusId`: Identitas kampus.
- `lat`: Latitude.
- `lng`: Longitude.
- `status`: Status validitas koordinat.
- `mapsUrl`: Tautan lokasi Google Maps.
- `directionsUrl`: Tautan petunjuk arah.
- `keywords`: Kata kunci pencarian.

### Ketentuan Data Koordinat

- Status `verified` digunakan untuk koordinat yang telah ditandai terverifikasi dalam dataset.
- Status selain `verified` tidak digunakan sebagai titik fasilitas dalam perhitungan jarak.
- Fasilitas tanpa koordinat tetap dapat ditampilkan pada direktori dan dikelompokkan dalam informasi area kampus.
- Program studi menggunakan koordinat fakultas induknya, bukan koordinat spesifik ruang atau gedung program studi.
- Penentuan hubungan fakultas dan program studi menggunakan aturan otomatis serta pengecualian pada `EXPLICIT_PARENT`.

## 8. Catatan Akurasi dan Batasan Sistem

Beberapa hal yang perlu diperhatikan dalam penggunaan CampusMap:

1. Koordinat berstatus `verified` mengikuti sumber dan penandaan pada dataset proyek. Verifikasi lapangan tetap diperlukan sebelum digunakan sebagai data resmi.
2. Koordinat program studi mengikuti lokasi fakultas induknya.
3. Batas kampus yang ditampilkan merupakan perkiraan dan bukan batas wilayah resmi.
4. Perhitungan Haversine menghasilkan jarak geografis garis lurus, bukan jarak perjalanan sebenarnya.
5. Hasil pencarian radius hanya mencakup fasilitas yang mempunyai koordinat valid.
6. Kelengkapan koordinat menjadi salah satu indikator kualitas data geografis.
7. Akurasi lokasi pengguna bergantung pada perangkat, browser, dan ketersediaan layanan lokasi.

## 9. Sumber Data dan Referensi

### Sumber Informasi Kampus

- Peta dan alamat kampus UPN Veteran Yogyakarta: https://www.upnyk.ac.id/page/peta-kampus
- Informasi pendidikan dan fakultas: https://www.upnyk.ac.id/page/pendidikan
- Fakultas Ilmu Sosial dan Ilmu Politik: https://fisip.upnyk.ac.id/
- Fakultas Teknologi Industri: https://fit.upnyk.ac.id/id
- Fakultas Teknologi Mineral dan Energi: https://ftmineral.upnyk.ac.id/id
- UPA Perpustakaan: https://perpus.upnyk.ac.id/
- UPA Laboratorium Terpadu: https://labterpadu.upnyk.ac.id/
- Fasilitas Sistem Informasi FTI: https://si.upnyk.ac.id/fasilitas

### Sumber Teknologi

- Leaflet: https://leafletjs.com/
- OpenStreetMap: https://www.openstreetmap.org/
- Google Maps: https://maps.google.com/

### Atribusi Peta

Peta dasar menggunakan sumber:

- © OpenStreetMap contributors
- © CARTO
- © Esri

---

## 10. Pengembangan Selanjutnya

Pengembangan CampusMap dapat diarahkan pada peningkatan kemampuan analisis spasial untuk memperkuat penerapan Geospatial Intelligence.

Beberapa pengembangan yang dapat dipertimbangkan:

1. **Spatial Buffer Analysis:** Analisis jangkauan fasilitas berdasarkan radius geografis.
2. **Spatial Density Analysis:** Visualisasi tingkat kepadatan dan konsentrasi persebaran fasilitas.
3. **Spatial Relationship Analysis:** Analisis hubungan geografis antar-fasilitas.
4. **Accessibility Analysis:** Analisis keterjangkauan fasilitas berdasarkan jaringan jalan dan jalur pejalan kaki.
5. **Advanced Geospatial Visualization:** Pengembangan visualisasi data spasial menggunakan GeoJSON dan pustaka analisis geospasial.

Pengembangan tersebut ditujukan untuk meningkatkan kemampuan CampusMap dari aplikasi pemetaan dan pencarian fasilitas menjadi sistem informasi geografis kampus yang mendukung analisis serta pemanfaatan data lokasi.

---

**CampusMap — UPN "Veteran" Yogyakarta**

*Location-Based Service and Geospatial Information System*
