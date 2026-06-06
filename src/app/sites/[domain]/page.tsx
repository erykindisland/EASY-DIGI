import { notFound } from "next/navigation";

export default async function SubdomainPage({
  params,
}: {
  params: { domain: string };
}) {
  const { domain } = await params;

  // Render dummy subdomain page
  return (
    <main className="subdomain-container">
      <div className="glass-panel text-center">
        <h1 className="gradient-text">Selamat Datang di {domain}</h1>
        <p>Ini adalah subdomain dinamis yang di-render melalui Next.js Edge Middleware.</p>
        <div className="feature-grid" style={{ marginTop: "2rem" }}>
          <div className="feature-card">SEO Optimized</div>
          <div className="feature-card">Lightning Fast</div>
        </div>
      </div>
    </main>
  );
}
