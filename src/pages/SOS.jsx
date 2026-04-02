import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, Shield } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function SOS() {
  const [activated, setActivated] = useState(false);
  const navigate = useNavigate();
  const { t } = useLang();

  return (
    <div className="sos-screen">
      <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="back-btn" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back
        </button>
        {activated && (
          <div className="badge badge-danger" style={{ animation: 'pulse 1s infinite' }}>
            LIVE
          </div>
        )}
      </div>

      {activated ? (
        <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>🚨</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 12 }}>{t('sosActivated')}</h2>
          <p style={{ opacity: 0.85, fontSize: 14, maxWidth: 280, lineHeight: 1.6 }}>
            {t('alertingSent')}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20, padding: '10px 20px', background: 'rgba(255,255,255,0.15)', borderRadius: 12 }}>
            <MapPin size={16} />
            <span style={{ fontSize: 13 }}>{t('locationShared')}</span>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>
            {[
              { label: t('police'), num: '100', emoji: '👮' },
              { label: t('ambulance'), num: '108', emoji: '🚑' },
            ].map((c, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: '16px 24px', textAlign: 'center', minWidth: 100 }}>
                <div style={{ fontSize: 30 }}>{c.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 8 }}>{c.label}</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>{c.num}</div>
              </div>
            ))}
          </div>

          <button
            className="btn"
            onClick={() => setActivated(false)}
            style={{ marginTop: 40, background: 'rgba(255,255,255,0.2)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}
          >
            {t('cancel')}
          </button>
        </div>
      ) : (
        <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Shield size={32} style={{ opacity: 0.5, marginBottom: 16 }} />
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{t('tapForHelp')}</h2>

          <button className="sos-big-btn" onClick={() => setActivated(true)}>
            SOS
            <span>{t('pressToActivate')}</span>
          </button>

          <p style={{ fontSize: 12, opacity: 0.7, maxWidth: 250, lineHeight: 1.5 }}>
            {t('willAlert')}
          </p>
        </div>
      )}
    </div>
  );
}
