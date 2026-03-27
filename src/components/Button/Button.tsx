import React from 'react';
import { tokens } from '../../utils/loadTokens';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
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

  const baseStyle: React.CSSProperties = {
    border: 'none',
    borderRadius: `${borderRadius["8"]}px`,
    cursor: 'pointer',
    ...tokens.textStyles[size === 'lg' ? "Body/17M" : "Body/15R"],
    padding: `${spacing["8"]}px ${spacing["16"]}px`,
    transition: 'background-color 0.2s',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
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
    danger: {
      backgroundColor: tokens.colors["chong-dian-se-error"],
      color: tokens.colors["white-white"],
    },
    success: {
      backgroundColor: tokens.colors["chong-dian-se-sussess"],
      color: tokens.colors["white-white"],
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