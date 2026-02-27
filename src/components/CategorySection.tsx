'use client';

const activities = {
  tekne: [
    { title: 'Kekova Günübirlik Tekne Turu', provider: 'Deniz Yıldızı Teknesi', price: '€45', rating: '4.9', reviews: 128, badge: 'Popüler', color: 'linear-gradient(160deg,#0d3a4a,#0099aa)' },
    { title: 'Kekova & Üçağız Tekne Turu', provider: 'Blue Voyage Kaş', price: '€50', rating: '4.8', reviews: 89, color: 'linear-gradient(160deg,#0a2a3a,#1a6a8a)' },
    { title: 'Kaş Adaları & Mavi Mağara', provider: 'Kekova King', price: '€40', rating: '4.6', reviews: 22, color: 'linear-gradient(160deg,#0d2a1a,#0a5a3a)' },
    { title: 'Büyük Kekova Günübirlik', provider: 'Kaş Mavi Yolculuk', price: '€42', rating: '4.7', reviews: 55, color: 'linear-gradient(160deg,#1a3a2a,#2a7a5a)' },
    { title: 'Tersane Adası & Kekova Koyu', provider: 'Likya Deniz', price: '€45', rating: '4.8', reviews: 43, color: 'linear-gradient(160deg,#2a2a1a,#5a5a2a)' },
  ],
  'ozel-tekne': [
    { title: 'Özel Tekne — 8 Kişilik', provider: 'Kaş Yat Charter', price: '€320', rating: '5.0', reviews: 14, badge: 'Popüler', color: 'linear-gradient(160deg,#1a1a3a,#3a3a8a)' },
    { title: 'Lüks Gulet — 12 Kişilik', provider: 'Blue Dream Yachting', price: '€550', rating: '4.9', reviews: 8, color: 'linear-gradient(160deg,#0a1a2a,#1a4a6a)' },
    { title: 'Sürat Teknesi — Günlük', provider: 'Adrenalin Marine', price: '€280', rating: '4.7', reviews: 19, color: 'linear-gradient(160deg,#1a2a3a,#2a5a7a)' },
    { title: 'Yelkenli — Günbatımı Turu', provider: 'Sail Kaş', price: '€180', rating: '4.8', reviews: 31, color: 'linear-gradient(160deg,#0d2a3a,#2a6a8a)' },
  ],
  dalis: [
    { title: 'Başlangıç Dalış Kursu', provider: 'Kaş Diving Center', price: '€55', rating: '4.8', reviews: 64, badge: 'Popüler', color: 'linear-gradient(160deg,#0a2a1a,#0a6a4a)' },
    { title: 'İleri Seviye Cave Dalış', provider: 'Deep Blue Kaş', price: '€80', rating: '4.9', reviews: 41, color: 'linear-gradient(160deg,#0a1a2a,#0a4a6a)' },
    { title: 'PADI Open Water Sertifika', provider: 'Aqua Sport Kaş', price: '€290', rating: '4.7', reviews: 27, color: 'linear-gradient(160deg,#1a2a1a,#2a6a3a)' },
    { title: 'Şnorkel Safari — Tekne ile', provider: 'Kaş Sea Adventures', price: '€35', rating: '4.6', reviews: 52, color: 'linear-gradient(160deg,#0d1a2a,#1a4a5a)' },
  ],
  meis: [
    { title: 'Meis Adası Günübirlik Feribot', provider: 'Meis Express', price: '€25', rating: '5.0', reviews: 18, badge: 'Popüler', color: 'linear-gradient(160deg,#1a2a0a,#4a6a1a)' },
    { title: 'Meis Adası + Mağara Turu', provider: 'Likya Feribot', price: '€35', rating: '4.8', reviews: 29, color: 'linear-gradient(160deg,#2a1a0a,#6a4a1a)' },
    { title: 'Meis Adası Akşam Turu', provider: 'Sunset Kaş', price: '€30', rating: '4.9', reviews: 11, color: 'linear-gradient(160deg,#0a2a2a,#1a5a5a)' },
  ],
  safari: [
    { title: 'Jeep Safari & Saklıkent Kanyonu', provider: 'Kaş Adventure', price: '€40', rating: '4.7', reviews: 31, badge: 'Yeni', color: 'linear-gradient(160deg,#2a1a0a,#7a4a1a)' },
    { title: 'Likya Yolu & Köy Turu', provider: 'Off Road Kaş', price: '€45', rating: '4.8', reviews: 24, color: 'linear-gradient(160deg,#1a2a0a,#3a5a1a)' },
    { title: 'Tam Gün Dağ & Deniz Safari', provider: 'Wild Kaş Tours', price: '€55', rating: '4.9', reviews: 17, color: 'linear-gradient(160deg,#2a0a0a,#6a2a1a)' },
    { title: 'Çukurbağ Yarımadası Turu', provider: 'Kaş Explorer', price: '€38', rating: '4.6', reviews: 9, color: 'linear-gradient(160deg,#1a1a0a,#4a4a1a)' },
  ],
};

const catList = [
  { id: 'tekne', icon: '⛵', label: 'Tekne Turları' },
  { id: 'ozel-tekne', icon: '🚤', label: 'Özel Tekne Kiralama' },
  { id: 'dalis', icon: '🤿', label: 'Dalış' },
  { id: 'meis', icon: '🏝️', label: 'Meis Adası' },
  { id: 'safari', icon: '🚙', label: 'Jeep Safari' },
];

function ActivityCard({ item }: { item: typeof activities.tekne[0] }) {
  const [liked, setLiked] = useState(false);

  return (
    <div style={{ flexShrink: 0, width: 220, cursor: 'pointer' }}>
      <div style={{
        width: 220, height: 220, borderRadius: 14,
        background: item.color, position: 'relative',
        marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 56,
      }}>
        {item.badge && (
          <div style={{
            position: 'absolute', top: 10, left: 10,
            background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)',
            fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 20, color: '#0d1f2d',
          }}>{item.badge}</div>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
          style={{
            position: 'absolute', top: 10, right: 10,
            width: 30, height: 30, borderRadius: '50%',
            background: 'rgba(255,255,255,0.88)', border: 'none',
            cursor: 'pointer', fontSize: 16,
            color: liked ? '#ff6b4a' : '#222',
          }}
        >{liked ? '♥' : '♡'}</button>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#0d1f2d', marginBottom: 2 }}>{item.title}</div>
      <div style={{ fontSize: 12, color: '#6b8a99', marginBottom: 3 }}>{item.provider}</div>
      <div style={{ fontSize: 13, color: '#0d1f2d', marginBottom: 2 }}>
        Başlangıç fiyatı <strong>{item.price}</strong> /kişi
      </div>
      <div style={{ fontSize: 12, fontWeight: 600, color: '#0d1f2d' }}>
        ★ {item.rating} <span style={{ color: '#6b8a99', fontWeight: 400 }}>({item.reviews})</span>
      </div>
    </div>
  );
}

import { useState } from 'react';

export default function CategorySections() {
  return (
    <div style={{ padding: '8px 0 60px' }}>
      {catList.map(cat => (
        <div key={cat.id} style={{ marginBottom: 8, paddingTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '0 24px', marginBottom: 16 }}>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 700, color: '#0d1f2d' }}>
              {cat.icon} {cat.label}
            </h2>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#0d1f2d', textDecoration: 'underline', cursor: 'pointer', textUnderlineOffset: 3 }}>
              Tümünü gör
            </span>
          </div>
          <div style={{
            display: 'flex', gap: 16, overflowX: 'auto',
            padding: '4px 24px 16px', scrollbarWidth: 'none',
          }}>
            {(activities[cat.id as keyof typeof activities] || []).map((item, i) => (
              <ActivityCard key={i} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}