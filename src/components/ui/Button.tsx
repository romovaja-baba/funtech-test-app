import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import './Button.scss';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  children: ReactNode;
  className?: string;
  darkBg?: boolean;
}

const Button = ({
  variant = 'primary',
  size = 'medium',
  children,
  className = '',
  darkBg = false,
  ...props
}: Props) => {
  const buttonClass = `btn btn--${variant} btn--${size} ${
    darkBg ? 'btn--dark-bg' : ''
  } ${className}`.trim();

  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
};

export default Button;