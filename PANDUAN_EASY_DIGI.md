# 📖 Panduan Lengkap Ekosistem Web "EASY DIGI"

Selamat datang di pedoman utama pengoperasian "Rumah Besar" EASY DIGI! Sistem web ini dibangun di atas infrastruktur **Next.js (App Router)** mutakhir dengan arsitektur **Multi-tenant Subdomain Middleware**. 

Dokumen ini akan merangkum seluruh kerangka kerja dan cara gampang memaksimalkannya tanpa menggunakan keahlian programming mendalam.

---

## 🏗️ 1. Konsep "Rumah Besar" & "Rumah Kecil"
Alih-alih mengembangkan puluhan kode web secara terpisah untuk setiap produk, kita memindahkan semua logika pemrosesannya dalam satu direktori tunggal (*Monorepo* lokal).

- **EASY DIGI (Rumah Besar)**: Aplikasi utama yang diinangi di domain utama (`easydigi.web.id`). Ini menjadi sentral pengaturan seluruh mesin SEO otomatis (Robots.txt, Sitemap.xml, dan JSON-LD Schema) maupun estetika global.
- **Produk Digital (Rumah Kecil)**: Halaman-halaman eksklusif yang bertugas menyajikan penawaran mandiri seperti `supremetiktoktemplate2026.easydigi.web.id`. Dijalankan secara dinamis melalui middleware.

Keuntungannya: Kapanpun ada produk baru, Anda membagikan kerangka *SEO-rating* raksasa dari Rumah Besar secara instan!

---

## 🌐 2. Menjalankan Uji Coba Secara Lokal
Saat Anda ingin mengembangkan produk dan ingin melihat hasilnya secara visual:

1. Buka File Explorer Anda, klik kanan folder proyek (EASY DIGI), lalu bukan Terminal/PowerShell.
2. Ketikkan: `npm run dev`
3. Buka browser, lalu ketik `http://localhost:3000` (untuk halaman root).
4. Untuk mengetes subdomain produk (contoh produk bernama "pelacak), ketikkan `http://pelacak.localhost:3000`.

*Catatan: Browser modern (contoh: Chrome) mendukung nama virtual *.localhost* secara otomatis.*

---

## 🛠️ 3. Menambahkan Subdomain Baru (Tutorial)
Langkah-langkah di bawah ini merupakan proses baku (SOP) ketika Anda merintis sebuah "Rumah Kecil" baru untuk produk digital masa depan Anda.

Ada **dua cara** untuk membuat subdomain baru: Menggunakan *Auto-Site Builder* yang praktis, atau Integrasi Manual bagi Anda yang butuh kustomisasi radikal.

### Cara 1: Menggunakan Auto-Site Builder (Tercepat)
1. Pastikan server lokal berjalan (`npm run dev`).
2. Buka **`http://localhost:3000/admin/builder`** di browser Anda.
3. Isi kolom yang disediakan (Nama Subdomain, Judul, Harga, dll).
4. Klik **Generate Website Sekarang**. Otomatis folder fisik & kode untuk produk Anda akan dibuatkan oleh sistem.
5. Anda bisa langsung melewati Langkah B di bawah dan menuju Cloudflare DNS & GitHub Desktop Push.

### Cara 2: Integrasi Manual (Bagi Developer / Kustomisasi Khusus)
Jika Anda adalah pihak ketiga atau butuh kustomisasi tingkat tinggi dari awal, arsitektur ini tetap sangat *friendly* terhadap integrasi manual. Anda bisa memasukkan kerangka kerja Next.js / React Anda sendiri ke dalam folder routing tanpa diblokir oleh Builder!

**CONTOH KASUS:** Anda ingin meluncurkan _"Panduan SEO 2026"_ di `panduanseo.easydigi.web.id`.

#### Langkah A: Konfigurasi Cloudflare DNS
1. Masuk ke **Cloudflare Dashboard** Anda dan buka domain `easydigi.web.id`.
2. Masuk ke tab **DNS > Records**.
3. Klik **Add Record**, pilih tipe **CNAME**.
4. Di bagian *Name (Name)*, ketik **`panduanseo`**.
5. Di bagian *Target*, isi dengan alias sistem Cloudflare Pages milik Rumah Besar (misal, _easydigi.pages.dev_). 
6. Pastikan opsi *Proxy (Awan oranye)* menyala aktif, lalu klik Simpan.

### Langkah B: Menyiapkan File di Kode Proyek
Buka aplikasi pengeditan kode Anda (misal: Visual Studio Code).
1. Arahkan *file explorer* di sebelah kiri menu menuju folder: `src/app/sites/`.
2. Klik kanan pada folder `sites/` dan buat sebuah **folder baru** dengan nama identik persis seperti teks subdomain Anda: `panduanseo`. 
3. Di dalam folder `panduanseo` baru Anda itu, buat file baru wajib bernama `page.tsx`.

### Langkah C: Memasukkan Kode Basis 
Buka file `page.tsx` pada folder baru produk tersebut, lalu tulis kode dasar antarmukanya. Anda bisa meniru kerangka dasar standar berestetika *Glassmorphism* berikut:

```tsx
import { Metadata } from "next";

// Konfigurasi SEO Khusus Subdomain Ini (Wajib)
export const metadata: Metadata = {
  title: "Panduan SEO Terbalik 2026",
  description: "Bongkar rahasia mesin pencari dan posisikan produk digital Anda di rank 1 langsung dari EASY DIGI.",
};

export default function ProdukPanduanSeo() {
  return (
    <main className="subdomain-container">  {/* Menggunakan layout fluid otomatis */}
      <div className="glass-panel text-center animate-fade-in" style={{ borderColor: "#8b5cf6" }}>
        
        {/* Judul Hero Banner */}
        <h1 className="gradient-text">Panduan SEO 2026</h1>
        
        {/* Teks Deskripsi */}
        <p style={{ marginTop: "1.5rem", opacity: 0.9 }}>
          Selamat datang di portal e-course revolusioner EASY DIGI.
        </p>
        
        {/* Tombol Call-To-Action Bebas Kustom */}
        <button style={{ marginTop: "2rem", padding: "1rem 2rem", borderRadius: "8px", background: "var(--primary)", border: "none", color: "white", cursor: "pointer"}}>
          Akses Sekarang
        </button>

      </div>
    </main>
  );
}
```

**Selesai!** Jika Anda pergi ke Terminal Github Desktop, mengeklik `Commit to main` dan melakukan `Push`, Cloudflare Pages akan langsung me-refresh infrastruktur otomatis. Anda pun bisa mengakses `panduanseo.easydigi.web.id` secara _online_ diseluruh dunia!

---

## ☁️ 4. Deploying Ke Cloudflare Pages (Info Teknis)
Proyek ini mengusung standarisasi Cloudflare Pages melalui protokol Next.js Edge. 
Selalu pastikan beberapa poin ini terisi ketika mengkonfigurasi project EASY DIGI di dasbor _Cloudflare Pages_:

* **Framework Preset:** `Next.js`
* **Environment Variable:** `NEXT_PUBLIC_ROOT_DOMAIN` harus dipasang dan memiliki Value `easydigi.web.id`. Hal ini adalah instrumen krusial bagi file [_middleware.ts_] mendeteksi pemisahan root dan web pecahannya!

Sistem dibangun khusus menggunakan modul dasar tanpa campur tangan `Tailwind CSS` (hanya `globals.css` Vanilla) untuk memaksimalkan ukuran minimal (Lightning load). Segala *tag meta*, OpenGraph meta, dan _JSON-Linked Data_ terintegrasi mandiri dan disebarkan seefektif mungkin bagi laba-laba pencari Google *(Crawlers)* dan *AI Agent Search (Perplexity/ChatGPT)*. 

Tidak peduli sepadat apa produk Anda nanti, **EASY DIGI mengunci Anda di performa tertinggi tiada henti!** 🚀
