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

  const style: React.CSSProperties = {
    border: `1px solid ${tokens.colors["black-b-20"]}`,
    borderRadius: `${borderRadius["16"]}px`,
    ...tokens.textStyles[size === 'lg' ? "Body/17M" : "Body/15R"],
    padding: `${spacing["8"]}px ${spacing["12"]}px`,
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: tokens.colors["white-white"],
    color: tokens.colors["text-t1"],
    outline: 'none',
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