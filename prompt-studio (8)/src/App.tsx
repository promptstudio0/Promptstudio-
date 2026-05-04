import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './Home';
import UploadPrompt from './components/UploadPrompt';
import AdminDashboard from './AdminDashboard';
import IframeFixBanner from './components/IframeFixBanner';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-gold-500/30 selection:text-gold-200">
      <IframeFixBanner />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadPrompt />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      <Footer />
    </div>
  );
}
