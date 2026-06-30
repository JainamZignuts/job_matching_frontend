import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, error, ...props }, ref) => {
    return (
      <div className="form-group" style={{ marginBottom: error ? '16px' : '20px' }}>
        {label && <label htmlFor={id} className="label">{label}</label>}
        <input
          ref={ref}
          id={id}
          className={`input-field ${error ? 'error' : ''}`}
          style={error ? { borderColor: 'var(--danger)' } : {}}
          {...props}
        />
        {error && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, id, error, ...props }, ref) => {
    return (
      <div className="form-group" style={{ marginBottom: error ? '16px' : '20px' }}>
        {label && <label htmlFor={id} className="label">{label}</label>}
        <textarea
          ref={ref}
          id={id}
          className={`input-field ${error ? 'error' : ''}`}
          style={error ? { borderColor: 'var(--danger)' } : {}}
          {...props}
        />
        {error && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>{error}</span>}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';
