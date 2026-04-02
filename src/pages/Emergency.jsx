import { ArrowLeft, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const contacts = [
  { name: 'Police', nameHi: 'पुलिस', num: '100', emoji: '👮', color: '#1D3557' },
  { name: 'Ambulance', nameHi: 'एम्बुलेंस', num: '108', emoji: '🚑', color: '#E63946' },
  { name: 'Tourist Helpline', nameHi: 'पर्यटक हेल्पलाइन', num: '1363', emoji: '🎒', color: '#2A9D8F' },
  { name: 'Women Helpline', nameHi: 'महिला हेल्पलाइन', num: '1091', emoji: '👩', color: '#E76F51' },
  { name: 'Fire Service', nameHi: 'अग्निशमन सेवा', num: '101', emoji: '🚒', color: '#F4A261' },
  { name: 'Railway Police', nameHi: 'रेलवे पुलिस', num: '1512', emoji: '🚂', color: '#264653' },
  { name: 'Child Helpline', nameHi: 'बाल हेल्पलाइन', num: '1098', emoji: '👶', color: '#E9C46A' },
  { name: 'Road Accident', nameHi: 'सड़क दुर्घटना', num: '1073', emoji: '🚗', color: '#C75B39' },
];

export default function Emergency() {
  const navigate = useNavigate();
  const { t, lang } = useLang();

  return (
    <div className="screen">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ marginTop: 8 }}>{t('emergencyContacts')}</h1>
      </div>

      <div style={{ padding: '8px 0' }}>
        {contacts.map((c, i) => (
          <div key={i} className="emergency-row fade-in-up" style={{ animationDelay: `${i * 0.05}s`, padding: '12px 16px' }}>
            <div className="emergency-icon" style={{ background: `${c.color}20`, fontSize: 24 }}>
              {c.emoji}
            </div>
            <div className="emergency-info" style={{ flex: 1 }}>
              <h4>{lang === 'hi' ? c.nameHi : c.name}</h4>
              <p>{c.num}</p>
            </div>
            <button className="call-btn">
              <Phone size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
