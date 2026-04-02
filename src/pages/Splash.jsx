import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/onboarding'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash fade-in-up">
      <div className="splash-logo">
        <Shield size={50} />
      </div>
      <h1>DIGI KAWACH</h1>
      <div className="tagline">डिजी कवच</div>
      <p className="tagline" style={{ marginTop: 4 }}>Digital Safety for Tourists</p>
      <p className="govt" style={{ marginTop: 40 }}>
        An Initiative by<br />
        <strong>Navdrishti</strong> &amp; <strong>Government of Rajasthan</strong>
      </p>
    </div>
  );
}
