import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Clock, Shield } from 'lucide-react';
import { useLang } from '../context/LangContext';

const allPlaces = [
  { name: 'Amber Fort', nameHi: 'आमेर किला', city: 'Jaipur', cat: 'forts', rating: 4.8, time: '9AM-5PM', emoji: '🏰', color: '#E9C46A', desc: 'A majestic fort with stunning architecture and panoramic views of the Aravalli hills.' },
  { name: 'City Palace', nameHi: 'सिटी पैलेस', city: 'Udaipur', cat: 'forts', rating: 4.7, time: '9:30AM-5:30PM', emoji: '🏛️', color: '#F4A261', desc: 'A magnificent complex of palaces overlooking Lake Pichola.' },
  { name: 'Mehrangarh Fort', nameHi: 'मेहरानगढ़ किला', city: 'Jodhpur', cat: 'forts', rating: 4.9, time: '9AM-5PM', emoji: '🏯', color: '#264653', desc: 'One of the largest forts in India, perched 400 feet above the city.' },
  { name: 'Hawa Mahal', nameHi: 'हवा महल', city: 'Jaipur', cat: 'forts', rating: 4.5, time: '9AM-4:30PM', emoji: '🕌', color: '#E76F51', desc: 'The iconic Palace of Winds with 953 small windows.' },
  { name: 'Lake Pichola', nameHi: 'पिछोला झील', city: 'Udaipur', cat: 'lakes', rating: 4.6, time: 'Open', emoji: '🌊', color: '#2A9D8F', desc: 'An artificial freshwater lake, the heart of Udaipur city.' },
  { name: 'Pushkar Temple', nameHi: 'पुष्कर मंदिर', city: 'Pushkar', cat: 'temples', rating: 4.4, time: '6AM-8PM', emoji: '🛕', color: '#E9C46A', desc: 'One of the very few Brahma temples in the world.' },
  { name: 'Johari Bazaar', nameHi: 'जौहरी बाज़ार', city: 'Jaipur', cat: 'markets', rating: 4.3, time: '10AM-8PM', emoji: '🛍️', color: '#C75B39', desc: 'Famous market for traditional Rajasthani jewelry and textiles.' },
  { name: 'Sam Sand Dunes', nameHi: 'सैम रेत के टीले', city: 'Jaisalmer', cat: 'allPlaces', rating: 4.7, time: 'Sunset tours', emoji: '🏜️', color: '#DDA15E', desc: 'Experience the Thar Desert with camel safaris and cultural performances.' },
];

export default function Explore() {
  const [tab, setTab] = useState('allPlaces');
  const [search, setSearch] = useState('');
  const { t, lang } = useLang();
  const navigate = useNavigate();

  const tabs = [
    { key: 'allPlaces', label: t('allPlaces') },
    { key: 'forts', label: t('forts') },
    { key: 'temples', label: t('temples') },
    { key: 'markets', label: t('markets') },
    { key: 'lakes', label: t('lakes') },
  ];

  const filtered = allPlaces.filter(p => {
    const matchTab = tab === 'allPlaces' || p.cat === tab;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.city.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="screen">
      <div className="header">
        <h1>{t('explore')}</h1>
        <div className="header-sub">{t('nearbyPlaces')}</div>
      </div>

      <div className="search-bar">
        <Search size={18} color="#adb5bd" />
        <input placeholder={t('search')} value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Map placeholder */}
      <div className="map-placeholder">
        <MapPin size={28} />
        <span>Interactive Map View</span>
        <span style={{ fontSize: 11, opacity: 0.7 }}>Real-time tourist tracking</span>
      </div>

      <div className="tabs">
        {tabs.map(tb => (
          <button key={tb.key} className={`tab ${tab === tb.key ? 'active' : ''}`} onClick={() => setTab(tb.key)}>
            {tb.label}
          </button>
        ))}
      </div>

      {filtered.map((p, i) => (
        <div key={i} className="card fade-in-up" style={{ animationDelay: `${i * 0.05}s`, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 70, height: 70, borderRadius: 14, background: `linear-gradient(135deg, ${p.color}50, ${p.color}90)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, flexShrink: 0 }}>
            {p.emoji}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <h4 style={{ fontSize: 14, fontWeight: 700 }}>{lang === 'hi' ? p.nameHi : p.name}</h4>
              <span className="badge badge-success" style={{ fontSize: 10 }}>
                <Shield size={10} /> {t('safeZone')}
              </span>
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={10} /> {p.city}
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Star size={10} fill="#F4A261" color="#F4A261" /> {p.rating}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Clock size={10} /> {p.time}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
