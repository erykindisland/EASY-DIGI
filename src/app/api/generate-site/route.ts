import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    // Keamanan: Hanya izinkan eksekusi di environment lokal (development)
    if (process.env.NODE_ENV !== 'development') {
      return NextResponse.json(
        { error: 'Fitur Generator ini hanya bisa dijalankan di lingkungan Lokal (Development).' },
        { status: 403 }
      );
    }

    const data = await req.json();
    const { subdomain, title, description, price, features } = data;

    if (!subdomain || !title) {
      return NextResponse.json(
        { error: 'Subdomain dan Title wajib diisi.' },
        { status: 400 }
      );
    }

    // Format nama subdomain (lowercase, ganti spasi dengan strip)
    const formattedSubdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '-');

    // Tentukan path ke direktori sites
    // process.cwd() menunjuk ke root dari proyek Next.js
    const sitesPath = path.join(process.cwd(), 'src', 'app', 'sites', formattedSubdomain);

    // Cek apakah folder subdomain sudah ada
    if (fs.existsSync(sitesPath)) {
      return NextResponse.json(
        { error: `Subdomain '${formattedSubdomain}' sudah ada!` },
        { status: 409 }
      );
    }

    // Buat folder fisik untuk subdomain
    fs.mkdirSync(sitesPath, { recursive: true });

    // Menyusun fitur HTML misal jika ada list
    const featuresList = features 
      ? features.split(',').map((f: string) => f.trim()).filter((f: string) => f)
      : ['Akses Lifetime', 'Full Support', 'Update Berkala'];

    // Template kode untuk page.tsx
    const pageTemplate = `import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${title} | EASY DIGI',
  description: '${description}',
};

export default function SubdomainGeneratedPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '4rem 2rem', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
          ${title}
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#4B5563', marginBottom: '2rem' }}>
          ${description}
        </p>
        
        <div style={{ backgroundColor: '#F3F4F6', borderRadius: '1rem', padding: '2rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#2563EB', marginBottom: '0.5rem' }}>
            Rp ${Number(price).toLocaleString('id-ID')}
          </h2>
          <p style={{ color: '#6B7280', marginBottom: '1.5rem' }}>Harga Spesial Hari Ini</p>
          <a 
             href="#" 
             style={{ display: 'inline-block', backgroundColor: '#2563EB', color: 'white', fontWeight: 'bold', padding: '1rem 3rem', borderRadius: '9999px', textDecoration: 'none', transition: 'background-color 0.2s' }}
          >
            Beli Sekarang
          </a>
        </div>

        <div style={{ textAlign: 'left' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Fitur yang Anda Dapatkan:</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            ${featuresList.map((f: string) => `
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', backgroundColor: 'white', padding: '1rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ color: '#10B981', display: 'flex' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span style={{ fontWeight: '500' }}>${f}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </main>
  );
}
`;

    // Buat file page.tsx
    const filePath = path.join(sitesPath, 'page.tsx');
    fs.writeFileSync(filePath, pageTemplate);

    return NextResponse.json({ 
      success: true, 
      message: `Berhasil membuat subdomain: ${formattedSubdomain}`,
      path: sitesPath
    });
    
  } catch (error: any) {
    console.error('Error generating site:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem saat membuat website.' },
      { status: 500 }
    );
  }
}
