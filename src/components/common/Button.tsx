import { motion } from 'framer-motion';
import type { ReactNode, MouseEventHandler } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-semibold
    transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
    touch-manipulation
    min-h-[44px] min-w-[44px]
  `;

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-2xl',
  };

  const variantStyles = {
    primary: `
      bg-[var(--color-primary)] text-white
      hover:brightness-110 active:brightness-90
      shadow-lg shadow-[var(--color-primary)]/30
    `,
    secondary: `
      bg-[var(--color-secondary)] text-white
      hover:brightness-110 active:brightness-90
      shadow-lg shadow-[var(--color-secondary)]/30
    `,
    ghost: `
      bg-transparent text-[var(--color-text-primary)]
      hover:bg-white/10 active:bg-white/5
      border border-white/20
    `,
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      type={type}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
