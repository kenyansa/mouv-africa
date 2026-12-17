import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  containerClassName?: string;
}

export function Input({ label, containerClassName = '', className = '', ...rest }: InputProps) {
  return (
    <label className={`block text-sm font-semibold text-brand ${containerClassName}`}>
      {label}
      <input
        className={`mt-2 w-full rounded-xl border border-line px-4 py-3 text-sm text-brand outline-none transition focus:border-accent ${className}`}
        {...rest}
      />
    </label>
  );
}
