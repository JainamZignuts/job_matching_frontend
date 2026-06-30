import { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Header } from './components/common/Header';
import { CandidatePage } from './pages/CandidatePage';
import { RecruiterPage } from './pages/RecruiterPage';
import { AuthModal } from './components/forms/AuthModal';
import { getCookie, clearTokenCookie } from './utils/utils';
import { USER_TOKEN_COOKIES_KEY } from './constant/appConstants';

function App() {
  const [view, setView] = useState<'candidate' | 'recruiter'>('candidate');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkAuth = () => {
    const token = getCookie(USER_TOKEN_COOKIES_KEY);
    setIsAuthenticated(!!token);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const handleLogout = () => {
    clearTokenCookie(USER_TOKEN_COOKIES_KEY);
    setIsAuthenticated(false);
    toast.success('Logged out successfully');
    setView('candidate');
  };

  return (
    <div className="container">
      <Toaster position="top-right" />
      <Header
        view={view}
        onViewChange={setView}
        isAuthenticated={isAuthenticated}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main>
        {view === 'candidate' ? (
          <CandidatePage />
        ) : (
          <RecruiterPage isAuthenticated={isAuthenticated} onOpenAuth={() => setIsAuthModalOpen(true)} />
        )}
      </main>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          checkAuth();
        }}
      />
    </div>
  );
}

export default App;
