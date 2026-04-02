import { useNavigate } from 'react-router-dom';
import { Shield, AlertTriangle, MapPin, Phone, Navigation, Heart, ShoppingBag, Users, ChevronRight } from 'lucide-react';
import { useLang } from '../context/LangContext';

const places = [
  { name: 'Amber Fort', nameHi: 'आमेर किला', city: 'Jaipur', color: '#E9C46A', emoji: '🏰' },
  { name: 'City Palace', nameHi: 'सिटी पैलेस', city: 'Udaipur', color: '#F4A261', emoji: '🏛️' },
  { name: 'Mehrangarh Fort', nameHi: 'मेहरानगढ़ किला', city: 'Jodhpur', color: '#264653', emoji: '🏯' },
  { name: 'Hawa Mahal', nameHi: 'हवा महल', city: 'Jaipur', color: '#E76F51', emoji: '🕌' },
  { name: 'Lake Pichola', nameHi: 'पिछोला झील', city: 'Udaipur', color: '#2A9D8F', emoji: '🌊' },
];

const alerts = [
  { type: 'warning', text: 'High crowd density near Hawa Mahal', textHi: 'हवा महल के पास भारी भीड़' },
  { type: 'info', text: 'Road closure: MI Road till 6 PM', textHi: 'सड़क बंद: MI रोड शाम 6 बजे तक' },
];

export default function Home() {
  const navigate = useNavigate();
  const { t, lang, setLang } = useLang();

  const features = [
    { icon: '🆘', label: t('sosBtn'), color: '#FEE2E5', to: '/sos' },
    { icon: '🗺️', label: t('digitalGuide'), color: '#D1ECF1', to: '/explore' },
    { icon: '⚠️', label: t('fraudAlert'), color: '#FFF3CD', to: '/fraud' },
    { icon: '📝', label: t('complaints'), color: '#E8DAEF', to: '/complaints' },
    { icon: '🎨', label: t('localArtisans'), color: '#F5E6CC', to: '/artisans' },
    { icon: '📞', label: t('emergency'), color: '#FEE2E5', to: '/emergency' },
    { icon: '👤', label: t('verifiedGuides'), color: '#D4EDDA', to: '/guides' },
    { icon: '🪪', label: t('digitalId'), color: '#D1ECF1', to: '/profile' },
  ];

  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={20} /> DIGI KAWACH
            </h1>
            <div className="header-sub">{t('tagline')}</div>
          </div>
          <div className="lang-toggle">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'hi' ? 'active' : ''} onClick={() => setLang('hi')}>हिं</button>
          </div>
        </div>
      </div>

      {/* Safety Status */}
      <div className="status-pill">
        <div className="dot" />
        {t('safetyStatus')}
      </div>

      {/* Quick Actions */}
      <div className="section-title">{t('quickActions')}</div>
      <div className="feature-grid">
        {features.map((f, i) => (
          <div key={i} className="feature-item fade-in-up" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => navigate(f.to)}>
            <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
            <span>{f.label}</span>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="section-title">
        <AlertTriangle size={16} /> {t('safetyAlerts')}
      </div>
      {alerts.map((a, i) => (
        <div key={i} className={`alert-card ${a.type}`}>
          <span>{a.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
          <div>
            <strong style={{ fontSize: 13 }}>{lang === 'hi' ? a.textHi : a.text}</strong>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>2 min ago</div>
          </div>
        </div>
      ))}

      {/* Nearby Places */}
      <div className="section-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MapPin size={16} /> {t('nearbyPlaces')}
        </span>
        <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/explore')}>
          View All <ChevronRight size={14} style={{ verticalAlign: 'middle' }} />
        </span>
      </div>
      <div className="h-scroll">
        {places.map((p, i) => (
          <div key={i} className="place-card" onClick={() => navigate('/explore')}>
            <div className="place-card-img" style={{ background: `linear-gradient(135deg, ${p.color}40, ${p.color}80)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50 }}>
              {p.emoji}
              <div className="safety-badge safe">{t('safeZone')}</div>
            </div>
            <div className="place-card-info">
              <h4>{lang === 'hi' ? p.nameHi : p.name}</h4>
              <p style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={10} /> {p.city}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
