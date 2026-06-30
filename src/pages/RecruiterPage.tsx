import React, { useState, useEffect } from 'react';
import { ShieldAlert, LogIn, Briefcase, PlusCircle, Trash2, ToggleLeft, ToggleRight, Building2, RefreshCw, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PostJobForm } from '../components/forms/PostJobForm';
import { JobAPI } from '../api/jobs';

interface RecruiterPageProps {
  isAuthenticated: boolean;
  onOpenAuth: () => void;
}

interface JobItem {
  id: string;
  title: string;
  company: string;
  isActive?: boolean;
  isDeleted?: boolean;
  createdAt?: number;
}

export const RecruiterPage: React.FC<RecruiterPageProps> = ({ isAuthenticated, onOpenAuth }) => {
  const [activeTab, setActiveTab] = useState<'my-jobs' | 'post-job'>('my-jobs');
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const fetchMyJobs = async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const data = await JobAPI.getMyJobs();
      if (Array.isArray(data)) {
        setJobs(data);
      } else if (data && Array.isArray(data.data)) {
        setJobs(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchMyJobs();
    }
  }, [isAuthenticated]);

  const handleToggleActive = async (jobId: string) => {
    setActionLoadingId(jobId);
    try {
      await JobAPI.toggleActive(jobId);
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId ? { ...job, isActive: job.isActive === false ? true : false } : job
        )
      );
    } catch (error) {
      console.error('Failed to toggle job status:', error);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!window.confirm('Are you sure you want to soft delete this job? Candidates will no longer match with it.')) {
      return;
    }
    setActionLoadingId(jobId);
    try {
      await JobAPI.deleteJob(jobId);
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
    } catch (error) {
      console.error('Failed to delete job:', error);
    } finally {
      setActionLoadingId(null);
    }
  };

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
    <div className="animate-fade-in" style={{ maxWidth: '850px', margin: '0 auto', padding: '0 12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 700, background: 'linear-gradient(135deg, var(--primary), #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Recruiter Workspace
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '4px 0 0 0' }}>
            Manage your job listings, toggle active visibility, or post new requisitions.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', background: 'var(--bg-card)', padding: '6px', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <button
            onClick={() => setActiveTab('my-jobs')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'my-jobs' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'my-jobs' ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Briefcase size={18} /> My Created Jobs ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab('post-job')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'post-job' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'post-job' ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <PlusCircle size={18} /> Post New Job
          </button>
        </div>
      </div>

      {activeTab === 'my-jobs' ? (
        <Card style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              Active Requisitions
            </h3>
            <Button variant="secondary" onClick={fetchMyJobs} disabled={isLoading} style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
              <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} style={{ marginRight: '6px' }} /> Refresh List
            </Button>
          </div>

          {isLoading && jobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              Loading your created jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed var(--border)' }}>
              <AlertCircle size={40} style={{ color: 'var(--text-muted)', marginBottom: '14px' }} />
              <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem' }}>No jobs created yet</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Create your first job posting to start receiving AI-analyzed candidate matches.
              </p>
              <Button onClick={() => setActiveTab('post-job')}>
                <PlusCircle size={18} style={{ marginRight: '8px' }} /> Create First Job
              </Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {jobs.map((job) => {
                const active = job.isActive !== false; // defaults true
                const isProcessing = actionLoadingId === job.id;
                return (
                  <div
                    key={job.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '18px 22px',
                      background: active ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.2)',
                      borderRadius: '12px',
                      border: active ? '1px solid var(--border)' : '1px dashed rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.2s ease',
                      opacity: active ? 1 : 0.65,
                      flexWrap: 'wrap',
                      gap: '16px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                        <h4 style={{ margin: 0, fontSize: '1.15rem', color: active ? 'var(--text)' : 'var(--text-muted)' }}>
                          {job.title}
                        </h4>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            padding: '3px 10px',
                            borderRadius: '20px',
                            fontWeight: 600,
                            background: active ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                            color: active ? '#10b981' : '#f59e0b',
                            border: `1px solid ${active ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                          }}
                        >
                          {active ? 'ACTIVE' : 'DEACTIVATED'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Building2 size={15} /> {job.company}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        onClick={() => handleToggleActive(job.id)}
                        disabled={isProcessing}
                        title={active ? 'Deactivate Job' : 'Activate Job'}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          border: `1px solid ${active ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                          background: active ? 'rgba(245, 158, 11, 0.08)' : 'rgba(16, 185, 129, 0.08)',
                          color: active ? '#f59e0b' : '#10b981',
                          cursor: isProcessing ? 'not-allowed' : 'pointer',
                          fontWeight: 600,
                          fontSize: '0.85rem',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                        {active ? 'Deactivate' : 'Activate'}
                      </button>

                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        disabled={isProcessing}
                        title="Soft Delete Job"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '8px',
                          borderRadius: '8px',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          background: 'rgba(239, 68, 68, 0.08)',
                          color: '#ef4444',
                          cursor: isProcessing ? 'not-allowed' : 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      ) : (
        <Card style={{ maxWidth: '650px', margin: '0 auto', padding: '28px' }}>
          <div style={{ marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem' }}>Post a New Job Opportunity</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '6px 0 0 0' }}>
              Our AI engine generates embeddings automatically upon submission for semantic matching.
            </p>
          </div>

          <PostJobForm
            onSuccess={() => {
              setActiveTab('my-jobs');
              fetchMyJobs();
            }}
          />
        </Card>
      )}
    </div>
  );
};
