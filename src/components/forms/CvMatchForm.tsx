import React, { useState, useRef } from 'react';
import { Send, Upload, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { TextArea } from '../ui/Input';
import { CandidateAPI } from '../../api/candidates';

interface CvMatchFormProps {
  onMatchesFound: (matches: any[]) => void;
  setError: (error: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const CvMatchForm: React.FC<CvMatchFormProps> = ({ onMatchesFound, setError, isLoading, setIsLoading }) => {
  const [cvText, setCvText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadingFile, setUploadingFile] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setError('');

    if (file.name.endsWith('.txt') || file.name.endsWith('.md') || file.name.endsWith('.json') || file.name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) setCvText(text);
      };
      reader.onerror = () => {
        setError('Failed to read text file.');
      };
      reader.readAsText(file);
    } else {
      // For PDF and DOCX files, send to backend for parsing
      setUploadingFile(true);
      try {
        const res = await CandidateAPI.uploadResume(file);
        if (res && res.text) {
          setCvText(res.text);
        } else {
          setError('Could not extract text from the document.');
        }
      } catch (err) {
        console.error(err);
        setError('Failed to parse document. Please ensure it is a valid PDF or DOCX file.');
      } finally {
        setUploadingFile(false);
      }
    }
  };

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvText.trim()) return;

    setIsLoading(true);
    setError('');
    onMatchesFound([]);

    try {
      const data = await CandidateAPI.findMatches(cvText);
      onMatchesFound(data.matches);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch matches. Please check the backend connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleMatch}>
      <div style={{ marginBottom: '16px' }}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept=".pdf,.docx,.txt,.md"
          style={{ display: 'none' }}
        />
        <div
          onClick={() => (!isLoading && !uploadingFile) && fileInputRef.current?.click()}
          style={{
            border: '2px dashed var(--border)',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'center',
            cursor: (isLoading || uploadingFile) ? 'not-allowed' : 'pointer',
            background: uploadedFileName ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.03)',
            borderColor: uploadedFileName ? 'var(--success)' : 'var(--border)',
            transition: 'all 0.25s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)'
          }}
        >
          {uploadingFile ? (
            <>
              <div className="spinner" style={{ width: '28px', height: '28px', border: '3px solid rgba(255,255,255,0.2)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              <span style={{ fontWeight: 600, color: 'var(--accent)' }}>Parsing document...</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Extracting text from your resume</span>
            </>
          ) : uploadedFileName ? (
            <>
              <CheckCircle size={32} color="var(--success)" />
              <span style={{ fontWeight: 600, color: 'var(--success)', fontSize: '1.05rem' }}>Loaded: {uploadedFileName}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Click to upload a different resume (.pdf, .docx, .txt)</span>
            </>
          ) : (
            <>
              <Upload size={32} color="var(--primary)" />
              <span style={{ fontWeight: 600, fontSize: '1.05rem', color: '#fff' }}>Upload Resume File (.pdf, .docx, .txt)</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Our parser will extract your skills automatically, or paste below</span>
            </>
          )}
        </div>
      </div>

      <TextArea 
        id="cvText"
        rows={12} 
        placeholder="Paste your CV here to discover matches... E.g. 5 years of Python, FastAPI, and PostgreSQL experience."
        value={cvText}
        onChange={(e) => {
          setCvText(e.target.value);
          if (!e.target.value) setUploadedFileName('');
        }}
        disabled={isLoading}
      />
      <Button type="submit" isLoading={isLoading} style={{ width: '100%', marginTop: '8px' }}>
        {!isLoading && <Send size={18} style={{ marginRight: '8px', verticalAlign: 'sub' }} />}
        Discover Matches
      </Button>
    </form>
  );
};
