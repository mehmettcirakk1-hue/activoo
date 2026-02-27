'use client';

import { useState } from 'react';

const ftData: Record<string, { t: string; s: string }[]> = {
  populer: [
    { t: 'Kekova Tekne Turu', s: 'Çok Satan' },
    { t: 'Kaş Dalış Kursu', s: 'Başlangıç' },
    { t: 'Meis Adası Günübirlik', s: 'Feribot' },
    { t: 'Jeep Safari & Saklıkent', s: 'Tam Gün' },
    { t: 'Özel Tekne Kiralama', s: '8 Kişilik' },
    { t: 'Kekova & Üçağız Turu', s: '9 Saat' },
    { t: 'Mavi Mağara Turu', s: 'Tekne ile' },
    { t: 'PADI Open Water', s: 'Sertifika' },
    { t: 'Lüks Gulet', s: '12 Kişilik' },
    { t: 'Dağ & Deniz Safari', s: 'Tam Gün' },
    { t: 'Şnorkel Safari', s: 'Tekne ile' },
    { t: 'Meis + Mağara', s: 'Kombine' },
  ],
  tekne: [
    { t: 'Kekova Günübirlik', s: '8 Saat' },
    { t: 'Kekova & Üçağız', s: '9 Saat' },
    { t: 'Kaş Adaları Turu', s: '7 Saat' },
    { t: 'Büyük Kekova Turu', s: '10 Saat' },
    { t: 'Tersane Adası', s: '8 Saat' },
    { t: 'Kalkan & Kaputaş', s: '8 Saat' },
  ],
  ozel: [
    { t: 'Özel Tekne — 8 Kişi', s: 'Günlük' },
    { t: 'Lüks Gulet — 12 Kişi', s: 'Günlük' },
    { t: 'Sürat Teknesi', s: 'Saatlik' },
    { t: 'Yelkenli Turu', s: 'Günbatımı' },
  ],
  dalis: [
    { t: 'Başlangıç Dalış', s: '4 Saat' },
    { t: 'İleri Seviye Cave', s: 'Sabah' },
    { t: 'PADI Open Water', s: '3 Gün' },
    { t: 'Şnorkel Safari', s: 'Yarım Gün' },
  ],
  meis: [
    { t: 'Meis Günübirlik', s: 'Feribot' },
    { t: 'Meis + Mağara', s: 'Kombine' },
    { t: 'Meis Akşam Turu', s: 'Günbatımı' },
  ],
  safari: [
    { t: 'Jeep & Saklıkent', s: 'Tam Gün' },
    { t: 'Likya Yolu Turu', s: 'Tam Gün' },
    { t: 'Dağ & Deniz', s: 'Tam Gün' },
    { t: 'Çukurbağ Turu', s: 'Yarım Gün' },
  ],
};

const tabs = [
  { id: 'populer', label: 'Popüler' },
  { id: 'tekne', label: 'Tekne Turu' },
  { id: 'ozel', label: 'Özel Tekne' },
  { id: 'dalis', label: 'Dalış' },
  { id: 'meis', label: 'Meis Adası' },
  { id: 'safari', label: 'Jeep Safari' },
];

export default function Footer() {
  const [activeTab, setActiveTab] = useState('populer');

  return (
    <footer style={{ borderTop: '1px solid #e0ecef' }}>

      {/* ÜST: Fikirler */}
      <div style={{ padding: '40px 0 32px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 700, color: '#0d1f2d', marginBottom: 20 }}>
            Bir sonraki aktiviteniz için fikirler
          </h3>

          {/* Sekmeler */}
          <div style={{ display: 'flex', borderBottom: '1px solid #e0ecef', overflowX: 'auto', scrollbarWidth: 'none' }}>
            {tabs.map(tab => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '10px 18px', fontSize: 14, fontWeight: activeTab === tab.id ? 700 : 500,
                  color: activeTab === tab.id ? '#0d1f2d' : '#6b8a99',
                  borderBottom: activeTab === tab.id ? '2px solid #0d1f2d' : '2px solid transparent',
                  cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
                }}
              >{tab.label}</div>
            ))}
          </div>
          <div style={{ height: 1, background: '#e0ecef', marginBottom: 24 }} />

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px 16px', marginBottom: 20 }}>
            {(ftData[activeTab] || []).map((item, i) => (
              <div key={i} style={{ cursor: 'pointer', padding: '4px 0' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0d1f2d', marginBottom: 2 }}>{item.t}</div>
                <div style={{ fontSize: 12, color: '#6b8a99' }}>{item.s}</div>
              </div>
            ))}
          </div>

          <button style={{ background: 'none', border: 'none', fontSize: 13, fontWeight: 700, color: '#0d1f2d', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}>
            Daha fazlasını göster ↓
          </button>
        </div>
      </div>

      {/* ALT: Linkler */}
      <div style={{ background: '#f7f7f7', borderTop: '1px solid #e0ecef', padding: '32px 0 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginBottom: 28 }}>
            {[
              { title: 'Destek', links: ['Yardım Merkezi', 'Güvenli Ödeme', 'İptal Politikası', 'Engellilik Desteği', 'İletişim'] },
              { title: 'Operatörler', links: ['Partnerimiz Olun', 'Operatör Kaynakları', 'Komisyon Bilgisi', 'Topluluk Forumu'] },
              { title: 'Activo', links: ['Hakkımızda', 'Basın', 'Kariyer', 'Blog'] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0d1f2d', marginBottom: 14 }}>{col.title}</div>
                {col.links.map(link => (
                  <div key={link} style={{ fontSize: 13, color: '#6b8a99', marginBottom: 10, cursor: 'pointer' }}>{link}</div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: '#e0ecef', marginBottom: 20 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 13, color: '#6b8a99', flex: 1 }}>© 2025 Activo · Kaş, Antalya</div>
            <div style={{ display: 'flex', gap: 8, fontSize: 13, color: '#6b8a99' }}>
              <span style={{ cursor: 'pointer' }}>Gizlilik</span>
              <span>·</span>
              <span style={{ cursor: 'pointer' }}>Kullanım Koşulları</span>
              <span>·</span>
              <span style={{ cursor: 'pointer' }}>Çerezler</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['📷', '📘', '🎵'].map(icon => (
                <div key={icon} style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #e0ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 15 }}>{icon}</div>
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0d1f2d', cursor: 'pointer', padding: '6px 12px', borderRadius: 20, border: '1px solid #e0ecef' }}>
              🌐 TR / TRY
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
}