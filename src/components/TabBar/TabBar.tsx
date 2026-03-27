import React from 'react';
import { tokens } from '../../utils/loadTokens';

interface Tab {
  label: string;
  icon?: React.ReactNode;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: number;
  onTabChange: (index: number) => void;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, activeTab, onTabChange }) => {
  const spacing = tokens.variables["间距"];

  const style: React.CSSProperties = {
    display: 'flex',
    backgroundColor: tokens.colors["white-white"],
    borderTop: `1px solid ${tokens.colors["black-b-10"]}`,
  };

  const tabStyle = (isActive: boolean): React.CSSProperties => ({
    flex: 1,
    padding: `${spacing["12"]}px ${spacing["8"]}px`,
    textAlign: 'center',
    cursor: 'pointer',
    backgroundColor: isActive ? tokens.colors["bg-bg-chun-se-jian-bian"] : 'transparent',
    ...tokens.textStyles["Body/15R"],
    color: isActive ? tokens.colors["chong-dian-se-blue-100"] : tokens.colors["text-t3"],
  });

  return (
    <div style={style}>
      {tabs.map((tab, index) => (
        <div
          key={index}
          style={tabStyle(activeTab === index)}
          onClick={() => onTabChange(index)}
        >
          {tab.icon}
          <div>{tab.label}</div>
        </div>
      ))}
    </div>
  );
};

export default TabBar;