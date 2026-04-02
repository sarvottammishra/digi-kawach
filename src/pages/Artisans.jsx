import { ArrowLeft, Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const artisans = [
  { name: 'Blue Pottery Workshop', nameHi: 'ब्लू पॉटरी कार्यशाला', artist: 'Kripal Singh', area: 'Jaipur', tag: 'Pottery', tagHi: 'मिट्टी के बर्तन', rating: 4.8, emoji: '🏺', color: '#2A9D8F', desc: 'Traditional Jaipur blue pottery made with Egyptian paste technique.', descHi: 'मिस्र पेस्ट तकनीक से बनी जयपुर की पारंपरिक नीली मिट्टी के बर्तन।' },
  { name: 'Bandhani Textiles', nameHi: 'बांधनी वस्त्र', artist: 'Lakshmi Devi', area: 'Jodhpur', tag: 'Textiles', tagHi: 'वस्त्र', rating: 4.7, emoji: '🧵', color: '#E76F51', desc: 'Hand-tied Bandhani (tie & dye) sarees and dupattas.', descHi: 'हाथ से बंधी बांधनी (टाई एंड डाई) साड़ियां और दुपट्टे।' },
  { name: 'Miniature Paintings', nameHi: 'लघु चित्रकला', artist: 'Mohan Sharma', area: 'Udaipur', tag: 'Art', tagHi: 'कला', rating: 4.9, emoji: '🎨', color: '#E9C46A', desc: 'Mewar school miniature paintings on silk, paper, and marble.', descHi: 'रेशम, कागज और संगमरमर पर मेवाड़ शैली की लघु चित्रकला।' },
  { name: 'Lac Bangles', nameHi: 'लाख की चूड़ियाँ', artist: 'Fatima Begum', area: 'Jaipur', tag: 'Jewelry', tagHi: 'आभूषण', rating: 4.5, emoji: '💍', color: '#C75B39', desc: 'Handcrafted lac bangles with intricate stone and mirror work.', descHi: 'पत्थर और दर्पण कार्य वाली हस्तनिर्मित लाख की चूड़ियाँ।' },
  { name: 'Leather Mojari', nameHi: 'चमड़े की मोजड़ी', artist: 'Ramzan Khan', area: 'Jaisalmer', tag: 'Footwear', tagHi: 'जूते', rating: 4.6, emoji: '👞', color: '#264653', desc: 'Hand-stitched traditional Rajasthani leather mojari (jootis).', descHi: 'हस्तसिलाई पारंपरिक राजस्थानी चमड़े की मोजड़ी (जूतियां)।' },
];

export default function Artisans() {
  const navigate = useNavigate();
  const { t, lang } = useLang();

  return (
    <div className="screen">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ marginTop: 8 }}>{t('localArtisans')}</h1>
        <div className="header-sub">{lang === 'hi' ? 'राजस्थान के कारीगर और उनकी कला' : 'Discover authentic Rajasthani craftsmanship'}</div>
      </div>

      {artisans.map((a, i) => (
        <div key={i} className="artisan-card fade-in-up" style={{ animationDelay: `${i * 0.06}s` }}>
          <div className="artisan-img" style={{ background: `linear-gradient(135deg, ${a.color}40, ${a.color}80)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56 }}>
            {a.emoji}
          </div>
          <div className="artisan-info">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <h4>{lang === 'hi' ? a.nameHi : a.name}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--accent)' }}>
                <Star size={12} fill="#F4A261" color="#F4A261" /> {a.rating}
              </div>
            </div>
            <p>by {a.artist} &middot; <MapPin size={10} style={{ verticalAlign: 'middle' }} /> {a.area}</p>
            <p style={{ marginTop: 6, lineHeight: 1.5 }}>{lang === 'hi' ? a.descHi : a.desc}</p>
            <span className="artisan-tag">{lang === 'hi' ? a.tagHi : a.tag}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
