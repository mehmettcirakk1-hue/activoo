'use client';

import { useState, useEffect } from 'react';

const categories = [
  { id: 'tekne', icon: '⛵', label: 'Tekne Turu' },
  { id: 'ozel-tekne', icon: '🚤', label: 'Özel Tekne' },
  { id: 'dalis', icon: '🤿', label: 'Dalış' },
  { id: 'meis', icon: '🏝️', label: 'Meis Adası' },
  { id: 'safari', icon: '🚙', label: 'Jeep Safari' },
];

export default function Header() {
  const [searchHidden, setSearchHidden] = useState(false);
  const [activeCat, setActiveCat] = useState<string | null>(null);

  useEffect(() => {
    let hidden = false;
    const handleScroll = () => {
      const sy = window.scrollY;
      if (!hidden && sy > 20) { setSearchHidden(true); hidden = true; }
      else if (hidden && sy === 0) { setSearchHidden(false); hidden = false; }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: '#fff', borderBottom: '1px solid #e0ecef' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, padding: '0 28px', borderBottom: '1px solid #e0ecef' }}>
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 700, color: '#0099aa', cursor: 'pointer' }}>
          activo<span style={{ color: '#0d1f2d' }}>.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button style={{ background: 'none', border: '1px solid #e0ecef', borderRadius: 20, padding: '6px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#0d1f2d' }}>Giriş Yap</button>
          <button style={{ background: '#0d1f2d', border: 'none', borderRadius: 20, padding: '6px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#fff' }}>Kaydol</button>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'center', borderBottom: '1px solid #e0ecef' }}>
        {categories.map(cat => (
          <div key={cat.id} onClick={() => setActiveCat(cat.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '12px 24px', cursor: 'pointer', borderBottom: activeCat === cat.id ? '2px solid #0d1f2d' : '2px solid transparent' }}>
            <span style={{ fontSize: 22, opacity: activeCat === cat.id ? 1 : 0.45 }}>{cat.icon}</span>
            <span style={{ fontSize: 11, fontWeight: activeCat === cat.id ? 700 : 500, color: activeCat === cat.id ? '#0d1f2d' : '#6b8a99' }}>{cat.label}</span>
          </div>
        ))}
      </div>
      {!searchHidden && (
        <div style={{ padding: '12px 0 16px' }}>
          <div style={{ maxWidth: 780, margin: '0 auto', display: 'flex', alignItems: 'center', border: '1px solid #e0ecef', borderRadius: 50, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', background: '#fff' }}>
            <div style={{ flex: 1, padding: '10px 20px', cursor: 'pointer' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: '#0d1f2d' }}>LOKASYON</div>
              <div style={{ fontSize: 14, color: '#6b8a99', marginTop: 2 }}>Kaş, Antalya</div>
            </div>
            <div style={{ width: 1, height: 40, background: '#e0ecef' }} />
            <div style={{ flex: 1, padding: '10px 20px', cursor: 'pointer' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: '#0d1f2d' }}>TARİH</div>
              <div style={{ fontSize: 14, color: '#6b8a99', marginTop: 2 }}>Ne zaman?</div>
            </div>
            <div style={{ width: 1, height: 40, background: '#e0ecef' }} />
            <div style={{ flex: 1, padding: '10px 20px', cursor: 'pointer' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: '#0d1f2d' }}>KİŞİ SAYISI</div>
              <div style={{ fontSize: 14, color: '#6b8a99', marginTop: 2 }}>Misafir ekleyin</div>
            </div>
            <button style={{ width: 44, height: 44, borderRadius: '50%', background: '#0099aa', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer', margin: 6 }}>🔍</button>
          </div>
        </div>
      )}
    </nav>
  );
}