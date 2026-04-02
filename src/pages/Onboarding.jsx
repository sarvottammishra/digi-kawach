import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const pages = [
  { emoji: '🛡️', bg: '#FEE2E5', titleKey: 'onboard1Title', descKey: 'onboard1Desc' },
  { emoji: '🏰', bg: '#D1ECF1', titleKey: 'onboard2Title', descKey: 'onboard2Desc' },
  { emoji: '🚨', bg: '#FFF3CD', titleKey: 'onboard3Title', descKey: 'onboard3Desc' },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { t, lang, setLang } = useLang();

  const goHome = () => navigate('/home');

  return (
    <div className="screen" style={{ background: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 20px', alignItems: 'center' }}>
        <div className="lang-toggle" style={{ background: '#f0f0f0' }}>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')} style={{ color: lang === 'en' ? 'var(--primary)' : '#999' }}>EN</button>
          <button className={lang === 'hi' ? 'active' : ''} onClick={() => setLang('hi')} style={{ color: lang === 'hi' ? 'var(--primary)' : '#999' }}>हिं</button>
        </div>
        <button onClick={goHome} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
          {t('skip')}
        </button>
      </div>

      <div className="onboard-page fade-in-up" key={step}>
        <div className="onboard-illustration" style={{ background: pages[step].bg }}>
          {pages[step].emoji}
        </div>
        <h2>{t(pages[step].titleKey)}</h2>
        <p>{t(pages[step].descKey)}</p>

        <div className="dot-indicators">
          {pages.map((_, i) => (
            <div key={i} className={`dot ${i === step ? 'active' : ''}`} />
          ))}
        </div>

        {step < pages.length - 1 ? (
          <button className="btn btn-primary btn-full" onClick={() => setStep(step + 1)}>
            {t('next')}
          </button>
        ) : (
          <button className="btn btn-primary btn-full" onClick={goHome}>
            {t('getStarted')}
          </button>
        )}
      </div>
    </div>
  );
}
