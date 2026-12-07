import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  hint?: string;
}

export function Input({ label, id, hint, className = '', ...props }: InputFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink-primary">
        {label}
      </label>
      <input
        id={id}
        className={`min-h-11 w-full rounded-control border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150 focus:border-brand focus:outline-none ${className}`}
        {...props}
      />
      {hint && <p className="mt-1 text-xs text-ink-secondary">{hint}</p>}
    </div>
  );
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}

export function Textarea({ label, id, className = '', ...props }: TextareaFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink-primary">
        {label}
      </label>
      <textarea
        id={id}
        className={`w-full resize-none rounded-control border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150 focus:border-brand focus:outline-none ${className}`}
        {...props}
      />
    </div>
  );
}
