import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Bell, User } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();
  const path = location.pathname;

  if (path === '/' || path === '/onboarding' || path === '/sos') return null;

  const items = [
    { icon: Home, label: t('home'), to: '/home' },
    { icon: Compass, label: t('explore'), to: '/explore' },
    { type: 'sos' },
    { icon: Bell, label: t('alerts'), to: '/alerts' },
    { icon: User, label: t('profile'), to: '/profile' },
  ];

  return (
    <nav className="bottom-nav">
      {items.map((item, i) =>
        item.type === 'sos' ? (
          <div key={i} className="nav-sos" onClick={() => navigate('/sos')}>
            SOS
          </div>
        ) : (
          <div
            key={i}
            className={`nav-item ${path === item.to ? 'active' : ''}`}
            onClick={() => navigate(item.to)}
          >
            <item.icon size={22} strokeWidth={path === item.to ? 2.5 : 1.8} />
            {item.label}
          </div>
        )
      )}
    </nav>
  );
}
