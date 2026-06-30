import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, error, ...props }) => {
  return (
    <div className="form-group" style={{ marginBottom: error ? '16px' : '20px' }}>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} className={`input-field ${error ? 'error' : ''}`} style={error ? { borderColor: 'var(--danger)' } : {}} {...props} />
      {error && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>{error}</span>}
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, id, error, ...props }) => {
  return (
    <div className="form-group" style={{ marginBottom: error ? '16px' : '20px' }}>
      {label && <label htmlFor={id} className="label">{label}</label>}
      <textarea id={id} className={`input-field ${error ? 'error' : ''}`} style={error ? { borderColor: 'var(--danger)' } : {}} {...props} />
      {error && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>{error}</span>}
    </div>
  );
};
