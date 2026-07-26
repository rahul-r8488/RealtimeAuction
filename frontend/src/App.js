import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroPage from './pages/HeroPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AuctionPage from './pages/AuctionPage';
import CreateAuctionPage from './pages/CreateAuctionPage';
import AdminPage from './pages/AdminPage';

const AppLayout = () => {
  const location = useLocation();
  const isHero = location.pathname === '/';

  return (
    <div className="flex min-h-screen flex-col">
      {!isHero && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HeroPage />} />
          <Route path="/auctions" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/auctions/:id" element={<AuctionPage />} />
          <Route path="/create" element={<CreateAuctionPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout />
      </Router>
    </AuthProvider>
  );
}

export default App;
