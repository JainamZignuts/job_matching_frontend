import React from 'react';
import { Sparkles, User, Briefcase, LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeaderProps {
  view: 'candidate' | 'recruiter';
  onViewChange: (view: 'candidate' | 'recruiter') => void;
  isAuthenticated: boolean;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ view, onViewChange, isAuthenticated, onOpenAuth, onLogout }) => {
  return (
    <header className="flex-between" style={{ marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
      <div className="flex-center" style={{ gap: '14px' }}>
        <div style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', padding: '12px', borderRadius: '14px', display: 'flex', boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)' }}>
          <Sparkles size={26} color="white" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2px' }}>AI Job Matcher</h1>
            <span style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#34d399', fontSize: '0.75rem', padding: '4px 10px', borderRadius: '20px', fontWeight: 700, letterSpacing: '0.05em' }}>
              PGVECTOR 1024-DIM
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 400 }}>Semantic matching powered by Hugging Face & Llama 3.3</p>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* View selector */}
        <div style={{ display: 'flex', gap: '6px', background: 'var(--glass-bg)', padding: '6px', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
          <Button 
            variant="secondary"
            style={{ padding: '8px 16px', border: 'none', borderRadius: '10px', background: view === 'candidate' ? 'var(--accent)' : 'transparent', color: '#white', fontWeight: 600, transition: 'all 0.2s' }}
            onClick={() => onViewChange('candidate')}
          >
            <User size={18} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Candidate
          </Button>
          <Button 
            variant="secondary"
            style={{ padding: '8px 16px', border: 'none', borderRadius: '10px', background: view === 'recruiter' ? 'var(--accent)' : 'transparent', color: '#white', fontWeight: 600, transition: 'all 0.2s' }}
            onClick={() => onViewChange('recruiter')}
          >
            <Briefcase size={18} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Recruiter
          </Button>
        </div>

        {/* Auth Action */}
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '6px 14px', borderRadius: '14px' }}>
            <ShieldCheck size={18} color="var(--success)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--success)' }}>Active Session</span>
            <button
              onClick={onLogout}
              title="Sign Out"
              style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', color: 'var(--danger)', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 600, marginLeft: '4px' }}
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
              color: 'white',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              padding: '10px 20px',
              borderRadius: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
          >
            <LogIn size={18} /> Sign In / Register
          </button>
        )}
      </div>
    </header>
  );
};
