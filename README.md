# EASY DIGI - Pusat Produk Digital

Sebuah "Rumah Besar" aplikasi web ultra-modern berbasis **Next.js (App Router)** yang dirancang dengan orientasi penuh pada **SEO tingkat tinggi, performa maksimal (Lightning Fast), kompatibilitas murni dengan mesin AI, dan arsitektur Multi-tenant Subdomain otomatis**.

Website ini secara ketat dioptimalkan untuk di-deploy ke **Cloudflare Pages**.

---

## 🚀 Fitur Unggulan

1. **Edge Middleware Subdomain Routing**: Menggunakan infrastruktur terpusat di satu repositori. Tidak peduli beribu subdomain yang Anda miliki, cukup gunakan satu proyek ini!
2. **AI & SEO Optimized**: Dilengkapi Schema.org (JSON-LD), Meta Tag Super Kompleks, `sitemap.xml`, dan `robots.txt` Edge-Rendered.
3. **Vanilla CSS Glassmorphism**: Nihil framework raksasa! Seluruh antarmuka di-*styling* dengan Vanilla CSS modern murni (`src/app/globals.css`), sangat kencang, indah, *fluid*, dan responsif di seluler.
4. **Cloudflare Edge Native**: Semua konfigurasi *Middleware*, *Robots*, dan *Sitemap* dipaksa berjalan di *Edge Runtime* (`export const runtime = "edge"`), membuat sinkronisasi dengan Cloudflare sempurna.

---

## 🛠 Panduan Integrasi (Deployment) ke Cloudflare Pages

Sistem ini bisa langsung diluncurkan mengikuti panduan standar Cloudflare Pages:
1. Hubungkan / Push repositori ini ke **GitHub**.
2. Buka Dashboard **Cloudflare Pages** -> Pilih _Create a project_ -> _Connect to GitHub_.
3. Pilih repositori "EASY DIGI" ini.
4. Di bagian *Framework preset*, pastikan Anda memilih **Next.js**.
5. Tambahkan Environment Variable: `NEXT_PUBLIC_ROOT_DOMAIN` dengan *value* `easydigi.web.id`.
6. Simpan dan Deploy! Cloudflare akan menyiapkan *build* dengan otomatis, tanpa konfigurasi kompleks tambahan.

---

## 🏢 Manajemen Subdomain (Multi-Tenant)

Sistem Web "EASY DIGI" mengizinkan Anda untuk membuat subdomain secara fleksibel, dan ini telah diaotomisasi melalui arsitektur bawaan!

### Studi Kasus: Membuat "supremetiktoktemplate2026.easydigi.web.id"

Jika Anda ingin membuat subdomain spesifik: **supremetiktoktemplate2026.easydigi.web.id**, berikut adalah prosedur tepat untuk melakukannya (sangat mudah):

**Langkah 1: Setup di DNS Cloudflare**
Agar domain Anda mengerti subdomain tersebut ada, Anda perlu mengatur DNS di *Cloudflare Dashboard*:
- Buka Menu DNS pada domain `easydigi.web.id`.
- Tambahkan **Record tipe CNAME**. Set kolom Name menjadi `supremetiktoktemplate2026`, lalu arahkan *Target* ke alias Cloudflare Pages Anda (contoh: `easydigi.pages.dev`).

*(Alternatif: Cloudflare Pages > Custom Domains > Add Custom Domain: supremetiktoktemplate2026.easydigi.web.id)*

**Langkah 2: Menyiapkan Halaman Subdomain di Kode Next.js**
Cara framework Anda mendeteksinya sangat cerdas. Anda dapat menangkapnya dalam dua cara:

**Opsi A (Otomatis & Dinamis):**
Biarkan saja! Saat ada yang mengunjungi subdomain tersebut, komponen `/src/app/sites/[domain]/page.tsx` akan membaca bahwa parameter `domain` bernilai `supremetiktoktemplate2026`, dan Anda dapat menggunakan logika if-else/fetch-dari-database untuk meladeninya.

**Opsi B (Membuat Halaman / Tampilan Khusus dan Spesifik):**
Jika Anda menginginkan desain spesifik khusus dan eksklusif HANYA untuk subdomain itu, cukup buat folder baru bernama sama dengan subdomainnya:
1. Buat folder: `src/app/sites/supremetiktoktemplate2026/`
2. Buat file: `src/app/sites/supremetiktoktemplate2026/page.tsx`
3. Ketikkan kode halaman yang Anda inginkan (misal: Halaman Checkout Supreme Tiktok Template).
4. Selesai! `Middleware` langsung mencocokkan route *supremetiktoktemplate2026* ke folder tersebut dengan absolut dan menunggangi SEO yang ada secara instan.

---

## ⭐ Kesimpulan Arsitektural
Proyek ini mengakhiri kewajiban mengurus kode (*codebase*) yang berantakan dan platform tersebar untuk ragam produk. **EASY DIGI** memuat semua produk jualan digital Anda dalam satu genggaman performa ekstrem!
