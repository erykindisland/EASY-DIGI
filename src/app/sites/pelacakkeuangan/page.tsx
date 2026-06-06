import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pelacak Keuangan Pro",
  description: "Aplikasi Pelacak Keuangan terbaik untuk mengontrol arus kas Anda dalam format spreadsheet premium.",
};

export default function PelacakKeuanganPage() {
  return (
    <main className="subdomain-container">
      <div className="glass-panel text-center animate-fade-in" style={{ borderColor: "#34a853" }}>
        <h1 className="gradient-text" style={{ background: "linear-gradient(135deg, #1fa2ff, #12d8fa, #a6ffcb)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Pelacak Keuangan Pro
        </h1>
        <p style={{ marginTop: "1rem", opacity: 0.9 }}>
          Selamat datang di situs eksklusif <strong>Aplikasi Pelacak Keuangan</strong>. <br/>
          Ini adalah rumah kecil (subdomain) yang fokus, didesain berbeda tanpa mengganggu proyek utama <i>EASY DIGI</i>.
        </p>
        
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "rgba(0,0,0,0.2)", borderRadius: "8px" }}>
          <h3>Fitur Utama:</h3>
          <ul style={{ listStyle: "none", marginTop: "1rem" }}>
            <li>✅ Sinkronisasi Otomatis</li>
            <li>✅ Dashboard Cashflow Grafik</li>
            <li>✅ Export PDF & Excel</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
