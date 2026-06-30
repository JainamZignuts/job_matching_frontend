import React from 'react';
import { ShieldAlert, LogIn } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PostJobForm } from '../components/forms/PostJobForm';

interface RecruiterPageProps {
  isAuthenticated: boolean;
  onOpenAuth: () => void;
}

export const RecruiterPage: React.FC<RecruiterPageProps> = ({ isAuthenticated, onOpenAuth }) => {

  if (!isAuthenticated) {
    return (
      <Card className="animate-fade-in flex-center" style={{ maxWidth: '520px', margin: '40px auto', flexDirection: 'column', textAlign: 'center', padding: '48px 32px' }}>
        <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '18px', borderRadius: '50%', color: 'var(--warning)', marginBottom: '20px', boxShadow: '0 0 30px rgba(245, 158, 11, 0.2)' }}>
          <ShieldAlert size={42} />
        </div>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Authentication Required</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '28px', lineHeight: '1.6', fontSize: '0.95rem' }}>
          Please sign in or register for a Recruiter account to access the job posting dashboard and manage candidate matching criteria.
        </p>
        <Button onClick={onOpenAuth} style={{ padding: '14px 28px', fontSize: '1.05rem', width: '100%' }}>
          <LogIn size={20} style={{ marginRight: '8px' }} /> Open Login & Register Portal
        </Button>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2>Recruiter Dashboard</h2>
      </div>

      <PostJobForm />
    </Card>
  );
};
