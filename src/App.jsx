import { Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import SOS from './pages/SOS';
import Explore from './pages/Explore';
import Alerts from './pages/Alerts';
import Profile from './pages/Profile';
import Emergency from './pages/Emergency';
import Fraud from './pages/Fraud';
import Complaints from './pages/Complaints';
import Guides from './pages/Guides';
import Artisans from './pages/Artisans';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/sos" element={<SOS />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/fraud" element={<Fraud />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/artisans" element={<Artisans />} />
      </Routes>
      <BottomNav />
    </>
  );
}
