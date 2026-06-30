import React, { useState } from 'react';
import { AlertCircle, Sparkles, SearchX } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { CvMatchForm } from '../components/forms/CvMatchForm';
import { MatchCard } from '../components/ui/MatchCard';

export const CandidatePage: React.FC = () => {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleMatchesFound = (results: any[]) => {
    setMatches(results);
    setHasSearched(true);
  };

  return (
    <div className="grid-2">
      <Card className="animate-fade-in">
        <h2 style={{ marginBottom: '8px' }}>Find your perfect role</h2>
        <p className="label" style={{ marginBottom: '24px' }}>Paste your CV below. Our AI will analyze your skills against all open roles using pgvector semantic search.</p>
        
        <CvMatchForm onMatchesFound={handleMatchesFound} setError={setError} isLoading={loading} setIsLoading={setLoading} />
        
        {error && (
          <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </Card>

      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Initial empty state — before any search */}
        {!hasSearched && !loading && (
          <Card className="flex-center" style={{ minHeight: '400px', flexDirection: 'column', color: 'var(--text-muted)', textAlign: 'center', border: '1px dashed var(--glass-border)' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '20px', borderRadius: '50%', marginBottom: '20px', boxShadow: '0 0 30px rgba(59, 130, 246, 0.2)' }}>
              <Sparkles size={40} color="var(--accent)" />
            </div>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '8px' }}>Ready for AI Analysis</h3>
            <p style={{ maxWidth: '300px', fontSize: '0.95rem', lineHeight: '1.5' }}>Upload your resume or paste your text to discover roles matched precisely to your skill set.</p>
          </Card>
        )}

        {/* No matches found — after search returned 0 results */}
        {hasSearched && !loading && matches.length === 0 && !error && (
          <Card className="flex-center" style={{ minHeight: '300px', flexDirection: 'column', color: 'var(--text-muted)', textAlign: 'center', border: '1px dashed var(--glass-border)' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '20px', borderRadius: '50%', marginBottom: '20px' }}>
              <SearchX size={40} color="var(--danger)" />
            </div>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '8px' }}>No Matching Roles Found</h3>
            <p style={{ maxWidth: '340px', fontSize: '0.95rem', lineHeight: '1.5' }}>
              None of the available jobs had meaningful skill overlap with your CV. Try adding more specific skills and technologies to your CV text.
            </p>
          </Card>
        )}

        {matches.map((match, index) => (
          <MatchCard key={match.job.id} match={match} index={index} />
        ))}
      </div>
    </div>
  );
};
