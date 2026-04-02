import { ArrowLeft, CheckCircle, Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const guides = [
  { name: 'Rajesh Kumar', nameHi: 'राजेश कुमार', lang: 'Hindi, English', area: 'Jaipur', rating: 4.9, reviews: 342, exp: '12 yrs', emoji: '👳', color: '#E9C46A', speciality: 'Fort & Palace Tours' },
  { name: 'Priya Sharma', nameHi: 'प्रिया शर्मा', lang: 'Hindi, English, French', area: 'Udaipur', rating: 4.8, reviews: 218, exp: '8 yrs', emoji: '👩', color: '#2A9D8F', speciality: 'Lake & Heritage Tours' },
  { name: 'Mohammed Ali', nameHi: 'मोहम्मद अली', lang: 'Hindi, English, Arabic', area: 'Jaisalmer', rating: 4.7, reviews: 156, exp: '15 yrs', emoji: '👨', color: '#264653', speciality: 'Desert Safari & Culture' },
  { name: 'Sunita Devi', nameHi: 'सुनीता देवी', lang: 'Hindi, English', area: 'Pushkar', rating: 4.6, reviews: 94, exp: '6 yrs', emoji: '👩‍🦱', color: '#E76F51', speciality: 'Temple & Spiritual Tours' },
  { name: 'Vikram Singh', nameHi: 'विक्रम सिंह', lang: 'Hindi, English, German', area: 'Jodhpur', rating: 4.8, reviews: 267, exp: '10 yrs', emoji: '🧔', color: '#F4A261', speciality: 'Photography & Heritage' },
];

export default function Guides() {
  const navigate = useNavigate();
  const { t, lang } = useLang();

  return (
    <div className="screen">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ marginTop: 8 }}>{t('verifiedGuides')}</h1>
        <div className="header-sub">{lang === 'hi' ? 'सरकार सत्यापित पर्यटन गाइड' : 'Government Verified Tourism Guides'}</div>
      </div>

      {guides.map((g, i) => (
        <div key={i} className="guide-card fade-in-up" style={{ animationDelay: `${i * 0.06}s` }}>
          <div className="guide-avatar" style={{ background: `${g.color}25`, fontSize: 28 }}>
            {g.emoji}
          </div>
          <div className="guide-info" style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <h4>{lang === 'hi' ? g.nameHi : g.name}</h4>
              <CheckCircle size={14} fill="var(--success)" color="white" />
            </div>
            <p style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={10} /> {g.area} &middot; {g.exp}
            </p>
            <p style={{ fontSize: 10, color: 'var(--rajasthan-terracotta)', fontWeight: 600 }}>{g.speciality}</p>
            <div className="stars" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Star size={12} fill="#F4A261" color="#F4A261" />
              {g.rating} ({g.reviews})
            </div>
          </div>
          <button className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 12 }}>
            {lang === 'hi' ? 'बुक करें' : 'Book'}
          </button>
        </div>
      ))}
    </div>
  );
}
