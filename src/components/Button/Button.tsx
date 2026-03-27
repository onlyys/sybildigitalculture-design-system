import React from 'react';
import { tokens } from '../../utils/loadTokens';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
}) => {
  const spacing = tokens.variables["间距"];
  const borderRadius = tokens.variables["圆角"];

  const fontSizeMap = {
    sm: '12px',
    md: '15px',
    lg: '17px',
  };

  const baseStyle: React.CSSProperties = {
    border: 'none',
    borderRadius: `${borderRadius["8"]}px`,
    cursor: 'pointer',
    fontSize: fontSizeMap[size],
    padding: `${spacing["8"]}px ${spacing["16"]}px`,
    transition: 'background-color 0.2s',
  };

  const variantStyles = {
    primary: {
      backgroundColor: tokens.colors["chong-dian-se-blue-100"],
      color: tokens.colors["white-white"],
    },
    secondary: {
      backgroundColor: tokens.colors["white-white"],
      color: tokens.colors["text-t1"],
      border: `1px solid ${tokens.colors["black-b-20"]}`,
    },
  };

  return (
    <button
      style={{ ...baseStyle, ...variantStyles[variant] }}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;