import { ButtonHTMLAttributes, ReactNode } from 'react';

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const SecondaryButton = ({ 
  children, 
  className = '', 
  ...props 
}: SecondaryButtonProps) => {
  return (
    <button
      className={`
        bg-white hover:bg-neutral-light
        text-neutral-dark font-semibold 
        border border-neutral-light
        px-6 py-3 
        rounded-small
        transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

