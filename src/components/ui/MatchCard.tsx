import React from 'react';
import { CheckCircle2, XCircle, Zap } from 'lucide-react';
import { Card } from './Card';

interface MatchCardProps {
  match: {
    job: { id: string; title: string; company: string };
    matchScore: number;
    vectorSimilarity: number;
    matchedSkills: string[];
    missingSkills: string[];
    explanation: string;
  };
  index: number;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, index }) => {
  const score = match.matchScore ?? 0;
  const scoreColor = score >= 75 ? 'var(--success)' : score >= 50 ? 'var(--accent)' : 'var(--text-muted)';

  return (
    <Card style={{ animationDelay: `${index * 0.15}s`, borderLeft: `4px solid ${scoreColor}` }}>
      {/* Header */}
      <div className="flex-between" style={{ marginBottom: '6px' }}>
        <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>{match.job.title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: `${scoreColor}15`, border: `1px solid ${scoreColor}40`, padding: '6px 14px', borderRadius: '20px', color: scoreColor, fontWeight: 700, fontSize: '0.9rem' }}>
          <CheckCircle2 size={18} />
          {score}% Match
        </div>
      </div>

      <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 500, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span>🏢</span> {match.job.company}
        <span style={{ marginLeft: 'auto', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
          <Zap size={12} /> Vector similarity: {match.vectorSimilarity ?? 0}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="match-bar-bg">
        <div
          className="match-bar-fill"
          style={{ width: `${score}%`, background: `linear-gradient(90deg, ${scoreColor}66, ${scoreColor})`, boxShadow: `0 0 10px ${scoreColor}66` }}
        />
      </div>

      {/* Skills chips */}
      {(match.matchedSkills?.length > 0 || match.missingSkills?.length > 0) && (
        <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {match.matchedSkills?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={12} /> Matched Skills
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {match.matchedSkills.map((skill) => (
                  <span key={skill} style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', color: 'var(--success)', padding: '3px 10px', borderRadius: '12px', fontSize: '0.82rem', fontWeight: 500 }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {match.missingSkills?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--danger)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <XCircle size={12} /> Skill Gaps
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {match.missingSkills.map((skill) => (
                  <span key={skill} style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: 'var(--danger)', padding: '3px 10px', borderRadius: '12px', fontSize: '0.82rem', fontWeight: 500 }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Explanation */}
      <div style={{ marginTop: '16px', background: 'rgba(10, 15, 26, 0.6)', border: '1px solid var(--glass-border)', padding: '16px', borderRadius: '12px', fontSize: '0.95rem', lineHeight: '1.6', position: 'relative' }}>
        <strong style={{ color: 'var(--accent-hover)', display: 'block', marginBottom: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>✨ AI Analysis</strong>
        <p style={{ color: 'var(--text-main)', margin: 0 }}>{match.explanation}</p>
      </div>
    </Card>
  );
};
