import { Shield, QrCode, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { useLang } from '../context/LangContext';

const travelHistory = [
  { place: 'Amber Fort', placeHi: 'आमेर किला', date: 'Mar 29, 2026', emoji: '🏰', color: '#E9C46A' },
  { place: 'Hawa Mahal', placeHi: 'हवा महल', date: 'Mar 29, 2026', emoji: '🕌', color: '#E76F51' },
  { place: 'City Palace', placeHi: 'सिटी पैलेस', date: 'Mar 28, 2026', emoji: '🏛️', color: '#F4A261' },
  { place: 'Johari Bazaar', placeHi: 'जौहरी बाज़ार', date: 'Mar 28, 2026', emoji: '🛍️', color: '#C75B39' },
];

export default function Profile() {
  const { t, lang } = useLang();

  return (
    <div className="screen">
      <div className="header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Shield size={20} /> {t('digitalTouristId')}
        </h1>
        <div className="header-sub">DIGI YATRA Integrated</div>
      </div>

      {/* ID Card */}
      <div className="id-card fade-in-up">
        <div style={{ position: 'absolute', top: 12, right: 16, display: 'flex', alignItems: 'center', gap: 4 }}>
          <CheckCircle size={12} fill="#2D6A4F" color="white" />
          <span style={{ fontSize: 10, fontWeight: 700, color: '#8FD694' }}>{t('verifiedBadge')}</span>
        </div>
        <div className="id-card-header">
          <div className="id-avatar">JD</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>John Doe</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>Tourist ID: DK-2026-RAJ-4821</div>
          </div>
        </div>
        <div className="id-card-row">
          <span className="label">{t('nationality')}</span>
          <span style={{ fontWeight: 600 }}>India</span>
        </div>
        <div className="id-card-row">
          <span className="label">{t('validTill')}</span>
          <span style={{ fontWeight: 600 }}>Apr 15, 2026</span>
        </div>
        <div className="id-card-row">
          <span className="label">{t('checkIn')}</span>
          <span style={{ fontWeight: 600 }}>Jaipur, Rajasthan</span>
        </div>
        <div className="id-qr">
          <QrCode size={40} color="#1D3557" />
          <span>Scan to Verify</span>
        </div>
      </div>

      {/* Travel History */}
      <div className="section-title">
        <Calendar size={16} /> {t('travelHistory')}
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {travelHistory.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: i < travelHistory.length - 1 ? '1px solid #f0f0f0' : 'none' }} className="fade-in-up" >
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${item.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
              {item.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{lang === 'hi' ? item.placeHi : item.place}</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <MapPin size={10} /> {item.date}
              </div>
            </div>
            <CheckCircle size={18} color="var(--success)" />
          </div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, padding: '8px 16px' }}>
        {[
          { label: 'Places', value: '12', emoji: '📍' },
          { label: 'Days', value: '4', emoji: '📅' },
          { label: 'Safe Score', value: '98%', emoji: '🛡️' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', margin: 0, padding: 14 }}>
            <div style={{ fontSize: 24 }}>{s.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--secondary)', marginTop: 4 }}>{s.value}</div>
            <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
