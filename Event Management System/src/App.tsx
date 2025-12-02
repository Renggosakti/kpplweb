import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner@2.0.3';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Homepage from './components/pages/Homepage';
import UserProfile from './components/pages/UserProfile';
import DonationBrowse from './components/pages/DonationBrowse';
import DonationDetail from './components/pages/DonationDetail';
import DonationForm from './components/pages/DonationForm';
import PaymentSuccess from './components/pages/PaymentSuccess';
import Leaderboard from './components/pages/Leaderboard';
import FoundationProfile from './components/pages/FoundationProfile';
import Forum from './components/pages/Forum';
import AdminDashboard from './components/pages/AdminDashboard';
import TransparencyReports from './components/pages/TransparencyReports';
import Login from './components/pages/Login';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profil" element={<UserProfile />} />
            <Route path="/program" element={<DonationBrowse />} />
            <Route path="/program/:id" element={<DonationDetail />} />
            <Route path="/donasi/:id" element={<DonationForm />} />
            <Route path="/sukses" element={<PaymentSuccess />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/yayasan/:id" element={<FoundationProfile />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/transparansi" element={<TransparencyReports />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </div>
    </Router>
  );
}
