import React from 'react';
import { tokens } from '../../utils/loadTokens';

interface NavigationBarProps {
  title?: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
}

const NavigationBar: React.FC<NavigationBarProps> = ({
  title,
  leftAction,
  rightAction,
}) => {
  const spacing = tokens.variables["间距"];

  const style: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${spacing["16"]}px ${spacing["20"]}px`,
    backgroundColor: tokens.colors["white-white"],
    borderBottom: `1px solid ${tokens.colors["black-b-10"]}`,
  };

  const titleStyle: React.CSSProperties = {
    ...tokens.textStyles["Title/22M"],
    margin: 0,
    color: tokens.colors["text-t1"],
  };

  return (
    <nav style={style}>
      <div>{leftAction}</div>
      <h1 style={titleStyle}>{title}</h1>
      <div>{rightAction}</div>
    </nav>
  );
};

export default NavigationBar;