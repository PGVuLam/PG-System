import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevated?: boolean;
}

export function Card({ children, elevated = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-[var(--pg-border)] ${
        elevated ? 'bg-[var(--pg-bg-elevated)]' : 'bg-[var(--pg-bg-secondary)]'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
