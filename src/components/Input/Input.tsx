import React from 'react';
import { tokens } from '../../utils/loadTokens';

interface InputProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  size?: 'sm' | 'md' | 'lg';
}

const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChange,
  size = 'md',
}) => {
  const spacing = tokens.variables["间距"];
  const borderRadius = tokens.variables["圆角"];

  const fontSizeMap = {
    sm: '12px',
    md: '15px',
    lg: '17px',
  };

  const style: React.CSSProperties = {
    border: `1px solid ${tokens.colors["black-b-20"]}`,
    borderRadius: `${borderRadius["8"]}px`,
    fontSize: fontSizeMap[size],
    padding: `${spacing["8"]}px ${spacing["12"]}px`,
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: tokens.colors["white-white"],
    color: tokens.colors["text-t1"],
  };

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={style}
    />
  );
};

export default Input;