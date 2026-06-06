export default function Home() {
  return (
    <main className="container flex-col items-center justify-center animate-fade-in" style={{ minHeight: "100vh", display: "flex", paddingTop: "4rem", paddingBottom: "4rem" }}>
      <header className="text-center mb-4">
        <h1 className="gradient-text" style={{ fontSize: "3.5rem", fontWeight: "800", marginBottom: "1rem" }}>
          EASY DIGI
        </h1>
        <p style={{ fontSize: "1.25rem", color: "var(--foreground)", opacity: 0.8, maxWidth: "700px", margin: "0 auto", lineHeight: "1.8" }}>
          Pusat ekosistem berkinerja tinggi untuk mengelola seluruh produk digital Anda dalam satu arsitektur terpadu. Sangat cepat, modern, dan dirancang mutlak untuk menduduki peringkat atas mesin pencari konvensional serta menaklukkan teknologi Artificial Intelligence.
        </p>
      </header>

      <section className="glass-panel text-center mt-4" style={{ width: "100%", maxWidth: "800px" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>Arsitektur Bisnis Digital Terpusat</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Lightning Fast</h3>
            <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", opacity: 0.8 }}>Waktu muat instan untuk memastikan konversi tinggi di semua perangkat.</p>
          </div>
          <div className="feature-card">
            <h3>🤖 AI & SEO Ready</h3>
            <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", opacity: 0.8 }}>Siap diindeks secara mutlak oleh AI search engines dan Google.</p>
          </div>
          <div className="feature-card">
            <h3>🌐 Multi-Tenant Subdomain</h3>
            <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", opacity: 0.8 }}>Secara otomatis mengerahkan produk ke "rumah kecil" subdomain independen.</p>
          </div>
          <div className="feature-card">
            <h3>📱 Fluid & Mobile First</h3>
            <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", opacity: 0.8 }}>Aksesibilitas prima dari smartphone hingga desktop ultra-wide.</p>
          </div>
        </div>
      </section>
      
      <footer style={{ marginTop: "4rem", opacity: 0.6, fontSize: "0.9rem" }}>
        <p>&copy; {new Date().getFullYear()} EASY DIGI. Infrastruktur Pusat Produk Digital Terskalakan.</p>
      </footer>
    </main>
  );
}
