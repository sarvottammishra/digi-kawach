import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const frauds = [
  { title: 'Fake Guide Scam', titleHi: 'नकली गाइड धोखाधड़ी', desc: 'Unauthorized people posing as official guides near major monuments. Always verify guide credentials through the app.', descHi: 'प्रमुख स्मारकों के पास अनधिकृत लोग आधिकारिक गाइड बनकर घूमते हैं। ऐप के माध्यम से गाइड प्रमाणपत्र हमेशा सत्यापित करें।', icon: '🎭', severity: 'high' },
  { title: 'Overcharging by Auto/Taxi', titleHi: 'ऑटो/टैक्सी द्वारा अधिक शुल्क', desc: 'Some auto-rickshaw drivers charge 3-4x the normal fare to tourists. Use the in-app fare calculator.', descHi: 'कुछ ऑटो चालक पर्यटकों से 3-4 गुना किराया वसूलते हैं। ऐप में किराया कैलकुलेटर का उपयोग करें।', icon: '🛺', severity: 'medium' },
  { title: 'Gem Stone Fraud', titleHi: 'रत्न पत्थर धोखाधड़ी', desc: 'Shops selling fake gemstones at inflated prices. Only buy from government certified stores.', descHi: 'दुकानें नकली रत्न ऊंचे दामों पर बेचती हैं। केवल सरकार प्रमाणित दुकानों से खरीदें।', icon: '💎', severity: 'high' },
  { title: 'Temple Donation Scam', titleHi: 'मंदिर दान धोखाधड़ी', desc: 'Unauthorized collection of donations outside temples. Official donations are only inside the temple premises.', descHi: 'मंदिरों के बाहर अनधिकृत दान संग्रह। आधिकारिक दान केवल मंदिर परिसर के अंदर है।', icon: '🛕', severity: 'medium' },
  { title: 'Fake Handicrafts', titleHi: 'नकली हस्तशिल्प', desc: 'Machine-made products sold as handmade at premium prices. Check for the Rajasthan Handicraft Board seal.', descHi: 'मशीन से बने उत्पाद हस्तनिर्मित कहकर ऊंचे दामों पर बेचे जाते हैं। राजस्थान हस्तशिल्प बोर्ड की मुहर जांचें।', icon: '🏺', severity: 'low' },
  { title: 'Photography Fee Scam', titleHi: 'फोटोग्राफी शुल्क धोखाधड़ी', desc: 'People demanding photography fees at public places. Photography is free at most public tourist spots.', descHi: 'सार्वजनिक स्थानों पर फोटोग्राफी शुल्क की मांग। अधिकांश सार्वजनिक पर्यटन स्थलों पर फोटोग्राफी निःशुल्क है।', icon: '📸', severity: 'low' },
];

export default function Fraud() {
  const navigate = useNavigate();
  const { t, lang } = useLang();

  const severityBadge = (s) => {
    const map = { high: ['badge-danger', 'High Risk'], medium: ['badge-warning', 'Medium'], low: ['badge-info', 'Low'] };
    return <span className={`badge ${map[s][0]}`} style={{ fontSize: 10 }}>{map[s][1]}</span>;
  };

  return (
    <div className="screen">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={20} /> {t('scamAlerts')}
        </h1>
      </div>

      <div className="alert-card warning" style={{ margin: '12px 16px' }}>
        <span>💡</span>
        <div style={{ fontSize: 12, lineHeight: 1.5 }}>
          {lang === 'hi'
            ? 'किसी भी संदिग्ध गतिविधि की तुरंत रिपोर्ट करें। आपकी रिपोर्ट अन्य पर्यटकों की सुरक्षा में मदद करती है।'
            : 'Report any suspicious activity immediately. Your reports help keep other tourists safe.'}
        </div>
      </div>

      {frauds.map((f, i) => (
        <div key={i} className="fraud-list-item fade-in-up" style={{ animationDelay: `${i * 0.06}s` }}>
          <div className="fraud-icon">{f.icon}</div>
          <div className="fraud-info" style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4>{lang === 'hi' ? f.titleHi : f.title}</h4>
              {severityBadge(f.severity)}
            </div>
            <p>{lang === 'hi' ? f.descHi : f.desc}</p>
          </div>
        </div>
      ))}

      <div style={{ padding: '16px' }}>
        <button className="btn btn-primary btn-full" onClick={() => navigate('/complaints')}>
          {t('reportFraud')}
        </button>
      </div>
    </div>
  );
}
