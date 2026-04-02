import { useState } from 'react';
import { Bell, AlertTriangle, Info, Shield, ChevronRight } from 'lucide-react';
import { useLang } from '../context/LangContext';

const alertsData = [
  { type: 'danger', icon: '🚨', title: 'Pickpocket Alert', titleHi: 'जेबकतरा अलर्ट', desc: 'Multiple reports of pickpocketing near Hawa Mahal area. Keep belongings secure.', descHi: 'हवा महल क्षेत्र में जेबकतरों की कई रिपोर्ट। सामान सुरक्षित रखें।', time: '5 min ago', location: 'Hawa Mahal, Jaipur' },
  { type: 'warning', icon: '⚠️', title: 'High Temperature Alert', titleHi: 'अधिक तापमान अलर्ट', desc: 'Temperature expected to reach 42°C today. Stay hydrated and avoid outdoor activities between 12-3 PM.', descHi: 'आज तापमान 42°C तक पहुँचने की उम्मीद। पानी पीते रहें और दोपहर 12-3 बजे बाहरी गतिविधियों से बचें।', time: '30 min ago', location: 'All Rajasthan' },
  { type: 'info', icon: 'ℹ️', title: 'Festival Traffic Advisory', titleHi: 'त्योहार यातायात सलाह', desc: 'Gangaur festival procession on MI Road. Expected delays of 30-45 minutes.', descHi: 'गणगौर उत्सव जुलूस MI रोड पर। 30-45 मिनट की देरी की उम्मीद।', time: '1 hour ago', location: 'MI Road, Jaipur' },
  { type: 'warning', icon: '🐒', title: 'Wildlife Caution', titleHi: 'वन्यजीव सावधानी', desc: 'Monkey activity reported near Galtaji Temple. Do not carry food openly.', descHi: 'गलताजी मंदिर के पास बंदरों की गतिविधि। खुले में खाना न ले जाएं।', time: '2 hours ago', location: 'Galtaji, Jaipur' },
  { type: 'info', icon: '🏗️', title: 'Restoration Work', titleHi: 'जीर्णोद्धार कार्य', desc: 'Partial area of Nahargarh Fort closed for restoration. West wing not accessible.', descHi: 'नाहरगढ़ किले का आंशिक क्षेत्र जीर्णोद्धार के लिए बंद। पश्चिमी भाग सुलभ नहीं।', time: '3 hours ago', location: 'Nahargarh Fort, Jaipur' },
];

export default function Alerts() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? alertsData : alertsData.filter(a => a.type === filter);

  return (
    <div className="screen">
      <div className="header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={20} /> {t('liveAlerts')}
        </h1>
        <div className="header-sub">{t('recentAlerts')}</div>
      </div>

      <div className="tabs">
        {[
          { key: 'all', label: 'All' },
          { key: 'danger', label: 'Critical' },
          { key: 'warning', label: 'Warning' },
          { key: 'info', label: 'Info' },
        ].map(tb => (
          <button key={tb.key} className={`tab ${filter === tb.key ? 'active' : ''}`} onClick={() => setFilter(tb.key)}>
            {tb.label}
          </button>
        ))}
      </div>

      {filtered.map((a, i) => (
        <div key={i} className={`alert-card ${a.type} fade-in-up`} style={{ animationDelay: `${i * 0.08}s`, flexDirection: 'column', gap: 8, cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>{a.icon}</span>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 14 }}>{lang === 'hi' ? a.titleHi : a.title}</strong>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{a.location} &middot; {a.time}</div>
            </div>
            <ChevronRight size={16} color="#999" />
          </div>
          <p style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--text-secondary)', marginLeft: 30 }}>
            {lang === 'hi' ? a.descHi : a.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
