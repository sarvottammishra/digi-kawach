import { useState } from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

export default function Complaints() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="screen" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: 40 }}>
        <div className="fade-in-up">
          <CheckCircle size={64} color="var(--success)" />
          <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 20, color: 'var(--text)' }}>
            {lang === 'hi' ? 'शिकायत दर्ज हो गई!' : 'Complaint Submitted!'}
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.6 }}>
            {lang === 'hi'
              ? 'आपकी शिकायत संख्या: DK-CMP-2026-1847। आपको SMS पर अपडेट मिलेगा।'
              : 'Your complaint ID: DK-CMP-2026-1847. You will receive updates via SMS.'}
          </p>
          <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={() => navigate('/home')}>
            {t('home')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ marginTop: 8 }}>{t('submitComplaint')}</h1>
      </div>

      <div className="form-group" style={{ marginTop: 20 }}>
        <label>{t('complaintType')}</label>
        <select>
          <option>{lang === 'hi' ? 'धोखाधड़ी/स्कैम' : 'Fraud / Scam'}</option>
          <option>{lang === 'hi' ? 'अधिक शुल्क' : 'Overcharging'}</option>
          <option>{lang === 'hi' ? 'उत्पीड़न' : 'Harassment'}</option>
          <option>{lang === 'hi' ? 'सुरक्षा चिंता' : 'Safety Concern'}</option>
          <option>{lang === 'hi' ? 'सुविधा समस्या' : 'Facility Issue'}</option>
          <option>{lang === 'hi' ? 'अन्य' : 'Other'}</option>
        </select>
      </div>

      <div className="form-group">
        <label>{t('location')}</label>
        <input placeholder={lang === 'hi' ? 'घटना का स्थान' : 'Location of incident'} />
      </div>

      <div className="form-group">
        <label>{t('description')}</label>
        <textarea placeholder={lang === 'hi' ? 'कृपया विस्तार से बताएं...' : 'Please describe in detail...'} />
      </div>

      <div className="form-group">
        <label>{lang === 'hi' ? 'फोटो/वीडियो संलग्न करें' : 'Attach Photo/Video'}</label>
        <div style={{ border: '2px dashed #dee2e6', borderRadius: 12, padding: 30, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer' }}>
          <div style={{ fontSize: 30, marginBottom: 8 }}>📷</div>
          {lang === 'hi' ? 'टैप करके फोटो जोड़ें' : 'Tap to add photos'}
        </div>
      </div>

      <div style={{ padding: '8px 16px 20px' }}>
        <button className="btn btn-primary btn-full" onClick={() => setSubmitted(true)}>
          {t('submit')}
        </button>
      </div>
    </div>
  );
}
