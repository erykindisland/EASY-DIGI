'use client';

import React, { useState } from 'react';

export default function BuilderPage() {
  const [formData, setFormData] = useState({
    subdomain: '',
    title: '',
    description: '',
    price: '',
    features: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{type: 'success'|'error'|'', message: string}>({ type: '', message: '' });
  const [generatedUrl, setGeneratedUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    setGeneratedUrl('');

    try {
      const res = await fetch('/api/generate-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await res.json();
      
      if (!res.ok) {
        throw new Error(result.error || 'Terjadi kesalahan saat memproses.');
      }

      setStatus({ type: 'success', message: result.message });
      // Construct Local URL for previewing: http://[subdomain].localhost:3000
      const sub = formData.subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      setGeneratedUrl(`http://${sub}.localhost:3000`);
      
    } catch (error: any) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '0.5rem',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    color: 'inherit',
    marginBottom: '1rem',
    fontFamily: 'inherit',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '600',
    fontSize: '0.9rem'
  };

  return (
    <div className="subdomain-container">
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px' }}>
        <h1 className="gradient-text text-center">Auto-Site Builder</h1>
        <p className="text-center mb-4" style={{ opacity: 0.8 }}>
          Buat website produk baru Anda secara instan dalam 1 klik.
        </p>

        {status.message && (
          <div style={{
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem',
            backgroundColor: status.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
            border: `1px solid ${status.type === 'success' ? '#10B981' : '#EF4444'}`,
            color: status.type === 'success' ? '#10B981' : '#EF4444',
            textAlign: 'center'
          }}>
            {status.message}
            {generatedUrl && (
              <div style={{ marginTop: '0.5rem' }}>
                <a href={generatedUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 'bold' }}>
                  Buka Web Baru Anda: {generatedUrl}
                </a>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
          <div>
            <label style={labelStyle}>Nama Subdomain (URL)</label>
            <div style={{ display: 'flex', alignItems: 'center', ...inputStyle, padding: 0, overflow: 'hidden' }}>
              <input 
                type="text" 
                name="subdomain" 
                placeholder="contoh: kelas-master" 
                value={formData.subdomain}
                onChange={handleChange}
                style={{ flex: 1, border: 'none', background: 'transparent', color: 'inherit', padding: '0.75rem 1rem', outline: 'none', fontFamily: 'inherit' }}
                required
              />
              <span style={{ paddingRight: '1rem', color: 'rgba(255, 255, 255, 0.5)', userSelect: 'none' }}>.easydigi.com</span>
            </div>
          </div>

          <div>
            <label style={labelStyle}>Judul / Headline Produk</label>
            <input 
              type="text" 
              name="title" 
              placeholder="contoh: Kelas Master AI 2026" 
              value={formData.title}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Harga Produk (Rp)</label>
            <input 
              type="number" 
              name="price" 
              placeholder="contoh: 150000" 
              value={formData.price}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Deskripsi Singkat</label>
            <textarea 
              name="description" 
              placeholder="Jelaskan produk Anda dalam 1-2 kalimat..." 
              value={formData.description}
              onChange={handleChange}
              style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Fitur-Fitur Utama (Pisahkan dengan koma)</label>
            <textarea 
              name="features" 
              placeholder="contoh: Akses Selamanya, Grup Support VIP, Update Gratis" 
              value={formData.features}
              onChange={handleChange}
              style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '1rem',
              marginTop: '1rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'transform 0.2s',
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
            }}
          >
            {loading ? 'Sedang Membangun Web...' : '🚀 Generate Website Sekarang'}
          </button>
        </form>
      </div>
    </div>
  );
}
